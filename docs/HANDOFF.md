# Bàn giao (cập nhật 2026-12-05)

Dành cho một phiên Claude Code mới trên máy khác, không có bộ nhớ hay hội thoại trước. Đọc `CLAUDE.md` trước, rồi file này.

## Trạng thái hiện tại

- Web: https://anthropic-cert-prep.vercel.app/ (tự deploy khi push `main`, không có biến môi trường).
- CCAO-F có đủ tính năng: Luyện tập (lọc theo domain `?domain=`, theo bài `?lesson=`, nhảy tới câu `?q=`), Thi thử (20 câu / 25 phút hoặc 40 câu / 50 phút, mốc tham khảo 70%), Ôn câu sai (lặp lại 1/3/7 ngày), Flashcard thuật ngữ, Bài học (29 bài, 3–5 phút), Thuật ngữ (52), Thống kê (mức sẵn sàng có công thức minh bạch). Tiến độ lưu ở localStorage.
- Bộ lọc bộ đề (`SetPicker`) có ở Luyện tập, Thi thử, Ôn câu sai và Thống kê; lựa chọn dùng chung giữa các trang, lịch sử thi ghi lại bộ đề.
- Ngân hàng câu CCAO-F: **1228 câu**, chia ba bộ đề (`src/data/questionSets.ts`):

  | Bộ đề | Số câu | Id | Ghi chú |
  |---|---|---|---|
  | Bộ đề chính | 810 | `ccao-f-001…810` | Câu team, đã làm giàu đủ (`docs/ENRICHMENT-PROGRESS.md`). |
  | Bộ đề sưu tầm | 118 | `ccao-f-x-001…118` | Đã làm giàu đủ. |
  | Claude biên soạn | 300 | `ccao-f-ai-001…300` | Đủ mục tiêu, đúng đích domain. Phân bổ, chuẩn chất lượng và ghi chú từng lô: `docs/ccao-f-analysis.md`. |

- Dữ liệu thô: `data/source/ccao-f-810.json` (810 câu team), `data/source/ccao-f-extra-118.json` (118 câu sưu tầm).
- Bốn chứng chỉ còn lại (CCAR-F, CCAR-P, CCDV-F, CCDV-P) đang để "Sắp có".

## Quyết định đã chốt

1. Bộ 810 câu là của team người dùng, nhãn "Đề thi thực" chỉ là nhãn nội bộ; công ty cho phép công bố miễn phí. Được đưa nguyên văn vào repo.
2. Đánh số: câu team giữ số gốc (`ccao-f-001…810`), câu team thêm sau từ 811; câu Claude viết dùng `ccao-f-ai-…` (câu viết thêm sau từ 301); câu sưu tầm dùng `ccao-f-x-…`. Không đánh số lại, không dùng lại số. Chi tiết: `docs/NUMBERING.md`.
3. Làm giàu câu team: giữ nghĩa, đáp án và chữ tiếng Anh gốc; chỉ sửa lỗi hiển thị và ghi `original.notes`. Chuẩn: `docs/ENRICHMENT.md`.
4. Bộ Claude biên soạn phải giống đề thật: phương án sai hợp lý, đáp án đúng chia đều A/B/C/D, đáp án đúng chỉ dài nhất ở khoảng 15–20% câu chọn 1 (hiện 34/221).
5. Làm xong CCAO-F rồi mới sang chứng chỉ khác. Mỗi chứng chỉ sau có cùng cấu trúc ba bộ đề: bộ chính (người dùng sẽ đưa link nguồn), bộ Claude biên soạn (khoảng 300 câu), bộ sưu tầm (từ file HTML người dùng đã có).

## Việc tiếp theo (theo thứ tự ưu tiên)

1. **Tối ưu tải dữ liệu.** Trang Luyện tập và Thi thử đang nhận toàn bộ 1228 câu qua props; bản build của `/practice/ccao-f` khoảng 5,7 MB HTML. Nên chuyển sang tải theo bộ đề hoặc domain khi cần (ví dụ JSON tĩnh trong `public/`), xem mục "Lưu ý kích thước" trong `docs/ENRICHMENT.md`.
2. Cân nhắc tỷ lệ domain của Thi thử: hiện chọn theo tỷ lệ số câu mỗi domain trong bộ đề đang lọc; so với tỷ lệ trong `docs/ccao-f-analysis.md`.
3. Khi team gửi câu mới (811+): thêm file nguồn trong `data/source/`, mở rộng `enrich:prepare` để đọc file đó.
4. Chứng chỉ tiếp theo (chỉ khi người dùng bảo bắt đầu): hỏi link nguồn bộ chính, rồi làm theo cấu trúc ở quyết định 5.
5. Đăng nhập để đồng bộ tiến độ giữa nhiều máy.

## Cài trên máy mới

1. Cài Node.js LTS (22.6 trở lên) và Git.
2. ```bash
   git clone https://github.com/hoanghuilinh/anthropic-cert-prep.git
   cd anthropic-cert-prep
   npm install
   npm run dev
   ```
3. Mở http://localhost:3000.
4. Mỗi lần làm: `git pull` trước, push khi xong.

## PROMPT để dán vào phiên Claude Code mới

```
Đây là dự án anthropic-cert-prep: web miễn phí luyện thi chứng chỉ Claude cho người Việt (Next.js + TypeScript, deploy Vercel). Hãy luôn trả lời bằng tiếng Việt.

Bắt đầu bằng: git pull. Sau đó đọc CLAUDE.md và docs/HANDOFF.md để nắm trạng thái và việc tiếp theo.

Việc hôm nay: <ghi việc cần làm, ví dụ "làm mục 1 trong Việc tiếp theo: tối ưu tải dữ liệu cho trang Luyện tập và Thi thử">.

Quy tắc: mọi thay đổi dữ liệu phải qua npm run validate và npm run build trước khi commit; commit nhỏ theo từng phần và push ngay sau khi build sạch. Sau mỗi phần, báo ngắn: đã làm gì, commit nào, đã push chưa, có gì cần tôi quyết định.
```
