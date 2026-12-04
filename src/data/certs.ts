import type { Cert, CertCode } from "@/lib/types.ts";

// Ưu tiên: CCAO-F làm trước, 4 chứng chỉ còn lại để "Sắp có".
// Domain dưới đây là bản TẠM để có khung phân loại; sẽ chỉnh lại khi rút được
// domain từ dữ liệu tham khảo hoặc tài liệu chính thức.
export const CERTS: Cert[] = [
  {
    code: "CCAO-F",
    name: "Claude Certified Associate – Foundations",
    level: "Associate",
    tier: "Foundations",
    status: "active",
    domains: [
      { id: "prompting", name: { en: "Prompting fundamentals", vi: "Nền tảng viết prompt" } },
      { id: "reliability", name: { en: "Accuracy & reliability", vi: "Độ chính xác và tin cậy" } },
      { id: "workflows", name: { en: "Everyday workflows", vi: "Quy trình làm việc hằng ngày" } },
      { id: "responsible-use", name: { en: "Responsible use", vi: "Sử dụng có trách nhiệm" } },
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
