"use client";

import { QUESTION_SETS, setOf, type QuestionSetFilter, type SetFields } from "@/data/questionSets.ts";
import { useStoredState } from "@/lib/storage.ts";

/** Bộ đề đang chọn, lưu trên máy và dùng chung cho Luyện tập, Thi thử, Ôn câu sai và Thống kê. */
export function useQuestionSet() {
  const [value, set] = useStoredState<QuestionSetFilter>("questionSet", "all");
  // Giá trị lạ (bộ đề đã bỏ, dữ liệu hỏng) thì coi như tất cả bộ đề.
  const valid = value === "all" || QUESTION_SETS.some((s) => s.id === value);
  return [valid ? value : "all", set] as const;
}

/**
 * Ô chọn bộ đề kèm số câu; bộ chưa có câu nào hiện `emptyLabel` và không chọn được.
 * `questions` là tập để đếm: ngân hàng câu (Luyện tập, Thi thử, Thống kê) hoặc các câu trong hàng ôn (Ôn câu sai).
 */
export function SetPicker({
  questions,
  value,
  onChange,
  emptyLabel = "sắp có",
  showTarget = true,
}: {
  questions: SetFields[];
  value: QuestionSetFilter;
  onChange: (next: QuestionSetFilter) => void;
  emptyLabel?: string;
  showTarget?: boolean;
}) {
  const count = (id: string) => questions.filter((q) => setOf(q) === id).length;
  return (
    <select
      className="domain-select set-select"
      aria-label="Chọn bộ đề"
      value={value}
      onChange={(e) => onChange(e.target.value as QuestionSetFilter)}
    >
      <option value="all">Tất cả bộ đề ({questions.length} câu)</option>
      {QUESTION_SETS.map((s) => {
        const n = count(s.id);
        const label = n === 0 ? emptyLabel : showTarget && s.target && n < s.target ? `${n}/${s.target} câu` : `${n} câu`;
        return (
          <option key={s.id} value={s.id} disabled={n === 0}>
            {s.name} ({label})
          </option>
        );
      })}
    </select>
  );
}

/** Tên ngắn của bộ đề để hiện kèm lịch sử thi. */
export function setName(value: QuestionSetFilter | undefined): string {
  return QUESTION_SETS.find((x) => x.id === value)?.name ?? "Tất cả bộ đề";
}

/** Dòng mô tả bộ đề đang chọn. */
export function SetNote({ value }: { value: QuestionSetFilter }) {
  const s = QUESTION_SETS.find((x) => x.id === value);
  if (!s) return null;
  return <p className="muted small set-note">{s.description}</p>;
}
