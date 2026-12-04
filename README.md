# Anthropic Cert Prep

Website giúp người Việt luyện thi các chứng chỉ Claude của Anthropic: đề tiếng Anh kèm bản dịch tiếng Việt, gạch chân từ khoá tín hiệu, giải thích vì sao đúng / vì sao sai cho từng đáp án.

Chứng chỉ: CCAO-F, CCDV-F, CCDV-P, CCAR-F, CCAR-P. Làm **CCAO-F trước**; 4 chứng chỉ còn lại đang để "Sắp có" (`status: "soon"` trong `src/data/certs.ts`).

## Chạy thử

```bash
npm install
npm run dev        # http://localhost:3000
npm run validate   # kiểm tra dữ liệu câu hỏi
npm run build      # validate + build production
```

Cần Node 24 trở lên (script kiểm tra dữ liệu chạy thẳng file `.ts`).

## Cấu trúc

- `src/lib/types.ts`: schema câu hỏi (`Question`), danh sách kiểu bẫy (`TRAP_TAGS`).
- `src/data/certs.ts`: 5 chứng chỉ và domain (bản tạm).
- `src/data/questions/<cert>.json`: câu hỏi theo từng chứng chỉ.
- `src/data/glossary.ts`: thuật ngữ, dùng cho tooltip định nghĩa tiếng Việt.
- `src/components/`: `Practice` (màn Luyện tập), `QuestionCard`, `CertPicker`, `RichText`.
- `src/lib/storage.ts`: thiết lập và lịch sử trả lời lưu ở localStorage.
- `AGENTS.md`: do `next dev` tự sinh, giữ nguyên.

## Quy tắc nội dung

Repo này công khai. Chỉ đưa vào câu hỏi **tự viết**. Câu tham khảo từ nơi khác chỉ dùng để rút ra domain, khái niệm và kiểu bẫy, không chép nguyên văn đề thi.

## Tiến độ

- [x] Màn Luyện tập: song ngữ (bật/tắt chung và theo câu), chế độ Luyện đọc tiếng Anh, từ khoá tín hiệu, giải thích 4 đáp án, mẹo nhớ, kiểu bẫy, báo lỗi
- [x] Bộ chọn chứng chỉ có ô tìm kiếm
- [ ] Thi thử có đồng hồ
- [ ] Ôn câu sai (lặp lại ngắt quãng 1/3/7 ngày)
- [ ] Luyện theo domain, thống kê
- [ ] Bảng thuật ngữ + flashcard, bài học
- [ ] Đăng nhập để đồng bộ tiến độ
