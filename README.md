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

Cần Node 22.6 trở lên (script kiểm tra dữ liệu chạy thẳng file `.ts` bằng `--experimental-strip-types`).

## Deploy (Vercel)

1. Trên vercel.com: **Add New → Project → Import** repo `anthropic-cert-prep` từ GitHub.
2. Giữ mặc định: Framework **Next.js**, Build Command `npm run build`, Output mặc định, Install Command mặc định. Node lấy theo `engines.node` (>= 22.6).
3. **Biến môi trường là tuỳ chọn.** Tiến độ học lưu ở localStorage của trình duyệt. Muốn bật đồng bộ giữa các máy thì chép `.env.example` thành `.env.local` (hai giá trị công khai của project Supabase); thiếu thì nút Đăng nhập ẩn đi, app vẫn chạy bình thường.
4. Bấm **Deploy**. Mỗi lần push lên `main` sẽ tự deploy lại.

`npm run build` chạy trình kiểm tra dữ liệu trước; nếu câu hỏi hay bài học sai chuẩn, build dừng và in lỗi trong log của Vercel.

## Cấu trúc

- `src/lib/types.ts`: schema câu hỏi (`Question`), danh sách kiểu bẫy (`TRAP_TAGS`).
- `src/data/certs.ts`: 5 chứng chỉ và domain (CCAO-F đã chốt 7 domain; 4 chứng chỉ còn lại là bản tạm).
- `src/data/questions/ccao-f/team/<từ>-<đến>.json`: câu team đã làm giàu (giữ số gốc). `src/data/questions/ccao-f/ai/<domain>.json`: câu Claude tự viết. Chứng chỉ khác: `src/data/questions/<cert>.json`.
- `data/source/`: dữ liệu gốc 810 câu của team. `scripts/enrich/`: script chuẩn bị lô và theo dõi tiến độ.
- `src/data/lessons/`: nội dung bài học CCAO-F (mỗi domain một file).
- `docs/ccao-f-analysis.md`: phân tích domain, tỷ lệ, dạng câu và kiểu bẫy của CCAO-F.
- `src/data/glossary.ts`: thuật ngữ, dùng cho tooltip định nghĩa tiếng Việt.
- `src/components/`: `Practice` (màn Luyện tập), `QuestionCard`, `CertPicker`, `RichText`.
- `src/lib/storage.ts`: thiết lập và lịch sử trả lời lưu ở localStorage.
- `AGENTS.md`: do `next dev` tự sinh, giữ nguyên.

## Quy tắc nội dung

- **Câu của team** (`data/source/ccao-f-810.json`, 810 câu): đề luyện thi Udemy (Stephane Maarek, Frank Kane) công ty đã mua bản quyền, bộ phận pháp lý cho phép phát hành. Đưa vào app với **đúng số gốc** sau khi làm giàu (bản dịch, giải thích tiếng Việt...); giữ nguyên nghĩa và đáp án. Quy trình: `docs/ENRICHMENT.md`, tiến độ: `docs/ENRICHMENT-PROGRESS.md`.
- **Câu Claude tự viết** (`ccao-f-ai-…`): viết mới hoàn toàn.
- Cách đánh số: `docs/NUMBERING.md`. Hướng dẫn cho Claude Code: `CLAUDE.md`, bàn giao: `docs/HANDOFF.md`.

## Tiến độ

- [x] Màn Luyện tập: ba chế độ ngôn ngữ (Song ngữ, Tiếng Anh, Tiếng Việt), từ khoá tín hiệu, giải thích 4 đáp án, mẹo nhớ, kiểu bẫy, báo lỗi
- [x] Bộ chọn chứng chỉ có ô tìm kiếm
- [x] Thi thử (`/exam/ccao-f`): đề ngắn 20 câu / 25 phút hoặc đầy đủ 40 câu / 50 phút (mặc định), chọn câu theo tỷ lệ domain ước lượng từ đề thật, xáo thứ tự đáp án, đồng hồ đếm ngược, đánh dấu câu, tự nộp khi hết giờ, lưu bài đang làm (làm tiếp ở câu chưa trả lời đầu tiên); kết quả có điểm, mốc đạt tham khảo 70%, tỷ lệ theo domain, kiểu bẫy hay mắc, xem lại từng câu kèm giải thích
- [x] Ôn câu sai (`/review/ccao-f`): câu sai / bỏ trống từ Luyện tập và Thi thử, lặp lại ngắt quãng 1 → 3 → 7 ngày (đúng lên mốc, sai về mốc 1 ngày, đúng ở mốc 7 ngày là đã thuộc), mỗi vòng ôn xáo thứ tự đáp án; số câu đến hạn hiện trên thanh điều hướng và trang chủ
- [x] Luyện theo domain (`/practice/ccao-f?domain=<id>`, có ô chọn domain ở màn Luyện tập)
- [x] Thống kê (`/stats/ccao-f`): mức sẵn sàng 0–100 kèm bảng cách tính (50% điểm TB 3 lần thi thử gần nhất + 30% độ chính xác theo tỷ trọng domain + 20% độ phủ; chưa thi thử thì 60/40, tạm tính), tỷ lệ đúng theo domain và domain yếu nhất, kiểu bẫy hay mắc, đường điểm thi thử, tiến độ ôn, gợi ý nên ôn gì tiếp
- [x] Bảng thuật ngữ (`/glossary/ccao-f`): 53 thuật ngữ, định nghĩa tiếng Việt tự viết, ví dụ, domain, tài liệu chính thức, link tới câu hỏi có dùng thuật ngữ; tìm kiếm không dấu, lọc domain; tooltip trong đề dùng chung bảng này
- [x] Flashcard (`/flashcards/ccao-f`): lật thẻ, tự chấm Nhớ / Chưa nhớ, lặp lại ngắt quãng 1/3/7 ngày, mỗi lượt tối đa 10 thẻ mới, huy hiệu thẻ đến hạn
- [x] Bài học (`/lessons/ccao-f`): 29 bài theo 7 domain, mỗi bài đọc 3–5 phút (vì sao, so sánh sai/đúng, bẫy kèm cách nhận ra, dễ nhầm, checklist), mỗi lessonRef của câu hỏi có bài tương ứng (validator kiểm tra); ý chính, khi nào dùng / không, ví dụ, bẫy hay gặp, nhớ nhanh, thuật ngữ, tài liệu chính thức, nút luyện câu của bài (`?lesson=`), đánh dấu đã đọc
- [x] Đăng nhập để lưu tiến độ vào tài khoản (nút Đăng nhập trên thanh điều hướng; không đăng nhập vẫn học bình thường, lưu trên máy): đăng nhập bằng Google; tiến độ tự đồng bộ ngầm, tiến độ của các máy được gộp lại (lịch sử cộng dồn, lịch ôn lấy lần mới nhất, cài đặt lấy lần đổi sau cùng) qua Supabase
