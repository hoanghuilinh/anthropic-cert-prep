/**
 * Gộp tiến độ học của hai máy (bản trên máy và bản trên Supabase) mà không làm mất dữ liệu.
 * Hàm thuần, không đụng tới localStorage hay mạng, để dễ kiểm tra.
 *
 * Mỗi khoá localStorage (bỏ tiền tố "acp:") gộp theo quy tắc riêng:
 * - attempts, exam:history: cộng dồn, bỏ bản trùng.
 * - review, cards (lịch ôn): mỗi mục lấy bản có updatedAt mới hơn.
 * - lessons:read: hợp hai danh sách.
 * - practice:pos (vị trí Luyện tập theo bộ lọc): mỗi bộ lọc lấy vị trí có `at` mới hơn.
 * - review:init: đã dựng ở một máy là đủ.
 * - Còn lại (cài đặt, bài thi đang làm dở): lấy bản sửa sau cùng (theo thời điểm sửa của khoá).
 */

export interface Snapshot {
  v: 1;
  /** Giá trị của từng khoá; null nghĩa là khoá đã bị xoá. */
  keys: Record<string, unknown>;
  /** Thời điểm sửa (ms) của từng khoá. */
  mtimes: Record<string, number>;
}

export const EMPTY_SNAPSHOT: Snapshot = { v: 1, keys: {}, mtimes: {} };

type Rec = Record<string, unknown>;
const isObj = (x: unknown): x is Rec => typeof x === "object" && x !== null && !Array.isArray(x);

function unionBy<T>(a: T[], b: T[], id: (x: T) => string, order: (x: T) => number): T[] {
  const seen = new Map<string, T>();
  for (const x of [...a, ...b]) if (!seen.has(id(x))) seen.set(id(x), x);
  return [...seen.values()].sort((x, y) => order(x) - order(y));
}

function mergeValue(key: string, a: unknown, b: unknown, ma: number, mb: number): unknown {
  if (a === undefined || a === null) return mb >= ma || a === undefined ? b : a;
  if (b === undefined || b === null) return ma >= mb || b === undefined ? a : b;

  if ((key === "attempts" || key === "exam:history") && Array.isArray(a) && Array.isArray(b)) {
    const id =
      key === "attempts"
        ? (x: Rec) => `${x.qid}|${x.at}|${x.mode ?? "practice"}`
        : (x: Rec) => `${x.cert}|${x.at}|${x.preset}`;
    return unionBy(a as Rec[], b as Rec[], id, (x) => Number(x.at) || 0);
  }
  if ((key === "review" || key === "cards") && isObj(a) && isObj(b)) {
    const out: Rec = { ...a };
    for (const [id, item] of Object.entries(b)) {
      const mine = out[id];
      const t = (x: unknown) => (isObj(x) ? Number(x.updatedAt) || 0 : -1);
      if (t(item) > t(mine)) out[id] = item;
    }
    return out;
  }
  if (key === "practice:pos" && isObj(a) && isObj(b)) {
    const out: Rec = { ...a };
    const t = (x: unknown) => (isObj(x) ? Number(x.at) || 0 : -1);
    for (const [k, pos] of Object.entries(b)) if (t(pos) > t(out[k])) out[k] = pos;
    return out;
  }
  if (key === "lessons:read" && Array.isArray(a) && Array.isArray(b)) {
    return [...new Set([...a, ...b])];
  }
  if (key === "review:init") return Boolean(a) || Boolean(b);
  // Mặc định: bản sửa sau cùng thắng; bằng nhau thì giữ bản trên máy (a).
  return mb > ma ? b : a;
}

/** Gộp hai bản; `a` là bản trên máy (được ưu tiên khi hoà). */
export function mergeSnapshots(a: Snapshot, b: Snapshot): Snapshot {
  const keys: Rec = {};
  const mtimes: Record<string, number> = {};
  for (const key of new Set([...Object.keys(a.keys), ...Object.keys(b.keys)])) {
    const ma = a.mtimes[key] ?? 0;
    const mb = b.mtimes[key] ?? 0;
    keys[key] = mergeValue(key, a.keys[key], b.keys[key], ma, mb) ?? null;
    if (ma || mb) mtimes[key] = Math.max(ma, mb);
  }
  return { v: 1, keys, mtimes };
}

/** So sánh nông theo JSON (đủ cho dữ liệu nhỏ, chỉ dùng để quyết định có cần ghi hay không). */
export const sameJSON = (x: unknown, y: unknown) => JSON.stringify(x) === JSON.stringify(y);
