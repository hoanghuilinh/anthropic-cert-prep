"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Tiến độ và thiết lập lưu ở localStorage (bước đầu). Sau này thay lớp này bằng
 * đồng bộ qua tài khoản mà không phải sửa các component.
 */
const PREFIX = "acp:";

export function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Hết dung lượng hoặc chế độ riêng tư: bỏ qua, app vẫn chạy.
  }
}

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
  mode?: "practice" | "exam";
}

/** Ghi lại mỗi lần trả lời; dùng cho thống kê và ôn câu sai (lặp lại ngắt quãng) sau này. */
export function recordAttempt(attempt: Attempt): void {
  const all = readJSON<Attempt[]>("attempts", []);
  all.push(attempt);
  writeJSON("attempts", all);
}

export type LangMode = "bilingual" | "english";
