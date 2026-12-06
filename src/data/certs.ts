import type { Cert, CertCode } from "@/lib/types.ts";

// Ưu tiên: CCAO-F làm trước, 4 chứng chỉ còn lại để "Sắp có".
// Domain CCAO-F theo exam guide chính thức v1.1 (hiệu lực 7/12/2026), xem docs/exam-guide-ccao-f.md.
// weight là tỷ lệ câu tính điểm của domain trong đề thật. Domain của 4 chứng chỉ còn lại vẫn là bản TẠM.
export const CERTS: Cert[] = [
  {
    code: "CCAO-F",
    name: "Claude Certified Associate – Foundations",
    level: "Associate",
    tier: "Foundations",
    status: "active",
    domains: [
      {
        id: "task-prompting",
        name: { en: "Task Definition and Prompting", vi: "Định nghĩa nhiệm vụ và viết prompt" },
        weight: 15,
        skills: [
          { id: "prompt-construction", en: "Prompt Construction", vi: "Dựng prompt", desc: "Đưa mục tiêu, người đọc, ràng buộc và tài liệu nguồn vào prompt (vai trò, bối cảnh, nhiệm vụ, định dạng, những gì Claude không tự biết) để câu trả lời đầu tiên đã dùng được." },
          { id: "task-decomposition", en: "Task Decomposition and Sequencing", vi: "Chia nhỏ và sắp thứ tự nhiệm vụ", desc: "Tách việc lớn thành nhiều bước: prompt theo giai đoạn, câu hỏi tiếp, quy trình trong Project, chiến lược khác nhau theo loại việc, điểm kiểm tra giữa các bước." },
          { id: "prompt-diagnosis", en: "Prompt Diagnosis and Iteration", vi: "Chẩn đoán và sửa prompt", desc: "Tìm nguyên nhân output kém ở phần mô tả (thiếu bối cảnh, chỉ dẫn mơ hồ, thiếu ràng buộc, sai chiến lược) và quyết định sửa tiếp, làm lại hay đổi cách." },
        ],
      },
      {
        id: "output-quality",
        name: { en: "Output Evaluation and Quality Control", vi: "Đánh giá output và kiểm soát chất lượng" },
        weight: 20,
        skills: [
          { id: "fitness-for-purpose", en: "Output Evaluation and Fitness for Purpose", vi: "Đánh giá output so với mục đích", desc: "So output với yêu cầu, tài liệu nguồn, chuẩn nghề nghiệp: chính xác, đầy đủ, đúng trọng tâm; xếp vào loại dùng được, cần sửa, hay cần người sửa." },
          { id: "hallucination-verification", en: "Hallucination Detection and Verification", vi: "Phát hiện hallucination và kiểm chứng", desc: "Nhận ra trích dẫn bịa, chi tiết cụ thể nói chắc nhưng không có cơ sở, mâu thuẫn, thiên lệch; kiểm tra nguồn, trích dẫn, xác nhận độc lập trước khi dùng." },
          { id: "review-depth", en: "Review Depth and Escalation", vi: "Mức độ rà soát và chuyển cấp", desc: "Đánh giá rủi ro và trách nhiệm theo mục đích dùng: hậu quả nếu sai, bản nháp nội bộ khác bản gửi ra ngoài, phần nào phải kiểm, sửa hoặc chuyển người xem." },
          { id: "output-adaptation", en: "Output Adaptation and Format Selection", vi: "Điều chỉnh output và chọn định dạng", desc: "Biên tập, chuyển thể và chọn định dạng cho người đọc hoặc kênh: trả lời trong chat, artifact, dữ liệu có cấu trúc, kết quả code execution cho phép tính cần chính xác, tài liệu do Skill tạo." },
        ],
      },
      {
        id: "capability-selection",
        name: { en: "Capability, Model, and Context Selection", vi: "Chọn tính năng, model và context" },
        weight: 15,
        skills: [
          { id: "capability-selection", en: "Capability Selection", vi: "Chọn tính năng", desc: "Phân tích công việc và chọn tổ hợp phù hợp giữa chat, Project, Artifact, Research, code execution, Skill, connector và memory." },
          { id: "model-effort", en: "Model and Effort Selection", vi: "Chọn model và mức effort", desc: "So các tầng model và mức effort với yêu cầu chất lượng, tốc độ, chi phí; biết khi nào lựa chọn nhanh, rẻ hơn mới là đúng và giải thích được vì sao." },
          { id: "context-memory", en: "Context and Memory Management", vi: "Quản lý context và memory", desc: "Với việc dài hoặc nhiều phiên: khi nào bắt đầu lại, tóm tắt, lưu vào Project hay dựa vào memory; giữ memory sạch bằng xem lại, sửa, xoá và incognito chat." },
        ],
      },
      {
        id: "workflow-design",
        name: { en: "Workflow Design and Integration", vi: "Thiết kế và tích hợp quy trình" },
        weight: 18,
        skills: [
          { id: "end-to-end-workflows", en: "End-to-End Deliverable Workflows", vi: "Quy trình làm sản phẩm trọn vẹn", desc: "Dùng Claude suốt vòng đời một sản phẩm nghiên cứu, phân tích hay kế hoạch: phân tích yêu cầu, nghiên cứu có trích nguồn, phân tích dữ liệu bằng code execution, tổng hợp thành kế hoạch hành động." },
          { id: "delegation-redesign", en: "Delegation and Workflow Redesign", vi: "Phân việc và thiết kế lại quy trình", desc: "Xét từng bước theo tiêu chí Delegation (có đảo ngược được không, mức độ hệ trọng, cần phán đoán hay sự đồng cảm của người, trách nhiệm) để giao cho AI làm, người giữ, hay người duyệt; nhận ra giao quá tay." },
          { id: "repeatable-workflows", en: "Repeatable Workflow Design", vi: "Thiết kế quy trình lặp lại", desc: "Biến việc lặp lại đang làm tay thành quy trình với Project, Skill, connector, bước code execution; nhất quán giữa các lần và giữa người dùng; bàn giao được cho đồng nghiệp." },
          { id: "capability-communication", en: "Capability Communication", vi: "Truyền đạt năng lực của Claude", desc: "Giải thích cho người ít biết về AI: Claude làm được gì và không chắc làm được gì cho việc đề xuất, con người vẫn giám sát phần nào, kết quả thực tế mong đợi; không nói quá cũng không nói giảm." },
        ],
      },
      {
        id: "config-knowledge",
        name: { en: "Configuration and Knowledge Management", vi: "Cấu hình và quản lý tri thức" },
        weight: 15,
        skills: [
          { id: "project-configuration", en: "Project Configuration", vi: "Cấu hình Project", desc: "Thiết lập Project cho một việc lặp lại: instructions, knowledge, Skill, memory theo Project; chọn đúng giữa instruction, knowledge và Skill cho từng yêu cầu; tách riêng các mảng việc không liên quan." },
          { id: "connector-knowledge", en: "Connector and Knowledge Management", vi: "Quản lý connector và knowledge", desc: "Kết nối nguồn như Google Drive, Gmail; cân nhắc tải tệp lên hay dùng connector; chọn lọc tệp tải lên; giữ knowledge mới, đúng việc, không nhiễu." },
          { id: "persistent-instructions", en: "Persistent-Instruction Design", vi: "Thiết kế chỉ dẫn cố định", desc: "Viết Project instructions và các chỉ dẫn cố định khác cho hành vi nhất quán; chia việc giữa chỉ dẫn cố định và prompt từng lần; lường trước tình huống để output đồng đều." },
          { id: "config-lifecycle", en: "Configuration Lifecycle and Degradation", vi: "Vòng đời cấu hình và chất lượng giảm sút", desc: "Khi cấu hình đang chạy tốt bỗng kém đi: xét instructions, độ mới của knowledge, phiên bản Skill, memory tích luỹ để tìm đúng lớp gây lỗi và khôi phục." },
        ],
      },
      {
        id: "responsible-governance",
        name: { en: "Responsible Use, Data Protection, and Governance", vi: "Sử dụng có trách nhiệm, bảo vệ dữ liệu và quản trị" },
        weight: 17,
        skills: [
          { id: "use-case-appropriateness", en: "Use-Case Appropriateness", vi: "Đánh giá mức phù hợp của use case", desc: "Xét việc có hợp với Claude không, giới hạn của việc giao cho AI, mức tin cậy với Skill và connector bên thứ ba, Usage Policy của Anthropic; xếp vào phù hợp, phù hợp nếu có biện pháp bảo vệ, hoặc không phù hợp, kèm lý do." },
          { id: "data-protection", en: "Data Protection in Practice", vi: "Bảo vệ dữ liệu trong thực tế", desc: "Làm việc với thông tin nhạy cảm, bảo mật, chịu quy định: phân loại, che hoặc ẩn danh, cân nhắc trước khi tải lên để phân tích bằng code execution, dùng memory và incognito theo chính sách tổ chức." },
          { id: "policy-diligence", en: "Policy, Ethics, and Diligence", vi: "Chính sách, đạo đức và Diligence", desc: "So cách dùng thực tế với chính sách AI của tổ chức: lỗ hổng tuân thủ, rủi ro đạo đức (thiên lệch, thiếu minh bạch), sơ suất Diligence; phân biệt thiếu chính sách với thiếu đào tạo và chọn cách khắc phục." },
        ],
      },
    ],
  },
  {
    code: "CCDV-F",
    name: "Claude Certified Developer – Foundations",
    level: "Developer",
    tier: "Foundations",
    status: "soon",
    domains: [
      { id: "messages-api", name: { en: "Messages API basics", vi: "Cơ bản về Messages API" } },
      { id: "tool-use", name: { en: "Tool use", vi: "Tool use (gọi công cụ)" } },
      { id: "prompting", name: { en: "Prompting for developers", vi: "Viết prompt cho lập trình viên" } },
    ],
  },
  {
    code: "CCDV-P",
    name: "Claude Certified Developer – Professional",
    level: "Developer",
    tier: "Professional",
    status: "soon",
    domains: [
      { id: "performance", name: { en: "Latency & cost", vi: "Độ trễ và chi phí" } },
      { id: "agents", name: { en: "Agents & orchestration", vi: "Agent và điều phối" } },
      { id: "evaluation", name: { en: "Testing & evaluation", vi: "Kiểm thử và đánh giá" } },
    ],
  },
  {
    code: "CCAR-F",
    name: "Claude Certified Architect – Foundations",
    level: "Architect",
    tier: "Foundations",
    status: "soon",
    domains: [
      { id: "architecture", name: { en: "Solution architecture", vi: "Kiến trúc giải pháp" } },
      { id: "context", name: { en: "Context management", vi: "Quản lý context" } },
      { id: "security", name: { en: "Security & governance", vi: "Bảo mật và quản trị" } },
    ],
  },
  {
    code: "CCAR-P",
    name: "Claude Certified Architect – Professional",
    level: "Architect",
    tier: "Professional",
    status: "soon",
    domains: [
      { id: "evaluation", name: { en: "Evaluation strategy", vi: "Chiến lược đánh giá" } },
      { id: "scale", name: { en: "Operating at scale", vi: "Vận hành quy mô lớn" } },
      { id: "governance", name: { en: "Governance & risk", vi: "Quản trị và rủi ro" } },
    ],
  },
];

export function getCert(code: string): Cert | undefined {
  return CERTS.find((c) => c.code.toLowerCase() === code.toLowerCase());
}

export function certSlug(code: CertCode): string {
  return code.toLowerCase();
}
