/** Đọc/ghi JSON trong localStorage với tiền tố riêng của app. */
const PREFIX = "acp:";

/**
 * Phiên bản dữ liệu lưu trên máy. Tăng khi đổi cách lưu và thêm bước chuyển đổi bên dưới.
 * v2 (2026-12-04): 100 câu Claude tự viết đổi id "ccao-f-001…100" → "ccao-f-ai-001…100"
 *     để nhường dãy số gốc cho bộ câu của team (xem docs/NUMBERING.md).
 */
const SCHEMA_VERSION = 2;
let migrated = false;

const OLD_AI_ID = /^ccao-f-(\d{3})$/;
const renameId = (id: string) => {
  const m = OLD_AI_ID.exec(id);
  return m && Number(m[1]) <= 100 ? `ccao-f-ai-${m[1]}` : id;
};

function rawGet<T>(key: string): T | null {
  const raw = window.localStorage.getItem(PREFIX + key);
  return raw ? (JSON.parse(raw) as T) : null;
}
function rawSet(key: string, value: unknown) {
  window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
}

function migrate() {
  if (migrated || typeof window === "undefined") return;
  migrated = true;
  try {
    const version = rawGet<number>("schema") ?? 1;
    if (version < 2) {
      // Lịch sử trả lời
      const attempts = rawGet<{ qid: string }[]>("attempts");
      if (attempts) rawSet("attempts", attempts.map((a) => ({ ...a, qid: renameId(a.qid) })));
      // Lịch Ôn câu sai: khoá và qid
      const review = rawGet<Record<string, { qid: string }>>("review");
      if (review) {
        const next: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(review)) next[renameId(k)] = { ...v, qid: renameId(v.qid) };
        rawSet("review", next);
      }
      // Bài thi thử đang làm dở
      for (let i = 0; i < window.localStorage.length; i++) {
        const full = window.localStorage.key(i);
        if (!full?.startsWith(PREFIX + "exam:session:")) continue;
        const key = full.slice(PREFIX.length);
        const s = rawGet<{ ids: string[]; answers: Record<string, string[]>; flags: string[] }>(key);
        if (!s) continue;
        rawSet(key, {
          ...s,
          ids: s.ids.map(renameId),
          flags: s.flags.map(renameId),
          answers: Object.fromEntries(Object.entries(s.answers).map(([k, v]) => [renameId(k), v])),
        });
      }
    }
    if (version < SCHEMA_VERSION) rawSet("schema", SCHEMA_VERSION);
  } catch {
    // Dữ liệu hỏng: bỏ qua, app vẫn chạy.
  }
}

export function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  migrate();
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Chuỗi JSON thô của một khoá (null nếu chưa có), dùng để so sánh rẻ xem dữ liệu có đổi không. */
export function readRaw(key: string): string | null {
  if (typeof window === "undefined") return null;
  migrate();
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function writeJSON(key: string, value: unknown): void {
  migrate();
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Hết dung lượng hoặc chế độ riêng tư: bỏ qua, app vẫn chạy.
  }
  notify(key);
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    // bỏ qua
  }
  notify(key);
}

// ---- Theo dõi thay đổi (cho useSyncExternalStore) ----
const listeners = new Map<string, Set<() => void>>();
function notify(key: string) {
  for (const cb of listeners.get(key) ?? []) cb();
}

/**
 * Gọi `cb` mỗi khi khoá `key` đổi: ghi trong tab này (writeJSON, removeKey) hoặc ở tab khác
 * (sự kiện storage). Trả về hàm huỷ đăng ký.
 */
export function subscribeKey(key: string, cb: () => void): () => void {
  const set = listeners.get(key) ?? new Set();
  listeners.set(key, set);
  set.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === PREFIX + key) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    set.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}
