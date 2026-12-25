#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ANT ANALYTICS — Bộ thu thập dữ liệu Xổ số 3 Miền & Vietlott (v4.1 Optimized)
Nguồn chính: https://www.minhngoc.net.vn
Nguồn dự phòng: https://xoso.com.vn & https://xosodaiphat.com
Lưu trữ: SQLite (data/lottery_history.db) có đánh chỉ mục, chuẩn hóa tên đài & kiểm tra đủ số đài theo ngày.
"""

import datetime as dt
import json
import os
import re
import sqlite3
import time
from typing import Dict, List, Optional, Tuple

from schedule_config import (
    get_stations_for_date,
    get_vietlott_games_for_date,
    is_valid_station_for_date,
)

try:
    import requests
    from bs4 import BeautifulSoup, FeatureNotFound
except ImportError:
    requests = None
    BeautifulSoup = None
    FeatureNotFound = Exception

VN_TZ = dt.timezone(dt.timedelta(hours=7))


def vn_now() -> dt.datetime:
    return dt.datetime.now(VN_TZ)


def vn_today() -> dt.date:
    return vn_now().date()


def is_region_drawn_today(region: str, now_vn: Optional[dt.datetime] = None) -> bool:
    """Kiểm tra miền đã tới khung giờ mở thưởng hôm nay theo giờ Việt Nam (UTC+7) chưa."""
    now = now_vn or vn_now()
    hm = (now.hour, now.minute)
    if region == "mn":
        return hm >= (16, 30)
    if region == "mt":
        return hm >= (17, 30)
    if region == "mb":
        return hm >= (18, 25)
    return True


def _html_matches_date(html: str, date_iso: str) -> bool:
    """Xác thực trang HTML thực sự chứa đúng ngày quay (tránh lưu nhầm KQ hôm qua khi hôm nay chưa quay)."""
    if not html:
        return False
    d = dt.date.fromisoformat(date_iso)
    candidates = {
        d.strftime("%d/%m/%Y"),
        d.strftime("%d-%m-%Y"),
        f"{d.day}/{d.month}/{d.year}",
        f"{d.day}-{d.month}-{d.year}",
    }
    return any(tok in html for tok in candidates)


HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "vi-VN,vi;q=0.9,en-US;q=0.8",
}

PRIZE_MAP_VN = {
    "giải đb": "DB",
    "giải đặc biệt": "DB",
    "đb": "DB",
    "giải nhất": "G1",
    "1": "G1",
    "giải nhì": "G2",
    "2": "G2",
    "giải ba": "G3",
    "3": "G3",
    "giải tư": "G4",
    "4": "G4",
    "giải năm": "G5",
    "5": "G5",
    "giải sáu": "G6",
    "6": "G6",
    "giải bảy": "G7",
    "7": "G7",
    "giải tám": "G8",
    "8": "G8",
}

STATION_NORMALIZE_MAP = {
    "thừa t. huế": "Huế",
    "thừa thiên huế": "Huế",
    "tt huế": "Huế",
    "tp hồ chí minh": "TP. HCM",
    "tp. hồ chí minh": "TP. HCM",
    "tp.hcm": "TP. HCM",
    "hồ chí minh": "TP. HCM",
    "lâm đồng": "Đà Lạt",
    "đà lạt - lâm đồng": "Đà Lạt",
    "bà rịa - vũng tàu": "Vũng Tàu",
    "br - vt": "Vũng Tàu",
    "đắc lắc": "Đắk Lắk",
    "đắc nông": "Đắk Nông",
}

_SESSION = None


def _get_session():
    global _SESSION
    if requests is None:
        return None
    if _SESSION is None:
        _SESSION = requests.Session()
        _SESSION.headers.update(HEADERS)
    return _SESSION


def make_soup(html: str):
    """Khởi tạo BeautifulSoup an toàn: ưu tiên lxml tốc độ cao, tự hạ về html.parser nếu thiếu lxml."""
    if BeautifulSoup is None or not html:
        return None
    try:
        return BeautifulSoup(html, "lxml")
    except FeatureNotFound:
        return BeautifulSoup(html, "html.parser")


def normalize_station_name(name: str) -> str:
    cleaned = re.sub(r"\s+", " ", (name or "").strip())
    low = cleaned.lower()
    return STATION_NORMALIZE_MAP.get(low, cleaned)


def init_db(db_path: str) -> sqlite3.Connection:
    os.makedirs(os.path.dirname(db_path), exist_ok=True)
    conn = sqlite3.connect(db_path)
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS traditional_draws (
            draw_date TEXT NOT NULL,
            region TEXT NOT NULL,
            station TEXT NOT NULL,
            prizes_json TEXT NOT NULL,
            source TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            PRIMARY KEY (draw_date, region, station)
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS vietlott_draws (
            draw_date TEXT NOT NULL,
            game TEXT NOT NULL,
            period_id TEXT NOT NULL,
            balls_json TEXT NOT NULL,
            bonus_ball TEXT,
            jackpot_str TEXT,
            updated_at TEXT NOT NULL,
            PRIMARY KEY (game, period_id)
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS daily_predictions (
            pred_date TEXT NOT NULL,
            region TEXT NOT NULL,
            station TEXT NOT NULL,
            confidence_score INTEGER,
            recommend_bet INTEGER,
            payload_json TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'PENDING',
            grade_json TEXT,
            created_at TEXT NOT NULL,
            graded_at TEXT,
            PRIMARY KEY (pred_date, region, station)
        )
        """
    )
    conn.execute("CREATE INDEX IF NOT EXISTS idx_trad_region_date ON traditional_draws(region, draw_date)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_trad_station ON traditional_draws(region, station, draw_date)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_vietlott_game_date ON vietlott_draws(game, draw_date)")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_pred_date_reg ON daily_predictions(pred_date, region)")
    conn.commit()
    return conn


