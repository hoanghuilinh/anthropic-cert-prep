import { readJSON, writeJSON } from "./kv.ts";

/**
 * Lặp lại ngắt quãng dùng chung cho Ôn câu sai và Flashcard.
 *
 * - Một mục vào hàng ôn ở mốc 1 ngày (câu sai / bỏ trống, hoặc thẻ mới vừa học).
 * - Ôn đúng (Nhớ): lên mốc tiếp theo 1 → 3 → 7 ngày. Đúng ở mốc 7 ngày: đã thuộc.
 * - Ôn sai (Chưa nhớ): về lại mốc 1 ngày.
 * - Ôn câu sai: trả lời đúng ở Luyện tập / Thi thử không đổi lịch.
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

type State = Record<string, ReviewItem>;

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

/** Một bộ lịch ôn lưu ở localStorage dưới khoá `key`. */
export function makeSrs(key: string) {
  const event = `acp:srs-changed:${key}`;
  const load = (): State => readJSON<State>(key, {});
  const save = (state: State) => {
    writeJSON(key, state);
    if (typeof window !== "undefined") window.dispatchEvent(new Event(event));
  };
  const lapse = (state: State, id: string, at: number) => {
    const prev = state[id];
    state[id] = { qid: id, stage: 0, due: dueAfterDays(at, STAGES[0]), mastered: false, lapses: (prev?.lapses ?? 0) + 1, updatedAt: at };
  };

  return {
    /** Đưa (hoặc đưa lại) một mục về mốc 1 ngày. */
    lapse(id: string, at = Date.now()) {
      const state = load();
      lapse(state, id, at);
      save(state);
      return state[id];
    },
    /** Thêm mục mới ở mốc 1 ngày mà không tính là một lần quên (dùng cho thẻ vừa học, nhớ ngay). */
    enroll(id: string, at = Date.now()) {
      const state = load();
      state[id] = { qid: id, stage: 0, due: dueAfterDays(at, STAGES[0]), mastered: false, lapses: state[id]?.lapses ?? 0, updatedAt: at };
      save(state);
      return state[id];
    },
    /** Chấm một lần ôn: đúng thì lên mốc, sai thì về mốc 1 ngày. */
    grade(id: string, correct: boolean, at = Date.now()): ReviewItem {
      const state = load();
      const prev = state[id];
      if (!correct || !prev) lapse(state, id, at);
      else if (prev.stage >= STAGES.length - 1) state[id] = { ...prev, mastered: true, updatedAt: at };
      else {
        const stage = prev.stage + 1;
        state[id] = { ...prev, stage, due: dueAfterDays(at, STAGES[stage]), updatedAt: at };
      }
      save(state);
      return state[id];
    },
    get(id: string): ReviewItem | undefined {
      return load()[id];
    },
    items(prefix = ""): ReviewItem[] {
      return Object.values(load()).filter((x) => x.qid.startsWith(prefix));
    },
    onChange(cb: () => void): () => void {
      window.addEventListener(event, cb);
      const onStorage = (e: StorageEvent) => {
        if (e.key === null || e.key === `acp:${key}`) cb();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        window.removeEventListener(event, cb);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}

// ---- Ôn câu sai ----
const reviewSrs = makeSrs("review");

/** Gọi sau mỗi lần trả lời ở Luyện tập hoặc Thi thử: câu sai / bỏ trống vào hàng ôn. */
export function noteAnswer(qid: string, correct: boolean, at = Date.now()) {
  if (!correct) reviewSrs.lapse(qid, at);
}

/** Gọi sau mỗi câu trong chế độ Ôn câu sai. Trả về trạng thái mới. */
export const reviewAnswer = (qid: string, correct: boolean, at = Date.now()) => reviewSrs.grade(qid, correct, at);
export const getItems = (prefix: string) => reviewSrs.items(prefix);
export const onReviewChange = (cb: () => void) => reviewSrs.onChange(cb);

/** Lần đầu dùng: dựng hàng ôn từ lịch sử trả lời đã có. */
export function backfillFromAttempts(attempts: { qid: string; correct: boolean; at: number; mode?: string }[]) {
  if (readJSON<boolean>("review:init", false)) return;
  writeJSON("review:init", true);
  for (const a of [...attempts].sort((x, y) => x.at - y.at)) {
    if (a.mode !== "review" && !a.correct) reviewSrs.lapse(a.qid, a.at);
  }
}

// ---- Flashcard thuật ngữ ----
export const cardSrs = makeSrs("cards");
