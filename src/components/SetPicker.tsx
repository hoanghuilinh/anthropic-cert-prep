"use client";

import { QUESTION_SETS, setOf, type QuestionSetFilter } from "@/data/questionSets.ts";
import { useStoredState } from "@/lib/storage.ts";
import type { Question } from "@/lib/types.ts";

/** Bộ đề đang chọn, lưu trên máy và dùng chung cho Luyện tập và Thi thử. */
export function useQuestionSet() {
  return useStoredState<QuestionSetFilter>("questionSet", "all");
}

/** Ô chọn bộ đề kèm số câu; bộ chưa có câu nào hiện "sắp có" và không chọn được. */
export function SetPicker({
  questions,
  value,
  onChange,
}: {
  questions: Question[];
  value: QuestionSetFilter;
  onChange: (next: QuestionSetFilter) => void;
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
        const label = n === 0 ? "sắp có" : s.target && n < s.target ? `${n}/${s.target} câu` : `${n} câu`;
        return (
          <option key={s.id} value={s.id} disabled={n === 0}>
            {s.name} ({label})
          </option>
        );
      })}
    </select>
  );
}

/** Dòng mô tả bộ đề đang chọn. */
export function SetNote({ value }: { value: QuestionSetFilter }) {
  const s = QUESTION_SETS.find((x) => x.id === value);
  if (!s) return null;
  return <p className="muted small set-note">{s.description}</p>;
}
