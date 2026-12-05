import type { Cert, CertCode } from "@/lib/types.ts";

// Ưu tiên: CCAO-F làm trước, 4 chứng chỉ còn lại để "Sắp có".
// Domain CCAO-F rút từ phân tích đề (docs/ccao-f-analysis.md), xếp theo tỷ lệ giảm dần;
// weight là tỷ lệ của domain trong bộ 810 câu team (bỏ nhóm "Khác"), dùng cho Thi thử.
// Domain của 4 chứng chỉ còn lại vẫn là bản TẠM.
export const CERTS: Cert[] = [
  {
    code: "CCAO-F",
    name: "Claude Certified Associate – Foundations",
    level: "Associate",
    tier: "Foundations",
    status: "active",
    domains: [
      { id: "projects-skills", name: { en: "Projects, Skills & memory", vi: "Project, Skill và ghi nhớ" }, weight: 18.9 },
      { id: "reliability", name: { en: "Verifying accuracy", vi: "Kiểm chứng và độ tin cậy" }, weight: 17.3 },
      { id: "features", name: { en: "Features & tools", vi: "Tính năng và công cụ" }, weight: 16.9 },
      { id: "prompting", name: { en: "Prompting & output design", vi: "Viết prompt và trình bày kết quả" }, weight: 16.0 },
      { id: "responsible-use", name: { en: "Responsible use & data", vi: "Sử dụng có trách nhiệm và dữ liệu" }, weight: 11.1 },
      { id: "models-context", name: { en: "Models & context", vi: "Chọn model và quản lý context" }, weight: 8.3 },
      { id: "ai-fluency", name: { en: "AI Fluency (4D)", vi: "AI Fluency (4D)" }, weight: 7.4 },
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
