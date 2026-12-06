/**
 * Việc thực hành trên Claude, theo mục 6 "How to Prepare" của exam guide CCAO-F v1.1
 * ("Use Claude regularly in your own work..." và "Practice the Associate competencies...").
 * App không thấy được việc người học làm trên Claude, nên người học tự đánh dấu (khoá `prep:<MÃ>`).
 */
export interface PrepTask {
  /** Mã ổn định, lưu trong danh sách đã làm. Không đổi khi đã dùng. */
  id: string;
  /** Việc cần làm trên Claude. */
  text: string;
  /** Bài học liên quan. */
  lesson: string;
  /** Nhóm trong exam guide. */
  group: "use" | "practice";
}

export const PREP_TASKS: Record<string, PrepTask[]> = {
  "CCAO-F": [
    { id: "project", group: "use", text: "Cấu hình một Project cho một việc lặp lại của bạn, có instructions và tài liệu knowledge.", lesson: "projects-skills/project-instructions" },
    { id: "skill", group: "use", text: "Thêm một Skill cho việc lặp lại đó và thử xem Claude có dùng nó đúng lúc không.", lesson: "projects-skills/skills" },
    { id: "connector", group: "use", text: "Kết nối một nguồn dữ liệu công việc (ví dụ Google Drive) qua connector.", lesson: "features/connectors" },
    { id: "memory", group: "use", text: "Mở phần memory, xem lại, sửa và xoá ít nhất một mục.", lesson: "projects-skills/memory-and-incognito" },
    { id: "diagnose", group: "practice", text: "Lấy một output chung chung hoặc lệch ý, tìm nguyên nhân trong prompt rồi sửa.", lesson: "prompting/iterative-refinement" },
    { id: "verify", group: "practice", text: "Chạy Research cho một câu hỏi công việc, mở và kiểm từng trích dẫn trước khi dùng.", lesson: "reliability/verify-against-source" },
    { id: "choose", group: "practice", text: "Với một việc thật, chọn giữa Project, Skill, Research và phân tích bằng code execution, kèm lý do.", lesson: "features/code-execution-and-files" },
    { id: "delegate", group: "practice", text: "Chia một quy trình thành bước Claude làm và bước người phải giữ.", lesson: "ai-fluency/delegation" },
    { id: "dataset", group: "practice", text: "Chuẩn bị một tập dữ liệu nhạy cảm theo chính sách tổ chức (bỏ cột thừa, ẩn danh) trước khi phân tích.", lesson: "responsible-use/data-minimization" },
  ],
};

export const PREP_GROUPS: { id: PrepTask["group"]; title: string }[] = [
  { id: "use", title: "Dùng Claude trong công việc của bạn" },
  { id: "practice", title: "Luyện các năng lực Associate" },
];

/** Mức tự đánh giá một kỹ năng (mục 6: "self-assess against each objective"). */
export type SelfLevel = "weak" | "ok" | "strong";

export const SELF_LEVELS: { value: SelfLevel; label: string; hint: string }[] = [
  { value: "weak", label: "Chưa vững", hint: "Chưa tự tin xử lý tình huống của kỹ năng này" },
  { value: "ok", label: "Tạm", hint: "Làm được phần lớn, đôi khi còn phân vân" },
  { value: "strong", label: "Vững", hint: "Giải thích được vì sao chọn cách làm đó" },
];

export const prepKey = (code: string) => `prep:${code}`;
export const selfKey = (code: string) => `selfcheck:${code}`;
