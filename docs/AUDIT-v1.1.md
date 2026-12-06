# Rà soát nội dung CCAO-F so với exam guide v1.1 (2026-12-06)

Mục đích: biết phần nào còn đúng, phần nào lỗi thời, thừa hoặc thiếu so với exam guide v1.1 (hiệu lực 7/12/2026, xem `docs/exam-guide-ccao-f.md`), để sửa theo thứ tự ưu tiên. Số liệu đo bằng script trên dữ liệu trong repo; đếm theo từ khoá nên là **ước lượng**, đủ để thấy chỗ thiếu, chưa đủ để chấm từng câu.

## Kết luận chung

- **Phần lớn công sức vẫn dùng được.** v1.1 viết lại khung đề (domain, kỹ năng, tỷ trọng), không đổi sản phẩm Claude. Kiến thức nền (prompt, kiểm chứng, Project, Skill, memory, dữ liệu nhạy cảm, chính sách) vẫn đúng. Câu hỏi gần như đều đã ở dạng tình huống như v1.1 yêu cầu: chỉ 13/1228 câu ngắn kiểu định nghĩa.
- **Chỗ lệch thật sự:** v1.1 thêm hoặc nhấn mạnh một số kỹ năng mà bộ câu và bài học gần như chưa có (bảng dưới), domain 4 thiếu câu so với tỷ trọng, có 86 câu sắp xếp thứ tự không có trong định dạng v1.1, một số thuật ngữ thiên về lập trình viên (ngoài đối tượng của chứng chỉ).

## 1. Câu hỏi (1228 câu)

Số câu theo domain so với tỷ trọng chính thức:

| Domain | Số câu | Tỷ lệ trong ngân hàng | Tỷ trọng đề thật |
|---|---|---|---|
| 1 Task Definition and Prompting | 232 | 19% | 15% |
| 2 Output Evaluation and Quality Control | 265 | 22% | 20% |
| 3 Capability, Model, and Context Selection | 231 | 19% | 15% |
| 4 Workflow Design and Integration | **140** | **11%** | **18%** |
| 5 Configuration and Knowledge Management | 189 | 15% | 15% |
| 6 Responsible Use, Data Protection, and Governance | 171 | 14% | 17% |

Chủ đề v1.1 nêu đích danh nhưng gần như chưa có câu (đếm theo từ khoá trong đề và đáp án đúng):

| Chủ đề trong exam guide v1.1 | Domain | Số câu |
|---|---|---|
| Giao quá tay cho AI (over-delegation) | 4 | 0 |
| Tiêu chí Delegation: đảo ngược được không, mức độ hệ trọng, cần sự đồng cảm | 4 | 3 |
| Thiếu chính sách hay thiếu đào tạo (policy gap vs training gap) | 6 | 1 |
| Anthropic Usage Policy | 6 | 2 |
| Mức tin cậy với Skill, connector bên thứ ba | 6 | 7 |
| Phiên bản Skill, cấu hình kém đi theo thời gian | 5 | 7 đến 14 |
| Tải tệp lên hay dùng connector | 5 | 6 |
| Truyền đạt năng lực của Claude cho người ít biết về AI | 4 | khoảng 15 |
| Quy trình làm sản phẩm trọn vẹn (yêu cầu, nghiên cứu có nguồn, phân tích bằng code execution, kế hoạch) | 4 | khoảng 24 |

Khác:

- **86 câu sắp xếp thứ tự** (team 56, AI 18, sưu tầm 12): v1.1 chỉ nói trắc nghiệm theo tình huống. Vẫn có ích để luyện tư duy trình tự, nhưng không nên có trong đề đầy đủ.
- **13 câu ngắn kiểu định nghĩa** (9 câu AI): v1.1 đo phán đoán trong tình huống, nên viết lại thành tình huống.
- Không có câu nào bắt nhớ giá, kích thước context window hay rate limit (đúng với v1.1). 9 câu có con số nhưng là số trong tình huống, không phải kiến thức cần nhớ.
- Câu nhắc tên model (Haiku, Sonnet, Opus) dùng tầng model, không dùng số phiên bản, nên không lỗi thời theo phiên bản.

## 2. Bài học (29 bài)

Đối chiếu 18 kỹ năng:

