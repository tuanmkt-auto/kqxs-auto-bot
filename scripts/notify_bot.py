#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TUẤN AI — Bot Thông Báo Tự Động Telegram & Email (v4.1)
- Hỗ trợ lọc theo miền `--regions mn` / `--regions mt` / `--regions mb,vietlott` để tránh spam 3 lần/ngày.
- Dùng Telegram HTML mode + html.escape() an toàn tuyệt đối, không lỗi ký tự đặc biệt.
"""

import argparse
import email.mime.multipart
import email.mime.text
import html
import json
import os
import re
import smtplib
from typing import Dict, Set

import requests

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_JSON_PATH = os.path.join(BASE_DIR, "data", "latest_analytics.json")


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


def send_telegram(text_html: str, bot_token: str, chat_id: str) -> bool:
    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    resp = requests.post(
        url,
        json={
            "chat_id": chat_id,
            "text": text_html,
            "parse_mode": "HTML",
            "disable_web_page_preview": True,
        },
        timeout=15,
    )
    if resp.status_code == 200:
        print("[OK] Đã gửi bản tin tự động qua Telegram thành công!")
        return True
    print(f"[WARN] Telegram API trả về mã {resp.status_code}: {resp.text[:200]}")
    return False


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
    parser = argparse.ArgumentParser(description="TUẤN AI Auto-Notification Bot v4.1 (Telegram & Email)")
    parser.add_argument("--json-path", default=DEFAULT_JSON_PATH, help="Đường dẫn file latest_analytics.json")
    parser.add_argument(
        "--regions",
        default="mb,mn,mt,vietlott",
        help="Danh sách miền cần gửi, cách nhau bằng dấu phẩy (ví dụ: mn hoặc mt hoặc mb,vietlott)",
    )
    parser.add_argument("--dry-run", action="store_true", help="Chỉ in nội dung bản tin để kiểm tra, không gửi mạng")
    args = parser.parse_args()

    if not os.path.exists(args.json_path):
        print(f"[SKIP] Không tìm thấy {args.json_path}, bỏ qua gửi thông báo.")
        return

    with open(args.json_path, "r", encoding="utf-8") as f:
        payload = json.load(f)

    regions_filter = {r.strip().lower() for r in args.regions.split(",") if r.strip()}
    message_html = format_daily_briefing_html(payload, regions_filter)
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
                subject=f"[TUẤN AI] Bản tin KQXS ({','.join(sorted(regions_filter)).upper()} — {payload.get('generatedAt', '')[:10]})",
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