def extract_numbers(text: str, min_len: int = 2, max_len: int = 6) -> List[str]:
    pattern = rf"\b\d{{{min_len},{max_len}}}\b"
    return re.findall(pattern, text or "")


def fetch_html(url: str, timeout: int = 15, retries: int = 2) -> Optional[str]:
    sess = _get_session()
    if sess is None:
        return None
    for attempt in range(retries + 1):
        try:
            resp = sess.get(url, timeout=timeout)
            if resp.status_code == 200 and len(resp.text) > 500:
                resp.encoding = "utf-8"
                return resp.text
        except Exception as exc:
            if attempt == retries:
                print(f"[WARN] Không kết nối được {url}: {exc}")
            else:
                time.sleep(0.5 * (attempt + 1))
    return None


def _find_minhngoc_box_for_date(soup, date_iso: str):
    """Tìm đúng khối .box_kqxs chứa ngày quay date_iso (tránh bóc nhầm các ngày khác cùng tuần trên trang Minh Ngọc)."""
    d = dt.date.fromisoformat(date_iso)
    candidates = {
        d.strftime("%d/%m/%Y"),
        d.strftime("%d-%m-%Y"),
        f"{d.day}/{d.month}/{d.year}",
        f"{d.day}-{d.month}-{d.year}",
    }
    boxes = soup.select(".box_kqxs")
    for box in boxes:
        head = box.select_one(".title") or box.select_one("h2") or box.select_one(".ngay")
        head_txt = head.get_text(" ", strip=True) if head else box.get_text(" ", strip=True)[:180]
        if any(tok in head_txt for tok in candidates):
            return box
    return None


