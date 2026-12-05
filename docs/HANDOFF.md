# Bàn giao (cập nhật 2026-12-04)

Dành cho một phiên Claude Code mới trên máy khác, không có bộ nhớ hay hội thoại trước. Đọc `CLAUDE.md` trước, rồi file này.

## Trạng thái hiện tại

- Web: https://anthropic-cert-prep.vercel.app/ (tự deploy khi push `main`, không có biến môi trường).
- CCAO-F có đủ tính năng: Luyện tập (lọc theo domain `?domain=`, theo bài `?lesson=`, nhảy tới câu `?q=`), Thi thử (20 câu / 25 phút hoặc 40 câu / 50 phút, mốc tham khảo 70%), Ôn câu sai (lặp lại 1/3/7 ngày), Flashcard thuật ngữ, Bài học (29 bài, 3–5 phút), Thuật ngữ (52), Thống kê (mức sẵn sàng có công thức minh bạch). Tiến độ lưu ở localStorage.
- Ngân hàng câu CCAO-F trong app: **1228 câu** = 810 câu team (đã làm giàu đủ) + 118 câu sưu tầm (`ccao-f-x-…`) + 300 câu Claude tự viết (`ccao-f-ai-001…300`, đã đủ mục tiêu; phân bổ và ghi chú từng lô trong `docs/ccao-f-analysis.md`).
- `data/source/ccao-f-810.json`: đủ 810 câu gốc của team (dữ liệu thô, lỗi đã biết trong `data/source/README.md`).
- Quy trình làm giàu và script đã sẵn sàng; lô mẫu chuẩn là `src/data/questions/ccao-f/team/0001-0020.json`. Tiến độ: `docs/ENRICHMENT-PROGRESS.md`.

## Quyết định đã chốt

1. Bộ 810 câu là của team người dùng, nhãn "Đề thi thực" chỉ là nhãn nội bộ; công ty cho phép công bố miễn phí. Được đưa nguyên văn vào repo.
2. Câu team giữ đúng số gốc (`ccao-f-001…810`); câu team thêm sau từ 811. Câu tự viết dùng dãy `ccao-f-ai-…`. Chi tiết: `docs/NUMBERING.md`.
3. 100 câu tự viết cũ đã đổi id; dữ liệu localStorage cũ được chuyển đổi tự động (`src/lib/kv.ts`, phiên bản 2).
4. Làm giàu câu team: giữ nghĩa, đáp án và chữ tiếng Anh gốc; chỉ sửa lỗi hiển thị và ghi `original.notes`. Validator đối chiếu với bản gốc. Chuẩn: `docs/ENRICHMENT.md`.
5. Câu team chỉ xuất hiện trong app khi đã làm giàu xong (câu thô không hiển thị).
6. Mục tiêu dài hạn: 810 câu team + khoảng 300 câu team thêm sau + 300 câu tự viết (đã xong 2026-12-05).

## Việc tiếp theo (theo thứ tự ưu tiên)

1. **Làm giàu câu team 21–810** theo lô 25–50 câu, mỗi lô một commit và push (`docs/ENRICHMENT.md`). Câu tiếp theo: xem `docs/ENRICHMENT-PROGRESS.md`.
2. Khi đã có khoảng 200 câu team: tối ưu tải dữ liệu (đừng gửi toàn bộ câu hỏi qua props cho mỗi trang); xem mục "Lưu ý kích thước" trong `docs/ENRICHMENT.md`.
3. Cân nhắc cập nhật tỷ lệ domain của Thi thử khi câu team chiếm đa số (hiện chọn theo tỷ lệ số câu mỗi domain trong ngân hàng).
4. ~~Viết thêm khoảng 200 câu tự viết~~: đã xong, bộ Claude biên soạn đủ 300 câu (2026-12-05).
5. Khi team gửi câu mới (811+): thêm file nguồn mới trong `data/source/`, mở rộng script `enrich:prepare` để đọc file đó.
6. Sau đó: chứng chỉ thứ hai (CCDV-F), đăng nhập để đồng bộ tiến độ giữa hai máy.

## Cài trên máy mới

1. Cài Node.js LTS (22 trở lên) và Git.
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

Bắt đầu bằng: git pull. Sau đó đọc CLAUDE.md, docs/HANDOFF.md, docs/ENRICHMENT.md và docs/ENRICHMENT-PROGRESS.md. Xem lô mẫu chuẩn src/data/questions/ccao-f/team/0001-0020.json để nắm chất lượng cần đạt.

Việc tối nay: làm giàu tiếp các câu team trong data/source/ccao-f-810.json, bắt đầu từ câu tiếp theo ghi trong docs/ENRICHMENT-PROGRESS.md, theo lô 25 câu. Với mỗi lô:
1. npm run enrich:prepare -- <từ> <đến>
2. Đọc từng câu gốc và điền mọi TODO trong file nháp theo chuẩn ở docs/ENRICHMENT.md: domain, stem.vi, options[].vi, why cho mọi đáp án (bắt đầu bằng "Đúng."/"Sai."), keywords (cụm nguyên văn), tip, asks, lessonRef (bài có sẵn), trapTags. Giữ nguyên đề, đáp án và chữ tiếng Anh gốc; lỗi hiển thị thì sửa và ghi vào original.notes.
3. Chuyển file sang src/data/questions/ccao-f/team/, thêm import vào team/index.ts, xoá file nháp.
4. npm run validate (sửa tới khi sạch), npm run enrich:progress, npm run build.
5. Commit "CCAO-F team questions <từ>-<đến> enriched" và push.
Sau mỗi lô, báo ngắn: lô nào xong, số câu theo domain, có câu nào phải sửa lỗi hiển thị. Làm liên tục từng lô cho tới khi tôi bảo dừng.
```
