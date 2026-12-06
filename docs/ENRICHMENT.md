# Quy trình làm giàu câu team

Mục tiêu: đưa cả 810 câu trong `data/source/ccao-f-810.json` vào app, giữ đúng số gốc, mỗi câu có đủ các phần như câu tự viết. Tiến độ: `docs/ENRICHMENT-PROGRESS.md`.

## Các bước cho một lô (25–50 câu)

1. `git pull`.
2. Xem câu tiếp theo trong `docs/ENRICHMENT-PROGRESS.md`, rồi tạo nháp:
   ```bash
   npm run enrich:prepare -- 21 45
   ```
   Lệnh tạo `data/drafts/ccao-f/0021-0045.json`. Các phần lấy được từ bản gốc đã điền sẵn: `id`, `source`, `original` (số gốc, giải thích gốc), `type`, `stem.en`, các bước của câu sắp xếp thứ tự (`steps`), `options[].en`, `answer`, `sources` (từ link). Domain có gợi ý theo link tài liệu. Mọi chỗ cần viết đều ghi `TODO`.
3. Đọc từng câu gốc (đề, đáp án, giải thích gốc) và điền mọi `TODO` theo chuẩn bên dưới.
4. Chuyển file sang `src/data/questions/ccao-f/team/0021-0045.json`, thêm dòng import vào `src/data/questions/ccao-f/team/index.ts` (lệnh ở bước 2 in sẵn dòng cần thêm), xoá file nháp.
5. `npm run validate` cho tới khi sạch, rồi `npm run enrich:progress`.
6. `npm run build`, mở thử vài câu trong Luyện tập (`npm run dev`).
7. Commit và push ngay (mỗi lô một commit), ví dụ: `CCAO-F team questions 021-045 enriched`.

Nếu một lô dở dang cuối buổi: có thể commit file nháp trong `data/drafts/` để làm tiếp ở máy khác (validator không đọc thư mục này).

## Chuẩn chất lượng (giống 100 câu tự viết)

- **Giữ nguyên nghĩa và đáp án gốc.** Không sửa `stem.en`, `options[].en`, `answer`. Chỉ sửa lỗi hiển thị rõ ràng (xem `data/source/README.md`), và ghi vào `original.notes`. Validator chặn mọi thay đổi đáp án hay chữ tiếng Anh của đáp án.
- `domain`: một trong 6 domain chính thức của CCAO-F theo exam guide v1.1 (`task-prompting`, `output-quality`, `capability-selection`, `workflow-design`, `config-knowledge`, `responsible-governance`; xem `docs/exam-guide-ccao-f.md`). Chốt theo kỹ năng chính thức mà câu kiểm tra; gợi ý theo link chỉ để tham khảo.
- `stem.vi`, `options[].vi`, `steps[].vi`: dịch tự nhiên sang tiếng Việt, **giữ thuật ngữ tiếng Anh** (Project, Skill, Memory, connector, effort...). Với câu sắp xếp thứ tự, `options[].vi` giống `en` (dãy số). **Dịch đầy đủ mọi đáp án với cùng mức chi tiết**: không rút gọn đáp án sai (bỏ mệnh đề "so that…", chỉ còn cụm ngắn) trong khi dịch đủ đáp án đúng, vì người học sẽ đoán đáp án nhờ độ dài bản tiếng Việt. Nếu ở tiếng Anh đáp án đúng không dài nhất thì ở tiếng Việt cũng vậy. `npm run validate` in cảnh báo (không chặn build) cho câu mà đáp án đúng tiếng Việt dài hơn mọi đáp án sai trên 10% trong khi tiếng Anh thì không; `npm run audit:vi` cho số liệu tổng và liệt kê câu chọn 1 có đáp án đúng dài nhất chỉ ở bản tiếng Việt (giữ danh sách này trống).
- `options[].why`: 1–2 câu tiếng Việt (khoảng 15–40 từ) cho **mọi** đáp án, bắt đầu bằng "Đúng." hoặc "Sai." (app tự bỏ chữ này khi hiển thị). Nói vì sao, không chỉ nhắc lại đáp án. Dựa trên giải thích gốc nhưng viết lại bằng tiếng Việt.
- `keywords`: 1 cặp (câu chọn 1) hoặc 2 cặp (câu chọn 2, mỗi cặp trỏ tới một đáp án đúng khác nhau). `stem` là cụm có **nguyên văn** trong `stem.en` (không vắt qua chỗ xuống dòng), `option` là cụm có nguyên văn trong một đáp án đúng. Hai cặp không dùng trùng cụm `stem`. Câu sắp xếp thứ tự để `keywords: []`.
- `tip`: mẹo nhớ dạng "Đề có X thì chọn Y".
- `asks`: một câu "đề hỏi gì".
- `lessonRef`: slug một bài có trong `src/data/lessons/` (xem danh sách bằng trang `/lessons/ccao-f`). Validator báo lỗi nếu bài không tồn tại.
- `trapTags`: 1–3 kiểu bẫy của các đáp án sai, lấy từ `TRAP_TAGS` trong `src/lib/types.ts`.
- `sources`: giữ link tài liệu chính thức từ bản gốc; có thể thêm nếu thiếu.
- Câu có 5 đáp án và câu chọn 2 hiển thị bình thường; không cần xử lý riêng.

Lô mẫu chuẩn: `src/data/questions/ccao-f/team/0001-0020.json`.

## Lưu ý kích thước

Mỗi câu đã làm giàu khoảng 6 KB (có cả giải thích gốc). Vì vậy các trang Luyện tập, Thi thử, Ôn câu sai và Thống kê không nhận nội dung câu qua props: trang chỉ nhận danh mục nhẹ `QUESTION_META` (id, bộ đề, domain, đáp án, bài học, kiểu bẫy, đầu đề rút gọn), còn nội dung đầy đủ được tạo sẵn lúc build thành tệp tĩnh `/data/q/<id>` (`src/app/data/q/[id]/route.ts`) và tải khi cần qua `src/lib/questionLoader.ts` (tải trước 2 câu kế tiếp; Thi thử tải đủ đề trước khi bắt đầu tính giờ). Mỗi trang khoảng 420 KB HTML với 1228 câu (trước đây 5,7 MB). Thêm câu mới không cần sửa gì thêm; nếu thêm trường vào `QuestionMeta` thì trang sẽ nặng thêm theo số câu.