def parse_minhngoc_mb(html: str, date_iso: str) -> Optional[Dict]:
    """Bóc tách bảng kết quả Miền Bắc từ Minh Ngọc (khớp đúng box ngày quay)."""
    if not _html_matches_date(html, date_iso):
        return None
    soup = make_soup(html)
    if soup is None:
        return None
    scope = _find_minhngoc_box_for_date(soup, date_iso) or soup
    prizes: Dict[str, List[str]] = {}

    class_map = {
        "giaidb": "DB",
        "giai1": "G1",
        "giai2": "G2",
        "giai3": "G3",
        "giai4": "G4",
        "giai5": "G5",
        "giai6": "G6",
        "giai7": "G7",
    }
    for cls, code in class_map.items():
        cell = scope.find("td", class_=cls)
        if cell:
            nums = extract_numbers(cell.get_text(" "), min_len=2, max_len=6)
            if nums:
                prizes[code] = nums

    if "DB" not in prizes:
        for tr in scope.find_all("tr"):
            cells = tr.find_all(["td", "th"])
            if len(cells) >= 2:
                label = cells[0].get_text(" ", strip=True).lower()
                if label in PRIZE_MAP_VN:
                    code = PRIZE_MAP_VN[label]
                    nums = extract_numbers(cells[1].get_text(" "), min_len=2, max_len=6)
                    if nums:
                        prizes[code] = nums

    if "DB" in prizes and sum(len(v) for v in prizes.values()) >= 20:
        return {
            "draw_date": date_iso,
            "region": "mb",
            "station": "Miền Bắc",
            "prizes": prizes,
            "source": "minhngoc.net.vn",
        }
    return None


def parse_minhngoc_mn_mt(html: str, date_iso: str, region: str) -> List[Dict]:
    """Bóc tách bảng nhiều đài Miền Nam / Miền Trung từ Minh Ngọc (chỉ lấy đúng box ngày quay & đúng đài theo thứ)."""
    if not _html_matches_date(html, date_iso):
        return []
    soup = make_soup(html)
    if soup is None:
        return []
    box = _find_minhngoc_box_for_date(soup, date_iso)
    if box is None:
        return []

    target_date = dt.date.fromisoformat(date_iso)
    results: List[Dict] = []

    for tbl in box.select("table.rightcl"):
        tinh_el = tbl.find("td", class_="tinh")
        station_name = normalize_station_name(tinh_el.get_text(" ", strip=True) if tinh_el else "")
        if not station_name or not is_valid_station_for_date(region, station_name, target_date):
            continue

        prizes: Dict[str, List[str]] = {}
        class_map = {
            "giai8": "G8",
            "giai7": "G7",
            "giai6": "G6",
            "giai5": "G5",
            "giai4": "G4",
            "giai3": "G3",
            "giai2": "G2",
            "giai1": "G1",
            "giaidb": "DB",
        }
        for cls, code in class_map.items():
            cell = tbl.find("td", class_=cls)
            if cell:
                nums = extract_numbers(cell.get_text(" "), min_len=2, max_len=6)
                if nums:
                    prizes[code] = nums

        if "DB" in prizes and sum(len(v) for v in prizes.values()) >= 15:
            results.append(
                {
                    "draw_date": date_iso,
                    "region": region,
                    "station": station_name,
                    "prizes": prizes,
                    "source": "minhngoc.net.vn",
                }
            )
    return results


