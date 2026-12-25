#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ANT ANALYTICS — Động cơ Phân tích Thống kê, Cầu Nâng Cao, Auto-Tune & Quản lý Vốn ROI (v4.0)
Bổ sung trọn bộ 3 nhóm nâng cấp v4.0:
1. Logic Nâng Cao:
   - Đầu Câm / Đuôi Câm kỳ trước (Mute Head/Tail Rebound) đo xác suất bật lại thực nghiệm.
   - Cặp Lộn Đối Xứng (AB - BA Symmetric Momentum) & Chu kỳ Tổng ĐB (Modulo-10 Special Sum).
   - Ma trận Tương quan Chéo 2 Đài (Cross-Station Co-occurrence Lift) cho MN & MT.
   - Chỉ số Độ Hội Tụ Kỳ Quay (Confidence Index 0-100) & Bộ lọc Bỏ Kỳ (No-Bet Filter).
   - Walk-Forward Auto-Tuning tự động dò lưới trọng số tối ưu trên dữ liệu thật.
2. Bao Rút Gọn Vietlott (Abbreviated Wheeling System):
   - Bộ sinh vé đơn rút gọn bảo chứng tổ hợp (8 bóng -> 4 vé, 9 bóng -> 7 vé, 10 bóng -> 10 vé, 12 bóng -> 14 vé).
3. Quản Lý Vốn Kỷ Luật Thực Chiến:
   - Tích hợp Ngưỡng Bỏ Kỳ (Min Confidence), Chốt Lời (Take-Profit) & Cắt Lỗ (Stop-Loss) vào mô phỏng ROI.
