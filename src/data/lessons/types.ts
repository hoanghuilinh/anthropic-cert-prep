/**
 * Bài học ngắn (đọc 3–5 phút). Nội dung tự viết dựa trên tài liệu chính thức của
 * Anthropic và các khái niệm rút ra từ phân tích đề (docs/ccao-f-analysis.md).
 * slug khớp với lessonRef của câu hỏi, dạng "<domain>/<tên-bài>".
 */
export interface Lesson {
  slug: string;
  domain: string;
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
}