def _parse_multicolumn_station_table(soup, date_iso: str, region: str, source_name: str, check_dmy: bool = False) -> List[Dict]:
    """Hàm dùng chung bóc tách bảng nhiều cột (Giải | Đài 1 | Đài 2 | Đài 3) cho xoso.com.vn & xosodaiphat.com."""
    target_dmy = dt.date.fromisoformat(date_iso).strftime("%d/%m/%Y")
    records: List[Dict] = []
    for tbl in soup.select("table"):
        if check_dmy:
            parent_txt = (tbl.parent.get_text(" ", strip=True) if tbl.parent else tbl.get_text(" ", strip=True))
            if target_dmy not in parent_txt:
                continue
        rows = tbl.find_all("tr")
        if len(rows) < 8:
            continue
        header_cells = rows[0].find_all(["th", "td"])
        stations = [
            normalize_station_name(c.get_text(" ", strip=True))
            for c in header_cells[1:]
            if c.get_text(strip=True) and "giải" not in c.get_text(strip=True).lower()
        ]
        if not stations:
            continue
        station_prizes: Dict[str, Dict[str, List[str]]] = {st: {} for st in stations}
        for row in rows[1:]:
            cells = row.find_all(["th", "td"])
            if len(cells) < 2:
                continue
            code = PRIZE_MAP_VN.get(cells[0].get_text(" ", strip=True).lower())
            if not code:
                continue
            for idx, st in enumerate(stations):
                if idx + 1 < len(cells):
                    nums = extract_numbers(cells[idx + 1].get_text(" "), min_len=2, max_len=6)
                    if nums:
                        station_prizes[st][code] = nums
        for st, pr in station_prizes.items():
            if "DB" in pr and sum(len(v) for v in pr.values()) >= 15:
                records.append({
                    "draw_date": date_iso,
                    "region": region,
                    "station": st,
                    "prizes": pr,
                    "source": source_name,
                })
        if records:
            return records
    return records


def parse_xoso_com_vn_fallback(date_iso: str, region: str) -> List[Dict]:
    """Nguồn dự phòng #2 từ xoso.com.vn cho cả 3 miền MB, MN, MT."""
    d_obj = dt.date.fromisoformat(date_iso)
    d_str = d_obj.strftime("%d-%m-%Y")
    slug = {"mb": "xsmb", "mn": "xsmn", "mt": "xsmt"}[region]
    url = f"https://xoso.com.vn/{slug}-{d_str}.html"
    raw_html = fetch_html(url)
    if not _html_matches_date(raw_html, date_iso):
        return []
    soup = make_soup(raw_html)
    if soup is None:
        return []

    if region == "mb":
        prizes: Dict[str, List[str]] = {}
        for tr in soup.find_all("tr"):
            cells = tr.find_all(["td", "th"])
            if len(cells) >= 2:
                label = cells[0].get_text(" ", strip=True).lower()
                if label in PRIZE_MAP_VN:
                    code = PRIZE_MAP_VN[label]
                    nums = extract_numbers(cells[1].get_text(" "), min_len=2, max_len=6)
                    if nums:
                        prizes[code] = nums
        if "DB" in prizes and sum(len(v) for v in prizes.values()) >= 20:
            return [{
                "draw_date": date_iso,
                "region": "mb",
                "station": "Miền Bắc",
                "prizes": prizes,
                "source": "xoso.com.vn",
            }]
        return []

    return _parse_multicolumn_station_table(soup, date_iso, region, "xoso.com.vn", check_dmy=True)


def parse_xosodaiphat_fallback(date_iso: str, region: str) -> List[Dict]:
    """Nguồn dự phòng #3 từ https://xosodaiphat.com."""
    slug_map = {
        "mb": "xsmb-xo-so-mien-bac.html",
        "mn": "xsmn-xo-so-mien-nam.html",
        "mt": "xsmt-xo-so-mien-trung.html",
    }
    url = f"https://xosodaiphat.com/{slug_map.get(region, 'xsmn-xo-so-mien-nam.html')}"
    soup = make_soup(fetch_html(url))
    if soup is None:
        return []

    if region == "mb":
        target_dmy = dt.date.fromisoformat(date_iso).strftime("%d/%m/%Y")
        for tbl in soup.select("table"):
            parent_txt = tbl.parent.get_text(" ", strip=True) if tbl.parent else tbl.get_text(" ", strip=True)
            if target_dmy not in parent_txt:
                continue
            prizes: Dict[str, List[str]] = {}
            for row in tbl.find_all("tr"):
                cells = row.find_all(["th", "td"])
                if len(cells) >= 2:
                    code = PRIZE_MAP_VN.get(cells[0].get_text(" ", strip=True).lower())
                    if code:
                        nums = extract_numbers(cells[1].get_text(" "), min_len=2, max_len=6)
                        if nums:
                            prizes[code] = nums
            if "DB" in prizes and sum(len(v) for v in prizes.values()) >= 20:
                return [{
                    "draw_date": date_iso,
                    "region": "mb",
                    "station": "Miền Bắc",
                    "prizes": prizes,
                    "source": "xosodaiphat.com",
                }]
        return []

    return _parse_multicolumn_station_table(soup, date_iso, region, "xosodaiphat.com", check_dmy=True)


