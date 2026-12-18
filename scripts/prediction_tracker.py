#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TUẤN AI — Quản lý Snapshot Nhận Định Sáng & Đối Soát Tỉ Lệ Trúng Sau Xổ.
- Đảm bảo 0% rò rỉ tương lai: nhận định ngày D chỉ sử dụng kết quả có draw_date < D.
- Lưu cứng dự đoán buổi sáng vào bảng daily_predictions để đối soát 1-1 sau giờ quay.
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
        station_preds: List[Dict] = []
        for st in stations:
            existing = conn.execute(
                "SELECT payload_json FROM daily_predictions WHERE pred_date = ? AND region = ? AND station = ?",
                (date_iso, reg, st),
            ).fetchone()
            if existing and not force:
                station_preds.append(json.loads(existing[0]))
                continue

            res = analyze_region(draws, reg, window_days=windows.get(reg, 180), station=st)
            conf = res.get("confidence") or {}
            sig = res.get("structuralSignals") or {}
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
                "top2D": [x["num"] for x in (res.get("top2D") or [])[:6]],
                "dauDuoiTop": [x["num"] for x in (res.get("dauDuoiTop") or [])[:4]],
                "top3D": [x["num"] for x in (res.get("top3D") or [])[:3]],
                "pairs": [p["pair"] for p in (res.get("daXienPairs") or res.get("daThangPairs") or [])[:2]],
                "muteHeads": sig.get("muteHeads") or [],
                "muteTails": sig.get("muteTails") or [],
            }
            _upsert_pending_prediction(
                conn,
                date_iso,
                reg,
                st,
                snap["confidence"]["score"],
                1 if snap["confidence"]["recommendBet"] else 0,
                snap,
                force=force,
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


def _grade_traditional_station(snap: Dict, prizes: Dict[str, List[str]]) -> Dict:
    t2, t3, _, db_val, dd_2d = extract_tails_from_prizes(prizes)
    t2_cnt = collections.Counter(t2)
    dd_set = set(dd_2d)
    t3_set = set(t3)

    top2d = snap.get("top2D") or []
    hit_items = [{"num": n, "nhay": t2_cnt[n]} for n in top2d if t2_cnt[n] > 0]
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
    return {
        "station": snap["station"],
        "confidence": snap.get("confidence") or {},
        "actualDB": db_val,
        "actualHead": g8_or_g7,
        "top2D": top2d,
        "hitItems": hit_items,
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


def compute_cumulative_stats(conn: sqlite3.Connection, region: str, days: int = 30) -> Dict:
    """Tính tỉ lệ % trúng tích lũy theo từng miền & từng đài từ bảng daily_predictions đã chấm."""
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
        }

    won = 0
    sum_pct = 0.0
    sum_nhay = 0
    rec_total = 0
    rec_won = 0
    per_st: Dict[str, Dict] = {}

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

    for st, d in per_st.items():
        d["winRatePct"] = round(d["won"] / max(1, d["total"]) * 100.0, 1)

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

    # Đảm bảo đã có Snapshot pre-draw (chỉ dùng dữ liệu < date_iso) nếu hôm đó mới khởi chạy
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
        items.append({
            "date": d_iso,
            "region": reg,
            "station": st,
            "confidenceScore": conf,
            "recommendBet": bool(rec),
            "prediction": json.loads(p_json),
            "status": status,
            "grade": json.loads(g_json) if g_json else None,
        })
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "generatedAt": dt.datetime.now(dt.timezone(dt.timedelta(hours=7))).strftime("%Y-%m-%d %H:%M:%S"),
                "cumulative": {reg: compute_cumulative_stats(conn, reg, days=30) for reg in ("mb", "mn", "mt")},
                "records": items,
            },
            f,
            ensure_ascii=False,
            separators=(",", ":"),
        )
    return len(items)
