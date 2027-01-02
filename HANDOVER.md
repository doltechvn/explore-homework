# HANDOVER — EXPLORE Homework Web (bàn giao sang Claude Code, 2026-11-24)

> Đọc file này trước, rồi `SOURCE_OF_TRUTH.md` (quyết định #1–61 — #60 đang ở nhánh `unit-g`; mốc, changelog).
> Repo này là **nguồn duy nhất**. Thư mục `explore-hw` trên máy cloud cũ không còn dùng.

## 1. Đang ở đâu

| Mục | Trạng thái |
|---|---|
| Site chính `explore-homework.dol.vn` | (deploy 2027-01-02: Unit N + engine số 13–20 và câu sau "not"; cùng ngày: Unit O; 2026-12-31 `main` e599bc5: Unit M + engine hiện tại đơn; cùng ngày `main` eaede27: Unit L + engine `sFull`; 2026-12-30: Unit K + engine nhận link A–O; 2026-12-29 `main` 8a31439, build 20261229082039: Unit J + engine can / can't; 2026-12-25 `main` 019e991 thêm phần thưởng Unit B; 2026-12-24 gộp Unit E; trước đó 2026-12-23 `main` bbd035d; tự deploy khi push `main`) Unit B (B1–B5, My Toy Shelf) + Unit C (C1–C5, My Farm) + Unit D (D1–D5, My Garden) + Unit E (E1–E5, My Toy Garage) + Unit F (F1–F5, My Pet Park) + Unit G (G1–G5, quái vật) + Unit H (H1–H5) + Unit I (I1–I5) + Unit J (J1–J5, My Talent Show) + Unit K (K1–K5, My Little Town) + Unit L (L1–L5, My Secret Clubhouse) + Unit M (M1–M5, My Kite Sky) + Unit N (N1–N5, My Coral Reef) + Unit O (O1–O5, My Dino Island), giao diện v4+v5 + phần thưởng (dấu chặng, chọn món, con phố / cửa hàng, hộ chiếu) |
| `/preview/` | Bản sao để thử giao diện kế tiếp (hiện = trang chính) |
| Unit B | B1–B5 + nền + phần thưởng "My Toy Shelf" (kệ 5 ngăn, 20 đồ chơi, hàm `shelfToy()` trong `catalog.js`) + logo TOY BOX — lên site chính 2026-12-25 (`main` 019e991); chơi thử trọn luồng B1→B5→logo 12-26 OK. Map + nguồn: `../explore-unit-b/MAP-UNIT-B.md`. Script (ngoài git, `../explore-unit-b/scripts/`): `b5_jobs.py` / `unit_b_jobs.py` → `tools/image-jobs-b5.json` / `tools/image-jobs-b.json` (Image Pipeline), `build_b5.py` / `build_unit_b.py` (cắt nền; `HOLES` trong `build_unit_b.py` = hình cần khoét lỗ kín), `scene_mess_b1.py` (cảnh Watch Vocab B5). Giọng: `tools/unit-lines-b.json` chỉ giữ câu mới cần thu (bỏ các từ lẻ không bao giờ đọc), file ở `assets/common/vo-b/`, gói `lessons/b*.voice.js`. Câu logoSay nằm trong `b5.voice.js`; trang kệ nạp gói giọng của mọi bài nên câu phát dù bài nào làm cuối (bài không khoá thứ tự) — chỉ có thể hụt nếu mạng rất chậm. Xem SOURCE_OF_TRUTH Changelog 12-18…12-26. |
| Unit C | C1–C5 + nền + phần thưởng "My Farm" + logo — đã lên site chính 2026-12-23 (`main` bbd035d) — xem SOURCE_OF_TRUTH Changelog 12-16…12-23 |
| Unit D | D1–D5 + nền + phần thưởng "My Garden" + logo — đã lên site chính 2026-12-16 (`main` 40dbfd5) — xem SOURCE_OF_TRUTH mục Mốc #12 |
| Unit E | E1–E5 + nền + phần thưởng "My Toy Garage" + logo — gộp `origin/main` 2026-12-24 (Thanh duyệt cách gỡ xung đột) và đưa lên `main` cùng ngày — xem SOURCE_OF_TRUTH mục Mốc #13 + Changelog 12-24. Tài liệu `explore-unit-e/` (ngoài git) |
| Unit J | J1–J5 + nền + phần thưởng "My Talent Show" (hàm `act()` trong `catalog.js`) + logo TALENT SHOW — **đã lên web chính 2026-12-29** (nhánh `unit-j`, Huy) — xem SOURCE_OF_TRUTH Changelog 12-28. Map, script hình, giọng gốc: `explore-unit-j/` (ngoài git, máy Huy). Giọng luôn chạy với `--unit j` |
| Unit K | K1–K5 + nền + phần thưởng "My Little Town" (hàm `bld()` trong `catalog.js`) + logo LITTLE TOWN — nhánh `unit-k` (Huy), **lên web chính 2026-12-30** — xem SOURCE_OF_TRUTH Changelog 12-29. Map, script hình, giọng gốc: `explore-unit-k/` (ngoài git, máy Huy). Giọng luôn chạy với `--unit k` |
| Unit L | L1–L5 + nền + phần thưởng "My Secret Clubhouse" (hàm `club()` trong `catalog.js`) + logo CLUBHOUSE — nhánh `unit-l` (Huy), **lên web chính 2026-12-31** — xem SOURCE_OF_TRUTH Changelog 12-31. Map, script hình, giọng gốc: `explore-unit-l/` (ngoài git, máy Huy). Giọng luôn chạy với `--unit l` |
| Unit M | M1–M5 + nền + phần thưởng "My Kite Sky" (hàm `kite()` trong `catalog.js`) + logo MY DAY — nhánh `unit-m` + engine hiện tại đơn `engine-present` (Huy), **lên web chính 2026-12-31** — xem SOURCE_OF_TRUTH Changelog 12-30, 12-31. Map, script hình, giọng gốc: `explore-unit-m/` (ngoài git, máy Huy). Giọng luôn chạy với `--unit m` |
| Unit N | N1–N5 + nền + phần thưởng "My Coral Reef" (hàm `sea()` trong `catalog.js`) + logo BEACH DAY — nhánh `unit-n` + engine số 13–20 và câu sau "not" `engine-beach` (Huy), **lên web chính 2027-01-02** — xem SOURCE_OF_TRUTH Changelog 12-31, 01-02. Map, script hình, giọng gốc: `explore-unit-n/` (ngoài git, máy Huy). Giọng luôn chạy với `--unit n` |
| Unit O | O1–O5 + nền + phần thưởng "My Dino Island" (hàm `dino()` trong `catalog.js`) + logo ZOO STAR — nhánh `unit-o` (Huy), **lên web chính 2027-01-02** — xem SOURCE_OF_TRUTH Changelog 01-01. Map, script hình, giọng gốc: `explore-unit-o/` (ngoài git, máy Huy). Giọng luôn chạy với `--unit o` |
| Unit H | Map đã chốt (mục 3), slide đã tải về máy, **chưa viết code** |

## 2. Việc kế tiếp (theo thứ tự)

1. **Tách hình Unit H** từ `~/Downloads/explore-unit-h/`:
   - `Lesson 1 - ppt.pptx`, `Lesson 2 - ppt.pptx`, `Lesson 3 - ppt.pptx` (Canva, 89/103/94 trang) → giải nén, lấy `ppt/media/*`.
   - `Explore 2 - Unit H - Lesson 4 - Lost and Found.html`, `… Lesson 5 - Integrated Revision.html` → hình nhúng base64.
   - Làm contact sheet, đặt tên theo `assets/h1/img/…` như Unit I.
2. **Viết `lessons/h1.js … h5.js` + mục Unit H trong `catalog.js`** theo map mục 3 (xem `lessons/i1.js` làm mẫu).
3. **Image Pipeline** cho phần thiếu: nền roadmap không người (`bg-unit`, `bg-h1…h5`), 20 món thưởng chủ đề Clothes, logo unit. Công cụ: `tools/studio/`.
4. **Voice Pipeline** (giọng Kim + nhân vật) — `tools/voice-pipeline.js`, `tools/collect-unit-lines.js`, `tools/pack-voice.py`.
5. **Kiểm tra** 9–10 cỡ màn bằng `tools/audit/` (mục 5).
6. **Cùng đợt deploy:** đưa v4+v5 từ `preview/` lên trang chính (copy `preview/index.html`, `preview/engine.js` ra gốc; giữ hoặc bỏ /preview/ tuỳ Thanh).
7. Ghi số token + thời gian thật của Unit H để ước lượng các unit còn lại (ước cũ: ~1.5–2.5M token, ~1 ngày/unit).

## 3. Map Unit H (Thanh đã duyệt "1. ok")

Nhân vật: **Alex, Matt, Jill, Grace, Manny**; Kim dẫn chuyện.
Luật chung: màu chỉ **red, blue, green, yellow, pink, black** (không white, không orange) · *holding* chỉ đi với accessories · 1 tính từ / 1 danh từ · không dùng beautiful/ugly/new/old.

| Lesson | Khối | Bài |
|---|---|---|
| **H1 (L&S)** — Dress-up Box | Vocab | Nghe & chọn (đáp án nhiễu dễ nhầm); Say it |
| | Grammar | He's / She's / I'm wearing — nghe ✓/✗; nhìn & nói |
| | FL | What is he/she wearing? — nghe & kéo tên vào bạn (gương mặt MỚI); trả lời Kim |
| **H2 (R&W)** — màu sắc | Vocab | Đọc từ → chọn hình; điền chữ thiếu; xếp vào "a ___" / "___s" |
| | Grammar | Ráp câu "She's wearing a red skirt"; Look & Read ✓/✗ |
| | FL | Đọc câu hỏi → chọn câu trả lời |
| **H3 (L&S)** — cửa hàng Manny, bộ từ 2 | Vocab | Bong bóng; Say it |
| | Grammar | wearing vs holding; chọn hình; nói |
| | FL | Is he/she wearing…? — Yes/No chọn; Race home |
| **H4 (R&W)** — Lost and Found, clean/dirty | Vocab | Chọn; đánh vần; ghép nửa từ |
| | Grammar | Ráp câu; Look & Read Yes/No |
| | FL | (không có FL mới) |
| **H5 (tổng hợp)** | Vocab | Xếp Clothes / Accessories; chọn cụm từ |
| | Grammar | "and"; điền từ (tối đa ~3 câu/trang); ráp câu |
| | FL | What / Is trộn; trả lời |

Chi tiết sư phạm Unit H: Project doc `claude/unit-H-handover.md` (trong Project EXPLORE trên claude.ai) + Google Sheet **WHW EXPLORE**, tab H1–H5.

## 4. Deploy

*(Đổi 2026-12-15, quyết định #61.)*

- Repo: **`doltechvn/explore-homework`** (remote `origin`). Repo cũ `thanhtran-commits/explore-hw` chỉ còn để lưu (remote `personal`), không push nữa.
- Hosting: **DOL Platform** (admin.dol.vn, đăng nhập Google DOL) → project *EXPLORE Homework* → app `web`. Nguồn: GitHub `doltechvn/explore-homework`, nhánh `main`, **Auto deploy bật** → **push `main` là lên web thật sau ~1 phút**, không cần bấm Deploy. (Dokploy cũ đã được chuyển sang DOL Platform ngày 12-11.)
- Vì vậy: làm trên nhánh `unit-<u>`, push thoải mái; chỉ gộp / push `main` khi unit đã audit + QA và người phụ trách unit đó đã đồng ý (Thanh: A–H, Huy: I–O).
- Build lỗi hoặc cần deploy lại: admin.dol.vn → app `web` → Deployments (xem log) / **Deploy** → Confirm. Mỗi người tự đăng nhập (Claude không nhập mật khẩu).
- Kiểm tra: mở site, console `window.EXPLORE_BUILD` = build mới. (Push chỉ sửa `*.md` / `tools/` thì Docker dùng lại bản build cũ, số build giữ nguyên — bình thường.)
- Cloudflare cache cả URL `.js` trần (kể cả 404) → trang luôn gọi `?v=<build>` (Dockerfile tự gắn).

## 5. Kiểm tra bố cục

```bash
python3 tools/audit/serve.py .        # phục vụ thư mục ở 127.0.0.1:8766 (cần tham số thư mục)
node tools/audit/run5.js all          # chụp + soát lỗi mọi bước ở các cỡ màn, ảnh ra tools/audit/shots
node tools/audit/run5.js i1 phone,mac # chỉ 1 lesson, vài cỡ màn
```
- Cần `playwright` (Node). Sau khi đổi trang: luôn goto + reload + bấm START (`cap.js`, `eye.js` làm sẵn).
- Lối tắt test phần thưởng: ☰ → Demo, `#reward-test`, `#passport`, `#passport-i`.

## 6. Pipeline giọng & hình (chạy trong Chrome của Thanh)

- **Key API** (Gemini, ElevenLabs): Thanh tự gõ vào trang của chính Thanh; chỉ dùng trong JS của trang, **không bao giờ in ra hay hỏi trong chat**. Không mở `~/Downloads/ELEVENLABS.env`.
- Image: `gemini-nano-banana-3` (Nano Banana 3, cần key Gemini trả phí; tự lùi về `gemini-3-pro-image-preview` → `gemini-2.5-flash-image`), ảnh mẫu lấy từ raw.githubusercontent của repo; chấm bằng `gemini-flash-latest` (2.5-flash đã ngừng). File tự tải về `~/Downloads/` → gom vào `~/Downloads/explore-pipeline/` → đổi webp vào `assets/…`.
- Voice: tạo + chỉnh tốc độ ~3.45 âm tiết/s + model kiểm tra phát âm, tạo lại câu lỗi.

## 7. Câu hỏi còn treo (hỏi Thanh)

1. Giữ màu viền/khối be ấm của v4 (`#E6E0D4` / `#F3EEE4`) hay về xám?
2. Giữ hay bỏ icon bữa ăn trên trời ở I5?
3. Lỗi nhỏ còn lại của v5: hình Tom's day chỉ cao ~20% trên laptop; Lift the lid có khoảng trống cạnh loa trên laptop.
4. Race home: câu mở "Read the question" + thu lại câu đó.
5. Tranh cảnh dọc cho điện thoại; 4 game cốt truyện cho Unit I; ~~webhook GitHub → Dokploy~~ (xong 12-15: DOL Platform tự deploy khi push `main`).
