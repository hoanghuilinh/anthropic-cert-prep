import { readJSON, writeJSON } from "./kv.ts";

/**
 * Ôn câu sai theo lặp lại ngắt quãng.
 *
 * - Câu trả lời sai hoặc bỏ trống (ở Luyện tập, Thi thử hay Ôn câu sai) vào hàng ôn ở mốc 1 ngày.
 * - Ôn đúng: lên mốc tiếp theo (1 → 3 → 7 ngày). Đúng ở mốc 7 ngày: đã thuộc, ra khỏi hàng ôn.
 * - Ôn sai: về lại mốc 1 ngày.
 * - Trả lời đúng ở Luyện tập / Thi thử không đổi lịch (chỉ chế độ Ôn câu sai mới đẩy mốc).
 *
 * Hạn ôn tính theo ngày lịch ở giờ máy: sai lúc 23:00 thì 0:00 hôm sau đã đến hạn.
 */
export const STAGES = [1, 3, 7] as const;

export interface ReviewItem {
  qid: string;
  /** 0, 1, 2 ứng với mốc 1, 3, 7 ngày. */
  stage: number;
  /** Mốc thời gian (ms) bắt đầu đến hạn. */
  due: number;
  mastered: boolean;
  lapses: number;
  updatedAt: number;
}

type ReviewState = Record<string, ReviewItem>;

const KEY = "review";
const EVENT = "acp:review-changed";

function startOfDay(t: number): number {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function dueAfterDays(now: number, days: number): number {
  const d = new Date(startOfDay(now));
  d.setDate(d.getDate() + days);
  return d.getTime();
}

function load(): ReviewState {
  return readJSON<ReviewState>(KEY, {});
}

function save(state: ReviewState) {
  writeJSON(KEY, state);
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENT));
}

function lapse(state: ReviewState, qid: string, at: number) {
  const prev = state[qid];
  state[qid] = {
    qid,
    stage: 0,
    due: dueAfterDays(at, STAGES[0]),
    mastered: false,
    lapses: (prev?.lapses ?? 0) + 1,
    updatedAt: at,
  };
}

/** Gọi sau mỗi lần trả lời ở Luyện tập hoặc Thi thử. */
export function noteAnswer(qid: string, correct: boolean, at = Date.now()) {
  if (correct) return;
  const state = load();
  lapse(state, qid, at);
  save(state);
}

/** Gọi sau mỗi câu trong chế độ Ôn câu sai. Trả về trạng thái mới. */
export function reviewAnswer(qid: string, correct: boolean, at = Date.now()): ReviewItem {
  const state = load();
  const prev = state[qid];
  if (!correct || !prev) {
    lapse(state, qid, at);
  } else if (prev.stage >= STAGES.length - 1) {
    state[qid] = { ...prev, mastered: true, updatedAt: at };
  } else {
    const stage = prev.stage + 1;
    state[qid] = { ...prev, stage, due: dueAfterDays(at, STAGES[stage]), updatedAt: at };
  }
  save(state);
  return state[qid];
}

export function getItems(prefix: string): ReviewItem[] {
  return Object.values(load()).filter((x) => x.qid.startsWith(prefix));
}

export function summarize(items: ReviewItem[], now = Date.now()) {
  const active = items.filter((x) => !x.mastered);
  const due = active.filter((x) => x.due <= now).sort((a, b) => a.due - b.due || b.lapses - a.lapses);
  const upcoming = active.filter((x) => x.due > now).sort((a, b) => a.due - b.due);
  return {
    due,
    upcoming,
    byStage: STAGES.map((_, i) => active.filter((x) => x.stage === i).length),
    mastered: items.filter((x) => x.mastered).length,
    nextDue: upcoming[0]?.due,
  };
}

/** Lần đầu dùng: dựng hàng ôn từ lịch sử trả lời đã có. */
export function backfillFromAttempts(attempts: { qid: string; correct: boolean; at: number; mode?: string }[]) {
  if (readJSON<boolean>("review:init", false)) return;
  const state = load();
  for (const a of [...attempts].sort((x, y) => x.at - y.at)) {
    if (a.mode === "review") continue;
    if (!a.correct) lapse(state, a.qid, a.at);
  }
  writeJSON("review:init", true);
  save(state);
}

export function onReviewChange(cb: () => void): () => void {
  window.addEventListener(EVENT, cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key.startsWith("acp:review")) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}
