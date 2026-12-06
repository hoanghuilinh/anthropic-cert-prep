/**
 * Bài học ngắn (đọc 3–5 phút). Nội dung tự viết dựa trên tài liệu chính thức của
 * Anthropic và các khái niệm rút ra từ phân tích đề (docs/ccao-f-analysis.md).
 * slug khớp với lessonRef của câu hỏi, dạng "<chủ đề>/<tên-bài>". Tiền tố là nhóm chủ đề cũ, giữ nguyên để link không đổi; domain chính thức nằm ở trường domain.
 */
export interface Lesson {
  slug: string;
  domain: string;
  /** Kỹ năng chính thức (DomainSkill.id) bài này dạy, kỹ năng chính đứng đầu. */
  skills: string[];
  title: string;
  /** Một hai câu: bài này giúp trả lời loại câu hỏi nào. */
  summary: string;
  keyPoints: string[];
  whenToUse: string[];
  whenNot: string[];
  example: { situation: string; approach: string };
  traps: string[];
  recap: string[];
  /** id trong bảng thuật ngữ. */
  terms: string[];
  sources: { title: string; url: string }[];
  /** Phần đào sâu (src/data/lessons/depth/*.ts), ghép vào theo slug. */
  depth?: LessonDepth;
}

export interface LessonDepth {
  /** Vì sao: cơ chế bên dưới, giải thích tại sao cách làm đúng lại đúng. */
  why: string[];
  /** Ví dụ so sánh cách làm sai và đúng trong cùng một tình huống. */
  contrasts: { situation: string; wrong: string; right: string }[];
  /** Phân tích từng bẫy: bẫy trông thế nào và cách nhận ra. Thay cho danh sách traps khi có. */
  trapNotes: { trap: string; spot: string }[];
  /** Khái niệm dễ nhầm và điểm khác biệt. */
  confusions: { with: string; diff: string }[];
  /** Mini-checklist áp dụng. */
  checklist: string[];
}