def _extract_date_near_match(text_slice: str, fallback_iso: str) -> str:
    m_date = re.search(r"\b(\d{1,2})/(\d{1,2})/(\d{4})\b", text_slice)
    if m_date:
        d, m, y = m_date.groups()
        return f"{y}-{m.zfill(2)}-{d.zfill(2)}"
    return fallback_iso


def _extract_jackpot_near_match(text_slice: str) -> str:
    m_jp = re.search(r"(\d{1,3}(?:[.,]\d{3}){2,4})\s*(?:đ|đồng|vnđ|vnd)?", text_slice, re.I)
    if m_jp:
        val = m_jp.group(1).replace(",", ".")
        return f"{val} đ"
    return ""


def crawl_Vietlott_homepage(conn: sqlite3.Connection) -> int:
    """Quét nhanh kỳ Vietlott mới nhất (giữ nguyên ngày quay thật & bóc tách thêm Jackpot nếu có)."""
    soup = make_soup(fetch_html("https://xoso.com.vn"))
    if soup is None:
        return 0
    now_iso = dt.datetime.now(dt.timezone.utc).isoformat()
    today_iso = vn_today().isoformat()
    saved = 0
    text = soup.get_text(" ")

    m_mega = re.search(
        r"(Mega 6/45.{0,240}?Kỳ quay thưởng:\s*#?(\d+).{0,220}?(\d{2}\s+\d{2}\s+\d{2}\s+\d{2}\s+\d{2}\s+\d{2}))",
        text,
        re.S,
    )
    if m_mega:
        full_seg, period_id, balls_str = m_mega.groups()
        d_iso = _extract_date_near_match(full_seg, today_iso)
        around = text[max(0, m_mega.start() - 60): min(len(text), m_mega.end() + 180)]
        jp_str = _extract_jackpot_near_match(around)
        cur = conn.execute(
            """
            INSERT INTO vietlott_draws
            (draw_date, game, period_id, balls_json, bonus_ball, jackpot_str, updated_at)
            VALUES (?, 'mega645', ?, ?, '', ?, ?)
            ON CONFLICT(game, period_id) DO UPDATE SET
                jackpot_str = CASE WHEN vietlott_draws.jackpot_str = '' AND excluded.jackpot_str != '' THEN excluded.jackpot_str ELSE vietlott_draws.jackpot_str END,
                updated_at = excluded.updated_at
            """,
            (d_iso, period_id, json.dumps(balls_str.split()), jp_str, now_iso),
        )
        saved += cur.rowcount

    m_power = re.search(
        r"(Power 6/55.{0,240}?Kỳ quay thưởng:\s*#?(\d+).{0,220}?(\d{2}\s+\d{2}\s+\d{2}\s+\d{2}\s+\d{2}\s+\d{2})\s+(\d{2}))",
        text,
        re.S,
    )
    if m_power:
        full_seg, period_id, balls_str, bonus = m_power.groups()
        d_iso = _extract_date_near_match(full_seg, today_iso)
        around = text[max(0, m_power.start() - 60): min(len(text), m_power.end() + 180)]
        jp_str = _extract_jackpot_near_match(around)
        cur = conn.execute(
            """
            INSERT INTO vietlott_draws
            (draw_date, game, period_id, balls_json, bonus_ball, jackpot_str, updated_at)
            VALUES (?, 'power655', ?, ?, ?, ?, ?)
            ON CONFLICT(game, period_id) DO UPDATE SET
                jackpot_str = CASE WHEN vietlott_draws.jackpot_str = '' AND excluded.jackpot_str != '' THEN excluded.jackpot_str ELSE vietlott_draws.jackpot_str END,
                updated_at = excluded.updated_at
            """,
            (d_iso, period_id, json.dumps(balls_str.split()), bonus, jp_str, now_iso),
        )
        saved += cur.rowcount

    conn.commit()
    return saved


