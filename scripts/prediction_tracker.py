#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TUẤN AI — Quản lý Snapshot Nhận Định Sáng & Đối Soát Hậu Kiểm Phân Bổ Điểm (v4.3).
- Đảm bảo 0% rò rỉ tương lai: nhận định ngày D chỉ sử dụng kết quả có draw_date < D.
- Lưu cứng bảng điểm đủ 100 số (00–99) lúc sáng vào daily_predictions để:
  1. Biết chính xác số trúng trong Top 6 lúc sáng được bao nhiêu điểm, hạng mấy.
  2. Soi ngược toàn bộ 18–27 số thật sự ra hôm nay nằm ở các vùng điểm nào (>=80, 70-79, 60-69, <60).
  3. Đo hệ số Lift thực nghiệm từng tín hiệu (Lô rơi, Cặp lộn, Đầu/Đuôi câm, Z-Score, Chu kỳ, Markov, Gan sâu)
     để đề xuất tinh chỉnh trọng số & điểm xác suất.
"""

import collections
import datetime as dt
import json
import os
import re
import sqlite3
from typing import Dict, List, Optional, Tuple

from analytics_engine import (
    DEFAULT_REGION_WINDOWS,
    analyze_region,
    extract_tails_from_prizes,
    generate_vietlott_wheel,
)
from crawler import VN_TZ, vn_today
from schedule_config import (
    get_stations_for_date,
    get_vietlott_games_for_date,
    weekday_label_vn,
)

BUCKET_DEFS = [
    ("80+", "≥ 80đ (Nóng)", 80, 1000),
    ("70-79", "70–79đ (Khá)", 70, 79),
    ("60-69", "60–69đ (TB)", 60, 69),
    ("<60", "< 60đ (Thấp/Gan)", -100, 59),
]

SIGNAL_LABELS: Dict[str, str] = {
    "lo_roi": "Lô rơi (ĐB / đa nháy)",
    "cau_lon": "Cầu cặp lộn (AB–BA)",
    "cau_dbg1": "Cầu ghép ĐB–G1",
    "kep_giua": "Cầu kẹp giữa (4–6 số)",
    "tien_lui_db": "Tiến/Lùi ĐB (±1)",
    "roi_g8": "Rơi Giải Tám (G8)",
    "yest_mien": "Liên thông T-1 toàn miền",
    "nong_4_ky": "Nhịp nóng 4 kỳ (≥2 lần)",
    "kep_bang": "Kép bằng (00–99)",
    "bong_duong": "Bóng dương ĐB (+5)",
    "dau_cam": "Đầu câm bật lại",
    "duoi_cam": "Đuôi câm bật lại",
    "high_z": "Tần suất cao (Z ≥ +1.0)",
    "good_cycle": "Chu kỳ hồi quy đẹp",
    "high_markov": "Xích Markov mạnh",
    "gan_sau": "Cảnh báo Gan sâu",
}


def compute_auto_calibrate_bonuses(
    conn: sqlite3.Connection, region: str, min_periods: int = 15, days: int = 30
) -> Dict[str, float]:
    """
    Tự động hiệu chuẩn điểm cộng/trừ theo Lift thực nghiệm 30 ngày của từng miền.
    Chỉ kích hoạt khi có đủ >= min_periods lượt đài hậu kiểm để tránh nhiễu mẫu nhỏ.
    """
    cum = compute_cumulative_stats(conn, region, days=days)
    if cum.get("scoreAuditPeriods", 0) < min_periods:
        return {}
    bonuses: Dict[str, float] = {}
    for s in cum.get("signalStats") or []:
        sk = s.get("key")
        if not sk or sk == "gan_sau" or int(s.get("pool", 0)) < 20:
            continue
        lift = float(s.get("lift", 1.0))
        if lift >= 1.20:
            bonuses[sk] = 2.5
        elif lift >= 1.10:
            bonuses[sk] = 1.5
        elif 0.0 < lift <= 0.82:
            bonuses[sk] = -2.5
    return bonuses


def _bucket_key(score: int) -> str:
    if score >= 80:
        return "80+"
    if score >= 70:
        return "70-79"
    if score >= 60:
        return "60-69"
    return "<60"


def _load_draws_before(conn: sqlite3.Connection, region: str, before_iso: str) -> List[Dict]:
    cur = conn.execute(
        """
        SELECT draw_date, region, station, prizes_json, source
        FROM traditional_draws
        WHERE region = ? AND draw_date < ?
        ORDER BY draw_date ASC, rowid ASC
        """,
        (region, before_iso),
    )
    return [
        {
            "draw_date": d_iso,
            "region": reg,
            "station": st,
            "prizes": json.loads(p_json),
            "source": src,
        }
        for d_iso, reg, st, p_json, src in cur.fetchall()
    ]


def _build_vietlott_morning_snapshot(
    conn: sqlite3.Connection, game: str, target_date: dt.date, window_days: int
) -> Optional[Dict]:
    date_iso = target_date.isoformat()
    cutoff_iso = (target_date - dt.timedelta(days=max(30, window_days))).isoformat()
    rows = conn.execute(
        """
        SELECT draw_date, period_id, balls_json, jackpot_str
        FROM vietlott_draws
        WHERE game = ? AND draw_date < ? AND draw_date >= ?
        ORDER BY draw_date DESC, period_id DESC
        """,
        (game, date_iso, cutoff_iso),
    ).fetchall()
    if not rows:
        return None
    cnt: collections.Counter = collections.Counter()
    for _, _, b_json, _ in rows:
        for b in json.loads(b_json):
            cnt[b] += 1
    hot8 = [b for b, _ in cnt.most_common(8)]
    wheel8 = generate_vietlott_wheel(hot8, wheel_size=8)
    latest_jp = rows[0][3] or "Đang cập nhật"
    return {
        "date": target_date.strftime("%d/%m/%Y"),
        "iso": date_iso,
        "weekday": weekday_label_vn(target_date),
        "region": "vietlott",
        "station": game,
        "latestJackpot": latest_jp,
        "hotBalls": hot8,
        "wheel8Tickets": wheel8.get("tickets") or [],
        "savingsPct": wheel8.get("savingsPct", 85.7),
    }


def _upsert_pending_prediction(
    conn: sqlite3.Connection,
    pred_date: str,
    region: str,
    station: str,
    conf_score: int,
    rec_bet: int,
    payload: Dict,
    force: bool = False,
) -> None:
    now_iso = dt.datetime.now(dt.timezone.utc).isoformat()
    existing = conn.execute(
        "SELECT status FROM daily_predictions WHERE pred_date = ? AND region = ? AND station = ?",
        (pred_date, region, station),
    ).fetchone()
    if existing:
        if existing[0] == "GRADED" or not force:
            return
        conn.execute(
            """
            UPDATE daily_predictions
            SET confidence_score = ?, recommend_bet = ?, payload_json = ?, created_at = ?
            WHERE pred_date = ? AND region = ? AND station = ?
            """,
            (conf_score, rec_bet, json.dumps(payload, ensure_ascii=False), now_iso, pred_date, region, station),
        )
    else:
        conn.execute(
            """
            INSERT INTO daily_predictions
            (pred_date, region, station, confidence_score, recommend_bet, payload_json, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, 'PENDING', ?)
            """,
            (pred_date, region, station, conf_score, rec_bet, json.dumps(payload, ensure_ascii=False), now_iso),
        )


def _build_score_map_100(scored_2d: List[Dict]) -> Dict[str, List]:
    """Nén bảng điểm 100 số (00–99) dạng gọn: num -> [score, rank, sFreq, sCycle, sCond, sRecent, sig_csv]."""
    out: Dict[str, List] = {}
    for rank, x in enumerate(scored_2d, start=1):
        sigs = ",".join(x.get("signals") or [])
        out[x["num"]] = [
            int(x.get("score", 50)),
            rank,
            float(x.get("sFreq", 50.0)),
            float(x.get("sCycle", 50.0)),
            float(x.get("sCond", 50.0)),
            float(x.get("sRecent", 50.0)),
            sigs,
        ]
    return out


def generate_and_save_morning_predictions(
    conn: sqlite3.Connection,
    target_date: dt.date,
    region_windows: Optional[Dict[str, int]] = None,
    vietlott_days: int = 180,
    regions_filter: Optional[List[str]] = None,
    force: bool = False,
) -> Dict:
    """Chốt & lưu Snapshot nhận định buổi sáng theo đúng các đài mở thưởng ngày target_date."""
    windows = region_windows or dict(DEFAULT_REGION_WINDOWS)
    date_iso = target_date.isoformat()
    target_regs = set(regions_filter or ["mb", "mn", "mt", "vietlott"])
    result: Dict = {
        "date": target_date.strftime("%d/%m/%Y"),
        "iso": date_iso,
        "weekday": weekday_label_vn(target_date),
        "regions": {},
        "vietlott": {},
    }

    for reg in ("mb", "mn", "mt"):
        if reg not in target_regs:
            continue
        stations = get_stations_for_date(reg, target_date)
        draws = _load_draws_before(conn, reg, date_iso)
        if not draws:
            continue
        cal_map = compute_auto_calibrate_bonuses(conn, reg, min_periods=15, days=30)
        station_preds: List[Dict] = []
        for st in stations:
            existing = conn.execute(
                "SELECT status, payload_json FROM daily_predictions WHERE pred_date = ? AND region = ? AND station = ?",
                (date_iso, reg, st),
            ).fetchone()
            if existing and not force:
                ex_status, ex_json = existing
                ex_snap = json.loads(ex_json)
                # Nếu đang PENDING nhưng là bản cũ chưa có scoreMap100 thì tự nâng cấp bổ sung scoreMap100
                if ex_status == "GRADED" or ex_snap.get("scoreMap100"):
                    station_preds.append(ex_snap)
                    continue

            res = analyze_region(
                draws,
                reg,
                window_days=windows.get(reg, 180),
                station=st,
                include_backtest=False,
                target_date_iso=date_iso,
                auto_calibrate_map=cal_map,
            )
            conf = res.get("confidence") or {}
            sig = res.get("structuralSignals") or {}
            scored_all = res.get("top2D") or []
            top6_details = [
                {
                    "num": x["num"],
                    "score": int(x.get("score", 50)),
                    "rank": idx,
                    "signals": x.get("signals") or [],
                }
                for idx, x in enumerate(scored_all[:6], start=1)
            ]
            snap = {
                "date": target_date.strftime("%d/%m/%Y"),
                "iso": date_iso,
                "weekday": weekday_label_vn(target_date),
                "region": reg,
                "station": st,
                "confidence": {
                    "score": int(conf.get("score", 75)),
                    "tier": conf.get("tier", "ĐỦ CHUẨN VÀO KÈO"),
                    "recommendBet": bool(conf.get("recommendBet", True)),
                },
                "top2D": [x["num"] for x in scored_all[:6]],
                "top2DDetails": top6_details,
                "dauDuoiTop": [x["num"] for x in (res.get("dauDuoiTop") or [])[:4]],
                "top3D": [x["num"] for x in (res.get("top3D") or [])[:3]],
                "pairs": [p["pair"] for p in (res.get("daXienPairs") or res.get("daThangPairs") or [])[:2]],
                "muteHeads": sig.get("muteHeads") or [],
                "muteTails": sig.get("muteTails") or [],
                "scoreMap100": _build_score_map_100(scored_all),
            }
            _upsert_pending_prediction(
                conn,
                date_iso,
                reg,
                st,
                snap["confidence"]["score"],
                1 if snap["confidence"]["recommendBet"] else 0,
                snap,
                force=True,
            )
            station_preds.append(snap)
        result["regions"][reg] = station_preds

    if "vietlott" in target_regs:
        for game in get_vietlott_games_for_date(target_date):
            existing = conn.execute(
                "SELECT payload_json FROM daily_predictions WHERE pred_date = ? AND region = 'vietlott' AND station = ?",
                (date_iso, game),
            ).fetchone()
            if existing and not force:
                result["vietlott"][game] = json.loads(existing[0])
                continue
            v_snap = _build_vietlott_morning_snapshot(conn, game, target_date, vietlott_days)
            if v_snap:
                _upsert_pending_prediction(conn, date_iso, "vietlott", game, 80, 1, v_snap, force=force)
                result["vietlott"][game] = v_snap

    conn.commit()
    return result


def _parse_pair_numbers(pair_str: str) -> Tuple[str, str]:
    nums = re.findall(r"\d{2}", pair_str or "")
    if len(nums) >= 2:
        return nums[0], nums[1]
    return "", ""


def _build_score_audit(score_map: Dict[str, List], t2_cnt: collections.Counter) -> Optional[Dict]:
    """Hậu kiểm toàn bộ 100 số lúc sáng với tất cả các số thực tế đã ra trong kỳ."""
    if not score_map or len(score_map) < 50:
        return None

    buckets = {
        k: {"key": k, "label": lbl, "pool": 0, "hits": 0, "nhay": 0, "hitPct": 0.0}
        for k, lbl, _, _ in BUCKET_DEFS
    }
    sig_counts = {sk: {"pool": 0, "hits": 0} for sk in SIGNAL_LABELS}

    drawn_details = []
    all_scores = []
    actual_scores = []
    actual_ranks = []

    for num, meta in score_map.items():
        sc = int(meta[0])
        rk = int(meta[1])
        sigs = [s for s in str(meta[6]).split(",") if s] if len(meta) > 6 else []
        nhay = int(t2_cnt.get(num, 0))
        is_hit = nhay > 0

        all_scores.append(sc)
        bk = _bucket_key(sc)
        buckets[bk]["pool"] += 1
        if is_hit:
            buckets[bk]["hits"] += 1
            buckets[bk]["nhay"] += nhay
            actual_scores.append(sc)
            actual_ranks.append(rk)
            drawn_details.append({
                "num": num,
                "nhay": nhay,
                "score": sc,
                "rank": rk,
                "signals": sigs,
            })

        for sk in sigs:
            if sk in sig_counts:
                sig_counts[sk]["pool"] += 1
                if is_hit:
                    sig_counts[sk]["hits"] += 1

    for b in buckets.values():
        b["hitPct"] = round((b["hits"] / b["pool"]) * 100.0, 1) if b["pool"] > 0 else 0.0

    drawn_details.sort(key=lambda x: (x["score"], -x["rank"]), reverse=True)
    total_pool = max(1, len(score_map))
    unique_drawn = len(drawn_details)
    base_rate = unique_drawn / total_pool

    sig_lift = {}
    for sk, d in sig_counts.items():
        if d["pool"] > 0:
            pct = round(d["hits"] / d["pool"] * 100.0, 1)
            lift = round((d["hits"] / d["pool"]) / max(0.01, base_rate), 2)
        else:
            pct, lift = 0.0, 0.0
        sig_lift[sk] = {
            "label": SIGNAL_LABELS[sk],
            "pool": d["pool"],
            "hits": d["hits"],
            "hitPct": pct,
            "lift": lift,
        }

    return {
        "uniqueDrawn": unique_drawn,
        "baseRatePct": round(base_rate * 100.0, 1),
        "poolAvgScore": round(sum(all_scores) / total_pool, 1),
        "actualAvgScore": round(sum(actual_scores) / max(1, unique_drawn), 1),
        "actualAvgRank": round(sum(actual_ranks) / max(1, unique_drawn), 1),
        "buckets": [buckets[k] for k, _, _, _ in BUCKET_DEFS],
        "signalCounts": sig_counts,
        "signalLift": sig_lift,
        "drawnTop5": drawn_details[:5],
        "drawnLowest3": drawn_details[-3:][::-1] if len(drawn_details) >= 3 else drawn_details[::-1],
    }


def _grade_traditional_station(snap: Dict, prizes: Dict[str, List[str]]) -> Dict:
    t2, t3, _, db_val, dd_2d = extract_tails_from_prizes(prizes)
    t2_cnt = collections.Counter(t2)
    dd_set = set(dd_2d)
    t3_set = set(t3)

    score_map = snap.get("scoreMap100") or {}
    top2d = snap.get("top2D") or []
    hit_items = []
    miss_items = []
    for idx, n in enumerate(top2d, start=1):
        meta = score_map.get(n)
        sc = int(meta[0]) if meta else None
        rk = int(meta[1]) if meta else idx
        sigs = [s for s in str(meta[6]).split(",") if s] if (meta and len(meta) > 6) else []
        if t2_cnt[n] > 0:
            hit_items.append({"num": n, "nhay": t2_cnt[n], "score": sc, "rank": rk, "signals": sigs})
        else:
            miss_items.append({"num": n, "score": sc, "rank": rk})

    unique_hits = len(hit_items)
    total_nhay = sum(x["nhay"] for x in hit_items)
    hit_rate_pct = round((unique_hits / max(1, len(top2d))) * 100.0, 1)

    dd_top = snap.get("dauDuoiTop") or []
    dd_hits = [n for n in dd_top if n in dd_set]

    c3_top = snap.get("top3D") or []
    c3_hits = [n for n in c3_top if n in t3_set]

    pair_hits: List[str] = []
    for p_str in snap.get("pairs") or []:
        a, b = _parse_pair_numbers(p_str)
        if a and b and ((a != b and t2_cnt[a] > 0 and t2_cnt[b] > 0) or (a == b and t2_cnt[a] >= 2)):
            pair_hits.append(p_str)

    g8_or_g7 = ", ".join(prizes.get("G8") or prizes.get("G7") or [])
    score_audit = _build_score_audit(score_map, t2_cnt)

    return {
        "station": snap["station"],
        "confidence": snap.get("confidence") or {},
        "actualDB": db_val,
        "actualHead": g8_or_g7,
        "top2D": top2d,
        "hitItems": hit_items,
        "missItems": miss_items,
        "uniqueHits": unique_hits,
        "totalCount": len(top2d),
        "totalNhay": total_nhay,
        "hitRatePct": hit_rate_pct,
        "wonStation": total_nhay > 0,
        "ddTop": dd_top,
        "ddHits": dd_hits,
        "c3Top": c3_top,
        "c3Hits": c3_hits,
        "pairs": snap.get("pairs") or [],
        "pairHits": pair_hits,
        "scoreAudit": score_audit,
    }


def _grade_vietlott_game(snap: Dict, actual_balls: List[str], bonus_ball: str, jackpot_str: str) -> Dict:
    actual_set = set(actual_balls)
    hot = snap.get("hotBalls") or []
    hot_hits = [b for b in hot if b in actual_set]
    tickets = snap.get("wheel8Tickets") or []
    ticket_matches = []
    for idx, t in enumerate(tickets, start=1):
        m = [b for b in t if b in actual_set]
        ticket_matches.append({"index": idx, "balls": t, "matched": m, "count": len(m)})
    best_cnt = max((x["count"] for x in ticket_matches), default=0)
    win3_plus = [x for x in ticket_matches if x["count"] >= 3]
    return {
        "game": snap["station"],
        "actualBalls": actual_balls,
        "bonusBall": bonus_ball,
        "jackpot": jackpot_str,
        "hotBalls": hot,
        "hotHits": hot_hits,
        "hotMatchPct": round(len(hot_hits) / max(1, len(hot)) * 100.0, 1),
        "ticketCount": len(tickets),
        "bestTicketMatch": best_cnt,
        "win3PlusTickets": win3_plus,
    }


def _build_logic_advice(buckets_list: List[Dict], signal_stats: List[Dict], avg_rank: float, base_rate_pct: float) -> List[str]:
    advice: List[str] = []
    valid_b = [b for b in buckets_list if b["pool"] >= 5]
    if valid_b:
        best_b = max(valid_b, key=lambda x: x["hitPct"])
        advice.append(
            f"Vùng điểm nổ tốt nhất: {best_b['label']} đạt {best_b['hitPct']}% ({best_b['hits']}/{best_b['pool']} số, nền {base_rate_pct}%)."
        )
    if avg_rank > 0:
        if avg_rank <= 48.0:
            advice.append(f"Hạng TB các số đã nổ là #{avg_rank}/100 (< #50.5) — bộ chấm điểm đang xếp đúng chiều tăng xác suất.")
        elif avg_rank >= 53.0:
            advice.append(f"Hạng TB các số đã nổ là #{avg_rank}/100 (> #50.5) — kỳ gần đây biến động mạnh, nên giữ lọc Hội tụ cao hoặc Auto-Tune.")

    valid_s = [s for s in signal_stats if s["pool"] >= 10]
    if valid_s:
        top_s = max(valid_s, key=lambda x: x["lift"])
        if top_s["lift"] >= 1.15:
            if top_s["key"] == "gan_sau":
                advice.append(
                    f"Nhóm Gan sâu đang xả mạnh ({top_s['hitPct']}%, Lift {top_s['lift']}x trên {top_s['pool']} mẫu) — cân nhắc theo dõi điểm rơi gan."
                )
            else:
                advice.append(
                    f"Tín hiệu hiệu quả nhất: {top_s['label']} (nổ {top_s['hitPct']}%, Lift {top_s['lift']}x) — nên ưu tiên giữ/tăng trọng số."
                )
        low_s = min(valid_s, key=lambda x: x["lift"])
        if low_s["lift"] > 0 and low_s["lift"] <= 0.8:
            advice.append(
                f"Tín hiệu kém hiệu quả: {low_s['label']} (nổ {low_s['hitPct']}%, Lift {low_s['lift']}x) — tránh dồn vốn vào nhóm này."
            )
    return advice


def compute_cumulative_stats(conn: sqlite3.Connection, region: str, days: int = 30) -> Dict:
    """Tính tỉ lệ % trúng tích lũy + Hậu kiểm phân bổ điểm & Lift tín hiệu 30 ngày."""
    cutoff_iso = (vn_today() - dt.timedelta(days=days)).isoformat()
    rows = conn.execute(
        """
        SELECT pred_date, station, recommend_bet, grade_json
        FROM daily_predictions
        WHERE region = ? AND status = 'GRADED' AND pred_date >= ?
        ORDER BY pred_date ASC, station ASC
        """,
        (region, cutoff_iso),
    ).fetchall()

    total = len(rows)
    if total == 0:
        return {
            "days": days,
            "totalStations": 0,
            "wonStations": 0,
            "stationWinRatePct": 0.0,
            "avgHitRatePct": 0.0,
            "avgNhay": 0.0,
            "recTotal": 0,
            "recWon": 0,
            "recWinRatePct": 0.0,
            "perStation": {},
            "scoreAuditPeriods": 0,
            "baseRatePct": 0.0,
            "avgActualScore": 0.0,
            "avgActualRank": 0.0,
            "scoreBuckets": [],
            "signalStats": [],
            "logicAdvice": [],
        }

    won = 0
    sum_pct = 0.0
    sum_nhay = 0
    rec_total = 0
    rec_won = 0
    per_st: Dict[str, Dict] = {}

    agg_buckets = {k: {"key": k, "label": lbl, "pool": 0, "hits": 0, "nhay": 0} for k, lbl, _, _ in BUCKET_DEFS}
    agg_sigs = {sk: {"key": sk, "label": SIGNAL_LABELS[sk], "pool": 0, "hits": 0} for sk in SIGNAL_LABELS}
    audit_periods = 0
    sum_actual_score = 0.0
    sum_actual_rank = 0.0
    total_pool_all = 0
    total_hits_all = 0

    for _, st, rec_bet, g_json in rows:
        g = json.loads(g_json)
        is_won = bool(g.get("wonStation"))
        pct = float(g.get("hitRatePct", 0.0))
        nhay = int(g.get("totalNhay", 0))
        won += 1 if is_won else 0
        sum_pct += pct
        sum_nhay += nhay
        if rec_bet == 1:
            rec_total += 1
            rec_won += 1 if is_won else 0
        st_stat = per_st.setdefault(st, {"total": 0, "won": 0, "nhay": 0})
        st_stat["total"] += 1
        st_stat["won"] += 1 if is_won else 0
        st_stat["nhay"] += nhay

        sa = g.get("scoreAudit")
        if sa and sa.get("buckets"):
            audit_periods += 1
            sum_actual_score += float(sa.get("actualAvgScore", 0.0))
            sum_actual_rank += float(sa.get("actualAvgRank", 0.0))
            for b in sa["buckets"]:
                bk = b.get("key")
                if bk in agg_buckets:
                    agg_buckets[bk]["pool"] += int(b.get("pool", 0))
                    agg_buckets[bk]["hits"] += int(b.get("hits", 0))
                    agg_buckets[bk]["nhay"] += int(b.get("nhay", 0))
                    total_pool_all += int(b.get("pool", 0))
                    total_hits_all += int(b.get("hits", 0))
            for sk, sd in (sa.get("signalCounts") or {}).items():
                if sk in agg_sigs:
                    agg_sigs[sk]["pool"] += int(sd.get("pool", 0))
                    agg_sigs[sk]["hits"] += int(sd.get("hits", 0))

    for st, d in per_st.items():
        d["winRatePct"] = round(d["won"] / max(1, d["total"]) * 100.0, 1)

    base_rate = (total_hits_all / total_pool_all) if total_pool_all > 0 else 0.0
    base_rate_pct = round(base_rate * 100.0, 1)

    score_buckets_out = []
    for k, _, _, _ in BUCKET_DEFS:
        b = agg_buckets[k]
        hp = round((b["hits"] / b["pool"]) * 100.0, 1) if b["pool"] > 0 else 0.0
        lift = round((b["hits"] / b["pool"]) / max(0.01, base_rate), 2) if (b["pool"] > 0 and base_rate > 0) else 0.0
        score_buckets_out.append({**b, "hitPct": hp, "lift": lift})

    signal_stats_out = []
    for sk in SIGNAL_LABELS:
        s = agg_sigs[sk]
        hp = round((s["hits"] / s["pool"]) * 100.0, 1) if s["pool"] > 0 else 0.0
        lift = round((s["hits"] / s["pool"]) / max(0.01, base_rate), 2) if (s["pool"] > 0 and base_rate > 0) else 0.0
        signal_stats_out.append({**s, "hitPct": hp, "lift": lift})
    signal_stats_out.sort(key=lambda x: (x["lift"], x["hits"]), reverse=True)

    avg_actual_score = round(sum_actual_score / audit_periods, 1) if audit_periods > 0 else 0.0
    avg_actual_rank = round(sum_actual_rank / audit_periods, 1) if audit_periods > 0 else 0.0
    advice = _build_logic_advice(score_buckets_out, signal_stats_out, avg_actual_rank, base_rate_pct) if audit_periods > 0 else []

    return {
        "days": days,
        "totalStations": total,
        "wonStations": won,
        "stationWinRatePct": round(won / total * 100.0, 1),
        "avgHitRatePct": round(sum_pct / total, 1),
        "avgNhay": round(sum_nhay / total, 2),
        "recTotal": rec_total,
        "recWon": rec_won,
        "recWinRatePct": round(rec_won / max(1, rec_total) * 100.0, 1),
        "perStation": per_st,
        "scoreAuditPeriods": audit_periods,
        "baseRatePct": base_rate_pct,
        "avgActualScore": avg_actual_score,
        "avgActualRank": avg_actual_rank,
        "scoreBuckets": score_buckets_out,
        "signalStats": signal_stats_out,
        "logicAdvice": advice,
    }


def grade_predictions_for_date(
    conn: sqlite3.Connection,
    target_date: dt.date,
    regions: List[str],
    region_windows: Optional[Dict[str, int]] = None,
    vietlott_days: int = 180,
) -> Dict:
    """Đối soát kết quả xổ số thật của ngày target_date với Snapshot dự đoán buổi sáng."""
    date_iso = target_date.isoformat()
    now_iso = dt.datetime.now(dt.timezone.utc).isoformat()

    generate_and_save_morning_predictions(
        conn,
        target_date,
        region_windows=region_windows,
        vietlott_days=vietlott_days,
        regions_filter=regions,
        force=False,
    )

    out: Dict = {
        "date": target_date.strftime("%d/%m/%Y"),
        "iso": date_iso,
        "weekday": weekday_label_vn(target_date),
        "regions": {},
        "vietlott": {},
        "cumulative": {},
    }

    for reg in ("mb", "mn", "mt"):
        if reg not in regions:
            continue
        actual_rows = conn.execute(
            "SELECT station, prizes_json FROM traditional_draws WHERE draw_date = ? AND region = ?",
            (date_iso, reg),
        ).fetchall()
        actual_by_st = {st: json.loads(p_json) for st, p_json in actual_rows}
        pred_rows = conn.execute(
            "SELECT station, payload_json FROM daily_predictions WHERE pred_date = ? AND region = ? ORDER BY rowid ASC",
            (date_iso, reg),
        ).fetchall()

        graded_list: List[Dict] = []
        for st, p_json in pred_rows:
            snap = json.loads(p_json)
            prizes = actual_by_st.get(st)
            if not prizes:
                graded_list.append({"station": st, "pendingResult": True, "confidence": snap.get("confidence") or {}})
                continue
            grade = _grade_traditional_station(snap, prizes)
            conn.execute(
                """
                UPDATE daily_predictions
                SET status = 'GRADED', grade_json = ?, graded_at = ?
                WHERE pred_date = ? AND region = ? AND station = ?
                """,
                (json.dumps(grade, ensure_ascii=False), now_iso, date_iso, reg, st),
            )
            graded_list.append(grade)
        conn.commit()
        out["regions"][reg] = graded_list
        out["cumulative"][reg] = compute_cumulative_stats(conn, reg, days=30)

    if "vietlott" in regions:
        for game in get_vietlott_games_for_date(target_date):
            pred_row = conn.execute(
                "SELECT payload_json FROM daily_predictions WHERE pred_date = ? AND region = 'vietlott' AND station = ?",
                (date_iso, game),
            ).fetchone()
            act_row = conn.execute(
                "SELECT balls_json, bonus_ball, jackpot_str FROM vietlott_draws WHERE draw_date = ? AND game = ? ORDER BY period_id DESC LIMIT 1",
                (date_iso, game),
            ).fetchone()
            if not pred_row or not act_row:
                continue
            snap = json.loads(pred_row[0])
            grade = _grade_vietlott_game(snap, json.loads(act_row[0]), act_row[1] or "", act_row[2] or "")
            conn.execute(
                """
                UPDATE daily_predictions
                SET status = 'GRADED', grade_json = ?, graded_at = ?
                WHERE pred_date = ? AND region = 'vietlott' AND station = ?
                """,
                (json.dumps(grade, ensure_ascii=False), now_iso, date_iso, game),
            )
            out["vietlott"][game] = grade
        conn.commit()

    return out


def export_predictions_history(conn: sqlite3.Connection, out_path: str, limit_days: int = 60) -> int:
    cutoff_iso = (vn_today() - dt.timedelta(days=limit_days)).isoformat()
    rows = conn.execute(
        """
        SELECT pred_date, region, station, confidence_score, recommend_bet, payload_json, status, grade_json
        FROM daily_predictions
        WHERE pred_date >= ?
        ORDER BY pred_date DESC, region ASC, station ASC
        """,
        (cutoff_iso,),
    ).fetchall()
    items = []
    for d_iso, reg, st, conf, rec, p_json, status, g_json in rows:
        pred_obj = json.loads(p_json)
        pred_compact = {k: v for k, v in pred_obj.items() if k != "scoreMap100"}
        grade_compact = None
        if g_json:
            g_obj = json.loads(g_json)
            if isinstance(g_obj.get("scoreAudit"), dict):
                sa = g_obj["scoreAudit"]
                g_obj["scoreAudit"] = {
                    "uniqueDrawn": sa.get("uniqueDrawn"),
                    "baseRatePct": sa.get("baseRatePct"),
                    "actualAvgScore": sa.get("actualAvgScore"),
                    "actualAvgRank": sa.get("actualAvgRank"),
                    "buckets": sa.get("buckets"),
                }
            grade_compact = g_obj
        items.append({
            "date": d_iso,
            "region": reg,
            "station": st,
            "confidenceScore": conf,
            "recommendBet": bool(rec),
            "prediction": pred_compact,
            "status": status,
            "grade": grade_compact,
        })
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "version": "4.3",
                "generatedAt": dt.datetime.now(VN_TZ).strftime("%Y-%m-%d %H:%M:%S"),
                "cumulative": {reg: compute_cumulative_stats(conn, reg, days=30) for reg in ("mb", "mn", "mt")},
                "records": items,
            },
            f,
            ensure_ascii=False,
            separators=(",", ":"),
        )
    return len(items)
