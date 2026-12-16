# Exam guide CCDV-F: thông tin chính thức

**Nguồn duy nhất cho mọi thông tin về kỳ thi CCDV-F trong app.** Mọi con số về đề thi (số câu, thời gian, điểm, domain, chính sách) phải lấy từ exam guide chính thức của Anthropic và ghi vào đây trước khi đưa lên giao diện. Không tự đặt số, không lấy từ trang bên thứ ba, không mượn số của chứng chỉ khác. Nếu chưa có nguồn chính thức thì ghi rõ trên giao diện là "giả định".

## Nguồn

| Bản | Hiệu lực | Link (Anthropic Partner Academy, host Skilljar) |
|---|---|---|
| **1.1** (đang dùng) | 7/12/2026 | https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf |
| 1.0 | 7/2026 | https://everpath-course-content.s3-accelerate.amazonaws.com/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1783542875/Claude+Certified+Developer+%E2%80%93+Foundations+Exam+Guide.pdf |

Trang đăng ký: Anthropic Partner Academy, trang chứng chỉ (https://anthropic-partners.skilljar.com/page/partner-certifications). Đọc lại ngày 2026-12-16. Guide ghi "subject to change without notice": khi Anthropic ra bản mới, cập nhật file này, `src/data/certs.ts`, `src/data/examInfo.ts`, `src/lib/exam.ts`.

## Định dạng đề (v1.1, mục 4)

| Mục | Giá trị |
|---|---|
| Mã thi | CCDV-F |
| Số câu | 70, trong đó 60 câu tính điểm và 10 câu không tính điểm. Câu không tính điểm không được đánh dấu và không ảnh hưởng điểm. |
| Dạng câu | Câu trắc nghiệm theo tình huống (scenario-based multiple-choice); mỗi câu ghi rõ số đáp án cần chọn |
| Thời gian | 120 phút |
| Hình thức | Có giám thị: thi online (OnVUE) hoặc tại trung tâm Pearson |
| Điều kiện | Không có; chứng chỉ cấp chỉ dựa vào kết quả thi. Ứng viên điển hình (mục 3): 1 đến 5 năm kinh nghiệm kỹ sư phần mềm, ít nhất 6 tháng làm thực tế với Claude, thành thạo Python và/hoặc TypeScript, REST API, JSON, CLI. |
| Điểm đạt | Điểm quy đổi 720 trên thang 100–1.000 |
| Lệ phí | 125 USD (giá lúc thanh toán đã trừ ưu đãi đối tác nếu có) |
| Hiệu lực | 12 tháng kể từ ngày cấp |
| Kết quả | Đạt / không đạt kèm điểm quy đổi, và % đúng theo từng domain (chỉ để tham khảo, không dùng để quyết định đạt) |

Chấm điểm (mục 8): criterion-referenced, so với chuẩn cố định chứ không so với thí sinh khác. Mốc 720 do hội đồng chuyên gia đặt (standard-setting). Guide không công bố cách quy đổi từ số câu đúng sang điểm, nên **không có tỷ lệ % chính thức tương ứng 720**. Câu không tính điểm: "Allow time for every item."

Đối tượng (mục 1 đến 3): lập trình viên trực tiếp tích hợp Claude qua Messages API và SDK, xây agent và workflow bằng Claude Agent SDK, dùng Claude Code; làm việc với Claude Developer Platform (Messages API, Claude Agent SDK, Claude Managed Agents), MCP, CI/CD.

## Domain (v1.1, mục 5)

| # | Domain | Tỷ lệ | id trong app |
|---|---|---|---|
| 1 | Agents and Workflows | 17% | `agents-workflows` |
| 2 | Applications and Integration | 20% | `apps-integration` |
| 3 | Claude Code | 8% | `claude-code` |
| 4 | Eval, Testing, and Debugging | 10% | `eval-debugging` |
| 5 | Model Selection and Optimization | 12% | `model-optimization` |
| 6 | Prompt and Context Engineering | 15% | `prompt-context` |
| 7 | Security and Safety | 8% | `security-safety` |
| 8 | Tools and MCP | 10% | `tools-mcp` |

Tỷ lệ là phần câu **tính điểm** lấy từ mỗi domain (xấp xỉ). Guide v1.1 có 24 kỹ năng (domain 1: 3, domain 2: 4, domain 3: 2, domain 4: 2, domain 5: 3, domain 6: 4, domain 7: 3, domain 8: 3), không ghi tỷ lệ riêng cho từng kỹ năng:

- Domain 1: Architecture and Runtime Selection; Agent SDK Construction and Hooks; Agent Pattern Diagnosis.
- Domain 2: Messages API Mechanics; Application Boundary and Surface Behavior; Configuration and SDLC Integration; Integration Resilience.
- Domain 3: Claude Code Operation; Claude Code Customization and Extension.
- Domain 4: Evaluation Design; Failure-Mode Diagnosis.
- Domain 5: Generation Mechanics and Model Options; Model Tier Selection and Release Planning; Cost Diagnosis and Optimization.
- Domain 6: Context Management for Long-Running Sessions; Prompt Revision; Structured Output and Defensive Parsing; Grounding and Source Citation.
- Domain 7: Prompt Injection and Jailbreak Defense; Deterministic Guardrails and Least Privilege; API Key and Credential Handling.
- Domain 8: Tool Design and Response Shaping; MCP Server Development and Integration; Capability Mechanism Selection.

Mã kỹ năng (`id`), tên tiếng Việt và diễn giải khai báo ở `src/data/certs.ts` (bản nháp ở `scratchpad/guides/ccdv-f-cert.ts` cho tới khi đưa vào).

So với v1.0 (7/2026): v1.0 có 53 câu (không nói câu không tính điểm), dạng "multiple-choice and multiple-response", 120 phút, 125 USD. Tỷ lệ domain v1.0: Agents and Workflows 14,7%, Applications and Integration 33,1%, Claude Code 3,1%, Eval, Testing, and Debugging 2,6%, Model Selection and Optimization 16,8%, Prompt and Context Engineering 11,0%, Security and Safety 8,1%, Tools and MCPs 10,6%. v1.0 có 25 kỹ năng kèm tỷ lệ riêng từng kỹ năng; bản 1.1 viết lại thành 24 kỹ năng mô tả theo tình huống (phân tích trace, error output, usage data), không còn các kỹ năng nền riêng như Understanding Requirements, Systems Life Cycle, Software Engineering Foundations, Technical Fundamentals. Domain 2 giảm mạnh (33,1% còn 20%), domain 3 và 4 tăng (3,1% lên 8%, 2,6% lên 10%). Chính sách đổi lịch v1.0: huỷ hoặc đổi trước 24 giờ.

## Đăng ký, chính sách (v1.1, mục 9–14)

- Đăng ký qua Anthropic Partner Academy, rồi sang Pearson để chọn thi online hay tại trung tâm, chọn ngày và thanh toán.
- Đổi lịch, huỷ: thi online đến 1 giờ trước giờ thi, thi tại trung tâm đến 48 giờ trước; muộn hơn mất lệ phí. Đổi lịch giữ nguyên giá (kể cả ưu đãi). Huỷ thì hoàn tiền tự động trong 7–10 ngày làm việc.
- Giấy tờ: giấy tờ tuỳ thân có ảnh do nhà nước cấp, còn hạn, tên trùng khớp tên đăng ký. Tên tự sửa được một lần trong hồ sơ thi ở Partner Academy (thi tại trung tâm: sửa trước ít nhất 24 giờ).
- Hỗ trợ đặc biệt (accommodations): phải được Pearson duyệt trước khi đặt lịch.
- Thi lại: chờ 14 ngày sau lần trượt thứ nhất, 30 ngày sau lần thứ hai, 90 ngày sau lần thứ ba; tối đa 4 lần trong 12 tháng (tính riêng từng bài thi); mỗi lần thi trả lệ phí.
- Không đến hoặc đến muộn quá giờ cho phép: mất lệ phí, phải đăng ký lại.
- Phòng thi: không ghi chú, sách, điện thoại, màn hình phụ, đồng hồ thông minh, kính thông minh, tai nghe; giấy nháp nếu có do giám thị cấp. Thi online phải luôn trong khung hình webcam. Không trao đổi với người khác, không chụp hay chép nội dung đề.
- Trước khi thi phải chấp nhận thoả thuận bảo mật (NDA): nội dung đề là tài sản của Anthropic. Không chấp nhận thì phiên thi kết thúc, không hoàn tiền.
- Gia hạn: chứng chỉ có hiệu lực 12 tháng; gia hạn đúng hạn bằng một bài đánh giá miễn phí, không giám thị, trên Partner Academy. Để hết hạn thì phải thi lại toàn bộ với lệ phí đầy đủ. Nội dung thi đổi nhiều thì Anthropic có thể yêu cầu thi lại toàn bộ thay cho bài gia hạn.
- Hỗ trợ: certifications-support@anthropic.com (đăng nhập, hồ sơ, ưu đãi đối tác); Pearson (ngày thi, lịch, hoàn tiền, hỗ trợ đặc biệt, kết quả). Khiếu nại trong 14 ngày.

## Trong app

- Định dạng đề v1.1 trùng CCAO-F (70 câu, 60 tính điểm, 10 không tính điểm, 120 phút, mốc 720), nên preset Đề đầy đủ trong `src/lib/exam.ts` dùng lại được; chỉ khác số domain (8) và tỷ lệ domain.
- Chưa có ngân hàng câu. Khi viết câu: gắn `domain` và `skill` theo bảng trên, chia câu theo tỷ lệ chính thức; exam guide không gắn câu nào vào domain hay kỹ năng, nên phân loại vẫn là của app.