"""

import collections
import datetime as dt
import itertools
import math
from typing import Dict, List, Optional, Tuple

VN_TZ = dt.timezone(dt.timedelta(hours=7))


def _js_dow(iso_str: str) -> int:
    """Trả về thứ kiểu JS (0=CN, 1=T2 .. 6=T7) để đồng bộ 100% giữa Python và Frontend."""
    return (dt.date.fromisoformat(iso_str).weekday() + 1) % 7

DEFAULT_REGION_WINDOWS = {
    "mb": 90,
    "mn": 180,
    "mt": 180,
    "vietlott": 180,
}

DEFAULT_ODDS_CONFIG = {
    "mb": {
        "baoLo2s": {"cost": 23.0, "payout": 80.0, "items": 6},
        "dauDuoi": {"cost": 40.0, "payout": 750.0, "items": 4},
        "daThang": {"cost": 10.0, "payout": 120.0, "items": 3},
        "daXien": {"cost": 10.0, "payout": 120.0, "items": 3},
        "baoLo3s": {"cost": 18.4, "payout": 650.0, "items": 5},
    },
    "mn_mt": {
        "baoLo2s": {"cost": 14.4, "payout": 75.0, "items": 6},
        "dauDuoi": {"cost": 16.0, "payout": 750.0, "items": 4},
        "daThang": {"cost": 28.8, "payout": 650.0, "items": 3},
        "daXien": {"cost": 57.6, "payout": 550.0, "items": 3},
        "baoLo3s": {"cost": 13.6, "payout": 650.0, "items": 5},
    },
}

# Các mẫu thiết kế khối bao phủ chuẩn (Covering Designs) cho Vietlott 6 số
WHEEL_TEMPLATES = {
    8: [
        # C(8,6,4) = 4 vé: 100% trúng >=3 số nếu 4/8 về; 100% trúng >=4 số nếu 5/8 về; 100% trúng >=5 số nếu 6/8 về
        (0, 1, 2, 3, 4, 5),
        (0, 1, 2, 3, 6, 7),
        (0, 1, 4, 5, 6, 7),
        (2, 3, 4, 5, 6, 7),
    ],
    9: [
        # 9 bóng -> 7 vé cân bằng (tiết kiệm 91.7% so với 84 vé Bao 9)
        (0, 1, 2, 3, 4, 5),
        (0, 1, 2, 6, 7, 8),
        (0, 3, 4, 6, 7, 8),
        (1, 3, 5, 6, 7, 8),
        (2, 4, 5, 6, 7, 8),
        (0, 2, 3, 4, 5, 7),
        (1, 2, 3, 4, 6, 8),
    ],
    10: [
        # 10 bóng -> 10 vé đối xứng (mỗi bóng xuất hiện đúng 6 lần, tiết kiệm 95.2% so với 210 vé Bao 10)
        (0, 1, 2, 3, 4, 5),
        (0, 1, 2, 6, 7, 8),
        (0, 3, 4, 6, 7, 9),
        (1, 3, 5, 6, 8, 9),
        (2, 4, 5, 7, 8, 9),
        (0, 1, 4, 5, 6, 9),
        (0, 2, 3, 5, 7, 8),
        (1, 2, 3, 4, 7, 9),
        (0, 2, 4, 6, 8, 9),
        (1, 3, 5, 6, 7, 8),
    ],
    12: [
        # 12 bóng -> 14 vé cân bằng (tiết kiệm 98.5% so với 924 vé Bao 12)
        (0, 1, 2, 3, 4, 5),
        (6, 7, 8, 9, 10, 11),
        (0, 1, 2, 6, 7, 8),
        (3, 4, 5, 9, 10, 11),
        (0, 3, 6, 9, 1, 4),
        (2, 5, 8, 11, 7, 10),
        (0, 4, 8, 1, 5, 9),
        (2, 6, 10, 3, 7, 11),
        (0, 5, 10, 2, 7, 9),
        (1, 6, 11, 3, 4, 8),
        (0, 2, 4, 7, 9, 11),
        (1, 3, 5, 6, 8, 10),
        (0, 1, 7, 8, 9, 10),
        (2, 3, 4, 5, 6, 11),
    ],
}


def unique_permutations(digits: str) -> List[str]:
    return sorted({"".join(p) for p in itertools.permutations(digits)})


def calc_bao_lo_prob(loops: int, space: int, num_prizes: int) -> float:
    return round((1.0 - math.pow(1.0 - (loops / space), num_prizes)) * 100.0, 2)


def calc_ac_value(balls: List[int]) -> int:
    s = sorted(balls)
    diffs = {s[j] - s[i] for i in range(len(s)) for j in range(i + 1, len(s))}
    return max(0, len(diffs) - (len(s) - 1))


def generate_vietlott_wheel(pool_balls: List[str], wheel_size: int = 8) -> Dict:
    """Sinh dàn vé đơn bao rút gọn từ danh sách bóng đầu vào và kiểm định bảo chứng tổ hợp."""
    if wheel_size not in WHEEL_TEMPLATES:
        wheel_size = 8
    selected = sorted(pool_balls[:wheel_size], key=lambda x: int(x))
    if len(selected) < wheel_size:
        return {"wheelSize": wheel_size, "pool": selected, "tickets": [], "guarantees": {}}

    tpl = WHEEL_TEMPLATES[wheel_size]
    tickets = [[selected[idx] for idx in row] for row in tpl]
    full_combos = math.comb(wheel_size, 6)
    savings_pct = round((1.0 - len(tickets) / max(1, full_combos)) * 100.0, 1)

    # Kiểm định 100% các trường hợp trúng k bóng (k = 4, 5, 6) trong tập wheel_size bóng
    guarantees = {}
    idx_range = list(range(wheel_size))
    tpl_sets = [set(r) for r in tpl]
    for hit_k in (4, 5, 6):
        total_cases = 0
        at_least_3 = 0
        at_least_4 = 0
        at_least_5 = 0
        jackpot_6 = 0
        for win_sub in itertools.combinations(idx_range, hit_k):
            total_cases += 1
            w_set = set(win_sub)
            best_match = max(len(w_set & t_set) for t_set in tpl_sets)
            if best_match >= 3:
                at_least_3 += 1
            if best_match >= 4:
                at_least_4 += 1
            if best_match >= 5:
                at_least_5 += 1
            if best_match >= 6:
                jackpot_6 += 1
        guarantees[f"ifHit{hit_k}"] = {
            "totalCases": total_cases,
            "pctAtLeast3": round(at_least_3 / total_cases * 100.0, 1),
            "pctAtLeast4": round(at_least_4 / total_cases * 100.0, 1),
            "pctAtLeast5": round(at_least_5 / total_cases * 100.0, 1),
            "pctJackpot6": round(jackpot_6 / total_cases * 100.0, 1),
        }

    return {
        "wheelSize": wheel_size,
        "pool": selected,
        "ticketCount": len(tickets),
        "fullComboCount": full_combos,
        "costVnd": len(tickets) * 10000,
        "fullCostVnd": full_combos * 10000,
        "savingsPct": savings_pct,
        "tickets": tickets,
        "guarantees": guarantees,
    }


def extract_tails_from_prizes(prizes: Dict[str, List[str]]) -> Tuple[List[str], List[str], List[str], str, List[str]]:
    """Trích xuất (2 số cuối, 3 số cuối, 4 số cuối, ĐB, danh sách Đầu-Đuôi G8/G7 + ĐB)."""
    t2, t3, t4 = [], [], []
    db_val = (prizes.get("DB") or [""])[0]
    dau_duoi_2d: List[str] = []
    if len(db_val) >= 2:
        dau_duoi_2d.append(db_val[-2:])
    for g_key in ("G8", "G7"):
        for n in (prizes.get(g_key) or []):
            n = n.strip()
            if len(n) == 2:
                dau_duoi_2d.append(n)
    for _code, nums in prizes.items():
        for n in nums:
            n = n.strip()
            if len(n) >= 2:
                t2.append(n[-2:])
            if len(n) >= 3:
                t3.append(n[-3:])
            if len(n) >= 4:
                t4.append(n[-4:])
    return t2, t3, t4, db_val, dau_duoi_2d


def compute_period_confidence(scored_2d: List[Dict], mute_heads: List[str], mute_tails: List[str]) -> Dict:
    """
    Tính Chỉ số Độ Hội Tụ Kỳ Quay (0-100) để quyết định Vào Kèo hay Bỏ Kỳ (No-Bet Filter).
    Chỉ dùng điểm phân tích trước giờ quay (không rò rỉ tương lai).
    """
    if not scored_2d:
        return {"score": 50, "tier": "TRUNG BÌNH", "recommendBet": False}
    scores = sorted([x["score"] for x in scored_2d], reverse=True)
    top3_avg = sum(scores[:3]) / 3.0
    top6_avg = sum(scores[:6]) / 6.0
    median_sc = scores[50] if len(scores) > 50 else sum(scores) / len(scores)
    spread = max(0.0, top3_avg - median_sc)
    top_z = max(0.0, scored_2d[0].get("zScore", 0.0))
    roi_cnt = sum(1 for x in scored_2d[:6] if x.get("loRoiTag"))
    mute_bonus = min(6.0, (len(mute_heads) + len(mute_tails)) * 2.5)

    raw_conf = 0.46 * top6_avg + 1.25 * spread + 2.6 * top_z + 1.4 * roi_cnt + mute_bonus
    conf_score = int(min(96, max(38, round(raw_conf))))
    if conf_score >= 80:
        tier = "TÍN HIỆU MẠNH"
        rec = True
    elif conf_score >= 74:
        tier = "ĐỦ CHUẨN VÀO KÈO"
        rec = True
    else:
        tier = "NHIỄU CAO (NÊN BỎ KỲ)"
        rec = False
    return {
        "score": conf_score,
        "tier": tier,
        "recommendBet": rec,
        "spread": round(spread, 1),
        "top6Avg": round(top6_avg, 1),
    }


def _detect_structural_signals(daily_t2_lists: List[List[str]], daily_db_tails: List[str]) -> Dict:
    """Phát hiện Đầu câm, Đuôi câm kỳ trước, xác suất bật lại thực nghiệm & Chu kỳ Tổng ĐB."""
    num_periods = len(daily_t2_lists)
    if num_periods == 0:
        return {
            "muteHeads": [],
            "muteTails": [],
            "headReboundPct": 72.0,
            "tailReboundPct": 72.0,
            "hotDbSums": [],
            "dueDbSums": [],
            "lastDbSum": None,
        }

    last_list = daily_t2_lists[-1]
    present_heads = {s[0] for s in last_list if len(s) == 2}
    present_tails = {s[1] for s in last_list if len(s) == 2}
    mute_heads = [str(d) for d in range(10) if str(d) not in present_heads]
    mute_tails = [str(d) for d in range(10) if str(d) not in present_tails]

    # Đo tỷ lệ bật lại thực nghiệm mỗi khi có Đầu câm / Đuôi câm trong quá khứ
    h_opps, h_reb, t_opps, t_reb = 0, 0, 0, 0
    for idx in range(num_periods - 1):
        cur_h = {s[0] for s in daily_t2_lists[idx] if len(s) == 2}
        nxt_h = {s[0] for s in daily_t2_lists[idx + 1] if len(s) == 2}
        cur_t = {s[1] for s in daily_t2_lists[idx] if len(s) == 2}
        nxt_t = {s[1] for s in daily_t2_lists[idx + 1] if len(s) == 2}
        for d in map(str, range(10)):
            if d not in cur_h:
                h_opps += 1
                if d in nxt_h:
                    h_reb += 1
            if d not in cur_t:
                t_opps += 1
                if d in nxt_t:
                    t_reb += 1

    head_reb_pct = round((h_reb / h_opps) * 100.0, 1) if h_opps > 0 else 78.0
    tail_reb_pct = round((t_reb / t_opps) * 100.0, 1) if t_opps > 0 else 78.0

    # Phân tích Tổng ĐB (Modulo 10)
    sum_counts = collections.Counter()
    sum_last_idx = {}
    for idx, db2 in enumerate(daily_db_tails):
        if len(db2) == 2 and db2.isdigit():
            s_mod = (int(db2[0]) + int(db2[1])) % 10
            sum_counts[s_mod] += 1
            sum_last_idx[s_mod] = idx

    hot_sums = [s for s, _ in sum_counts.most_common(3)]
    due_sums = sorted(
        range(10),
        key=lambda s: (num_periods - 1 - sum_last_idx.get(s, -1)),
        reverse=True,
    )[:3]
    last_db = daily_db_tails[-1] if daily_db_tails else ""
    last_sum = ((int(last_db[0]) + int(last_db[1])) % 10) if (len(last_db) == 2 and last_db.isdigit()) else None

    return {
        "muteHeads": mute_heads,
        "muteTails": mute_tails,
        "headReboundPct": head_reb_pct,
        "tailReboundPct": tail_reb_pct,
        "hotDbSums": hot_sums,
        "dueDbSums": due_sums,
        "lastDbSum": last_sum,
    }


def _js_round(value):
    # Match Math.round, including halfway cases.
    base = math.floor(value)
    return base + int(value - base >= 0.5)


def _weighted_score(weights, features):
    freq, cycle, cond, recent, bonus = features
    raw = (weights["freq"] * freq + weights["cycle"] * cycle
           + weights["cond"] * cond + weights["recent"] * recent + bonus)
    return min(97, max(20, _js_round(raw)))


def _score_2d_slice(
    daily_t2_lists: List[List[str]],
    daily_t2_sets: List[set],
    daily_db_tails: List[str],
    weights: Dict[str, float],
    daily_dd_lists: List[List[str]] = None,
    struct_sig_override: Optional[Dict] = None,
    dow_info: Optional[Dict] = None,
    tune_features: Optional[List[Tuple]] = None,
) -> List[Dict]:
    num_periods = max(1, len(daily_t2_lists))
    freq_counter = collections.Counter()
    dd_counter = collections.Counter()
    recent_score_raw: Dict[str, float] = collections.defaultdict(float)
    recent_14_hits: Dict[str, int] = collections.defaultdict(int)
    appearances_idx: Dict[str, List[int]] = collections.defaultdict(list)
    total_t2_slots = 0

    repeat_opportunities = 0
    repeat_hits = 0
    markov_counts: Dict[str, collections.Counter] = collections.defaultdict(collections.Counter)
    markov_totals: collections.Counter = collections.Counter()

    last_t2_set = daily_t2_sets[-1] if daily_t2_sets else set()
    for idx, t2_list in enumerate(daily_t2_lists):
        age = (num_periods - 1) - idx
        decay = math.exp(-age / 14.0)
        total_t2_slots += len(t2_list)
        for n in t2_list:
            freq_counter[n] += 1
            recent_score_raw[n] += decay
            if age < 14:
                recent_14_hits[n] += 1
        if daily_dd_lists and idx < len(daily_dd_lists):
            for dn in daily_dd_lists[idx]:
                dd_counter[dn] += 1
        cur_set = daily_t2_sets[idx]
        for n in cur_set:
            appearances_idx[n].append(idx)

        if idx > 0:
            prev_set = daily_t2_sets[idx - 1]
            repeat_opportunities += len(prev_set)
            repeat_hits += len(prev_set & cur_set)
            for p_num in prev_set & last_t2_set:
                markov_totals[p_num] += 1
                markov_counts[p_num].update(cur_set)

    last_db_tail = daily_db_tails[-1] if daily_db_tails else ""
    last_t2_list = daily_t2_lists[-1] if daily_t2_lists else []
    last_t2_counter = collections.Counter(last_t2_list)

    struct_sig = struct_sig_override if struct_sig_override is not None else _detect_structural_signals(daily_t2_lists, daily_db_tails)

    dow_freq = collections.Counter()
    dow_count = 0
    if dow_info and dow_info.get("dates") and dow_info.get("target_dow") is not None:
        t_dow = dow_info["target_dow"]
        for idx, iso in enumerate(dow_info["dates"][:num_periods]):
            if iso and _js_dow(iso) == t_dow:
                dow_count += 1
                for n in daily_t2_lists[idx]:
                    dow_freq[n] += 1
    dow_max = max(dow_freq.values()) if (dow_count >= 4 and dow_freq) else 1
    mute_head_set = set(struct_sig["muteHeads"])
    mute_tail_set = set(struct_sig["muteTails"])
    hot_sum_set = set(struct_sig["hotDbSums"][:2])
    due_sum_set = set(struct_sig["dueDbSums"][:2])

    cond_hits = collections.Counter()
    cond_total = 0
    for idx in range(1, num_periods):
        prev_db = daily_db_tails[idx - 1]
        if prev_db and prev_db == last_db_tail:
            cond_total += 1
            for n in daily_t2_sets[idx]:
                cond_hits[n] += 1

    if cond_total < 3 and len(last_db_tail) == 2:
        for idx in range(1, num_periods):
            prev_db = daily_db_tails[idx - 1]
            if prev_db and prev_db != last_db_tail and prev_db[0] == last_db_tail[0]:
                cond_total += 1
                for n in daily_t2_sets[idx]:
                    cond_hits[n] += 1

    expected_mu = max(0.5, total_t2_slots / 100.0)
    expected_sigma = math.sqrt(expected_mu)
    empirical_repeat_rate = (repeat_hits / repeat_opportunities) if repeat_opportunities > 0 else 0.22
    max_recent = max(recent_score_raw.values()) if recent_score_raw else 1.0
    max_dd = max(dd_counter.values()) if dd_counter else 1

    markov_probs: Dict[str, float] = {}
    for i in range(100):
        num = f"{i:02d}"
        if last_t2_set:
            probs = [
                (markov_counts[p_num][num] + 0.66) / (markov_totals[p_num] + 3.0)
                for p_num in sorted(last_t2_set)
            ]
            markov_probs[num] = sum(probs) / len(probs)
        else:
            markov_probs[num] = 0.22
    max_markov = max(markov_probs.values()) if markov_probs else 0.30
    min_markov = min(markov_probs.values()) if markov_probs else 0.15

    scored_2d = []
    for i in range(100):
        num = f"{i:02d}"
        rev_num = num[::-1]
        f_cnt = freq_counter[num]
        idxs = appearances_idx[num]
        gap_days = (num_periods - 1 - idxs[-1]) if idxs else num_periods
        if len(idxs) >= 2:
            avg_gap = max(2, _js_round((idxs[-1] - idxs[0]) / (len(idxs) - 1)))
        else:
            avg_gap = max(3, _js_round(num_periods / max(1, len(idxs) + 1)))

        z_score = _js_round((f_cnt - expected_mu) / expected_sigma * 100) / 100
        s_freq = min(100.0, max(15.0, 58.0 + z_score * 16.0))

        ratio = gap_days / max(1.0, float(avg_gap))
        if ratio <= 1.2:
            s_cycle = 55.0 + 40.0 * (ratio / 1.2)
        elif ratio <= 2.0:
            s_cycle = max(30.0, 95.0 - 45.0 * (ratio - 1.2))
        else:
            s_cycle = 25.0

        cond_pct = _js_round(((cond_hits[num] + 0.5) / (cond_total + 2.5)) * 100.0)
        s_cond_db = min(100.0, (cond_pct / 35.0) * 100.0)
        mk_p = markov_probs[num]
        mk_pct = _js_round(mk_p * 1000) / 10
        mk_span = max(0.01, max_markov - min_markov)
        s_markov = 45.0 + 55.0 * ((mk_p - min_markov) / mk_span)
        s_cond_combined = 0.45 * s_cond_db + 0.55 * s_markov

        s_ewma = (recent_score_raw[num] / max_recent) * 100.0
        last_hits = last_t2_counter[num]
        rev_hits = last_t2_counter[rev_num] if rev_num != num else 0

        lo_roi_bonus = 0.0
        tags = []
        sig_flags = []
        if num == last_db_tail:
            lo_roi_bonus += 14.0
            tags.append("Rơi từ ĐB")
            sig_flags.append("lo_roi")
        elif last_hits >= 2:
            lo_roi_bonus += 12.0
            tags.append(f"Rơi {last_hits} nháy")
            sig_flags.append("lo_roi")
        elif last_hits == 1 and empirical_repeat_rate >= 0.20:
            lo_roi_bonus += 6.0
            tags.append("Đà rơi 1 kỳ")
            sig_flags.append("lo_roi")

        # Tín hiệu Cặp Lộn Đối Xứng (AB - BA)
        if rev_num != num and (rev_num == last_db_tail or rev_hits >= 2):
            lo_roi_bonus += 7.5
            tags.append(f"Cầu lộn {rev_num}")
            sig_flags.append("cau_lon")

        # Tín hiệu Đầu Câm / Đuôi Câm bật lại
        mute_bonus = 0.0
        if num[0] in mute_head_set:
            mute_bonus += 4.5
            tags.append(f"Đầu {num[0]} câm")
            sig_flags.append("dau_cam")
        if num[1] in mute_tail_set:
            mute_bonus += 4.5
            tags.append(f"Đuôi {num[1]} câm")
            sig_flags.append("duoi_cam")

        if z_score >= 1.0:
            sig_flags.append("high_z")
        if 0.7 <= ratio <= 1.3:
            sig_flags.append("good_cycle")
        if s_markov >= 78.0:
            sig_flags.append("high_markov")
        if gap_days >= max(12, avg_gap * 2):
            sig_flags.append("gan_sau")

        s_recent = min(100.0, s_ewma * 0.86 + lo_roi_bonus + mute_bonus)

        dow_bonus = 2.8 if (dow_count >= 4 and dow_freq[num] >= max(2.0, dow_max * 0.72)) else 0.0
        features = (s_freq, s_cycle, s_cond_combined, s_recent, dow_bonus)
        if tune_features is not None:
            # Keep unrounded components in numeric order for stable ranking ties.
            tune_features.append((num, z_score, f_cnt, features))
            continue
        final_score = _weighted_score(weights, features)

        dd_hits = dd_counter[num]
        num_sum = (int(num[0]) + int(num[1])) % 10
        sum_bonus = 3.5 if (num_sum in hot_sum_set or num_sum in due_sum_set) else 0.0
        dd_score = round(min(99.0, 0.58 * ((dd_hits + 0.3) / (max_dd + 0.8)) * 100.0 + 0.42 * final_score + sum_bonus), 1)

        lo_roi_tag = " • ".join(tags[:2])
        gan_flag = " • Cảnh báo Gan sâu" if gap_days >= max(12, avg_gap * 2) else ""
        roi_str = f" • {lo_roi_tag}" if lo_roi_tag else ""

        scored_2d.append(
            {
                "num": num,
                "mirrorNum": rev_num,
                "sumMod10": num_sum,
                "freqCount": f_cnt,
                "zScore": z_score,
                "gapDays": gap_days,
                "avgGap": avg_gap,
                "condPct": cond_pct,
                "markovPct": mk_pct,
                "loRoiTag": lo_roi_tag,
                "ddHits": dd_hits,
                "ddScore": dd_score,
                "recentHits": recent_14_hits[num],
                "score": final_score,
                "sFreq": round(s_freq, 1),
                "sCycle": round(s_cycle, 1),
                "sCond": round(s_cond_combined, 1),
                "sRecent": round(s_recent, 1),
                "signals": sig_flags,
                "reason": f"Z={z_score:+.2f} ({f_cnt} lần/{num_periods}kỳ) • Markov {mk_pct}% • Gan {gap_days}kỳ (TB {avg_gap}){roi_str}{gan_flag}",
            }
        )

    scored_2d.sort(key=lambda x: (x["score"], x["zScore"], x["freqCount"]), reverse=True)
    return scored_2d


def _compute_pair_lift_candidates(
    station_sets: List[set],
    scored_2d: List[Dict],
    top_k_pool: int = 16,
    limit: int = 4,
) -> List[Dict]:
    n_tables = max(1, len(station_sets))
    top_pool = [x["num"] for x in scored_2d[:top_k_pool]]
    score_map = {x["num"]: x["score"] for x in scored_2d}
    single_cnt = collections.Counter()
    pair_cnt = collections.Counter()

    for st_set in station_sets:
        present = sorted([n for n in top_pool if n in st_set])
        for n in present:
            single_cnt[n] += 1
        for a, b in itertools.combinations(present, 2):
            pair_cnt[(a, b)] += 1

    ranked = []
    for a, b in itertools.combinations(top_pool, 2):
        key = (a, b) if a < b else (b, a)
        co = pair_cnt[key]
        pa = (single_cnt[a] + 0.5) / (n_tables + 1.0)
        pb = (single_cnt[b] + 0.5) / (n_tables + 1.0)
        pab = (co + 0.15) / (n_tables + 1.0)
        lift = round(pab / max(1e-6, pa * pb), 2)
        pair_score = round(0.55 * ((score_map[a] + score_map[b]) / 2.0) + 0.45 * min(100.0, lift * 38.0), 1)
        ranked.append({
            "pair": f"{key[0]} — {key[1]}",
            "a": key[0],
            "b": key[1],
            "coHits": co,
            "lift": lift,
            "pairScore": pair_score,
        })

    ranked.sort(key=lambda x: (x["pairScore"], x["coHits"], x["lift"]), reverse=True)
    return ranked[:limit]


def _compute_cross_station_matrix(full_by_date: Dict[str, List[Dict]], scored_2d: List[Dict], limit: int = 4) -> List[Dict]:
    """Đo tương quan chéo thực sự giữa Đài 1 và Đài 2 quay cùng ngày (số A ở Đài 1 đi cùng số B ở Đài 2)."""
    multi_days = [recs for recs in full_by_date.values() if len(recs) >= 2]
    if not multi_days:
        return []
    top_pool = [x["num"] for x in scored_2d[:14]]
    top_set = set(top_pool)
    cnt_a = collections.Counter()
    cnt_b = collections.Counter()
    cross_cnt = collections.Counter()
    pair_stations = {}

    for recs in multi_days:
        st1, st2 = recs[0], recs[1]
        t1 = set(extract_tails_from_prizes(st1["prizes"])[0]) & top_set
        t2 = set(extract_tails_from_prizes(st2["prizes"])[0]) & top_set
        for a in t1:
            cnt_a[a] += 1
        for b in t2:
            cnt_b[b] += 1
        for a in t1:
            for b in t2:
                if a != b:
                    key = (a, b) if a < b else (b, a)
                    cross_cnt[key] += 1
                    pair_stations[key] = f"{st1['station']} × {st2['station']}"

    n_days = max(1, len(multi_days))
    out = []
    for (a, b), co in cross_cnt.items():
        pa = (cnt_a[a] + cnt_b[a] + 0.5) / (2.0 * n_days + 1.0)
        pb = (cnt_a[b] + cnt_b[b] + 0.5) / (2.0 * n_days + 1.0)
        pab = (co + 0.2) / (n_days + 1.0)
        lift = round(pab / max(1e-6, pa * pb), 2)
        out.append({
            "pair": f"{a} × {b}",
            "a": a,
            "b": b,
            "coDays": co,
            "lift": lift,
            "stationsSample": pair_stations.get((a, b), "2 đài cùng ngày"),
        })
    out.sort(key=lambda x: (x["coDays"], x["lift"]), reverse=True)
    return out[:limit]


def simulate_roi_backtest(
    backtest_rows_chronological: List[Dict],
    region: str,
    mode: str = "baoLo2s",
    min_confidence: int = 0,
    stop_loss_k: float = 0.0,
    take_profit_k: float = 0.0,
) -> Dict:
    """Mô phỏng quản lý vốn có hỗ trợ Bộ lọc Bỏ Kỳ (min_confidence), Stop-Loss & Take-Profit."""
    odds_group = DEFAULT_ODDS_CONFIG["mb" if region == "mb" else "mn_mt"]
    cfg = odds_group[mode]
    cost_per_period = cfg["cost"] * cfg["items"]
    payout_unit = cfg["payout"]

    hit_key_map = {
        "baoLo2s": "nhayBaoLo6",
        "dauDuoi": "nhayDauDuoi4",
        "daThang": "nhayDaThang",
        "daXien": "nhayDaXien",
        "baoLo3s": "nhay3s5",
    }
    nhay_key = hit_key_map[mode]

    cum_pnl = 0.0
    peak_pnl = 0.0
    max_drawdown = 0.0
    total_cost = 0.0
    total_rev = 0.0
    cur_loss_streak = 0
    max_loss_streak = 0
    played_days = 0
    skipped_days = 0
    stopped_reason = ""
    equity_curve = []

    for row in backtest_rows_chronological:
        if stopped_reason:
            skipped_days += 1
            equity_curve.append({"date": row["date"], "cumPnlK": round(cum_pnl, 1), "action": "stopped"})
            continue

        conf_val = row.get("confidenceScore", 75)
        if min_confidence > 0 and conf_val < min_confidence:
            skipped_days += 1
            equity_curve.append({"date": row["date"], "cumPnlK": round(cum_pnl, 1), "action": "skip_low_conf"})
            continue

        played_days += 1
        nhay = row.get(nhay_key, 0)
        rev = nhay * payout_unit
        net = rev - cost_per_period
        total_cost += cost_per_period
        total_rev += rev
        cum_pnl += net
        if cum_pnl > peak_pnl:
            peak_pnl = cum_pnl
        dd = peak_pnl - cum_pnl
        if dd > max_drawdown:
            max_drawdown = dd
        if nhay == 0:
            cur_loss_streak += 1
            if cur_loss_streak > max_loss_streak:
                max_loss_streak = cur_loss_streak
        else:
            cur_loss_streak = 0

        if take_profit_k > 0 and cum_pnl >= take_profit_k:
            stopped_reason = f"Chốt lời mục tiêu (+{round(cum_pnl, 1)}k tại {row['date']})"
        elif stop_loss_k > 0 and cum_pnl <= -abs(stop_loss_k):
            stopped_reason = f"Cắt lỗ kỷ luật ({round(cum_pnl, 1)}k tại {row['date']})"

        equity_curve.append({"date": row["date"], "cumPnlK": round(cum_pnl, 1), "action": "bet"})

    roi_pct = round(((total_rev - total_cost) / max(1.0, total_cost)) * 100.0, 1) if total_cost > 0 else 0.0
    return {
        "mode": mode,
        "playedDays": played_days,
        "skippedDays": skipped_days,
        "stoppedReason": stopped_reason,
        "totalCostK": round(total_cost, 1),
        "totalRevK": round(total_rev, 1),
        "netPnlK": round(total_rev - total_cost, 1),
        "roiPct": roi_pct,
        "maxDrawdownK": round(max_drawdown, 1),
        "maxLossStreak": max_loss_streak,
        "equityCurve": equity_curve,
    }


def auto_tune_weights_walkforward(
    daily_t2_lists: List[List[str]],
    daily_t2_sets: List[set],
    daily_db_tails: List[str],
    daily_dd_lists: List[List[str]],
    daily_stations: List[List[Dict]],
    region: str,
    daily_prim_t2: Optional[List[List[str]]] = None,
    sorted_dates: Optional[List[str]] = None,
) -> Dict:
    """Dò lưới 7 tổ hợp trọng số trên chuỗi Walk-Forward (đồng bộ 100% với JS) để tìm bộ trọng số tốt nhất."""
    candidates = [
        {"freq": 0.30, "cycle": 0.25, "cond": 0.25, "recent": 0.20, "label": "Cân bằng chuẩn (30/25/25/20)"},
        {"freq": 0.35, "cycle": 0.15, "cond": 0.35, "recent": 0.15, "label": "Kết hợp Z-Score + Markov (35/15/35/15)"},
        {"freq": 0.45, "cycle": 0.15, "cond": 0.20, "recent": 0.20, "label": "Ưu tiên Tần suất Z-Score (45/15/20/20)"},
        {"freq": 0.20, "cycle": 0.20, "cond": 0.40, "recent": 0.20, "label": "Ưu tiên Xích Markov & ĐB (20/20/40/20)"},
        {"freq": 0.20, "cycle": 0.15, "cond": 0.25, "recent": 0.40, "label": "Bám Đà rơi & Đầu/Đuôi câm (20/15/25/40)"},
        {"freq": 0.25, "cycle": 0.40, "cond": 0.20, "recent": 0.15, "label": "Đón điểm rơi Chu kỳ (25/40/20/15)"},
        {"freq": 0.15, "cycle": 0.30, "cond": 0.35, "recent": 0.20, "label": "Chu kỳ + Markov (15/30/35/20)"},
    ]
    n_per = len(daily_t2_lists)
    eval_start = max(5, n_per - 20)
    actual_eval = max(0, n_per - eval_start)
    cost_u = 23.0 if region == "mb" else 14.4
    pay_u = 80.0 if region == "mb" else 75.0

    best_cfg = candidates[0]
    if actual_eval < 2:
        return {
            "bestWeightsPct": {
                "freq": int(round(best_cfg["freq"] * 100)),
                "gap": int(round(best_cfg["cycle"] * 100)),
                "cond": int(round(best_cfg["cond"] * 100)),
                "recent": int(round(best_cfg["recent"] * 100)),
            },
            "label": best_cfg["label"],
            "hitRatePct": 0.0,
            "roiPct": 0.0,
            "totalNhay": 0,
            "evaluatedPeriods": 0,
            "tuningPeriods": 0,
        }

    prim_lists = daily_prim_t2 if daily_prim_t2 is not None else [
        extract_tails_from_prizes(recs[0]["prizes"])[0] for recs in daily_stations
    ]
    periods = []
    for t in range(eval_start, n_per):
        features = []
        _score_2d_slice(
            daily_t2_lists[:t], daily_t2_sets[:t], daily_db_tails[:t], {},
            struct_sig_override=_detect_structural_signals(prim_lists[:t], daily_db_tails[:t]),
            dow_info={"dates": sorted_dates[:t], "target_dow": _js_dow(sorted_dates[t])} if sorted_dates else None,
            tune_features=features,
        )
        periods.append((features, collections.Counter(prim_lists[t])))

    holdout = max(1, actual_eval // 4)
    tuning = periods[:-holdout]

    def evaluate(cand, sample):
        hits = []
        for features, cnt in sample:
            ranked = sorted(features, key=lambda x: (_weighted_score(cand, x[3]), x[1], x[2]), reverse=True)
            hits.append(sum(cnt[row[0]] for row in ranked[:6]))
        cost = len(sample) * 6 * cost_u
        return {
            "hitRatePct": _js_round(sum(n > 0 for n in hits) / len(sample) * 1000) / 10,
            "roiPct": _js_round((sum(hits) * pay_u - cost) / cost * 1000) / 10,
            "totalNhay": sum(hits),
            "evaluatedPeriods": len(sample),
        }

    def objective(cand):
        metrics = evaluate(cand, tuning)
        return metrics["roiPct"] * 0.65 + metrics["hitRatePct"] * 0.35

    best_cfg = max(candidates, key=objective)
    best_metrics = evaluate(best_cfg, periods[-holdout:])
    best_metrics["tuningPeriods"] = len(tuning)

    return {
        "bestWeightsPct": {
            "freq": int(round(best_cfg["freq"] * 100)),
            "gap": int(round(best_cfg["cycle"] * 100)),
            "cond": int(round(best_cfg["cond"] * 100)),
            "recent": int(round(best_cfg["recent"] * 100)),
        },
        "label": best_cfg["label"],
        **best_metrics,
    }



def _compute_special_patterns(daily_stations: List[List[Dict]], region: str) -> Dict:
    """Thống kê chu kỳ & số kỳ gan cho Tam hoa (AAA), Tứ quý (AAAA), Số gánh (ABA) và Đối xứng 4 số (ABBA)."""
    records = [rec for day_recs in daily_stations for rec in day_recs]
    total_tables = max(1, len(records))
    is_mb = region == "mb"
    s3, s4 = (23, 20) if is_mb else (17, 16)
    probs = {
        "tamHoa": 1.0 - (1.0 - 10.0 / 1000.0) ** s3,
        "tuQuy": 1.0 - (1.0 - 10.0 / 10000.0) ** s4,
        "soGanh": 1.0 - (1.0 - 90.0 / 1000.0) ** s3,
        "doiXung4": 1.0 - (1.0 - 90.0 / 10000.0) ** s4,
    }
    events = {k: [] for k in probs}
    for idx, rec in enumerate(records):
        _, t3, t4, db_v, _ = extract_tails_from_prizes(rec["prizes"])
        dmy = dt.date.fromisoformat(rec["draw_date"]).strftime("%d/%m/%Y")
        for s in t3:
            if len(s) == 3:
                if s[0] == s[1] == s[2]:
                    events["tamHoa"].append({"date": dmy, "station": rec["station"], "code": s, "db": db_v, "idx": idx})
                elif s[0] == s[2] and s[0] != s[1]:
                    events["soGanh"].append({"date": dmy, "station": rec["station"], "code": s, "db": db_v, "idx": idx})
        for s in t4:
            if len(s) == 4:
                if s[0] == s[1] == s[2] == s[3]:
                    events["tuQuy"].append({"date": dmy, "station": rec["station"], "code": s, "db": db_v, "idx": idx})
                elif s[0] == s[3] and s[1] == s[2] and s[0] != s[1]:
                    events["doiXung4"].append({"date": dmy, "station": rec["station"], "code": s, "db": db_v, "idx": idx})

    out = {}
    for k, evs in events.items():
        p = probs[k]
        last_ev = evs[-1] if evs else None
        out[k] = {
            "totalHits": len(evs),
            "probPct": round(p * 100.0, 2),
            "theoCycleTables": round(1.0 / p, 1),
            "actualCycleTables": round(total_tables / len(evs), 1) if evs else None,
            "currentGapTables": (total_tables - 1 - last_ev["idx"]) if last_ev else total_tables,
            "recent": list(reversed(evs[-15:])),
        }
    return out


BONG_DUONG_MAP: Dict[str, str] = {str(d): str((d + 5) % 10) for d in range(10)}


def extract_kep_giua(prizes: Dict[str, List[str]]) -> set:
    """Bắt các cặp 2 số kẹp giữa 2 chữ số giống nhau trong giải 4–6 số (vd: 4[28]4 -> 28)."""
    res = set()
    for vals in prizes.values():
        for v in vals:
            if len(v) >= 4:
                for i in range(len(v) - 3):
                    if v[i] == v[i + 3]:
                        res.add(v[i + 1 : i + 3])
    return res


def apply_diversity_guard(scored: List[Dict], limit: int = 6, max_per_head: int = 2) -> List[Dict]:
    """Chống lệch Đầu số ở Top 6: tối đa max_per_head số cùng Đầu trong Top 6, giữ nguyên phần còn lại."""
    chosen: List[Dict] = []
    deferred: List[Dict] = []
    head_cnt: collections.Counter = collections.Counter()
    for item in scored:
        h = item["num"][0]
        if len(chosen) < limit and head_cnt[h] < max_per_head:
            chosen.append(item)
            head_cnt[h] += 1
        else:
            deferred.append(item)
    while len(chosen) < limit and deferred:
        chosen.append(deferred.pop(0))
    return chosen + deferred


def _apply_region_adaptive_v44(
    scored_2d: List[Dict],
    region: str,
    prev_records: List[Dict],
    yest_records: List[Dict],
    recent_4_records: List[List[Dict]],
    auto_calibrate_map: Optional[Dict[str, float]] = None,
) -> List[Dict]:
    """
    Tinh chỉnh điểm theo quy luật thực nghiệm riêng từng miền (v4.4):
    - MB: Cầu ghép ĐB–G1, Kép giữa, Gan rơi 5–9 kỳ, Chạm ĐB.
    - MN: Gỡ bias Cầu lộn ĐB, ưu tiên Tiến/Lùi ĐB (±1), Nhịp nóng 4 kỳ & Liên thông T-1 toàn miền.
    - MT: Rơi G8 tuần trước, Rơi đa nháy, Liên thông T-1 ≥2 đài / ≥3 nháy, Kép bằng & Bóng dương ĐB (+5), trừ Gan sâu.
    """
    if not prev_records:
        return scored_2d

    prim_prev = prev_records[0]
    _, _, _, prev_db_full, _ = extract_tails_from_prizes(prim_prev["prizes"])
    prev_db = prev_db_full[-2:] if len(prev_db_full) >= 2 else ""
    prev_g1_list = prim_prev["prizes"].get("G1") or []
    prev_g1 = prev_g1_list[0][-2:] if prev_g1_list and len(prev_g1_list[0]) >= 2 else ""
    prev_g8 = {x[-2:] for x in (prim_prev["prizes"].get("G8") or []) if len(x) >= 2}
    prev_kep = extract_kep_giua(prim_prev["prizes"])

    prev_cnt: collections.Counter = collections.Counter()
    for r in prev_records:
        t2, _, _, _, _ = extract_tails_from_prizes(r["prizes"])
        prev_cnt.update(t2)

    yest_cnt: collections.Counter = collections.Counter()
    yest_st: collections.Counter = collections.Counter()
    for yr in yest_records:
        yt2, _, _, _, _ = extract_tails_from_prizes(yr["prizes"])
        yest_cnt.update(yt2)
        for n in set(yt2):
            yest_st[n] += 1

    freq4: collections.Counter = collections.Counter()
    for day_recs in recent_4_records:
        for r in day_recs:
            t2, _, _, _, _ = extract_tails_from_prizes(r["prizes"])
            freq4.update(t2)

    cau_dbg1 = set()
    if prev_db and prev_g1:
        cau_dbg1.add(prev_db[0] + prev_g1[1])
        cau_dbg1.add(prev_g1[0] + prev_db[1])

    adj_db = set()
    if prev_db and prev_db.isdigit():
        v = int(prev_db)
        adj_db = {f"{(v - 1) % 100:02d}", f"{(v + 1) % 100:02d}"}

    bong_duong_db = (BONG_DUONG_MAP[prev_db[0]] + BONG_DUONG_MAP[prev_db[1]]) if (len(prev_db) == 2 and prev_db.isdigit()) else ""
    cal_map = auto_calibrate_map or {}

    adjusted: List[Dict] = []
    for x in scored_2d:
        item = dict(x)
        n = item["num"]
        sc = float(item["score"])
        sigs = list(item.get("signals") or [])
        extra_tags: List[str] = []

        if region == "mb":
            if n in cau_dbg1:
                sc += 6.0
                sigs.append("cau_dbg1")
                extra_tags.append("Cầu ĐB–G1")
            if n in prev_kep:
                sc += 3.5
                sigs.append("kep_giua")
                extra_tags.append("Kẹp giữa")
            if 5 <= item.get("gapDays", 0) <= 9:
                sc += 3.5
            if prev_db and (n[0] in prev_db or n[1] in prev_db):
                sc += 2.0
            if "dau_cam" in sigs:
                sc -= 2.0
        elif region == "mn":
            if "cau_lon" in sigs:
                sc -= 6.5
                sigs = [s for s in sigs if s != "cau_lon"]
            if n in adj_db:
                sc += 5.5
                sigs.append("tien_lui_db")
                extra_tags.append("Tiến/lùi ĐB")
            if freq4[n] >= 2:
                sc += 4.0
                sigs.append("nong_4_ky")
                extra_tags.append("Nóng 4 kỳ")
            if yest_cnt[n] >= 2 or yest_st[n] >= 2:
                sc += 4.0
                sigs.append("yest_mien")
                extra_tags.append("Nổ T-1 miền")
            if prev_cnt[n] >= 2:
                sc += 5.0
            if item.get("gapDays", 0) >= max(10, item.get("avgGap", 5) * 2):
                sc -= 4.0
        elif region == "mt":
            if prev_cnt[n] >= 2:
                sc += 8.0
            if n in prev_g8:
                sc += 7.5
                sigs.append("roi_g8")
                extra_tags.append("Rơi G8")
            if yest_cnt[n] >= 3 or yest_st[n] >= 2:
                sc += 6.0
                sigs.append("yest_mien")
                extra_tags.append("Nổ T-1 miền")
            if n[0] == n[1]:
                sc += 4.5
                sigs.append("kep_bang")
                extra_tags.append("Kép bằng")
            if bong_duong_db and n == bong_duong_db:
                sc += 4.5
                sigs.append("bong_duong")
                extra_tags.append("Bóng dương ĐB")
            if freq4[n] >= 2:
                sc += 3.0
                sigs.append("nong_4_ky")
            if item.get("gapDays", 0) >= max(10, item.get("avgGap", 5) * 2):
                sc -= 6.0

        # Auto-Calibrate từ kết quả hậu kiểm >= 15 kỳ (bị chặn [-4, +4])
        for sk in set(sigs):
            if sk in cal_map:
                sc += max(-4.0, min(4.0, float(cal_map[sk])))

        item["score"] = int(min(97, max(20, round(sc))))
        item["signals"] = list(dict.fromkeys(sigs))
        if extra_tags:
            cur_tag = item.get("loRoiTag") or ""
            merged = ([cur_tag] if cur_tag else []) + extra_tags
            item["loRoiTag"] = " • ".join(merged[:2])
            if " • " + extra_tags[0] not in item.get("reason", ""):
                item["reason"] = f"{item.get('reason', '')} • {extra_tags[0]}"
        adjusted.append(item)

    adjusted.sort(key=lambda x: (x["score"], x["zScore"], x["freqCount"]), reverse=True)
    return apply_diversity_guard(adjusted, limit=6, max_per_head=2)


def analyze_region(
    draws: List[Dict],
    region: str,
    window_days: Optional[int] = None,
    weights: Optional[Dict[str, float]] = None,
    station: str = "all",
    include_backtest: bool = True,
    target_date_iso: Optional[str] = None,
    auto_calibrate_map: Optional[Dict[str, float]] = None,
) -> Dict:
    if window_days is None:
        window_days = DEFAULT_REGION_WINDOWS.get(region, 90)
    if weights is None:
        weights = {"freq": 0.30, "cycle": 0.25, "cond": 0.25, "recent": 0.20}

    station_counts = collections.Counter(d["station"] for d in draws)
    available_stations = [st for st, _ in station_counts.most_common()]

    full_by_date: Dict[str, List[Dict]] = collections.defaultdict(list)
    for d in draws:
        full_by_date[d["draw_date"]].append(d)

    filtered_draws = draws
    used_bayes_shrinkage = False
    st_only_draws: List[Dict] = []
    if station and station != "all":
        st_only_draws = [d for d in draws if d["station"] == station]
        if len(st_only_draws) >= 10:
            filtered_draws = st_only_draws
        elif st_only_draws:
            used_bayes_shrinkage = True
            filtered_draws = draws

    by_date: Dict[str, List[Dict]] = collections.defaultdict(list)
    for d in filtered_draws:
        by_date[d["draw_date"]].append(d)

    all_sorted_dates = sorted(by_date.keys())
    if all_sorted_dates:
        latest_dt = dt.date.fromisoformat(all_sorted_dates[-1])
        cutoff_iso = (latest_dt - dt.timedelta(days=max(7, window_days) - 1)).isoformat()
        sorted_dates = [d for d in all_sorted_dates if d >= cutoff_iso]
    else:
        sorted_dates = []

    num_periods = max(1, len(sorted_dates))
    total_tables = sum(len(by_date[d]) for d in sorted_dates)

    daily_t2_sets: List[set] = []
    daily_t2_lists: List[List[str]] = []
    daily_t3_lists: List[List[str]] = []
    daily_t4_lists: List[List[str]] = []
    daily_dd_lists: List[List[str]] = []
    daily_db_tails: List[str] = []
    daily_stations: List[List[Dict]] = []
    all_station_t2_sets: List[set] = []
    daily_two_station_sets: List[set] = []

    for d_iso in sorted_dates:
        day_records = by_date[d_iso]
        day_t2, day_t3, day_t4, day_dd = [], [], [], []
        db_tail = ""
        for rec in day_records:
            t2, t3, t4, db_val, dd_2d = extract_tails_from_prizes(rec["prizes"])
            day_t2.extend(t2)
            day_t3.extend(t3)
            day_t4.extend(t4)
            day_dd.extend(dd_2d)
            all_station_t2_sets.append(set(t2))
            if not db_tail and len(db_val) >= 2:
                db_tail = db_val[-2:]
        daily_t2_lists.append(day_t2)
        daily_t2_sets.append(set(day_t2))
        daily_t3_lists.append(day_t3)
        daily_t4_lists.append(day_t4)
        daily_dd_lists.append(day_dd)
        daily_db_tails.append(db_tail)
        daily_stations.append(day_records)

        primary_st = day_records[0]
        p_t2, _, _, _, _ = extract_tails_from_prizes(primary_st["prizes"])
        union_2st = set(p_t2)
        sibling_recs = [r for r in full_by_date[d_iso] if r["station"] != primary_st["station"]]
        if sibling_recs:
            sib_t2, _, _, _, _ = extract_tails_from_prizes(sibling_recs[0]["prizes"])
            union_2st |= set(sib_t2)
        daily_two_station_sets.append(union_2st)

    daily_prim_t2 = [extract_tails_from_prizes(recs[0]["prizes"])[0] for recs in daily_stations]
    structural_signals = _detect_structural_signals(daily_prim_t2, daily_db_tails)
    structural_signals["scopeStation"] = daily_stations[-1][0]["station"] if daily_stations else "Đài chính" 
    today_vn_iso = dt.datetime.now(VN_TZ).date().isoformat()
    latest_iso = sorted_dates[-1] if sorted_dates else today_vn_iso
    target_iso = target_date_iso or (today_vn_iso if latest_iso < today_vn_iso else (dt.date.fromisoformat(latest_iso) + dt.timedelta(days=1)).isoformat())
    main_dow_info = {"dates": sorted_dates, "target_dow": _js_dow(target_iso)}
    scored_2d = _score_2d_slice(
        daily_t2_lists,
        daily_t2_sets,
        daily_db_tails,
        weights,
        daily_dd_lists,
        struct_sig_override=structural_signals,
        dow_info=main_dow_info,
    )

    if used_bayes_shrinkage and st_only_draws:
        n_own = len(st_only_draws)
        alpha = n_own / (n_own + 8.0)
        own_t2_lists, own_t2_sets, own_db_tails, own_dd_lists = [], [], [], []
        for rec in st_only_draws:
            t2, _, _, db_v, dd_v = extract_tails_from_prizes(rec["prizes"])
            own_t2_lists.append(t2)
            own_t2_sets.append(set(t2))
            own_db_tails.append(db_v[-2:] if len(db_v) >= 2 else "")
            own_dd_lists.append(dd_v)
        own_scored = {x["num"]: x for x in _score_2d_slice(own_t2_lists, own_t2_sets, own_db_tails, weights, own_dd_lists)}
        for item in scored_2d:
            o = own_scored[item["num"]]
            item["score"] = int(round((1.0 - alpha) * item["score"] + alpha * o["score"]))
            item["ddScore"] = round((1.0 - alpha) * item["ddScore"] + alpha * o["ddScore"], 1)
        scored_2d.sort(key=lambda x: (x["score"], x["zScore"], x["freqCount"]), reverse=True)

    # Áp dụng Bộ Logic Thích Ứng Theo Từng Miền (v4.4) + Liên thông T-1 + Diversity Guard
    yest_iso = (dt.date.fromisoformat(target_iso) - dt.timedelta(days=1)).isoformat()
    yest_records = full_by_date.get(yest_iso, [])
    prev_records = daily_stations[-1] if daily_stations else []
    recent_4_records = daily_stations[-4:] if daily_stations else []
    scored_2d = _apply_region_adaptive_v44(
        scored_2d,
        region,
        prev_records,
        yest_records,
        recent_4_records,
        auto_calibrate_map=auto_calibrate_map,
    )

    today_confidence = compute_period_confidence(
        scored_2d, structural_signals["muteHeads"], structural_signals["muteTails"]
    )
    dau_duoi_ranked = sorted(scored_2d, key=lambda x: (x["ddScore"], x["ddHits"], x["score"]), reverse=True)

    cang3_counter = collections.Counter(s[0] for day in daily_t3_lists for s in day if len(s) == 3)
    cang4_counter = collections.Counter(s[0] for day in daily_t4_lists for s in day if len(s) == 4)
    top_cang3 = [d for d, _ in cang3_counter.most_common(4)] or ["0", "5", "8", "9"]
    top_cang4 = [d for d, _ in cang4_counter.most_common(4)] or ["9", "3", "4", "1"]

    scored_3d, scored_4d = [], []
    for idx, item in enumerate(scored_2d[:8]):
        c3 = top_cang3[idx % len(top_cang3)]
        c4 = top_cang4[idx % len(top_cang4)]
        scored_3d.append({
            "num": f"{c3}{item['num']}",
            "base2D": item["num"],
            "score": max(45, item["score"] - 4 - (idx % 3)),
            "reason": f"Càng {c3} (mật độ cao) + Đuôi {item['num']} (Z={item['zScore']:+.2f}, {item['score']}đ)",
        })
        scored_4d.append({
            "num": f"{c4}{c3}{item['num']}",
            "base2D": item["num"],
            "score": max(40, item["score"] - 8 - (idx % 4)),
            "reason": f"Tổ hợp {c4}{c3} + Cặp {item['num']} (Markov {item['markovPct']}%)",
        })

    da_thang_pairs = _compute_pair_lift_candidates(all_station_t2_sets, scored_2d, top_k_pool=15, limit=4)
    da_xien_pairs = _compute_pair_lift_candidates(daily_two_station_sets, scored_2d, top_k_pool=15, limit=4)

    if not include_backtest:
        return {
            "region": region,
            "station": station,
            "availableStations": available_stations,
            "usedBayesShrinkage": used_bayes_shrinkage,
            "windowDays": window_days,
            "periodsAnalyzed": num_periods,
            "tablesAnalyzed": total_tables,
            "latestDate": dt.date.fromisoformat(sorted_dates[-1]).strftime("%d/%m/%Y") if sorted_dates else "",
            "confidence": today_confidence,
            "structuralSignals": structural_signals,
            "cang3": top_cang3,
            "cang4": top_cang4,
            "top2D": scored_2d,
            "dauDuoiTop": dau_duoi_ranked[:8],
            "top3D": scored_3d,
            "top4D": scored_4d,
            "daThangPairs": da_thang_pairs,
            "daXienPairs": da_xien_pairs,
        }

    cross_station_pairs = _compute_cross_station_matrix(full_by_date, scored_2d, limit=4)
    auto_tuned = auto_tune_weights_walkforward(
        daily_t2_lists, daily_t2_sets, daily_db_tails, daily_dd_lists, daily_stations, region,
        daily_prim_t2=daily_prim_t2, sorted_dates=sorted_dates,
    )

    multiset_3d = collections.Counter("".join(sorted(s)) for day in daily_t3_lists for s in day if len(s) == 3)
    multiset_4d = collections.Counter("".join(sorted(s)) for day in daily_t4_lists for s in day if len(s) == 4)

    is_mb = region == "mb"
    bao_dao_3d = []
    for key, cnt in multiset_3d.most_common(3):
        perms = unique_permutations(key)
        bao_dao_3d.append({
            "setKey": key,
            "loops": len(perms),
            "perms": perms,
            "histHits": cnt,
            "probPct": calc_bao_lo_prob(len(perms), 1000, 23 if is_mb else 17),
        })

    bao_dao_4d = []
    for key, cnt in multiset_4d.most_common(2):
        perms = unique_permutations(key)
        bao_dao_4d.append({
            "setKey": key,
            "loops": len(perms),
            "perms": perms,
            "histHits": cnt,
            "probPct": calc_bao_lo_prob(len(perms), 10000, 20 if is_mb else 16),
        })

    # === KIỂM CHỨNG NGƯỢC ĐA KÈO CÓ ĐẾM ĐA NHÁY & CHỈ SỐ ĐỘ TIN CẬY ===
    bt_chrono = []
    bt_stats = {
        "baoLo2s": {"hitDays": 0, "totalNhay": 0},
        "dauDuoi": {"hitDays": 0, "totalNhay": 0},
        "daThang": {"hitDays": 0, "totalNhay": 0},
        "daXien": {"hitDays": 0, "totalNhay": 0},
        "baoLo3s": {"hitDays": 0, "totalNhay": 0},
    }
    eval_start = max(5, num_periods - 25)

    daily_station_t2_sets = [
        [set(extract_tails_from_prizes(r["prizes"])[0]) for r in day_recs]
        for day_recs in daily_stations
    ]
    prev_st_sets = [s for day_sets in daily_station_t2_sets[:eval_start] for s in day_sets]

    for t in range(eval_start, num_periods):
        if t > eval_start:
            prev_st_sets.extend(daily_station_t2_sets[t - 1])
        prev_struct = _detect_structural_signals(daily_prim_t2[:t], daily_db_tails[:t])
        prev_dow_info = {"dates": sorted_dates[:t], "target_dow": _js_dow(sorted_dates[t])}
        prev_scored = _score_2d_slice(
            daily_t2_lists[:t],
            daily_t2_sets[:t],
            daily_db_tails[:t],
            weights,
            daily_dd_lists[:t],
            struct_sig_override=prev_struct,
            dow_info=prev_dow_info,
        )
        prev_conf = compute_period_confidence(prev_scored, prev_struct["muteHeads"], prev_struct["muteTails"])
        prev_dd_ranked = sorted(prev_scored, key=lambda x: (x["ddScore"], x["ddHits"], x["score"]), reverse=True)
        prev_c3_cnt = collections.Counter(s[0] for day in daily_t3_lists[:t] for s in day if len(s) == 3)
        prev_c3 = [d for d, _ in prev_c3_cnt.most_common(4)] or ["0", "5", "8", "9"]
        pred_da_thang = _compute_pair_lift_candidates(prev_st_sets, prev_scored, top_k_pool=12, limit=3)
        pred_da_xien = _compute_pair_lift_candidates(daily_two_station_sets[:t], prev_scored, top_k_pool=12, limit=3)

        pred_baolo6 = [x["num"] for x in prev_scored[:6]]
        pred_top10 = [x["num"] for x in prev_scored[:10]]
        pred_dd4 = [x["num"] for x in prev_dd_ranked[:4]]
        pred_3s5 = [f"{prev_c3[i % len(prev_c3)]}{prev_scored[i]['num']}" for i in range(5)]

        primary_rec = daily_stations[t][0]
        p_t2, p_t3, _, db_actual, dd_actual = extract_tails_from_prizes(primary_rec["prizes"])
        p_t2_cnt = collections.Counter(p_t2)
        p_t3_cnt = collections.Counter(p_t3)
        dd_cnt = collections.Counter(dd_actual)

        two_st_list = list(p_t2)
        sibs = [r for r in full_by_date[sorted_dates[t]] if r["station"] != primary_rec["station"]]
        sib_name = ""
        if sibs:
            s2_t2, _, _, _, _ = extract_tails_from_prizes(sibs[0]["prizes"])
            two_st_list.extend(s2_t2)
            sib_name = sibs[0]["station"]
        two_st_cnt = collections.Counter(two_st_list)

        hit_baolo6 = [n for n in pred_baolo6 if p_t2_cnt[n] > 0]
        nhay_baolo6 = sum(p_t2_cnt[n] for n in pred_baolo6)
        hit_top10 = [n for n in pred_top10 if p_t2_cnt[n] > 0]

        hit_dd4 = [n for n in pred_dd4 if dd_cnt[n] > 0]
        nhay_dd4 = sum(dd_cnt[n] for n in pred_dd4)

        hit_da_thang = [p["pair"] for p in pred_da_thang if p_t2_cnt[p["a"]] > 0 and p_t2_cnt[p["b"]] > 0]
        nhay_da_thang = sum(min(p_t2_cnt[p["a"]], p_t2_cnt[p["b"]]) for p in pred_da_thang)

        hit_da_xien = [p["pair"] for p in pred_da_xien if two_st_cnt[p["a"]] > 0 and two_st_cnt[p["b"]] > 0]
        nhay_da_xien = sum(min(two_st_cnt[p["a"]], two_st_cnt[p["b"]]) for p in pred_da_xien)

        hit_3s5 = [n for n in pred_3s5 if p_t3_cnt[n] > 0]
        nhay_3s5 = sum(p_t3_cnt[n] for n in pred_3s5)

        if nhay_baolo6 > 0:
            bt_stats["baoLo2s"]["hitDays"] += 1
            bt_stats["baoLo2s"]["totalNhay"] += nhay_baolo6
        if nhay_dd4 > 0:
            bt_stats["dauDuoi"]["hitDays"] += 1
            bt_stats["dauDuoi"]["totalNhay"] += nhay_dd4
        if nhay_da_thang > 0:
            bt_stats["daThang"]["hitDays"] += 1
            bt_stats["daThang"]["totalNhay"] += nhay_da_thang
        if nhay_da_xien > 0:
            bt_stats["daXien"]["hitDays"] += 1
            bt_stats["daXien"]["totalNhay"] += nhay_da_xien
        if nhay_3s5 > 0:
            bt_stats["baoLo3s"]["hitDays"] += 1
            bt_stats["baoLo3s"]["totalNhay"] += nhay_3s5

        bt_chrono.append({
            "date": dt.date.fromisoformat(sorted_dates[t]).strftime("%d/%m/%Y"),
            "iso": sorted_dates[t],
            "station": primary_rec["station"],
            "siblingStation": sib_name,
            "confidenceScore": prev_conf["score"],
            "db": db_actual or "---",
            "dauReal": " ".join(primary_rec["prizes"].get("G8") or primary_rec["prizes"].get("G7") or []),
            "top2": pred_baolo6[:5],
            "top3": pred_3s5[:3],
            "hits": len(hit_top10),
            "matchedNums": hit_top10,
            "predBaoLo6": pred_baolo6,
            "hitBaoLo6": hit_baolo6,
            "nhayBaoLo6": nhay_baolo6,
            "predDauDuoi4": pred_dd4,
            "hitDauDuoi4": hit_dd4,
            "nhayDauDuoi4": nhay_dd4,
            "predDaThang": [p["pair"] for p in pred_da_thang],
            "hitDaThang": hit_da_thang,
            "nhayDaThang": nhay_da_thang,
            "predDaXien": [p["pair"] for p in pred_da_xien],
            "hitDaXien": hit_da_xien,
            "nhayDaXien": nhay_da_xien,
            "pred3s5": pred_3s5,
            "hit3s5": hit_3s5,
            "nhay3s5": nhay_3s5,
        })

    roi_simulations = {
        m: simulate_roi_backtest(bt_chrono, region, m)
        for m in ("baoLo2s", "dauDuoi", "daThang", "daXien", "baoLo3s")
    }
    roi_filtered_conf = simulate_roi_backtest(bt_chrono, region, "baoLo2s", min_confidence=76)

    backtest_rows = list(reversed(bt_chrono))
    total_bt = max(1, len(backtest_rows))

    p_1num_1st = 0.2377 if is_mb else 0.1655
    p_1num_2st = 0.2377 if is_mb else (1.0 - (1.0 - 0.1655) ** 2)
    theo_baolo6 = round((1.0 - (1.0 - p_1num_1st) ** 6) * 100.0, 1)
    theo_dd4 = round((1.0 - ((100 - 4) / 100.0) ** (5 if is_mb else 2)) * 100.0, 1)
    theo_dathang3 = round((1.0 - (1.0 - (p_1num_1st ** 2)) ** 3) * 100.0, 1)
    theo_daxien3 = round((1.0 - (1.0 - (p_1num_2st ** 2)) ** 3) * 100.0, 1)
    theo_3s5 = round((1.0 - (1.0 - 5 / 1000.0) ** (23 if is_mb else 17)) * 100.0, 1)

    multi_mode_summary = {
        "evaluatedPeriods": total_bt,
        "baoLo2s": {
            "label": "Bao Lô 2s (Top 6)",
            "hitDays": bt_stats["baoLo2s"]["hitDays"],
            "hitRatePct": round((bt_stats["baoLo2s"]["hitDays"] / total_bt) * 100.0, 1),
            "avgHits": round(bt_stats["baoLo2s"]["totalNhay"] / total_bt, 2),
            "theoreticalPct": theo_baolo6,
            "roi": roi_simulations["baoLo2s"],
            "roiWithNoBetFilter": roi_filtered_conf,
        },
        "dauDuoi": {
            "label": "Đầu – Đuôi (Top 4)",
            "hitDays": bt_stats["dauDuoi"]["hitDays"],
            "hitRatePct": round((bt_stats["dauDuoi"]["hitDays"] / total_bt) * 100.0, 1),
            "avgHits": round(bt_stats["dauDuoi"]["totalNhay"] / total_bt, 2),
            "theoreticalPct": theo_dd4,
            "roi": roi_simulations["dauDuoi"],
        },
        "daThang": {
            "label": "Số Đá 1 đài (3 cặp)",
            "hitDays": bt_stats["daThang"]["hitDays"],
            "hitRatePct": round((bt_stats["daThang"]["hitDays"] / total_bt) * 100.0, 1),
            "avgHits": round(bt_stats["daThang"]["totalNhay"] / total_bt, 2),
            "theoreticalPct": theo_dathang3,
            "roi": roi_simulations["daThang"],
        },
        "daXien": {
            "label": "Đá Xiên 2 đài (3 cặp)" if not is_mb else "Xiên 2 MB (3 cặp)",
            "hitDays": bt_stats["daXien"]["hitDays"],
            "hitRatePct": round((bt_stats["daXien"]["hitDays"] / total_bt) * 100.0, 1),
            "avgHits": round(bt_stats["daXien"]["totalNhay"] / total_bt, 2),
            "theoreticalPct": theo_daxien3,
            "roi": roi_simulations["daXien"],
        },
        "baoLo3s": {
            "label": "Bao Lô 3 Càng (Top 5)",
            "hitDays": bt_stats["baoLo3s"]["hitDays"],
            "hitRatePct": round((bt_stats["baoLo3s"]["hitDays"] / total_bt) * 100.0, 1),
            "avgHits": round(bt_stats["baoLo3s"]["totalNhay"] / total_bt, 2),
            "theoreticalPct": theo_3s5,
            "roi": roi_simulations["baoLo3s"],
        },
    }

    hit_rate_pct = multi_mode_summary["baoLo2s"]["hitRatePct"]
    avg_hits = multi_mode_summary["baoLo2s"]["avgHits"]

    latest_day_records = daily_stations[-1] if daily_stations else []
    latest_summary_parts = []
    for rec in latest_day_records[:3]:
        db_v = (rec["prizes"].get("DB") or [""])[0]
        g8_or_g7 = ", ".join(rec["prizes"].get("G8") or rec["prizes"].get("G7") or [])
        latest_summary_parts.append(f"{rec['station']} ĐB: <b>{db_v}</b> (Đầu: <b>{g8_or_g7}</b>)")

    max_gap_item = max(scored_2d, key=lambda x: x["gapDays"]) if scored_2d else {"num": "00", "gapDays": 0, "avgGap": 3}

    return {
        "region": region,
        "station": station,
        "availableStations": available_stations,
        "usedBayesShrinkage": used_bayes_shrinkage,
        "windowDays": window_days,
        "periodsAnalyzed": num_periods,
        "tablesAnalyzed": total_tables,
        "latestDate": dt.date.fromisoformat(sorted_dates[-1]).strftime("%d/%m/%Y") if sorted_dates else "",
        "oldestDate": dt.date.fromisoformat(sorted_dates[0]).strftime("%d/%m/%Y") if sorted_dates else "",
        "latestResultHtml": " | ".join(latest_summary_parts),
        "confidence": today_confidence,
        "structuralSignals": structural_signals,
        "crossStationPairs": cross_station_pairs,
        "autoTunedWeights": auto_tuned,
        "cang3": top_cang3,
        "cang4": top_cang4,
        "maxGapItem": max_gap_item,
        "hitRatePct": hit_rate_pct,
        "avgHitsPerPeriod": avg_hits,
        "hitDaysText": f"{multi_mode_summary['baoLo2s']['hitDays']}/{total_bt} kỳ nổ (TB {avg_hits} nháy/kỳ)",
        "top2D": scored_2d,
        "dauDuoiTop": dau_duoi_ranked[:8],
        "top3D": scored_3d,
        "top4D": scored_4d,
        "daThangPairs": da_thang_pairs,
        "daXienPairs": da_xien_pairs,
        "baoDao3D": bao_dao_3d,
        "baoDao4D": bao_dao_4d,
        "specialPatterns": _compute_special_patterns(daily_stations, region),
        "multiModeBacktest": multi_mode_summary,
        "backtest": backtest_rows,
    }