def complete_prizes(region, prizes):
    # (number of results, digits per result), starting with DB.
    layout = ([(1,5),(1,5),(2,5),(6,5),(4,4),(6,4),(3,3),(4,2)]
              if region == "mb" else
              [(1,6),(1,5),(1,5),(2,5),(7,5),(1,4),(3,4),(1,3),(1,2)])
    if not isinstance(prizes, dict) or len(prizes) != len(layout):
        return False
    for i, (count, digits) in enumerate(layout):
        values = prizes.get(f"G{i}" if i else "DB")
        if not isinstance(values, list) or len(values) != count:
            return False
        if any(not isinstance(v, str) or len(v) != digits or not v.isascii() or not v.isdigit() for v in values):
            return False
    return True


def missing_stations(conn, region, target_date):
    expected = set(get_stations_for_date(region, target_date))
    rows = conn.execute(
        "SELECT station, prizes_json FROM traditional_draws WHERE draw_date = ? AND region = ?",
        (target_date.isoformat(), region),
    )
    for station, raw in rows:
        try:
            if complete_prizes(region, json.loads(raw)):
                expected.discard(station)
        except json.JSONDecodeError:
            continue
    return expected


def crawl_date(conn: sqlite3.Connection, target_date: dt.date, sleep_sec: float = 0.35) -> int:
    """Cào đầy đủ 3 miền cho một ngày cụ thể (chỉ bỏ qua khi đã đủ số đài chuẩn theo thứ trong tuần)."""
    date_iso = target_date.isoformat()
    d_str = target_date.strftime("%d-%m-%Y")
    now_iso = dt.datetime.now(dt.timezone.utc).isoformat()
    inserted = 0

    region_configs = [
        ("mb", f"https://www.minhngoc.net.vn/ket-qua-xo-so/mien-bac/{d_str}.html"),
        ("mn", f"https://www.minhngoc.net.vn/ket-qua-xo-so/mien-nam/{d_str}.html"),
        ("mt", f"https://www.minhngoc.net.vn/ket-qua-xo-so/mien-trung/{d_str}.html"),
    ]

    now_vn_dt = vn_now()
    today_vn_d = now_vn_dt.date()
    for region, url in region_configs:
        if target_date > today_vn_d:
            continue
        if target_date == today_vn_d and not is_region_drawn_today(region, now_vn_dt):
            continue
        missing = missing_stations(conn, region, target_date)
        if not missing:
            continue

        html = fetch_html(url)
        if region == "mb":
            rec = parse_minhngoc_mb(html, date_iso)
            records = [rec] if rec else []
        else:
            records = parse_minhngoc_mn_mt(html, date_iso, region)

        accepted = {}
        for fallback in (None, parse_xoso_com_vn_fallback, parse_xosodaiphat_fallback):
            if fallback:
                records = fallback(date_iso, region)
            for r in records:
                station = normalize_station_name(r["station"])
                if (station in missing and r["draw_date"] == date_iso and r["region"] == region
                        and complete_prizes(region, r.get("prizes"))):
                    accepted[station] = r
                    missing.remove(station)
            if not missing:
                break

        for st_norm, r in accepted.items():
            conn.execute(
                """
                INSERT OR REPLACE INTO traditional_draws
                (draw_date, region, station, prizes_json, source, updated_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    r["draw_date"],
                    r["region"],
                    st_norm,
                    json.dumps(r["prizes"], ensure_ascii=False),
                    r["source"],
                    now_iso,
                ),
            )
            inserted += 1

        time.sleep(sleep_sec)

    conn.commit()
    return inserted


def prune_invalid_weekday_rows(conn: sqlite3.Connection) -> int:
    """Dọn các bản ghi bị gán nhầm ngày quay không đúng lịch mở thưởng của đài."""
    rows = conn.execute("SELECT draw_date, region, station FROM traditional_draws WHERE region IN ('mn', 'mt')").fetchall()
    to_delete: List[Tuple[str, str, str]] = []
    for d_iso, reg, st in rows:
        try:
            d_obj = dt.date.fromisoformat(d_iso)
        except ValueError:
            continue
        if not is_valid_station_for_date(reg, st, d_obj):
            to_delete.append((d_iso, reg, st))
    if to_delete:
        conn.executemany(
            "DELETE FROM traditional_draws WHERE draw_date = ? AND region = ? AND station = ?",
            to_delete,
        )
        conn.commit()
    return len(to_delete)


def has_complete_results(conn: sqlite3.Connection, target_date: dt.date, regions: List[str]) -> Tuple[bool, List[str]]:
    """Kiểm tra đã đủ 100% đài mở thưởng hôm nay cho các miền yêu cầu chưa."""
    date_iso = target_date.isoformat()
    missing: List[str] = []
    for reg in regions:
        if reg in ("mb", "mn", "mt"):
            diff = sorted(missing_stations(conn, reg, target_date))
            if diff:
                missing.append(f"{reg.upper()}({', '.join(diff)})")
        elif reg == "vietlott":
            games = get_vietlott_games_for_date(target_date)
            for g in games:
                row = conn.execute(
                    "SELECT 1 FROM vietlott_draws WHERE draw_date = ? AND game = ?",
                    (date_iso, g),
                ).fetchone()
                if not row:
                    missing.append(f"VIETLOTT({g})")
    return (len(missing) == 0, missing)


def wait_for_region_results(
    conn: sqlite3.Connection,
    target_date: dt.date,
    regions: List[str],
    max_wait_sec: int = 660,
    poll_interval_sec: int = 35,
) -> Tuple[bool, List[str]]:
    """
    Smart Polling sau giờ quay (+5p): kiểm tra đủ đài ngày target_date;
    nếu nguồn web lên chậm sẽ tự ngủ và thử cào lại tối đa max_wait_sec.
    """
    deadline = time.monotonic() + max(0, max_wait_sec)
    attempt = 0
    while True:
        attempt += 1
        crawl_date(conn, target_date)
        if "vietlott" in regions:
            crawl_Vietlott_homepage(conn)
        ok, missing = has_complete_results(conn, target_date, regions)
        if ok:
            print(f"[OK] Đã đủ 100% KQXS ngày {target_date.strftime('%d/%m/%Y')} cho {','.join(regions)} (lần thử #{attempt}).")
            return True, []
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            print(f"[WARN] Hết thời gian chờ Smart Polling ({max_wait_sec}s), còn thiếu: {', '.join(missing)}")
            return False, missing
        sleep_s = min(poll_interval_sec, max(5, int(remaining)))
        print(f"[WAIT] Đang chờ KQXS ngày {target_date.strftime('%d/%m/%Y')} ({', '.join(missing)}) — thử lại sau {sleep_s}s...")
        time.sleep(sleep_s)


def sync_missing_days(conn: sqlite3.Connection, lookback_days: int = 180) -> int:
    """Đồng bộ thông minh theo múi giờ Việt Nam (UTC+7): chỉ tải những ngày còn thiếu đài trong khoảng lookback_days."""
    today = vn_today()
    total_new = 0
    for offset in range(0, lookback_days):
        d = today - dt.timedelta(days=offset)
        total_new += crawl_date(conn, d)
    total_new += crawl_Vietlott_homepage(conn)
    return total_new
