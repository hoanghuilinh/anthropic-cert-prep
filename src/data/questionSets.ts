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
    description: "Câu Claude viết mới theo tỷ lệ domain của đề thi, có link tài liệu chính thức.",
    target: 300,
  },
  {
    id: "extra",
    name: "Bộ đề sưu tầm",
    description: "118 câu sưu tầm thêm, có bản dịch và giải thích; từ khoá và mẹo nhớ đang bổ sung dần.",
  },
];

/** Giá trị bộ lọc: một bộ đề hoặc tất cả. */
export type QuestionSetFilter = QuestionSetId | "all";

export function setOf(q: Question): QuestionSetId {
  return q.set ?? (q.source === "ai" ? "claude" : q.source === "extra" ? "extra" : "core");
}

export function filterBySet(questions: Question[], filter: QuestionSetFilter): Question[] {
  return filter === "all" ? questions : questions.filter((q) => setOf(q) === filter);
}
