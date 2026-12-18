# CLAUDE.md — EXPLORE Homework Web

Web bài tập về nhà cho chương trình EXPLORE (DOL English, HV 5–8 tuổi, nền Cambridge Starters).
Chủ dự án: **Thanh** — viết tiếng Việt, nội dung bài bằng tiếng Anh.

## Đọc trước khi làm
1. `HANDOVER.md` — đang ở đâu, việc kế tiếp, map Unit H.
2. `SOURCE_OF_TRUTH.md` — mọi quyết định đã chốt (#1–61; #60 đang ở nhánh `unit-g`), mốc, changelog. **File gốc duy nhất**: mọi thay đổi/kế hoạch ghi vào đây (mục Mốc + Changelog), không tạo nhiều file nhỏ.

## Cách làm việc với Thanh
- Việc phức tạp/sửa nhiều file: **đề xuất plan trước**, chờ Thanh gật rồi mới sửa ("discuss với mình trước khi sửa").
- Chia việc lớn thành checkpoint có mô tả rõ.
- Giải thích lựa chọn ngắn gọn; Thanh có thể sai — có bằng chứng thì nói thẳng.
- Có điểm mơ hồ thì nêu ra trước, không tự đoán.
- Sau mỗi đợt sửa lớn: **bảng recap cũ → mới**, và thêm dòng vào Changelog.
- Chỉ giao sản phẩm hoàn chỉnh, không chắp vá. Sửa giao diện xong phải tự kiểm tra bằng ảnh chụp (`tools/audit/`) ở nhiều cỡ màn (điện thoại dọc/ngang, iPad, laptop, Mac lớn) trước khi báo xong.

## Quy tắc an toàn
- Không bao giờ hỏi, nhập hay in mật khẩu / API key. Thanh tự đăng nhập DOL Platform (admin.dol.vn) và GitHub; key API Thanh tự gõ vào trang trong trình duyệt của Thanh.
- Không mở `~/Downloads/ELEVENLABS.env`.
- Tải file về máy Thanh phải được Thanh cho phép từng lần.

## Nguyên tắc nội dung (từ quy tắc soạn bài EXPLORE)
- Đáp án nhiễu lấy từ lỗi thật của HV, mỗi option sai chỉ khác **1** đặc điểm, ưu tiên 3 lựa chọn.
- HV không được làm xong mà không dùng kỹ năng đang luyện (bài nghe không lộ chữ, bài nhận diện dùng gương mặt mới).
- Mô hình đơn giản, phần tử nào không khớp thì loại; ngôn ngữ chỉ để tiếp xúc thì không chấm.
- Lesson 1 mỗi unit phải chơi được với HV mới (rolling intake).

## Làm chung hai người (chốt 2026-12-18)
Thanh làm Unit A–H, Huy (`huytrandol`) làm Unit I–O. Cả hai đều được merge vào `main` và cùng giữ engine dùng chung (`engine.js`, `preview/engine.js`, `index.html`, `types-rw.js`, `tools/`).
- **Đầu mỗi phiên**, trước khi sửa gì: `git fetch origin && git merge origin/main` vào nhánh đang làm. Có xung đột thì báo người dùng, không tự chọn bên.
- **Sửa engine / file dùng chung:** làm trên **nhánh riêng** (`engine-<việc>`), không để lẫn trong nhánh unit. Sửa nhỏ và chỉ thêm, sửa cả `engine.js` lẫn `preview/engine.js`, ghi vào SOURCE_OF_TRUTH. Chạy lại audit im lặng **mọi unit đang chạy trên web**, rồi merge vào `main` ngay khi người dùng đồng ý, để bên kia kéo về được.
- Trước khi sửa engine: nhắc người dùng **báo người kia** để hai người không cùng sửa một chỗ.
- **Trước khi merge vào `main`:** kéo `origin/main` về nhánh lần nữa và audit lại, vì người kia có thể vừa merge.

## Kỹ thuật
- Không build step: `index.html` + `engine.js` + `types-rw.js` + `catalog.js` + `lessons/*.js`, ảnh/giọng ở `assets/`.
- Dockerfile + `deploy/nginx.conf` dựng site; `/preview/` là bản thử song song.
- Repo `doltechvn/explore-homework`. Deploy: **push `main` = lên web thật** (DOL Platform tự deploy, xem HANDOVER §4) → chỉ push `main` khi người phụ trách unit đồng ý (Thanh: A–H, Huy: I–O).
- Commit kèm dòng `Co-Authored-By: Claude <noreply@anthropic.com>`.
