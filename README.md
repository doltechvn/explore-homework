# EXPLORE Homework

Bài tập về nhà cho chương trình EXPLORE (DOL English): ôn → luyện theo từng lesson (Vocabulary → Grammar → Let's Talk).
Nguồn sự thật / quyết định / changelog: `SOURCE_OF_TRUTH.md`.

## Chạy thử trên máy
```
python3 -m http.server 8000   # rồi mở http://localhost:8000
```

## Đưa lên web (DOL Platform)
1. Dockerfile tự dựng trang hoàn chỉnh (thêm phần head cho index.html); giọng đọc ở dạng file mp3.
2. DOL Platform (admin.dol.vn) › project *EXPLORE Homework* › app `web`: nguồn GitHub `doltechvn/explore-homework` nhánh `main`, Build type **Dockerfile**, domain `explore-homework.dol.vn` + HTTPS.
   Micro (bài nói) chỉ chạy trên HTTPS (hoặc localhost).
3. **Auto deploy bật:** mỗi lần push `main`, site tự build lại và lên thật sau ~1 phút. Làm việc trên nhánh riêng, chỉ gộp vào `main` khi đã kiểm tra xong.

## Thêm giọng đọc cho lesson mới
`node tools/collect-unit-lines.js <lessons>` → chạy Voice Pipeline (`tools/voice-pipeline.js`, trên Chrome) → `python3 tools/ingest-unit.py <kết quả>` → `python3 tools/pack-voice.py <lessons>`.
