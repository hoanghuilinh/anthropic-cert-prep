# Làm tiếp ở máy nhà (bản dự phòng)

> Nếu đã có `docs/HANDOFF.md` thì ưu tiên file đó. File này chỉ dùng khi HANDOFF chưa kịp xong.

## 1. Cài đặt (lần đầu ở máy nhà)

1. Cài Node.js LTS (bản 22 trở lên), Git và ứng dụng Claude (tab Code).
2. Tải repo về:
   ```powershell
   git clone https://github.com/hoanghuilinh/anthropic-cert-prep.git
   cd anthropic-cert-prep
   npm install
   npm run dev
   ```
3. Mở http://localhost:3000 để kiểm tra.

Những lần sau: chạy `git pull` trước khi làm, và push khi làm xong.

## 2. Trạng thái (2026-12-04)

- Web đang chạy: https://anthropic-cert-prep.vercel.app/ (Vercel tự deploy mỗi khi push lên `main`).
- CCAO-F đã có đủ: Luyện tập, Thi thử, Ôn câu sai, Thống kê, Thuật ngữ (52), Flashcard, Bài học (29), cùng 100 câu do Claude tự viết.
- `data/source/ccao-f-810.json`: bộ 810 câu gốc do team của Linh viết, đã được phép công khai. Mỗi câu gồm `n`, `type`, `question`, `options[{key,text}]`, `correct`, `explanation` (tiếng Anh, chữ thuần) và `links`. Các lỗi đã biết ghi trong trường `knownIssues`.

## 3. Mục tiêu đã chốt

- Đưa 810 câu gốc vào bộ câu hỏi chính thức và **giữ đúng số thứ tự 1–810**. Mỗi câu bổ sung giống các câu hiện có: bản dịch tiếng Việt, giải thích từng đáp án bằng tiếng Việt, từ khoá tín hiệu, mẹo nhớ, domain, lessonRef, thuật ngữ.
- Câu team thêm sau này đánh số tiếp từ 811 (khoảng 300 câu).
- Claude viết tổng cộng 300 câu (tính cả 100 câu hiện có), dùng một dãy id riêng để không trùng số với câu gốc.

## 4. Prompt để dán vào phiên Claude Code mới

```
Đây là dự án anthropic-cert-prep (web luyện thi chứng chỉ Claude cho người Việt, Next.js + TypeScript). Hãy trả lời bằng tiếng Việt.
Đọc trước: CLAUDE.md hoặc AGENTS.md, README.md, docs/HANDOFF.md (nếu có), docs/RESUME-TONIGHT.md, rồi xem cấu trúc src/ và schema câu hỏi cùng validator trong scripts/.
Việc cần làm: đưa 810 câu gốc trong data/source/ccao-f-810.json vào bộ câu hỏi chính thức CCAO-F, giữ đúng số thứ tự 1–810. Mỗi câu bổ sung giống các câu hiện có: bản dịch tiếng Việt, giải thích từng đáp án bằng tiếng Việt, từ khoá tín hiệu, mẹo nhớ, domain, lessonRef, thuật ngữ. Giữ nguyên nghĩa và đáp án gốc.
100 câu tự viết hiện có đang dùng id trùng với số câu gốc: hãy chuyển chúng sang một dãy id riêng và cập nhật mọi chỗ tham chiếu.
Làm theo lô 25–50 câu. Có file theo dõi tiến độ. Mỗi lô xong thì chạy validator và build, commit rồi push. Bắt đầu bằng git pull.
```
