<p align="center">
  <img src="assets/tuan-ai-logo.png" alt="Tuấn AI" width="160" />
</p>

# TUẤN AI — KQXS Auto Analytics & Telegram Bot (v4.1)

Hệ thống tự động cào KQXS 3 Miền + Vietlott, phân tích xác suất, quản trị vốn & gửi bản tin Telegram hằng ngày — thuộc hệ sinh thái công cụ tự động hóa **Tuấn AI**.

Bộ mã nguồn vận hành **100% miễn phí trên GitHub (GitHub Actions + GitHub Pages)** và cài đặt như ứng dụng thật (PWA) trên iPhone / Android:
- **Tự động 3 khung giờ mở thưởng mỗi ngày:** Máy chủ GitHub chạy ngầm lúc **16h45 (MN), 17h45 (MT) và 18h45 (MB & Vietlott)**, đối chiếu chéo 3 nguồn (`minhngoc.net.vn`, `xoso.com.vn`, `xosodaiphat.com`), lưu vào SQLite (`data/lottery_history.db`) và xuất `data/latest_analytics.json`.
- **Trọn bộ 3 nhóm nâng cấp v4.0:**
  1. **Logic & Cầu nâng cao:** Quét tự động **Đầu/Đuôi câm bật lại**, **Cầu cặp lộn đối xứng (`AB–BA`)**, **Chu kỳ Tổng ĐB (Modulo 10)**, **Ma trận tương quan chéo 2 đài**, **Chỉ số Độ Hội Tụ Kỳ Quay (No-Bet Filter)** và **Auto-Tune Trọng số Walk-Forward**.
  2. **Bao số rút gọn Vietlott (Abbreviated Wheeling):** Nén dàn 8–12 bóng thành 4–14 vé đơn (tiết kiệm 85,7%–98,5% chi phí so với mua vé Bao đầy đủ) kèm bảng kiểm định bảo chứng tổ hợp trực tiếp.
  3. **Vận hành thực chiến:** **Sổ Nhật Ký & Tự Động Chấm Vé (`My Tickets`)** đếm đủ đa nháy & tính lãi/lỗ ròng, kỷ luật **Chốt lời (`Take-Profit`) / Cắt lỗ (`Stop-Loss`)**, và **Bot Telegram / Email (`scripts/notify_bot.py`)** tự bắn tin nhắn báo kết quả + dàn gợi ý về điện thoại mỗi chiều.

## Cấu trúc thư mục

- `index.html` — Giao diện Web App / PWA v4.0 tự động đọc `./data/latest_analytics.json`.
- `manifest.json` & `sw.js` — Cấu hình cài đặt ứng dụng toàn màn hình trên iPhone / Android.
- `scripts/crawler.py` — Bộ cào dữ liệu tự động đối chiếu 3 nguồn (Minh Ngọc, Xoso.com.vn, Xosodaiphat.com).
- `scripts/analytics_engine.py` — Động cơ chấm điểm Z-Score, Markov bậc 1, Empirical Bayes, Pair Lift, Đầu/Đuôi câm, Cặp lộn, Auto-Tune, Wheeling Vietlott & Quản trị vốn ROI.
- `scripts/run_pipeline.py` — Điều phối toàn trình (MB 90 ngày, MN/MT 180 ngày, Vietlott 180 ngày) xuất JSON & CSV.
- `scripts/notify_bot.py` — Bot tự động gửi bản tin KQXS & dàn số qua Telegram Bot API và Email SMTP.
- `.github/workflows/daily_update.yml` — Lịch tự động chạy cào dữ liệu + gửi thông báo trên GitHub Actions.
- `data/` — Cơ sở dữ liệu `lottery_history.db`, `latest_analytics.json` và `ket_qua_tong_hop_2026.csv`.

## Hướng dẫn đưa lên GitHub & Cài vào Điện thoại (5 phút)

1. **Tạo Repository trong Organization `tuanmkt-auto` trên GitHub:**
   - Đăng nhập `https://github.com/tuanmkt-auto` -> bấm **New** -> đặt tên `kqxs-auto-bot` (chọn **Public**) -> bấm **Create repository**.
2. **Đẩy toàn bộ mã nguồn lên GitHub:**
   - Đẩy đầy đủ các file/thư mục (`index.html`, `manifest.json`, `sw.js`, `requirements.txt`, `assets/`, `scripts/`, `data/`, `.github/workflows/daily_update.yml`) lên kho vừa tạo.
3. **Bật quyền cập nhật tự động & GitHub Pages:**
   - Vào **Settings -> Actions -> General -> Workflow permissions**, chọn **Read and write permissions** -> **Save**.
   - Vào **Settings -> Pages**, chọn nhánh `main` (`/ root`) -> **Save** để nhận đường link ứng dụng `https://tuanmkt-auto.github.io/kqxs-auto-bot/`.
4. **Kích hoạt Bot Telegram / Email tự báo mỗi chiều (Tùy chọn — Miễn phí 100%):**
   - Trên Telegram, nhắn `@BotFather` gõ `/newbot` để lấy `TELEGRAM_BOT_TOKEN`, và nhắn `@userinfobot` để lấy `TELEGRAM_CHAT_ID`.
   - Vào kho GitHub -> **Settings -> Secrets and variables -> Actions -> New repository secret**, thêm `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID` (hoặc thêm `SMTP_USER`, `SMTP_PASS`, `NOTIFY_EMAIL` nếu muốn nhận Email).
5. **Ghim thành App trên điện thoại:**
   - **iPhone (Safari):** Mở link GitHub Pages -> bấm **Chia sẻ** -> **Thêm vào MH chính (Add to Home Screen)**.
   - **Android (Chrome):** Mở link -> bấm dấu **3 chấm** -> **Cài đặt ứng dụng / Thêm vào màn hình chính**.
