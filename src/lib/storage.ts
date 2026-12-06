"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { readJSON, readRaw, subscribeKey, writeJSON } from "./kv.ts";
import { noteAnswer, type ReviewItem } from "./review.ts";

/**
 * Tiến độ và thiết lập lưu ở localStorage (bước đầu). Sau này thay lớp này bằng
 * đồng bộ qua tài khoản mà không phải sửa các component.
 */
export { readJSON, writeJSON };

/**
 * Giá trị đọc từ localStorage, tự cập nhật khi khoá đổi (cả ở tab khác). Khi render phía server
 * và lúc hydrate trả về `fallback`, sau đó mới là giá trị trên máy, nên không lệch HTML.
 * `fallback` chỉ lấy ở lần render đầu.
 */
export function useStoredValue<T>(key: string, fallback: T): T {
  const [initial] = useState(fallback);
  const store = useMemo(() => storedStore(key, initial), [key, initial]);
  return useSyncExternalStore(store.subscribe, store.get, () => initial);
}

/** Nguồn dữ liệu cho useSyncExternalStore: giữ cùng một object khi chuỗi JSON chưa đổi. */
function storedStore<T>(key: string, initial: T) {
  let cache: { raw: string | null; value: T } | null = null;
  return {
    subscribe: (cb: () => void) => subscribeKey(key, cb),
    get: (): T => {
      const raw = readRaw(key);
      if (!cache || cache.raw !== raw) cache = { raw, value: raw === null ? initial : readJSON(key, initial) };
      return cache.value;
    },
  };
}

/** useState có lưu localStorage (mọi component dùng cùng khoá thấy cùng giá trị). */
export function useStoredState<T>(key: string, initial: T) {
  const value = useStoredValue(key, initial);
  const set = useCallback((next: T) => writeJSON(key, next), [key]);
  return [value, set] as const;
}

const noSubscribe = () => () => {};
/** false khi render phía server và lúc hydrate, true sau đó (đọc được localStorage). */
export function useHydrated(): boolean {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}

const NO_ITEMS: Record<string, ReviewItem> = {};
/**
 * Các mục lịch ôn (khoá "review" cho Ôn câu sai, "cards" cho Flashcard) có qid bắt đầu bằng `prefix`,
 * tự cập nhật khi lịch đổi. null khi chưa đọc được localStorage (server, lúc hydrate).
 */
export function useSrsItems(key: "review" | "cards", prefix: string): ReviewItem[] | null {
  const hydrated = useHydrated();
  const state = useStoredValue(key, NO_ITEMS);
  return useMemo(
    () => (hydrated ? Object.values(state).filter((x) => x.qid.startsWith(prefix)) : null),
    [hydrated, state, prefix],
  );
}

// ---- Đồng hồ dùng chung (thay cho Date.now() khi render) ----
let now = 0;
const clockSubs = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | undefined;
function subscribeClock(cb: () => void) {
  clockSubs.add(cb);
  if (!clockTimer) {
    now = Date.now();
    clockTimer = setInterval(() => {
      now = Date.now();
      for (const f of clockSubs) f();
    }, 1000);
  }
  return () => {
    clockSubs.delete(cb);
    if (!clockSubs.size) {
      clearInterval(clockTimer);
      clockTimer = undefined;
      now = 0;
    }
  };
}
/** Thời điểm hiện tại, cập nhật mỗi giây. Khi render phía server trả về 0. */
export function useNow(): number {
  return useSyncExternalStore(subscribeClock, () => now || (now = Date.now()), () => 0);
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

/**
 * Ngôn ngữ hiển thị đề và đáp án: song ngữ (tiếng Anh, bản dịch nhỏ bên dưới), chỉ tiếng Anh (luyện đọc
 * như đề thi thật) hoặc tiếng Việt (bản dịch là chữ chính; tiếng Anh hiện lại khi bấm gợi ý hoặc sau khi kiểm tra).
 */
export type LangMode = "bilingual" | "english" | "vietnamese";
