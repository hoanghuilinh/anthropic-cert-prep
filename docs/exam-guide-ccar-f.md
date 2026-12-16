# Exam guide CCAR-F: thông tin chính thức

**Nguồn duy nhất cho mọi thông tin về kỳ thi CCAR-F trong app.** Mọi con số về đề thi (số câu, thời gian, điểm, domain, chính sách) phải lấy từ exam guide chính thức của Anthropic và ghi vào đây trước khi đưa lên giao diện. Không tự đặt số, không lấy từ trang bên thứ ba, không mượn số của chứng chỉ khác. Nếu chưa có nguồn chính thức thì ghi rõ trên giao diện là "giả định".

## Nguồn

| Bản | Hiệu lực | Link (Anthropic Partner Academy, host Skilljar) |
|---|---|---|
| **1.2** (đang dùng) | 12/2026 | https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf |
| 1.1 | 11/2026 | Không có link (Document Control: "Registration, identification, and support updates") |
| 1.0 | 7/2026 | https://everpath-course-content.s3-accelerate.amazonaws.com/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1783542750/Claude+Certified+Architect+%E2%80%93+Foundations+Exam+Guide.pdf |

Guide v1.2 chỉ ghi "Effective December 2026", không ghi ngày. Trang đăng ký: Anthropic Partner Academy, trang chứng chỉ (https://anthropic-partners.skilljar.com/page/partner-certifications). Đọc lại ngày 2026-12-16. Guide ghi "subject to change without notice": khi Anthropic ra bản mới, cập nhật file này, `src/data/certs.ts`, `src/data/examInfo.ts`, `src/lib/exam.ts`.

## Định dạng đề (v1.2, mục 3)

| Mục | Giá trị |
|---|---|
| Mã thi | CCAR-F |
| Số câu | 60. Guide **không nhắc** câu không tính điểm (khác CCAO-F, CCDV-F, CCDV-P, CCAR-P). |
| Dạng câu | Câu trắc nghiệm theo tình huống (scenario-based multiple-choice). Guide không ghi câu "ghi rõ số đáp án cần chọn". |
| Cấu trúc đề | 4 tình huống (scenario) chọn ngẫu nhiên từ bộ 6 tình huống; mỗi tình huống là bối cảnh cho một nhóm câu |
| Thời gian | 120 phút |
| Hình thức | Có giám thị: thi online (OnVUE) hoặc tại trung tâm Pearson VUE |
| Điều kiện | Guide v1.2 không có dòng điều kiện. Ứng viên điển hình (mục 2): kiến trúc sư giải pháp, từ 6 tháng kinh nghiệm thực tế xây dựng với Claude API, Agent SDK, Claude Code và MCP. |
| Điểm đạt | Điểm quy đổi 720 trên thang 100–1.000 |
| Lệ phí | 125 USD (giá lúc thanh toán đã trừ ưu đãi đối tác nếu có) |
| Hiệu lực | 12 tháng kể từ ngày cấp |
| Kết quả | Đạt / không đạt kèm điểm quy đổi, và % đúng theo từng domain (chỉ để tham khảo, không dùng để quyết định đạt) |

Chấm điểm (mục 10): criterion-referenced, so với chuẩn cố định chứ không so với thí sinh khác. Mốc 720 do hội đồng chuyên gia đặt (standard-setting). Thang điểm quy đổi giúp cân bằng điểm giữa các đề có độ khó hơi khác nhau. Guide không công bố cách quy đổi từ số câu đúng sang điểm, nên **không có tỷ lệ % chính thức tương ứng 720**.

## Tình huống (v1.2, mục 5)

| # | Tình huống | Domain chính |
|---|---|---|
| 1 | Customer Support Resolution Agent (Agent SDK, MCP tool `get_customer`, `lookup_order`, `process_refund`, `escalate_to_human`; mục tiêu giải quyết ngay lần đầu từ 80%) | 1, 2, 5 |
| 2 | Code Generation with Claude Code (slash command, CLAUDE.md, plan mode hay thực thi trực tiếp) | 3, 5 |
| 3 | Multi-Agent Research System (coordinator và các subagent tìm web, phân tích tài liệu, tổng hợp, viết báo cáo) | 1, 2, 5 |
| 4 | Developer Productivity with Claude (Agent SDK, built-in tool Read, Write, Bash, Grep, Glob, MCP) | 2, 3, 1 |
| 5 | Claude Code for Continuous Integration (review code, sinh test, nhận xét PR trong CI/CD) | 3, 4 |
| 6 | Structured Data Extraction (trích xuất từ tài liệu không cấu trúc, kiểm tra bằng JSON schema) | 4, 5 |

## Domain (v1.2, mục 4 và 6)

| # | Domain | Tỷ lệ | id trong app |
|---|---|---|---|
| 1 | Agentic Architecture & Orchestration | 27% | `agentic-architecture` |
| 2 | Tool Design & MCP Integration | 18% | `tool-design-mcp` |
| 3 | Claude Code Configuration & Workflows | 20% | `claude-code-config` |
| 4 | Prompt Engineering & Structured Output | 20% | `prompt-structured-output` |
| 5 | Context Management & Reliability | 15% | `context-reliability` |

Tỷ lệ là phần câu tính điểm lấy từ mỗi domain (xấp xỉ). Khác các guide khác: mỗi domain chia thành **task statement** (30 cái: domain 1: 7, domain 2: 5, domain 3: 6, domain 4: 6, domain 5: 6), mỗi task statement có danh sách "Knowledge of" và "Skills in". App coi mỗi task statement là một kỹ năng (`skills` trong `src/data/certs.ts`, bản nháp ở `scratchpad/guides/ccar-f-cert.ts`):

- Domain 1: 1.1 agentic loop; 1.2 multi-agent coordinator-subagent; 1.3 gọi subagent, truyền context; 1.4 workflow nhiều bước có ép buộc và bàn giao; 1.5 hook của Agent SDK; 1.6 chia nhỏ nhiệm vụ; 1.7 session, resume, fork.
- Domain 2: 2.1 mô tả và ranh giới tool; 2.2 lỗi có cấu trúc cho MCP tool; 2.3 phân bổ tool và `tool_choice`; 2.4 tích hợp MCP server; 2.5 built-in tool (Read, Write, Edit, Bash, Grep, Glob).
- Domain 3: 3.1 thứ bậc CLAUDE.md; 3.2 slash command và skill; 3.3 rule theo đường dẫn; 3.4 plan mode hay thực thi trực tiếp; 3.5 lặp cải tiến; 3.6 Claude Code trong CI/CD.
- Domain 4: 4.1 tiêu chí rõ để giảm false positive; 4.2 few-shot; 4.3 structured output bằng tool use và JSON schema; 4.4 kiểm tra, retry, vòng phản hồi; 4.5 batch processing; 4.6 review nhiều instance, nhiều lượt.
- Domain 5: 5.1 giữ thông tin quan trọng trong hội thoại dài; 5.2 chuyển cấp và xử lý mơ hồ; 5.3 lan truyền lỗi trong hệ nhiều agent; 5.4 context khi khám phá codebase lớn; 5.5 quy trình người review và hiệu chỉnh độ tin cậy; 5.6 giữ nguồn gốc thông tin khi tổng hợp nhiều nguồn.

Phụ lục (mục 17) liệt kê công nghệ và khái niệm có thể gặp, chủ đề trong phạm vi và **ngoài phạm vi**. Ngoài phạm vi: fine-tuning, xác thực, billing, quản lý tài khoản Claude API, chi tiết ngôn ngữ lập trình hay framework (ngoài cấu hình tool và schema), triển khai hay host MCP server, kiến trúc bên trong và quá trình huấn luyện Claude, Constitutional AI, RLHF, embedding và vector database, computer use, vision, streaming API và server-sent events, rate limit, quota, tính giá API, OAuth và xoay vòng API key, cấu hình cloud cụ thể (AWS, GCP, Azure), benchmark và so sánh model, chi tiết triển khai prompt caching (ngoài việc biết nó tồn tại), thuật toán đếm token.

Mục 8 có 4 bài thực hành (multi-tool agent có chuyển cấp, cấu hình Claude Code cho nhóm, pipeline trích xuất dữ liệu có cấu trúc, pipeline nghiên cứu nhiều agent).

So với v1.0 (7/2026): v1.0 cũng có 60 câu, 4 trên 6 tình huống, 120 phút, 125 USD, cùng 5 domain và tỷ lệ (27/18/20/20/15), cùng 30 task statement; khác ở:

- Dạng câu: v1.0 "Multiple-choice and multiple-response items; each item states how many responses to select"; v1.2 "Scenario-based multiple-choice items".
- v1.1 (11/2026): cập nhật đăng ký, giấy tờ, hỗ trợ. Đổi lịch, huỷ: v1.0 cho tới 24 giờ trước giờ thi; bản hiện tại cho thi online tới 1 giờ trước, thi tại trung tâm tới 48 giờ trước. Sửa tên: v1.0 phải liên hệ support; bản hiện tại tự sửa một lần trong hồ sơ.
- v1.2 thêm Knowledge và Skills: 3.1 permission rule trong settings và hook của Claude Code như cấu hình bắt buộc (chọn giữa CLAUDE.md, permission rule và hook theo yêu cầu là sở thích, điều cấm hay việc phải chạy mọi lần); 3.6 cờ `--max-turns`, `--max-budget-usd`, `--system-prompt`, `--append-system-prompt`, file `REVIEW.md` cho code review; 5.1 sliding window cho lịch sử hội thoại và kết quả truy xuất, context mà định nghĩa tool chiếm. Phụ lục "In-Scope Topics" thêm mục "Claude Code enforcement and CI/CD controls" và bổ sung sliding window, kích thước định nghĩa tool vào mục tối ưu context window.

## Đăng ký, chính sách (v1.2, mục 11–16)

- Đăng ký qua Anthropic Partner Academy, rồi sang Pearson để chọn thi online hay tại trung tâm, chọn ngày và thanh toán.
- Đổi lịch, huỷ: thi online đến 1 giờ trước giờ thi, thi tại trung tâm đến 48 giờ trước; muộn hơn mất lệ phí. Đổi lịch giữ nguyên giá (kể cả ưu đãi). Huỷ thì hoàn tiền tự động trong 7–10 ngày làm việc.
- Giấy tờ: giấy tờ tuỳ thân có ảnh do nhà nước cấp, còn hạn, tên trùng khớp tên đăng ký. Tên tự sửa được một lần trong hồ sơ thi ở Partner Academy (thi tại trung tâm: sửa trước ít nhất 24 giờ).
- Hỗ trợ đặc biệt (accommodations): phải được Pearson VUE duyệt trước khi đặt lịch.
- Thi lại: chờ 14 ngày sau lần trượt thứ nhất, 30 ngày sau lần thứ hai, 90 ngày sau lần thứ ba; tối đa 4 lần trong 12 tháng (tính riêng từng bài thi); mỗi lần thi trả lệ phí.
- Không đến hoặc đến muộn quá giờ cho phép: mất lệ phí, phải đăng ký lại.
- Phòng thi: không ghi chú, sách, điện thoại, màn hình phụ, đồng hồ thông minh, kính thông minh, tai nghe; giấy nháp nếu có do giám thị cấp. Thi online phải luôn trong khung hình webcam. Không trao đổi với người khác, không chụp hay chép nội dung đề.
- Trước khi thi phải chấp nhận thoả thuận bảo mật (NDA): nội dung đề là tài sản của Anthropic. Không chấp nhận thì phiên thi kết thúc, không hoàn tiền.
- Gia hạn: chứng chỉ có hiệu lực 12 tháng; gia hạn đúng hạn bằng một bài đánh giá miễn phí, không giám thị, trên Partner Academy. Để hết hạn thì phải thi lại toàn bộ với lệ phí đầy đủ. Nội dung thi đổi nhiều thì Anthropic có thể yêu cầu thi lại toàn bộ thay cho bài gia hạn.
- Hỗ trợ: certifications-support@anthropic.com (đăng nhập, hồ sơ, ưu đãi đối tác); Pearson (ngày thi, lịch, hoàn tiền, hỗ trợ đặc biệt, kết quả). Khiếu nại trong 14 ngày.

## Trong app

Định dạng CCAR-F **khác CCAO-F**, preset trong `src/lib/exam.ts` (đang cố định 70 câu, 120 phút, 10 câu không tính điểm) không dùng thẳng được:

- Đề đầy đủ phải là 60 câu, 120 phút, không có câu không tính điểm (`unscored: 0`). Nhịp khoảng 2 phút mỗi câu (khác 1,7 phút của CCAO-F), nên Đề ngắn cũng cần tính lại thời gian.
- Đề thật gom câu theo tình huống (4 trên 6). Muốn mô phỏng sát thì câu cần thêm trường tình huống (ví dụ `scenario`) và Thi thử chọn 4 tình huống rồi lấy câu trong đó; chia câu theo tỷ lệ domain chỉ là xấp xỉ. Guide không nói mỗi tình huống bao nhiêu câu.
- Đơn vị kỹ năng là task statement (30), nhiều hơn CCAO-F (21).
- Chưa có ngân hàng câu. Exam guide không gắn câu nào vào domain hay task statement, nên phân loại vẫn là của app.