| Kỹ năng | Bài hiện có | Đánh giá |
|---|---|---|
| D1 Prompt Construction | audience-and-context, structure-and-format, few-shot-examples, brainstorming | Đủ |
| D1 Task Decomposition and Sequencing | prompt-chaining | Đủ |
| D1 Prompt Diagnosis and Iteration | iterative-refinement | Thiếu: 4 loại lỗi mô tả (thiếu bối cảnh, chỉ dẫn mơ hồ, thiếu ràng buộc, sai chiến lược), khi nào sửa tiếp, làm lại hay đổi cách |
| D2 Output Evaluation and Fitness for Purpose | (testing-prompts một phần) | **Chưa có bài**: phân loại output dùng được, cần sửa, cần người sửa |
| D2 Hallucination Detection and Verification | reducing-hallucinations, verify-against-source, leading-questions | Đủ |
| D2 Review Depth and Escalation | human-oversight | Đủ, thêm bản nháp nội bộ khác bản gửi ra ngoài |
| D2 Output Adaptation and Format Selection | artifacts | Thiếu: biên tập cho người đọc, dữ liệu có cấu trúc, phép tính cần chính xác, tài liệu do Skill tạo |
| D3 Capability Selection | research-vs-web-search, code-execution-and-files | Thiếu bài tổng hợp chọn tổ hợp tính năng |
| D3 Model and Effort Selection | choosing-a-model, effort-and-thinking | Đủ |
| D3 Context and Memory Management | long-conversations, memory-and-incognito | Thêm xem lại, sửa, xoá memory |
| D4 End-to-End Deliverable Workflows | | **Chưa có bài** |
| D4 Delegation and Workflow Redesign | delegation, four-ds | Thiếu tiêu chí và ba nhãn AI làm / người giữ / người duyệt, over-delegation |
| D4 Repeatable Workflow Design | shared-templates | Thiếu bàn giao quy trình cho đồng nghiệp |
| D4 Capability Communication | | **Chưa có bài** |
| D5 Project Configuration | what-are-projects, skills | Thêm chọn giữa instruction, knowledge và Skill; memory theo Project |
| D5 Connector and Knowledge Management | connectors | Bớt phần MCP (dành cho lập trình viên), thêm tải lên hay dùng connector |
| D5 Persistent-Instruction Design | project-instructions | Đủ |
| D5 Configuration Lifecycle and Degradation | | **Chưa có bài** (đúng câu mẫu số 2 của exam guide) |
| D6 Use-Case Appropriateness | ai-policy, human-oversight (một phần) | Thiếu bài: ba mức phù hợp, Usage Policy, Skill và connector bên thứ ba |
| D6 Data Protection in Practice | data-minimization | Thêm cân nhắc trước khi tải lên để phân tích, incognito không thay đổi việc đã chia sẻ (câu mẫu số 3) |
| D6 Policy, Ethics, and Diligence | ai-policy, disclosure | Thiếu thiếu chính sách hay thiếu đào tạo, sơ suất Diligence |

Bài prompt-injection không có trong v1.1 dưới tên này; nên gộp vào bài mức tin cậy với nội dung và connector bên thứ ba.

## 3. Thuật ngữ (53)

- Thiên về lập trình viên, ngoài đối tượng chứng chỉ (v1.1 nói rõ chứng chỉ không dành cho người làm API): RAG, MCP, XML tags, guardrails. Nên giữ nhưng gắn nhãn "Mở rộng, không phải trọng tâm thi" hoặc bỏ khỏi Flashcard mặc định.
- Thiếu so với ngôn ngữ của v1.1: fitness for purpose, over-delegation, de-identification, escalation, internal draft vs external delivery, AI-executed / human-retained / human-reviewed, persistent instructions, scoped memory (memory theo Project), stale knowledge / configuration degradation, policy gap vs training gap, third-party Skill.

## 4. Lộ trình

- Khung 4 giai đoạn vẫn hợp lý; giai đoạn 1 đã tự thành 6 chặng theo 6 domain mới.
- Thiếu hai việc exam guide khuyên làm (mục 6): **tự đánh giá theo từng kỹ năng** của blueprint, và **thực hành trên Claude thật** (cấu hình một Project có instructions, knowledge và một Skill; kết nối một nguồn dữ liệu; xem lại, sửa, xoá memory; chẩn đoán prompt; kiểm trích dẫn trong output Research; chuẩn bị bộ dữ liệu nhạy cảm theo chính sách).
- Giai đoạn 3 đang tính cả các lần thi đề 40 câu cũ; nên chỉ tính đề 70 câu.

## 5. Kiểm chứng sự thật

Đã kiểm khung đề với exam guide. Chưa kiểm lại từng nhận định về tính năng (cách memory, incognito, connector, Skill, Research hoạt động) với trung tâm trợ giúp hiện tại của Claude. Đây là nguồn rủi ro "sai thực tế" còn lại lớn nhất, nhất là giải thích đáp án và bài học.
