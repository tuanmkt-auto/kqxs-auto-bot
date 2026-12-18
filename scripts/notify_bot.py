#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TUẤN AI — Bot Thông Báo Tự Động Telegram & Email (v4.2)
- Hỗ trợ 3 chế độ:
  1. morning   : Nhận định sáng sớm các đài mở thưởng hôm nay (MB, MN, MT, Vietlott).
  2. post_draw : Đối soát +5p sau giờ quay từng miền + tính tỉ lệ % trúng hôm nay & tích lũy.
  3. legacy    : Bản tin tổng hợp từ latest_analytics.json.
- Tự động tách tin nhắn nếu vượt 3.900 ký tự để tránh lỗi giới hạn 4.096 ký tự của Telegram.
"""

import argparse
import email.mime.multipart
import email.mime.text
import html
import json
import os
import re
import smtplib
from typing import Dict, List, Set

import requests

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_JSON_PATH = os.path.join(BASE_DIR, "data", "latest_analytics.json")
DEFAULT_MORNING_PATH = os.path.join(BASE_DIR, "data", "morning_briefing.json")
DEFAULT_POST_DRAW_PATH = os.path.join(BASE_DIR, "data", "post_draw_report.json")


def strip_html(s: str) -> str:
    return re.sub(r"<[^>]+>", "", s or "")


def esc(s: str) -> str:
    return html.escape(str(s or ""), quote=False)


def format_daily_briefing_html(payload: Dict, regions_filter: Set[str]) -> str:
    gen_at = esc(payload.get("generatedAt", ""))
    lines = [
        "🎯 <b>TUẤN AI — BẢN TIN KQXS TỰ ĐỘNG</b>",
        f"🕒 Cập nhật: <code>{gen_at}</code> (Nguồn: Minh Ngọc / Xoso / Đại Phát)",
        "",
    ]

    reg_names = {"mb": "MIỀN BẮC (90d)", "mn": "MIỀN NAM (180d)", "mt": "MIỀN TRUNG (180d)"}
    for rk in ("mb", "mn", "mt"):
        if rk not in regions_filter:
            continue
        r = (payload.get("regions") or {}).get(rk)
        if not r:
            continue
        conf = r.get("confidence") or {}
        sig = r.get("structuralSignals") or {}
        top6 = [x["num"] for x in (r.get("top2D") or [])[:6]]
        dd4 = [x["num"] for x in (r.get("dauDuoiTop") or [])[:4]]
        pairs = [p["pair"] for p in (r.get("daXienPairs") or r.get("daThangPairs") or [])[:2]]
        c3 = [x["num"] for x in (r.get("top3D") or [])[:3]]

        conf_badge = "✅ VÀO KÈO" if conf.get("recommendBet", True) else "⚠️ NHIỄU CAO (NÊN BỎ KỲ)"
        mute_parts = []
        if sig.get("muteHeads"):
            mute_parts.append(f"Đầu câm: {','.join(sig['muteHeads'])}")
        if sig.get("muteTails"):
            mute_parts.append(f"Đuôi câm: {','.join(sig['muteTails'])}")
        mute_str = f" | {esc(' • '.join(mute_parts))}" if mute_parts else ""

        lines.append(f"📌 <b>{reg_names[rk]}</b> — Kỳ mới nhất <code>{esc(r.get('latestDate', ''))}</code>")
        lines.append(f"• KQ gần nhất: {esc(strip_html(r.get('latestResultHtml', '')))}")
        lines.append(f"• Độ hội tụ: <b>{conf.get('score', 75)}/100</b> ({conf_badge}){mute_str}")
        lines.append(f"• Bao Lô 2s (Top 6): <code>{esc(', '.join(top6))}</code>")
        lines.append(f"• Đầu–Đuôi (Top 4): <code>{esc(', '.join(dd4))}</code> | 3 Càng: <code>{esc(', '.join(c3))}</code>")
        if pairs:
            lines.append(f"• Cặp Đá / Xiên (Pair Lift): <code>{esc(' | '.join(pairs))}</code>")
        lines.append("")

    if "vietlott" in regions_filter:
        vl = payload.get("vietlott") or {}
        m645 = vl.get("mega645") or {}
        if m645:
            wheel8 = m645.get("wheel8") or {}
            jp_m = (m645.get("history") or [{}])[0].get("jackpot") or "Đang cập nhật"
            lines.append(f"🎱 <b>VIETLOTT MEGA 6/45</b> (Jackpot: <code>{esc(jp_m)}</code>)")
            lines.append(f"• Bóng nóng 180 ngày: <code>{esc(', '.join((m645.get('hotBalls') or [])[:8]))}</code>")
            if wheel8.get("tickets"):
                t_preview = " | ".join("-".join(t) for t in wheel8["tickets"][:2])
                lines.append(f"• Bao rút gọn 8 bóng → 4 vé (tiết kiệm 85.7%): <code>{esc(t_preview)} ...</code>")
            lines.append("")

        p655 = vl.get("power655") or {}
        if p655:
            jp_p = (p655.get("history") or [{}])[0].get("jackpot") or "Đang cập nhật"
            lines.append(f"🔴 <b>VIETLOTT POWER 6/55</b> (Jackpot 1: <code>{esc(jp_p)}</code>)")
            lines.append(f"• Bóng nóng 180 ngày: <code>{esc(', '.join((p655.get('hotBalls') or [])[:8]))}</code>")
            lines.append("")

    lines.append("<i>Lưu ý kỷ luật: Dữ liệu tham khảo thống kê quá khứ; luôn đi tiền Đều tay (Flat), bật ngưỡng Bỏ kỳ &amp; Stop-Loss.</i>")
    return "\n".join(lines)


def format_morning_briefing_html(payload: Dict, regions_filter: Set[str]) -> str:
    d_str = esc(payload.get("date", ""))
    wd_str = esc(payload.get("weekday", ""))
    lines = [
        f"☀️ <b>TUẤN AI — NHẬN ĐỊNH KQXS SÁNG {wd_str.upper()} ({d_str})</b>",
        "🔒 <i>Đã chốt Snapshot dự đoán từng đài hôm nay để đối soát sau giờ quay</i>",
        "",
    ]
    reg_titles = {"mn": "MIỀN NAM (16h15)", "mt": "MIỀN TRUNG (17h15)", "mb": "MIỀN BẮC (18h15)"}
    for rk in ("mn", "mt", "mb"):
        if rk not in regions_filter:
            continue
        st_list = (payload.get("regions") or {}).get(rk) or []
        if not st_list:
            continue
        lines.append(f"📌 <b>{reg_titles[rk]}</b>")
        for item in st_list:
            conf = item.get("confidence") or {}
            sc = conf.get("score", 75)
            badge = "✅ VÀO KÈO" if conf.get("recommendBet", True) else "⚠️ NHIỄU CAO (NÊN BỎ)"
            top2d = ", ".join(item.get("top2D") or [])
            dd4 = ", ".join(item.get("dauDuoiTop") or [])
            c3 = ", ".join(item.get("top3D") or [])
            pairs = " | ".join(item.get("pairs") or [])
            lines.append(f"• <b>{esc(item.get('station'))}</b> (Hội tụ <b>{sc}/100</b> {badge})")
            lines.append(f"  ↳ Lô 2s (6 số): <code>{esc(top2d)}</code>")
            lines.append(f"  ↳ ĐĐ: <code>{esc(dd4)}</code> | 3C: <code>{esc(c3)}</code>")
            if pairs:
                lines.append(f"  ↳ Đá/Xiên: <code>{esc(pairs)}</code>")
        lines.append("")

    if "vietlott" in regions_filter:
        vl = payload.get("vietlott") or {}
        for gk, g_label in (("mega645", "🎱 VIETLOTT MEGA 6/45 (Tối nay)"), ("power655", "🔴 VIETLOTT POWER 6/55 (Tối nay)")):
            gv = vl.get(gk)
            if not gv:
                continue
            lines.append(f"<b>{g_label}</b> (Jackpot: <code>{esc(gv.get('latestJackpot', ''))}</code>)")
            lines.append(f"• 8 bóng nóng: <code>{esc(', '.join(gv.get('hotBalls') or []))}</code>")
            tks = gv.get("wheel8Tickets") or []
            if tks:
                t_str = " | ".join("-".join(t) for t in tks)
                lines.append(f"• 4 vé rút gọn: <code>{esc(t_str)}</code>")
            lines.append("")

    lines.append("<i>Chúc anh ngày mới rực rỡ! Sau mỗi đài quay +5p bot sẽ tự gửi báo cáo đối soát &amp; tỉ lệ % trúng.</i>")
    return "\n".join(lines)


def format_post_draw_report_html(payload: Dict, regions_filter: Set[str]) -> str:
    d_str = esc(payload.get("date", ""))
    wd_str = esc(payload.get("weekday", ""))
    lines = [
        f"📊 <b>TUẤN AI — ĐỐI SOÁT KQXS SAU XỔ ({wd_str} {d_str})</b>",
        "",
    ]
    reg_titles = {"mn": "MIỀN NAM", "mt": "MIỀN TRUNG", "mb": "MIỀN BẮC"}
    for rk in ("mn", "mt", "mb"):
        if rk not in regions_filter:
            continue
        grades = (payload.get("regions") or {}).get(rk) or []
        if not grades:
            continue
        lines.append(f"📌 <b>{reg_titles[rk]}</b>")
        reg_total_st = 0
        reg_won_st = 0
        reg_total_nhay = 0
        for g in grades:
            st_name = esc(g.get("station", ""))
            if g.get("pendingResult"):
                lines.append(f"• <b>{st_name}</b>: ⏳ Nguồn web chưa cập nhật đủ kết quả hôm nay.")
                continue
            reg_total_st += 1
            conf = g.get("confidence") or {}
            rec_badge = "✅" if conf.get("recommendBet", True) else "⚠️"
            hit_items = g.get("hitItems") or []
            u_hits = g.get("uniqueHits", 0)
            tot_cnt = g.get("totalCount", 6)
            nhay = g.get("totalNhay", 0)
            pct = g.get("hitRatePct", 0.0)
            if nhay > 0:
                reg_won_st += 1
                reg_total_nhay += nhay
                hit_parts = []
                for x in hit_items:
                    nh_tag = f"x{x['nhay']}" if x["nhay"] > 1 else ""
                    sc_tag = f"{x['score']}đ·#{x['rank']}" if x.get("score") is not None else ""
                    detail = f"({', '.join(p for p in (nh_tag, sc_tag) if p)})" if (nh_tag or sc_tag) else ""
                    hit_parts.append(f"{x['num']}{detail}")
                hit_desc = ", ".join(hit_parts)
                status_str = f"🎯 <b>TRÚNG {u_hits}/{tot_cnt} ({pct}%) — {nhay} nháy:</b> <code>{esc(hit_desc)}</code>"
            else:
                status_str = f"❌ Trượt 0/{tot_cnt} (0%)"

            lines.append(f"• <b>{st_name}</b> ({rec_badge} {conf.get('score', 75)}đ) | ĐB: <code>{esc(g.get('actualDB'))}</code> (Đầu: <code>{esc(g.get('actualHead'))}</code>)")
            lines.append(f"  ↳ Bao Lô: {status_str}")
            sa = g.get("scoreAudit")
            if sa and sa.get("buckets"):
                b_str = " | ".join(f"{b['key']}: {b['hits']}/{b['pool']}({b['hitPct']}%)" for b in sa["buckets"] if b["pool"] > 0)
                rank_ok = "✅" if sa.get("actualAvgRank", 50.5) <= 50.5 else "⚠️"
                lines.append(f"  ↳ 📊 <i>Điểm các số vừa ra:</i> <code>{esc(b_str)}</code>")
                lines.append(f"  ↳ <i>TB số ra:</i> <b>{sa.get('actualAvgScore')}đ</b> (Hạng TB <b>#{sa.get('actualAvgRank')}/100</b> {rank_ok})")
            extras = []
            if g.get("ddHits"):
                extras.append(f"ĐĐ trúng: {','.join(g['ddHits'])}")
            if g.get("c3Hits"):
                extras.append(f"3C trúng: {','.join(g['c3Hits'])}")
            if g.get("pairHits"):
                extras.append(f"Đá/Xiên: {' | '.join(g['pairHits'])}")
            if extras:
                lines.append(f"  ↳ 🎉 <b>{esc(' • '.join(extras))}</b>")

        if reg_total_st > 0:
            day_win_pct = round(reg_won_st / reg_total_st * 100.0, 1)
            lines.append(f"📍 <i>Tổng kết {reg_titles[rk]} hôm nay:</i> <b>{reg_won_st}/{reg_total_st} đài nổ ({day_win_pct}%)</b> • Tổng <b>{reg_total_nhay} nháy</b>")

        cum = (payload.get("cumulative") or {}).get(rk) or {}
        if cum.get("totalStations", 0) > 0:
            lines.append(
                f"📈 <i>Tỉ lệ tích lũy {cum['days']} ngày:</i> <b>{cum['wonStations']}/{cum['totalStations']} đài nổ ({cum['stationWinRatePct']}%)</b>"
                f" | Riêng kèo ✅ ≥74đ: <b>{cum['recWon']}/{cum['recTotal']} ({cum['recWinRatePct']}%)</b>"
                f" | TB trúng dàn: <b>{cum['avgHitRatePct']}%</b>"
            )
            advice_list = cum.get("logicAdvice") or []
            if advice_list:
                lines.append(f"🧠 <i>Đề xuất logic:</i> {esc(' '.join(advice_list[:2]))}")
        lines.append("")

    if "vietlott" in regions_filter:
        vl = payload.get("vietlott") or {}
        for gk, g_label in (("mega645", "🎱 VIETLOTT MEGA 6/45"), ("power655", "🔴 VIETLOTT POWER 6/55")):
            vg = vl.get(gk)
            if not vg:
                continue
            balls_str = "-".join(vg.get("actualBalls") or [])
            bonus = vg.get("bonusBall")
            bonus_str = f" (+{bonus})" if bonus else ""
            hot_hits = vg.get("hotHits") or []
            lines.append(f"<b>{g_label}</b> — KQ: <code>{esc(balls_str + bonus_str)}</code>")
            lines.append(
                f"• Dàn 8 bóng nóng: trúng <b>{len(hot_hits)}/8</b> ({vg.get('hotMatchPct', 0)}%): "
                f"<code>{esc(', '.join(hot_hits) if hot_hits else 'Không trúng')}</code>"
            )
            w3 = vg.get("win3PlusTickets") or []
            if w3:
                w3_desc = " | ".join(f"Vé #{x['index']} trúng {x['count']} bóng" for x in w3)
                lines.append(f"• 🎉 4 vé rút gọn: <b>{esc(w3_desc)}</b>")
            else:
                lines.append(f"• 4 vé rút gọn: cao nhất <b>{vg.get('bestTicketMatch', 0)}/6 bóng</b> (chưa đạt ngưỡng ≥3 bóng)")
            lines.append("")

    lines.append("<i>Hệ thống đối soát tự động 1-1 từ Snapshot đã chốt lúc sáng (0% sửa đề sau giờ quay).</i>")
    return "\n".join(lines)


def _split_html_chunks(text_html: str, max_len: int = 3900) -> List[str]:
    if len(text_html) <= max_len:
        return [text_html]
    chunks: List[str] = []
    cur_lines: List[str] = []
    cur_len = 0
    for line in text_html.splitlines():
        add_len = len(line) + 1
        if cur_lines and cur_len + add_len > max_len:
            chunks.append("\n".join(cur_lines))
            cur_lines = [line]
            cur_len = add_len
        else:
            cur_lines.append(line)
            cur_len += add_len
    if cur_lines:
        chunks.append("\n".join(cur_lines))
    return chunks


def send_telegram(text_html: str, bot_token: str, chat_id: str) -> bool:
    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    all_ok = True
    for idx, chunk in enumerate(_split_html_chunks(text_html), start=1):
        resp = requests.post(
            url,
            json={
                "chat_id": chat_id,
                "text": chunk,
                "parse_mode": "HTML",
                "disable_web_page_preview": True,
            },
            timeout=15,
        )
        if resp.status_code == 200:
            print(f"[OK] Đã gửi bản tin Telegram phần #{idx} thành công!")
        else:
            print(f"[WARN] Telegram API trả về mã {resp.status_code}: {resp.text[:200]}")
            all_ok = False
    return all_ok


def send_email_smtp(subject: str, body_text: str, smtp_user: str, smtp_pass: str, to_email: str) -> bool:
    smtp_host = os.environ.get("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.environ.get("SMTP_PORT", "587"))
    msg = email.mime.multipart.MIMEMultipart()
    msg["From"] = smtp_user
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.attach(email.mime.text.MIMEText(body_text, "plain", "utf-8"))

    with smtplib.SMTP(smtp_host, smtp_port, timeout=20) as server:
        server.starttls()
        server.login(smtp_user, smtp_pass)
        server.sendmail(smtp_user, [to_email], msg.as_string())
    print(f"[OK] Đã gửi Email báo cáo tự động tới {to_email}!")
    return True


def main() -> None:
    parser = argparse.ArgumentParser(description="TUẤN AI Auto-Notification Bot v4.2 (Telegram & Email)")
    parser.add_argument(
        "--mode",
        choices=["morning", "post_draw", "legacy"],
        default="legacy",
        help="Chế độ thông báo: morning (nhận định sáng), post_draw (đối soát sau xổ), legacy (mặc định)",
    )
    parser.add_argument("--json-path", default="", help="Đường dẫn file JSON tùy chọn (tự chọn theo --mode nếu để trống)")
    parser.add_argument(
        "--regions",
        default="mb,mn,mt,vietlott",
        help="Danh sách miền cần gửi, cách nhau bằng dấu phẩy (ví dụ: mn hoặc mt hoặc mb,vietlott)",
    )
    parser.add_argument("--dry-run", action="store_true", help="Chỉ in nội dung bản tin để kiểm tra, không gửi mạng")
    args = parser.parse_args()

    json_path = args.json_path
    if not json_path:
        if args.mode == "morning":
            json_path = DEFAULT_MORNING_PATH
        elif args.mode == "post_draw":
            json_path = DEFAULT_POST_DRAW_PATH
        else:
            json_path = DEFAULT_JSON_PATH

    if not os.path.exists(json_path):
        print(f"[SKIP] Không tìm thấy {json_path}, bỏ qua gửi thông báo.")
        return

    with open(json_path, "r", encoding="utf-8") as f:
        payload = json.load(f)

    regions_filter = {r.strip().lower() for r in args.regions.split(",") if r.strip()}
    if args.mode == "morning":
        message_html = format_morning_briefing_html(payload, regions_filter)
        subj_tag = f"Nhận định sáng {payload.get('date', '')}"
    elif args.mode == "post_draw":
        message_html = format_post_draw_report_html(payload, regions_filter)
        subj_tag = f"Đối soát KQXS {payload.get('date', '')}"
    else:
        message_html = format_daily_briefing_html(payload, regions_filter)
        subj_tag = f"Bản tin KQXS {payload.get('generatedAt', '')[:10]}"

    message_plain = html.unescape(strip_html(message_html))

    if args.dry_run:
        print(message_plain)
        return

    tg_token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    tg_chat = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if tg_token and tg_chat:
        try:
            send_telegram(message_html, tg_token, tg_chat)
        except Exception as exc:
            print(f"[WARN] Không thể gửi Telegram: {exc}")
    else:
        print("[INFO] Chưa cấu hình TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID trong GitHub Secrets (bỏ qua Telegram).")

    smtp_user = os.environ.get("SMTP_USER", "").strip()
    smtp_pass = os.environ.get("SMTP_PASS", "").strip()
    notify_email = os.environ.get("NOTIFY_EMAIL", "").strip()
    if smtp_user and smtp_pass and notify_email:
        try:
            send_email_smtp(
                subject=f"[TUẤN AI] {subj_tag} ({','.join(sorted(regions_filter)).upper()})",
                body_text=message_plain,
                smtp_user=smtp_user,
                smtp_pass=smtp_pass,
                to_email=notify_email,
            )
        except Exception as exc:
            print(f"[WARN] Không thể gửi Email SMTP: {exc}")
    else:
        print("[INFO] Chưa cấu hình SMTP_USER / SMTP_PASS / NOTIFY_EMAIL (bỏ qua Email).")


if __name__ == "__main__":
    main()
