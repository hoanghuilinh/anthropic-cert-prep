# Exam guide CCDV-P: thông tin chính thức

**Nguồn duy nhất cho mọi thông tin về kỳ thi CCDV-P trong app.** Mọi con số về đề thi (số câu, thời gian, điểm, domain, chính sách) phải lấy từ exam guide chính thức của Anthropic và ghi vào đây trước khi đưa lên giao diện. Không tự đặt số, không lấy từ trang bên thứ ba, không mượn số của chứng chỉ khác. Nếu chưa có nguồn chính thức thì ghi rõ trên giao diện là "giả định".

## Nguồn

| Bản | Hiệu lực | Link (Anthropic Partner Academy, host Skilljar) |
|---|---|---|
| **1.0** (đang dùng) | 11/2026 | https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf |

Đây là bản đầu tiên (Document Control: "1.0, Initial publication, November 2026"), chưa có bản trước để so. Trang đăng ký: Anthropic Partner Academy, trang chứng chỉ (https://anthropic-partners.skilljar.com/page/partner-certifications). Đọc lại ngày 2026-12-16. Guide ghi "subject to change without notice": khi Anthropic ra bản mới, cập nhật file này, `src/data/certs.ts`, `src/data/examInfo.ts`, `src/lib/exam.ts`.

## Định dạng đề (v1.0, mục 4)

| Mục | Giá trị |
|---|---|
| Mã thi | CCDV-P |
| Số câu | 70, trong đó 60 câu tính điểm và 10 câu không tính điểm. Câu không tính điểm không được đánh dấu và không ảnh hưởng điểm. |
| Dạng câu | Câu trắc nghiệm một đáp án và nhiều đáp án theo tình huống (scenario-based multiple-choice and multiple-response); mỗi câu ghi rõ số đáp án cần chọn |
| Thời gian | 120 phút |
| Hình thức | Có giám thị: thi online (OnVUE) hoặc tại trung tâm Pearson |
| Điều kiện | Không có. Khuyến nghị (không bắt buộc) có chứng chỉ CCDV-F; chứng chỉ cấp chỉ dựa vào kết quả thi. Mục 6: phạm vi của CCDV-F được coi là kiến thức đã có. |
| Điểm đạt | Điểm quy đổi 720 trên thang 100–1.000 |
| Lệ phí | 175 USD (giá lúc thanh toán đã trừ ưu đãi đối tác nếu có) |
| Hiệu lực | 12 tháng kể từ ngày cấp |
| Kết quả | Đạt / không đạt kèm điểm quy đổi, và % đúng theo từng domain (chỉ để tham khảo, không dùng để quyết định đạt) |

Chấm điểm (mục 8): criterion-referenced, so với chuẩn cố định chứ không so với thí sinh khác. Mốc 720 do hội đồng chuyên gia đặt (standard-setting). Guide không công bố cách quy đổi từ số câu đúng sang điểm, nên **không có tỷ lệ % chính thức tương ứng 720**. Câu không tính điểm: "Allow time for every item."

Đối tượng (mục 1 đến 3): kỹ sư senior, staff, platform, SRE, solutions engineer vận hành hệ thống Claude trong production (SLO, sự cố, chi phí theo tenant, bảo vệ agent trước input đối nghịch, điều phối đội coding agent); đã triển khai ít nhất một agent có dùng tool trong production.

## Domain (v1.0, mục 5)

| # | Domain | Tỷ lệ | id trong app |
|---|---|---|---|
| 1 | Advanced Agent Architecture and Orchestration | 17% | `agent-architecture` |
| 2 | Production Integration, Reliability, and Knowledge Grounding | 20% | `production-integration` |
| 3 | Observability and Production Monitoring | 12% | `observability` |
| 4 | Advanced Debugging and Incident Response | 10% | `debugging-incidents` |
| 5 | Evaluation Engineering and Quality Assurance | 12% | `evaluation-engineering` |
| 6 | Cost and Latency Optimization at Scale | 8% | `cost-latency` |
| 7 | Runtime Guardrails and Production Security | 11% | `guardrails-security` |
| 8 | Agent Fleet Operations for Software Delivery | 10% | `agent-fleet` |

Tỷ lệ là phần câu **tính điểm** lấy từ mỗi domain (xấp xỉ). Guide có 25 kỹ năng (domain 1: 4, domain 2: 4, domain 3: 3, domain 4: 2, domain 5: 3, domain 6: 2, domain 7: 3, domain 8: 4), không ghi tỷ lệ riêng cho từng kỹ năng:

- Domain 1: Multi-Agent Orchestration; Durable Execution and State Management; Architecture Selection at Scale; Context and Memory Architecture.
- Domain 2: Reliability Engineering for Claude Services; Scale and Throughput Management; Production MCP and Change Management; Retrieval and Knowledge Grounding at Scale.
- Domain 3: Telemetry and Instrumentation; Production Monitoring and Alerting; Trace Analysis at Scale.
- Domain 4: Complex Failure Diagnosis; Incident Response and Learning Loops.
- Domain 5: Evaluation System Design; LLM-as-Judge Engineering; Online Quality Measurement.
- Domain 6: Cost Architecture at Scale; Latency Engineering.
- Domain 7: Runtime Guardrail Systems; Threat Defense and Adversarial Testing for Agentic Systems; Identity, Secrets, and Audit at Scale.
- Domain 8: Parallel Agent Orchestration for Engineering Work; Verification and AI Code Review Operations; Unattended and Event-Driven Agent Operations; Organization-Wide Coding Agent Configuration.

Domain 7 nhắc tới OWASP Top 10 for LLM Applications và NIST AI Risk Management Framework (kèm Generative AI Profile). Mã kỹ năng (`id`), tên tiếng Việt và diễn giải khai báo ở `src/data/certs.ts` (bản nháp ở `scratchpad/guides/ccdv-p-cert.ts` cho tới khi đưa vào).

## Đăng ký, chính sách (v1.0, mục 9–14)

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

- Số câu, thời gian, câu không tính điểm và mốc điểm trùng CCAO-F (70 câu, 60 tính điểm, 10 không tính điểm, 120 phút, mốc 720), nên preset Đề đầy đủ trong `src/lib/exam.ts` dùng lại được; khác số domain (8) và tỷ lệ domain.
- Khác CCAO-F ở dạng câu: guide ghi rõ có câu nhiều đáp án (multiple-response). Schema câu hỏi đã có `type: "multi"`; khi viết câu nên có một phần câu chọn nhiều đáp án.
- Chưa có ngân hàng câu. Khi viết câu: gắn `domain` và `skill` theo bảng trên, chia câu theo tỷ lệ chính thức; exam guide không gắn câu nào vào domain hay kỹ năng, nên phân loại vẫn là của app.
