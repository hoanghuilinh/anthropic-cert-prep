# Dữ liệu nguồn

## `ccao-f-810.json`

Bộ 810 câu CCAO-F do team tác giả tự viết. Bản gốc dùng nội bộ (nhãn "Đề thi thực" trên bản gốc là nhãn team tự gắn để thành viên học nghiêm túc, **không phải** đề thi thật). Công ty đã cho phép công bố miễn phí cho cộng đồng, nên dữ liệu này được đưa vào repo công khai.

Đây là **dữ liệu thô** cào từ giao diện web. App không đọc trực tiếp file này: mỗi câu được chuyển sang schema của app và làm giàu (bản dịch, giải thích tiếng Việt...) theo quy trình trong `docs/ENRICHMENT.md`, rồi lưu ở `src/data/questions/ccao-f/team/`.

Cấu trúc mỗi câu:

| Trường | Ý nghĩa |
|---|---|
| `n` | Số thứ tự gốc, 1–810. **Giữ nguyên** làm số câu trong app (`ccao-f-001` … `ccao-f-810`). |
| `type` | `SINGLE_CHOICE` (658 câu, 4 đáp án) hoặc `MULTIPLE_CHOICE` (152 câu, chọn 2; 118 câu có 5 đáp án, 34 câu có 4). |
| `question` | Đề tiếng Anh. 56 câu là dạng sắp xếp thứ tự: các bước `(1) … (2) …` nằm trong đề, đáp án là dãy số như `2, 4, 1, 5, 3`. |
| `options` | `[{ key, text }]`. |
| `correct` | Các key đúng. |
| `explanation` | Giải thích gốc tiếng Anh (chữ thuần). |
| `links` | `[{ text, href }]` tới tài liệu chính thức của Anthropic (65 câu không có link). |

## Lỗi đã biết của dữ liệu cào về

Giữ nguyên nghĩa và đáp án gốc. Chỉ sửa lỗi hiển thị rõ ràng khi làm giàu, và ghi chú lại trong trường `original.notes` của câu đã làm giàu.

1. **Giải thích là chữ thuần**: mất in đậm và định dạng; link nằm riêng trong `links`.
2. **Mất con số ở cuối dòng**: trang gốc làm rơi con số đứng cuối một dòng, ví dụ câu 521 ("The correct sequence is 5, 1, 4, 2," thiếu ", 3") và câu 703 ("fell from 12 minutes to" thiếu số). Một phép quét tự động thấy 48 câu có dòng kết thúc bất thường, cần kiểm tra khi làm giàu: 36, 51, 52, 56, 60, 68, 73, 81, 93, 138, 196, 198, 222, 248, 256, 257, 301, 308, 345, 347, 391, 408, 416, 421, 427, 434, 464, 471, 477, 489, 508, 520, 521, 523, 567, 615, 625, 632, 643, 698, 703, 748, 766, 769, 780, 804, 805, 808. Danh sách này có thể có câu báo nhầm.
3. **Gắn nhầm chữ cái ở "Why not the others"**: nhiều câu có giải thích ngắn dạng "Why not the others: A …; B …" ghi sai chữ cái đáp án (lệch hoặc đảo chỗ), dù nội dung lý do vẫn đúng. Đã gặp ở câu 3, 29, 32, 58, 69, 78, 92, 94, 106, 129, 136, 142, 148, 161, 164, 177, 183, 186, 228, 235, 240, 258, 274, 277, 304, 327, 349, 354, 365, 379, 380, 384, 410, 412, 440, 448, 452, 492, 494, 506, 548, 574, 592, 631, 654, 664, 678, 687, 693, 704, 709, 718, 734, 735, 767, 771, 781, cả câu chọn 1 lẫn chọn 2. Khi làm giàu, đối chiếu từng lý do với nội dung đáp án, sửa chữ cái trong `original.explanationEn` và ghi vào `original.notes`. Các câu sau 795 chưa được rà.
4. **Câu 2**: giải thích đã được sửa tay trong lúc thu thập.
5. **Chưa có domain / chủ đề**: domain của từng câu được gán khi làm giàu, theo 7 domain trong `src/data/certs.ts` (tham khảo cách phân loại trong `docs/ccao-f-analysis.md`).
