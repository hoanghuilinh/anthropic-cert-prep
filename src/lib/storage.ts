"use client";

import { useCallback, useEffect, useState } from "react";
import { readJSON, writeJSON } from "./kv.ts";
import { noteAnswer } from "./review.ts";

/**
 * Tiến độ và thiết lập lưu ở localStorage (bước đầu). Sau này thay lớp này bằng
 * đồng bộ qua tài khoản mà không phải sửa các component.
 */
export { readJSON, writeJSON };

/** useState có lưu localStorage. Giá trị đọc sau khi mount để tránh lệch khi render phía server. */
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    setValue(readJSON(key, initial));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback(
    (next: T) => {
      setValue(next);
      writeJSON(key, next);
    },
    [key],
  );
  return [value, set] as const;
}

export interface Attempt {
  qid: string;
  correct: boolean;
  /** Các key người dùng chọn. */
  picked: string[];
  at: number;
  /** Mặc định "practice". */
  mode?: "practice" | "exam" | "review";
}

/**
 * Ghi lại mỗi lần trả lời (dùng cho thống kê). Câu sai / bỏ trống ở Luyện tập và
 * Thi thử được đưa vào hàng Ôn câu sai; chế độ Ôn câu sai tự cập nhật lịch của nó.
 */
export function recordAttempt(attempt: Attempt): void {
  const all = readJSON<Attempt[]>("attempts", []);
  all.push(attempt);
  writeJSON("attempts", all);
  if (attempt.mode !== "review") noteAnswer(attempt.qid, attempt.correct, attempt.at);
}

export type LangMode = "bilingual" | "english";
