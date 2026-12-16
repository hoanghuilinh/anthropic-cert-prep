# Exam guide CCAR-P: thông tin chính thức

**Nguồn duy nhất cho mọi thông tin về kỳ thi CCAR-P trong app.** Mọi con số về đề thi (số câu, thời gian, điểm, domain, chính sách) phải lấy từ exam guide chính thức của Anthropic và ghi vào đây trước khi đưa lên giao diện. Không tự đặt số, không lấy từ trang bên thứ ba, không mượn số của chứng chỉ khác. Nếu chưa có nguồn chính thức thì ghi rõ trên giao diện là "giả định".

## Nguồn

| Bản | Hiệu lực | Link (Anthropic Partner Academy, host Skilljar) |
|---|---|---|
| **1.1** (đang dùng) | 7/12/2026 | https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf |
| 1.0 | 7/2026 | https://everpath-course-content.s3-accelerate.amazonaws.com/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1783542810/Claude+Certified+Architect+%E2%80%93+Professional+Exam+Guide.pdf |

Trang đăng ký: Anthropic Partner Academy, trang chứng chỉ (https://anthropic-partners.skilljar.com/page/partner-certifications). Đọc lại ngày 2026-12-16. Guide ghi "subject to change without notice": khi Anthropic ra bản mới, cập nhật file này, `src/data/certs.ts`, `src/data/examInfo.ts`, `src/lib/exam.ts`.

## Định dạng đề (v1.1, mục 4)

| Mục | Giá trị |
|---|---|
| Mã thi | CCAR-P |
| Số câu | 70, trong đó 60 câu tính điểm và 10 câu không tính điểm. Câu không tính điểm không được đánh dấu và không ảnh hưởng điểm. |
| Dạng câu | Câu trắc nghiệm theo tình huống (scenario-based multiple-choice); mỗi câu ghi rõ số đáp án cần chọn |
| Thời gian | 120 phút |
| Hình thức | Có giám thị: thi online (OnVUE) hoặc tại trung tâm Pearson |
| Điều kiện | Không có. Khuyến nghị (không bắt buộc) có chứng chỉ CCAR-F; chứng chỉ cấp chỉ dựa vào kết quả thi. Mục 6: phạm vi của CCAR-F được coi là kiến thức đã có. |
| Điểm đạt | Điểm quy đổi 720 trên thang 100–1.000 |
| Lệ phí | 175 USD (giá lúc thanh toán đã trừ ưu đãi đối tác nếu có) |
| Hiệu lực | 12 tháng kể từ ngày cấp |
| Kết quả | Đạt / không đạt kèm điểm quy đổi, và % đúng theo từng domain (chỉ để tham khảo, không dùng để quyết định đạt) |

Chấm điểm (mục 8): criterion-referenced, so với chuẩn cố định chứ không so với thí sinh khác. Mốc 720 do hội đồng chuyên gia đặt (standard-setting). Guide không công bố cách quy đổi từ số câu đúng sang điểm, nên **không có tỷ lệ % chính thức tương ứng 720**. Câu không tính điểm: "Allow time for every item."

Đối tượng (mục 3): kiến trúc sư giải pháp, kỹ sư AI/ML, trưởng nhóm kỹ thuật, kỹ sư senior; thường từ 3 năm kinh nghiệm kiến trúc hệ thống hoặc platform engineering và ít nhất 6 tháng làm với Claude trong production; hiểu khác biệt giữa Anthropic API và Amazon Bedrock, Google Vertex AI, Microsoft Foundry. Mục 6: đề đưa ra artifact do người khác làm (sơ đồ kiến trúc, file cấu hình, log, trace, kết quả đánh giá, code) và yêu cầu suy luận từ đó.

## Domain (v1.1, mục 5)

| # | Domain | Tỷ lệ | id trong app |
|---|---|---|---|
| 1 | Solution Design and Architecture | 18% | `solution-design` |
| 2 | Claude Models, Prompting, and Context Engineering | 13% | `models-prompting-context` |
| 3 | Integration | 21% | `integration` |
| 4 | Evaluation, Testing, and Optimization | 17% | `evaluation-optimization` |
| 5 | Governance, Safety, and Risk Management | 16% | `governance-risk` |
| 6 | Stakeholder Communication and Lifecycle Management | 7% | `stakeholder-lifecycle` |
| 7 | Developer Productivity and Operational Enablement | 8% | `developer-productivity` |

Tỷ lệ là phần câu **tính điểm** lấy từ mỗi domain (xấp xỉ). Guide v1.1 có 39 kỹ năng (domain 1: 6, domain 2: 6, domain 3: 8, domain 4: 7, domain 5: 6, domain 6: 3, domain 7: 3), không ghi tỷ lệ riêng cho từng kỹ năng:

- Domain 1: Task Delegation Between Claude and Humans; End-to-End Architecture Evaluation; Architectural Pattern Selection; Orchestrator and Subagent Decomposition; Value-Based Architectural Decisions; Deployment Surface and Agent Runtime Selection.
- Domain 2: Model Tier Selection; System Prompt Diagnosis and Revision; Prompting Technique Selection; Context Composition and Token Economics; Cache Breakpoints and Reusable Packaging; Reasoning Effort and Context Lifecycle.
- Domain 3: Least-Privilege Tool Configuration; Authentication and Authorization Posture; Relieving the Binding Performance Constraint; Instrumentation and Monitoring Gaps; Retrieval Architecture Selection; Connection Mechanism Selection; Progressive Discovery vs. Monolithic Context Loading; Production Reliability Controls.
- Domain 4: Evaluation Coverage Gaps; Deriving Evaluations from Business Processes; LLM-as-Judge Design and Bias; Experimental Design for Configuration Comparison; Root-Cause Isolation from Logs and Traces; Cost and Latency Optimization; Model Version Migration.
- Domain 5: Guardrail Placement; Prompt Injection Surface and Controls; Risk Assessment and Ranking; Human-in-the-Loop Checkpoints; Architectural Controls for Compliance Obligations; Bias Source Identification and Mitigation.
- Domain 6: Unsupportable Commitments in Requirements and SLAs; Architecture Decision Records; Operational Handoff Completeness.
- Domain 7: Packaging and Distributing Claude Code Workflows; Agent SDK and Claude Code Configuration; Accountability for AI-Generated Code.

Mã kỹ năng (`id`), tên tiếng Việt và diễn giải khai báo ở `src/data/certs.ts` (bản nháp ở `scratchpad/guides/ccar-p-cert.ts` cho tới khi đưa vào).

So với v1.0 (7/2026): v1.0 có 63 câu (không nói câu không tính điểm), dạng "multiple-choice and multiple-response", 120 phút, 175 USD. Tỷ lệ domain v1.0: Solution Design & Architecture 17%, Claude Models, Prompting & Context Engineering 13%, Integration 19%, Evaluation, Testing & Optimization 16%, Governance, Safety & Risk Management 14%, Stakeholder Communication & Lifecycle Management 14%, Developer Productivity & Operational Enablement 7%. v1.0 chỉ liệt kê mục tiêu dạng gạch đầu dòng (38 dòng), không có mô tả; v1.1 viết thành 39 kỹ năng có mô tả theo tình huống. Nội dung mới đáng chú ý: chọn deployment surface (Anthropic API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry) và agent runtime (Messages API loop, Agent SDK tự host hoặc Claude Code headless, Claude Managed Agents); idempotency cho tool có tác dụng phụ; migration phiên bản model; thiết kế thí nghiệm so cấu hình; đóng gói và phân phối workflow Claude Code (plugin, marketplace, managed settings), permission mode; trách nhiệm với code do AI sinh. Domain 6 giảm mạnh (14% còn 7%). Chính sách đổi lịch v1.0: huỷ hoặc đổi trước 24 giờ.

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

- Định dạng đề v1.1 trùng CCAO-F (70 câu, 60 tính điểm, 10 không tính điểm, 120 phút, mốc 720), nên preset Đề đầy đủ trong `src/lib/exam.ts` dùng lại được; khác số domain (7) và tỷ lệ domain. Domain 6 chỉ 7%: trong đề 60 câu tính điểm khoảng 4 câu.
- Chưa có ngân hàng câu. Khi viết câu: gắn `domain` và `skill` theo bảng trên, chia câu theo tỷ lệ chính thức; nên có câu đưa artifact (cấu hình, log, trace, ADR, gói bàn giao) để suy luận, đúng như mục 6 của guide. Exam guide không gắn câu nào vào domain hay kỹ năng, nên phân loại vẫn là của app.
