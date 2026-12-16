# Đánh số và id câu hỏi

Quyết định ngày 2026-12-04.

## Ba nguồn câu hỏi (CCAO-F)

| Nguồn | `source` | id | Số hiển thị | Ở đâu |
|---|---|---|---|---|
| Bộ câu của team (810 câu gốc, câu team thêm sau) | `"team"` | `ccao-f-001` … `ccao-f-810`, câu thêm sau `ccao-f-811`, `ccao-f-812`… (sang 4 chữ số từ 1000) | "Câu #12" | `src/data/questions/ccao-f/team/<từ>-<đến>.json` |
| Câu Claude tự viết | `"ai"` | `ccao-f-ai-001` … `ccao-f-ai-100`, tiếp tục `ccao-f-ai-101`… | "AI #012" | `src/data/questions/ccao-f/ai/<domain>.json` |
| Bộ đề sưu tầm (thêm ngày 2026-12-05, 118 câu) | `"extra"`, `set: "extra"` | `ccao-f-x-001` … `ccao-f-x-118` (giữ số gốc trong bộ) | "Sưu tầm #12" | `src/data/questions/ccao-f/extra/0001-0118.json` |

- **Câu team giữ đúng số thứ tự gốc**: câu số 12 trong bộ 810 câu có id `ccao-f-012` và `original.n = 12`. Không đánh số lại, không lấp chỗ trống.
- Câu team thêm sau nối tiếp từ 811. Câu 811 trở đi không có trong `data/source/ccao-f-810.json`; khi team đưa câu mới, thêm vào một file nguồn mới (ví dụ `data/source/ccao-f-811-1100.json`) cùng cấu trúc.
- Câu tự viết có dãy riêng `-ai-` nên không bao giờ trùng số với câu team. Đã đủ 300 câu tự viết (`ccao-f-ai-001…300`); câu 301–654 viết thêm theo exam guide v1.1; câu tiếp theo bắt đầu từ `ccao-f-ai-655`.
- Câu sưu tầm có dãy riêng `-x-`, giữ số gốc trong bộ (`data/source/ccao-f-extra-118.json`). Bộ sưu tầm khác sau này dùng một chữ khác (ví dụ `-y-`) và một file nguồn riêng.
- Thứ tự hiển thị trong app: câu team theo số gốc, rồi câu sưu tầm theo số gốc, rồi câu tự viết theo id.
- Validator (`npm run validate`) kiểm tra: id đúng dạng theo thư mục, `source` khớp, `original.n` bằng số trong id và nằm trong khoảng tên file, và với câu 1–810 thì đáp án, danh sách đáp án, chữ tiếng Anh của đáp án và phần đầu đề phải khớp bản gốc. Câu sưu tầm được kiểm tương tự với `data/source/ccao-f-extra-118.json` (toàn bộ đề, đáp án, chữ tiếng Anh của đáp án).

## 4 chứng chỉ còn lại (CCDV-F, CCDV-P, CCAR-F, CCAR-P)

Quyết định ngày 2026-12-16. Mỗi chứng chỉ chỉ có **Bộ đề chính** lấy từ NxSkillUp (`source: "team"`), có thể thêm bộ sưu tầm sau; không có bộ Claude biên soạn.

| Nguồn | `source` | id | Số hiển thị | Ở đâu |
|---|---|---|---|---|
| Bộ đề chính (NxSkillUp) | `"team"` | `<mã>-0001` … luôn **4 chữ số**, ví dụ `ccdv-f-0001` … `ccdv-f-1128` | "Câu #12" | `src/data/questions/<mã>/team/<từ>-<đến>.json` (tên file 4 chữ số), liệt kê trong `<mã>/team/index.ts` |

- Số trong id bằng `n` trong `data/source/<mã>-nxskillup.json` và bằng `original.n`. Không đánh số lại; câu lấy thêm sau nối tiếp số cuối của file nguồn (`harvest-to-source.py` giữ số cũ).
- `<mã>/team/index.ts` có sẵn cho cả 4 chứng chỉ với mảng `BATCHES` rỗng (chứng chỉ có 0 câu); mỗi lô làm giàu thêm một dòng import và thêm vào mảng. `src/data/questions/index.ts` đọc từ đó (thay các file rỗng `ccdv-f.json`… trước đây).
- CCAO-F giữ id 3 chữ số như trên, không đổi.
- Validator kiểm tra id đúng dạng `<mã>-NNNN` theo thư mục, `original.n`, khoảng tên file, và so với `data/source/<mã>-nxskillup.json` (nếu có file): đáp án, danh sách đáp án, chữ tiếng Anh của đáp án, phần đầu đề.

## Đổi id 100 câu tự viết cũ

Trước ngày 2026-12-04, 100 câu Claude tự viết dùng id `ccao-f-001` … `ccao-f-100`, trùng với số câu gốc. Chúng đã được đổi sang `ccao-f-ai-001` … `ccao-f-ai-100` (giữ nguyên ba chữ số cuối) và chuyển vào `ccao-f/ai/`.

Tham chiếu tới câu hỏi trong code đều tính động từ dữ liệu (thuật ngữ, bài học dùng `lessonRef` theo slug bài, flashcard dùng id thuật ngữ), nên không phải sửa tay chỗ nào khác.

### Dữ liệu cũ trên trình duyệt

Tiến độ học lưu ở localStorage theo id câu. `src/lib/kv.ts` có bước chuyển đổi chạy một lần (phiên bản dữ liệu 1 → 2): đổi `ccao-f-001…100` thành `ccao-f-ai-001…100` trong lịch sử trả lời (`acp:attempts`), lịch Ôn câu sai (`acp:review`) và bài thi thử đang làm dở (`acp:exam:session:*`). Lịch sử điểm thi (`acp:exam:history`), flashcard và bài đã đọc không chứa id câu nên giữ nguyên. Nhờ vậy tiến độ cũ không bị gán nhầm sang câu team cùng số.

Khi đổi cách lưu lần sau: tăng `SCHEMA_VERSION` trong `src/lib/kv.ts` và thêm bước chuyển đổi tương ứng.
