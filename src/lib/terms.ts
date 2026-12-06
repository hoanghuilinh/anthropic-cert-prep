import { GLOSSARY, type GlossaryTerm } from "@/data/glossary.ts";

/** Thứ tự chung của thuật ngữ: A–Z theo tên tiếng Anh. Trang Thuật ngữ và Flashcard dùng cùng thứ tự này. */
export const byTerm = (a: GlossaryTerm, b: GlossaryTerm) => a.term.localeCompare(b.term, "en", { sensitivity: "base" });

/** Toàn bộ thuật ngữ theo thứ tự chung. */
export const SORTED_TERMS: GlossaryTerm[] = [...GLOSSARY].sort(byTerm);

/** Khoá lưu các thuật ngữ người học đánh dấu "Chưa nắm" (mảng mã thuật ngữ, đồng bộ qua tài khoản). */
export const WEAK_KEY = "terms:weak";
/** Giá trị đặc biệt của bộ lọc domain (Thuật ngữ, Flashcard): chỉ thuật ngữ chưa nắm. */
export const WEAK_FILTER = "weak";

/** Bỏ dấu tiếng Việt, chữ thường, để tìm kiếm không phân biệt dấu. Giữ nguyên số ký tự với chữ dựng sẵn. */
export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");

/** Danh sách mã hợp lệ từ giá trị đã lưu (bỏ mã không còn trong bảng). */
export function asTermIds(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  const known = new Set(SORTED_TERMS.map((t) => t.id));
  return v.filter((x): x is string => typeof x === "string" && known.has(x));
}

/** Thêm hoặc bỏ một mã trong danh sách. */
export const toggleId = (ids: string[], id: string) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
