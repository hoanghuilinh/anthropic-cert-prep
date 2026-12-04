/**
 * Schema câu hỏi. Mỗi chứng chỉ có một file JSON trong src/data/questions/<cert>.json
 * chứa một mảng Question.
 *
 * Quy tắc nội dung: chỉ đưa vào repo câu hỏi TỰ VIẾT. Câu tham khảo từ nguồn khác
 * chỉ dùng để rút ra domain, khái niệm, kiểu bẫy; không chép nguyên văn.
 */

export type CertCode = "CCAO-F" | "CCDV-F" | "CCDV-P" | "CCAR-F" | "CCAR-P";

export type OptionKey = "A" | "B" | "C" | "D" | "E" | "F";

/** Chuỗi song ngữ: tiếng Anh là bản gốc, tiếng Việt là bản dịch. */
export interface Bilingual {
  en: string;
  vi: string;
}

export interface Option extends Bilingual {
  key: OptionKey;
  /** Vì sao đúng / vì sao sai, 1–2 câu, viết sẵn (tiếng Việt). */
  why: string;
}

/**
 * Cặp từ khoá tín hiệu: cụm trong đề (stem) nối với cụm trong đáp án đúng (option).
 * Cả hai phải xuất hiện nguyên văn (không phân biệt hoa thường) trong bản tiếng Anh.
 */
export interface KeywordPair {
  stem: string;
  option: string;
}

export interface Question {
  /** Duy nhất trong toàn bộ dữ liệu, dạng "<cert-lowercase>-<số 3 chữ số>", ví dụ "ccao-f-001". */
  id: string;
  cert: CertCode;
  /** Mã domain, khớp với một domain khai báo trong src/data/certs.ts. */
  domain: string;
  type: "single" | "multi";
  stem: Bilingual;
  options: Option[];
  /** Các key đúng. single: đúng 1 phần tử; multi: từ 2 phần tử trở lên. */
  answer: OptionKey[];
  keywords: KeywordPair[];
  /** Mẹo nhớ dạng "Đề có X thì chọn Y". */
  tip: string;
  /** Đề hỏi gì: diễn giải ngắn yêu cầu của câu hỏi. */
  asks: string;
  /** Slug bài học để ôn lại, ví dụ "prompt-engineering/few-shot". */
  lessonRef: string;
  /** Kiểu bẫy của các đáp án sai, khớp với TRAP_TAGS. */
  trapTags: TrapTag[];
}

export const TRAP_TAGS = {
  "absolute-wording": "Từ tuyệt đối (always, never, only)",
  "plausible-but-unrelated": "Nghe hợp lý nhưng không giải quyết đúng vấn đề",
  "wrong-layer": "Sửa sai tầng (đổi model/tham số thay vì sửa prompt, hoặc ngược lại)",
  "overengineering": "Giải pháp quá phức tạp so với yêu cầu",
  "partial-fix": "Chỉ giải quyết một phần vấn đề",
  "misread-constraint": "Bỏ qua ràng buộc trong đề (chi phí, độ trễ, bảo mật...)",
  "outdated-practice": "Cách làm cũ hoặc không còn khuyến nghị",
} as const;

export type TrapTag = keyof typeof TRAP_TAGS;

export interface Domain {
  id: string;
  name: Bilingual;
}

export interface Cert {
  code: CertCode;
  name: string;
  /** Cấp độ để hiển thị badge. */
  level: "Associate" | "Developer" | "Architect";
  tier: "Foundations" | "Professional";
  /** "soon": hiện trong danh sách nhưng chưa mở luyện tập. */
  status: "active" | "soon";
  /** Domain tạm thời, sẽ chỉnh khi có tài liệu chính thức. */
  domains: Domain[];
}
