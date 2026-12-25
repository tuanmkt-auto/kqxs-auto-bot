#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ANT ANALYTICS — Trình điều phối Pipeline v4.1 (Crawler -> SQLite -> Analytics -> Wheeling -> JSON & CSV)
Nạp sẵn dữ liệu thật từ Minh Ngọc, Xoso.com.vn & Xosodaiphat.com mà không ghi đè dữ liệu cào mới.
"""

import argparse
import collections
from contextlib import closing
import csv
import datetime as dt
import json
import os
import sqlite3
from typing import Dict, List

from analytics_engine import (
    DEFAULT_REGION_WINDOWS,
    analyze_region,
    calc_ac_value,
    generate_vietlott_wheel,
)
from crawler import (
    VN_TZ,
    init_db,
    prune_invalid_weekday_rows,
    sync_missing_days,
    vn_today,
    wait_for_region_results,
)
from prediction_tracker import (
    compute_auto_calibrate_bonuses,
    export_predictions_history,
    generate_and_save_morning_predictions,
    grade_predictions_for_date,
)
from real_3months_data import MB_RAW, MEGA645_RAW, MN_RAW, MT_RAW, POWER655_RAW

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, "data", "lottery_history.db")
JSON_OUT_PATH = os.path.join(BASE_DIR, "data", "latest_analytics.json")
CSV_OUT_PATH = os.path.join(BASE_DIR, "data", "ket_qua_tong_hop_2026.csv")
MORNING_OUT_PATH = os.path.join(BASE_DIR, "data", "morning_briefing.json")
POST_DRAW_OUT_PATH = os.path.join(BASE_DIR, "data", "post_draw_report.json")
PRED_HISTORY_OUT_PATH = os.path.join(BASE_DIR, "data", "predictions_history.json")

XOSODAIPHAT_MN_DATES = {"30/11/2026", "01/12/2026", "02/12/2026", "03/12/2026"}


def dmy_to_iso(dmy: str) -> str:
    d, m, y = dmy.strip().split("/")
    return f"{y}-{m.zfill(2)}-{d.zfill(2)}"


def parse_mb_pipe(pipe_str: str) -> Dict[str, List[str]]:
    parts = [p.strip().split() for p in pipe_str.split("|")]
    keys = ["DB", "G1", "G2", "G3", "G4", "G5", "G6", "G7"]
    return {keys[i]: parts[i] for i in range(min(len(keys), len(parts)))}


def parse_mn_mt_pipe(pipe_str: str) -> Dict[str, List[str]]:
    parts = [p.strip().split() for p in pipe_str.split("|")]
    keys = ["G8", "G7", "G6", "G5", "G4", "G3", "G2", "G1", "DB"]
    return {keys[i]: parts[i] for i in range(min(len(keys), len(parts)))}


def seed_real_data(conn: sqlite3.Connection) -> None:
    """Nạp dữ liệu gốc vào SQLite bằng INSERT OR IGNORE (không ghi đè bản ghi đã cập nhật từ mạng)."""
    now_iso = dt.datetime.now(dt.timezone.utc).isoformat()
    for dmy, pipe_s in MB_RAW:
        conn.execute(
            """
            INSERT OR IGNORE INTO traditional_draws
            (draw_date, region, station, prizes_json, source, updated_at)
            VALUES (?, 'mb', 'Miền Bắc', ?, 'minhngoc.net.vn', ?)
            """,
            (dmy_to_iso(dmy), json.dumps(parse_mb_pipe(pipe_s), ensure_ascii=False), now_iso),
        )

    for dmy, st, pipe_s in MN_RAW:
        src = "xosodaiphat.com" if dmy in XOSODAIPHAT_MN_DATES else "minhngoc.net.vn"
        conn.execute(
            """
            INSERT OR IGNORE INTO traditional_draws
            (draw_date, region, station, prizes_json, source, updated_at)
            VALUES (?, 'mn', ?, ?, ?, ?)
            """,
            (dmy_to_iso(dmy), st, json.dumps(parse_mn_mt_pipe(pipe_s), ensure_ascii=False), src, now_iso),
        )

    for dmy, st, pipe_s in MT_RAW:
        conn.execute(
            """
            INSERT OR IGNORE INTO traditional_draws
            (draw_date, region, station, prizes_json, source, updated_at)
            VALUES (?, 'mt', ?, ?, 'minhngoc.net.vn', ?)
            """,
            (dmy_to_iso(dmy), st, json.dumps(parse_mn_mt_pipe(pipe_s), ensure_ascii=False), now_iso),
        )

    for dmy, pid, balls, jp in MEGA645_RAW:
        conn.execute(
            """
            INSERT OR IGNORE INTO vietlott_draws
            (draw_date, game, period_id, balls_json, bonus_ball, jackpot_str, updated_at)
            VALUES (?, 'mega645', ?, ?, '', ?, ?)
            """,
            (dmy_to_iso(dmy), pid, json.dumps(balls), jp, now_iso),
        )

    for dmy, pid, balls, bonus, jp in POWER655_RAW:
        conn.execute(
            """
            INSERT OR IGNORE INTO vietlott_draws
            (draw_date, game, period_id, balls_json, bonus_ball, jackpot_str, updated_at)
            VALUES (?, 'power655', ?, ?, ?, ?, ?)
            """,
            (dmy_to_iso(dmy), pid, json.dumps(balls), bonus, jp, now_iso),
        )

    conn.commit()


def load_draws_by_region(conn: sqlite3.Connection, region: str) -> List[Dict]:
    cur = conn.execute(
        """
        SELECT draw_date, region, station, prizes_json, source
        FROM traditional_draws
        WHERE region = ?
        ORDER BY draw_date ASC, rowid ASC
        """,
        (region,),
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


def export_csv(conn: sqlite3.Connection, csv_path: str) -> int:
    cur = conn.execute(
        """
        SELECT draw_date, region, station, prizes_json, source
        FROM traditional_draws
        ORDER BY draw_date DESC, region ASC, rowid ASC
        """
    )
    rows = cur.fetchall()
    os.makedirs(os.path.dirname(csv_path), exist_ok=True)
    with open(csv_path, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["Ngay_Quay", "Mien", "Dai", "Giai_DB", "Dau_G7_G8", "Tat_Ca_2_So_Cuoi", "Nguon"])
        for d_iso, reg, st, p_json, src in rows:
            pr = json.loads(p_json)
            db_v = (pr.get("DB") or [""])[0]
            dau_v = " ".join(pr.get("G8") or pr.get("G7") or [])
            tails = [n[-2:] for nums in pr.values() for n in nums if len(n) >= 2]
            writer.writerow([d_iso, reg.upper(), st, db_v, dau_v, " ".join(tails), src])
    return len(rows)


def export_compact_draws(conn: sqlite3.Connection) -> Dict[str, List[Dict]]:
    out: Dict[str, List[Dict]] = {"mb": [], "mn": [], "mt": []}
    for reg in ("mb", "mn", "mt"):
        cur = conn.execute(
            "SELECT draw_date, station, prizes_json, source FROM traditional_draws WHERE region = ? ORDER BY draw_date ASC, rowid ASC",
            (reg,),
        )
        for d_iso, st, p_json, src in cur.fetchall():
            pr = json.loads(p_json)
            t2, t3, t4 = [], [], []
            for nums in pr.values():
                for n in nums:
                    if len(n) >= 2:
                        t2.append(n[-2:])
                    if len(n) >= 3:
                        t3.append(n[-3:])
                    if len(n) >= 4:
                        t4.append(n[-4:])
            out[reg].append({
                "iso": d_iso,
                "dmy": dt.date.fromisoformat(d_iso).strftime("%d/%m/%Y"),
                "st": st,
                "db": (pr.get("DB") or [""])[0],
                "g1": (pr.get("G1") or [""])[0],
                "dau": " ".join(pr.get("G8") or pr.get("G7") or []),
                "t2": t2,
                "t3": t3,
                "t4": t4,
                "src": src,
            })
    return out


def analyze_vietlott(conn: sqlite3.Connection, window_days: int = 180) -> Dict:
    out = {}
    for game, max_ball in (("mega645", 45), ("power655", 55)):
        max_row = conn.execute(
            "SELECT MAX(draw_date) FROM vietlott_draws WHERE game = ?", (game,)
        ).fetchone()
        latest_iso = max_row[0] if max_row and max_row[0] else None
        if latest_iso:
            latest_dt = dt.date.fromisoformat(latest_iso)
            cutoff_iso = (latest_dt - dt.timedelta(days=max(7, window_days) - 1)).isoformat()
            cur = conn.execute(
                """
                SELECT draw_date, period_id, balls_json, bonus_ball, jackpot_str
                FROM vietlott_draws
                WHERE game = ? AND draw_date >= ?
                ORDER BY draw_date DESC
                """,
                (game, cutoff_iso),
            )
        else:
            cur = conn.execute(
                "SELECT draw_date, period_id, balls_json, bonus_ball, jackpot_str FROM vietlott_draws WHERE game = ? ORDER BY draw_date DESC",
                (game,),
            )
        rows = cur.fetchall()
        cnt = collections.Counter()
        history = []
        ac_vals = []
        sums = []
        for d_iso, pid, b_json, bonus, jp in rows:
            balls = json.loads(b_json)
            nums = [int(b) for b in balls]
            ac = calc_ac_value(nums)
            s_val = sum(nums)
            evens = sum(1 for x in nums if x % 2 == 0)
            ac_vals.append(ac)
            sums.append(s_val)
            for b in balls:
                cnt[b] += 1
            history.append(
                {
                    "date": dt.date.fromisoformat(d_iso).strftime("%d/%m/%Y"),
                    "iso": d_iso,
                    "period": pid,
                    "balls": balls,
                    "bonus": bonus,
                    "jackpot": jp,
                    "sum": s_val,
                    "ac": ac,
                    "evenOdd": f"{evens}C-{6 - evens}L",
                }
            )
        hot = [b for b, _ in cnt.most_common(15)]
        all_balls = [f"{i:02d}" for i in range(1, max_ball + 1)]
        cold = [b for b in sorted(all_balls, key=lambda x: (cnt[x], int(x)))[:10]]
        ball_freq = {b: cnt[b] for b in all_balls}
        out[game] = {
            "windowDays": window_days,
            "periodsAnalyzed": len(history),
            "avgSum": round(sum(sums) / max(1, len(sums)), 1),
            "avgAC": round(sum(ac_vals) / max(1, len(ac_vals)), 2),
            "hotBalls": hot,
            "coldBalls": cold,
            "ballFreq": ball_freq,
            "wheel8": generate_vietlott_wheel(hot[:8], wheel_size=8),
            "wheel10": generate_vietlott_wheel(hot[:10], wheel_size=10),
            "history": history,
        }
    return out


def main() -> None:
    parser = argparse.ArgumentParser(description="TUẤN AI v4.2 Multi-Horizon Real Data & Grading Pipeline")
    parser.add_argument("--mb-days", type=int, default=DEFAULT_REGION_WINDOWS["mb"], help="Khung ngày Miền Bắc (mặc định 90)")
    parser.add_argument("--mn-days", type=int, default=DEFAULT_REGION_WINDOWS["mn"], help="Khung ngày Miền Nam (mặc định 180)")
    parser.add_argument("--mt-days", type=int, default=DEFAULT_REGION_WINDOWS["mt"], help="Khung ngày Miền Trung (mặc định 180)")
    parser.add_argument("--vietlott-days", type=int, default=DEFAULT_REGION_WINDOWS["vietlott"], help="Khung ngày Vietlott (mặc định 180)")
    parser.add_argument("--backfill-days", type=int, default=0, help="Số ngày quét bù khi chạy crawler (0 = dùng max các khung ngày)")
    parser.add_argument("--offline-only", action="store_true", help="Chỉ chạy phân tích từ dữ liệu trong DB")
    parser.add_argument(
        "--mode",
        choices=["full", "morning", "post_draw"],
        default="full",
        help="Chế độ chạy: morning (nhận định sáng), post_draw (chờ KQ & đối soát +5p), full (mặc định)",
    )
    parser.add_argument(
        "--regions",
        default="mb,mn,mt,vietlott",
        help="Danh sách miền xử lý, cách nhau bằng dấu phẩy (ví dụ: mn hoặc mt hoặc mb,vietlott)",
    )
    parser.add_argument(
        "--wait-seconds",
        type=int,
        default=660,
        help="Thời gian chờ tối đa (giây) cho Smart Polling ở chế độ post_draw (mặc định 660s)",
    )
    parser.add_argument(
        "--target-date",
        default="",
        help="Ngày mục tiêu YYYY-MM-DD (để trống = ngày hôm nay theo giờ VN)",
    )
    args = parser.parse_args()

    with closing(init_db(DB_PATH)) as conn:
        run_pipeline(conn, args)


def run_pipeline(conn: sqlite3.Connection, args: argparse.Namespace) -> None:
    target_date = dt.date.fromisoformat(args.target_date) if args.target_date else vn_today()
    target_regions = [r.strip().lower() for r in args.regions.split(",") if r.strip()]
    region_windows = {"mb": args.mb_days, "mn": args.mn_days, "mt": args.mt_days}

    conn.execute("DELETE FROM traditional_draws WHERE source LIKE '%seed%'")
    conn.commit()

    existing_cnt = conn.execute("SELECT COUNT(*) FROM traditional_draws").fetchone()[0]
    if existing_cnt < 50:
        seed_real_data(conn)
    pruned = prune_invalid_weekday_rows(conn)
    if pruned:
        print(f"[CLEAN] Đã dọn {pruned} bản ghi sai lịch đài theo thứ trong tuần.")

    if not args.offline_only:
        if args.mode == "post_draw":
            wait_for_region_results(
                conn,
                target_date,
                target_regions,
                max_wait_sec=max(0, args.wait_seconds),
                poll_interval_sec=35,
            )
            added = sync_missing_days(conn, lookback_days=7)
        else:
            if args.backfill_days > 0:
                max_lb = args.backfill_days
            elif existing_cnt >= 500:
                max_lb = 7
            else:
                max_lb = max(args.mb_days, args.mn_days, args.mt_days)
            added = sync_missing_days(conn, lookback_days=max_lb)
        print(f"[INFO] Đã đồng bộ thêm {added} bản ghi mới từ mạng (lookback={max_lb if args.mode != 'post_draw' else 7} ngày).")

    if args.mode == "morning":
        morning_data = generate_and_save_morning_predictions(
            conn,
            target_date,
            region_windows=region_windows,
            vietlott_days=args.vietlott_days,
            regions_filter=target_regions,
            force=False,
        )
        os.makedirs(os.path.dirname(MORNING_OUT_PATH), exist_ok=True)
        with open(MORNING_OUT_PATH, "w", encoding="utf-8") as f:
            json.dump(morning_data, f, ensure_ascii=False, separators=(",", ":"))
        print(f"[OK] Đã chốt Snapshot nhận định sáng {target_date.strftime('%d/%m/%Y')}: {MORNING_OUT_PATH}")
    elif args.mode == "post_draw":
        grade_data = grade_predictions_for_date(
            conn,
            target_date,
            regions=target_regions,
            region_windows=region_windows,
            vietlott_days=args.vietlott_days,
        )
        os.makedirs(os.path.dirname(POST_DRAW_OUT_PATH), exist_ok=True)
        with open(POST_DRAW_OUT_PATH, "w", encoding="utf-8") as f:
            json.dump(grade_data, f, ensure_ascii=False, separators=(",", ":"))
        print(f"[OK] Đã chấm điểm đối soát sau xổ {target_date.strftime('%d/%m/%Y')}: {POST_DRAW_OUT_PATH}")

    pred_cnt = export_predictions_history(conn, PRED_HISTORY_OUT_PATH, limit_days=60)
    print(f"[OK] Đã xuất {pred_cnt} bản ghi lịch sử đối soát: {PRED_HISTORY_OUT_PATH}")

    csv_count = export_csv(conn, CSV_OUT_PATH)
    print(f"[OK] Đã xuất {csv_count} bảng kết quả thật ra CSV: {CSV_OUT_PATH}")

    payload = {
        "version": "4.2",
        "generatedAt": dt.datetime.now(VN_TZ).strftime("%Y-%m-%d %H:%M:%S"),
        "regionWindows": region_windows,
        "vietlottWindowDays": args.vietlott_days,
        "totalDrawTables": csv_count,
        "sources": ["minhngoc.net.vn", "xoso.com.vn", "xosodaiphat.com"],
        "regions": {},
        "vietlott": analyze_vietlott(conn, window_days=args.vietlott_days),
        "rawDraws": export_compact_draws(conn),
    }
    for reg in ("mb", "mn", "mt"):
        draws = load_draws_by_region(conn, reg)
        cal_map = compute_auto_calibrate_bonuses(conn, reg, min_periods=15, days=30)
        payload["regions"][reg] = analyze_region(
            draws, reg, window_days=region_windows[reg], auto_calibrate_map=cal_map
        )

    os.makedirs(os.path.dirname(JSON_OUT_PATH), exist_ok=True)
    with open(JSON_OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
    print(f"[OK] Đã xuất JSON phân tích v4.2 (minified): {JSON_OUT_PATH}")


if __name__ == "__main__":
    main()
