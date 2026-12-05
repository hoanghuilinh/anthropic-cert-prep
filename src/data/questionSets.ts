import type { Question, QuestionSetId } from "@/lib/types.ts";

/**
 * Các bộ đề. Thêm bộ mới: khai báo một mục ở đây, thêm id vào QuestionSetId
 * (src/lib/types.ts) và gắn `set: "<id>"` cho từng câu của bộ đó.
 * Câu không có `set` được xếp theo `source`: "team" → core, "ai" → claude.
 */
export interface QuestionSet {
  id: QuestionSetId;
  name: string;
  /** Mô tả ngắn hiện dưới bộ lọc. */
  description: string;
  /** Số câu dự kiến khi bộ đề hoàn thành (bỏ trống nếu đã đủ). */
  target?: number;
}

export const QUESTION_SETS: QuestionSet[] = [
  {
    id: "core",
    name: "Bộ đề chính",
    description: "810 câu do team sưu tầm, giữ số gốc, có dịch và giải thích từng đáp án.",
  },
  {
    id: "claude",
    name: "Claude biên soạn",
    description: "300 câu Claude viết mới theo tỷ lệ domain của đề thi, có link tài liệu chính thức.",
  },
  {
    id: "extra",
    name: "Bộ đề sưu tầm",
    description: "118 câu sưu tầm thêm, có bản dịch, giải thích từng đáp án, từ khoá và mẹo nhớ.",
  },
];

/** Giá trị bộ lọc: một bộ đề hoặc tất cả. */
export type QuestionSetFilter = QuestionSetId | "all";

/** Trường cần để xếp câu vào bộ đề (đủ với cả Question lẫn QuestionMeta). */
export type SetFields = Pick<Question, "source" | "set">;

export function setOf(q: SetFields): QuestionSetId {
  return q.set ?? (q.source === "ai" ? "claude" : q.source === "extra" ? "extra" : "core");
}

export function filterBySet<T extends SetFields>(questions: T[], filter: QuestionSetFilter): T[] {
  return filter === "all" ? questions : questions.filter((q) => setOf(q) === filter);
}
