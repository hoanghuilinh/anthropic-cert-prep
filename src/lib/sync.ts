"use client";

/**
 * Đồng bộ tiến độ học giữa các máy qua Supabase (tuỳ chọn).
 *
 * - Bật khi có NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY; thiếu thì app
 *   chạy như cũ, chỉ lưu trên máy.
 * - Đăng nhập bằng Google (khi đã bật provider Google trong Supabase) hoặc link gửi qua email.
 *   Không đăng nhập vẫn học bình thường, tiến độ chỉ lưu trên máy.
 * - Mỗi người một dòng trong bảng public.progress (RLS: chỉ đọc, ghi dòng của mình), cột `data`
 *   là một Snapshot (xem syncMerge.ts). Mỗi lần đồng bộ: tải bản trên Supabase, gộp với bản trên
 *   máy, ghi kết quả vào cả hai nơi.
 * - Tự đồng bộ khi đăng nhập, khi mở trang, khi quay lại tab, và vài giây sau mỗi thay đổi.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { applyKey, readAll, subscribeAll } from "./kv.ts";
import { EMPTY_SNAPSHOT, mergeSnapshots, sameJSON, type Snapshot } from "./syncMerge.ts";

const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const SYNC_ENABLED = Boolean(SB_URL && KEY);

export interface SyncState {
  phase: "loading" | "signed-out" | "idle" | "syncing" | "error";
  email?: string;
  /** Tên hiển thị và ảnh đại diện (đăng nhập Google mới có). */
  name?: string;
  avatar?: string;
  /** Provider Google đã bật trong Supabase chưa (để hiện nút). */
  google?: boolean;
  lastSync?: number;
  error?: string;
}

let state: SyncState = { phase: "loading" };
const subs = new Set<() => void>();
function setState(next: Partial<SyncState>) {
  state = { ...state, ...next };
  for (const cb of subs) cb();
}
export const getSyncState = () => state;
export function subscribeSync(cb: () => void) {
  subs.add(cb);
  return () => subs.delete(cb);
}

let client: SupabaseClient | null = null;
function sb(): SupabaseClient | null {
  if (!SYNC_ENABLED || typeof window === "undefined") return null;
  client ??= createClient(SB_URL!, KEY!, {
    // implicit: link đăng nhập mở được ở bất kỳ trình duyệt nào, không chỉ trình duyệt đã gửi yêu cầu.
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "implicit" },
  });
  return client;
}

let userId: string | null = null;
let applying = false;
let running: Promise<void> | null = null;
let again = false;

/** Đồng bộ ngay (gộp hai chiều). Gọi chồng nhau thì chạy thêm đúng một lượt sau lượt đang chạy. */
export function syncNow(): Promise<void> {
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    do {
      again = false;
      await syncOnce();
    } while (again);
  })().finally(() => {
    running = null;
  });
  return running;
}

async function syncOnce() {
  const c = sb();
  if (!c || !userId) return;
  setState({ phase: "syncing", error: undefined });
  try {
    const { data, error } = await c.from("progress").select("data").eq("user_id", userId).maybeSingle();
    if (error) throw error;
    const remote = (data?.data as Snapshot | undefined) ?? EMPTY_SNAPSHOT;
    const local: Snapshot = { v: 1, ...readAll() };
    const merged = mergeSnapshots(local, remote);

    applying = true;
    try {
      for (const [key, value] of Object.entries(merged.keys)) {
        if (!sameJSON(value, local.keys[key] ?? null)) applyKey(key, value, merged.mtimes[key]);
      }
    } finally {
      applying = false;
    }

    if (!sameJSON(merged, remote)) {
      const { error: upErr } = await c
        .from("progress")
        .upsert({ user_id: userId, data: merged, updated_at: new Date().toISOString() });
      if (upErr) throw upErr;
    }
    setState({ phase: "idle", lastSync: Date.now() });
  } catch (e) {
    setState({ phase: "error", error: errorText(e) });
  }
}

/** Lỗi của Supabase là object thường ({ message, code, hint }), không phải Error. */
function errorText(e: unknown): string {
  if (e && typeof e === "object") {
    const { message, code } = e as { message?: unknown; code?: unknown };
    if (typeof message === "string" && message) return code ? `${message} (${String(code)})` : message;
  }
  return String(e);
}

let timer: ReturnType<typeof setTimeout> | undefined;
function scheduleSync(delay = 4000) {
  clearTimeout(timer);
  timer = setTimeout(() => void syncNow(), delay);
}

let started = false;
/** Gọi một lần khi app chạy trên trình duyệt (nút Đồng bộ trên thanh điều hướng gọi). */
export function startSync() {
  const c = sb();
  if (!c || started) {
    if (!c) setState({ phase: "signed-out" });
    return;
  }
  started = true;
  // Hỏi Supabase những cách đăng nhập đang bật (để chỉ hiện nút Google khi đã cấu hình).
  fetch(`${SB_URL}/auth/v1/settings`, { headers: { apikey: KEY! } })
    .then((r) => r.json())
    .then((j: { external?: { google?: boolean } }) => setState({ google: Boolean(j.external?.google) }))
    .catch(() => {});
  c.auth.onAuthStateChange((event, session) => {
    userId = session?.user.id ?? null;
    if (!session) {
      setState({ phase: "signed-out", email: undefined, name: undefined, avatar: undefined, lastSync: undefined, error: undefined });
      return;
    }
    const meta = session.user.user_metadata ?? {};
    setState({
      email: session.user.email ?? undefined,
      name: (meta.full_name as string | undefined) || (meta.name as string | undefined) || undefined,
      avatar: (meta.avatar_url as string | undefined) || (meta.picture as string | undefined) || undefined,
      phase: state.phase === "syncing" ? "syncing" : "idle",
    });
    // Không gọi Supabase ngay trong callback này (thư viện khuyên tránh), nên lùi một nhịp.
    if (event === "INITIAL_SESSION" || event === "SIGNED_IN") setTimeout(() => void syncNow(), 0);
  });
  // Thay đổi trên máy: đồng bộ sau vài giây (gom nhiều lần ghi liên tiếp).
  subscribeAll(() => {
    if (!applying && userId) scheduleSync();
  });
  // Quay lại tab: kéo thay đổi từ máy khác; rời tab: đẩy thay đổi đang chờ.
  document.addEventListener("visibilitychange", () => {
    if (!userId) return;
    if (document.visibilityState === "visible" && Date.now() - (state.lastSync ?? 0) > 30_000) void syncNow();
    if (document.visibilityState === "hidden" && timer) {
      clearTimeout(timer);
      timer = undefined;
      void syncNow();
    }
  });
}

/** Đăng nhập bằng Google: chuyển sang trang Google rồi quay về đúng trang đang mở. */
export async function signInWithGoogle(): Promise<string | null> {
  const c = sb();
  if (!c) return "Chưa cấu hình đăng nhập.";
  const { error } = await c.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin + window.location.pathname },
  });
  return error ? error.message : null;
}

/** Gửi link đăng nhập tới email. Link đưa người dùng về đúng trang đang mở. */
export async function sendLoginLink(email: string): Promise<string | null> {
  const c = sb();
  if (!c) return "Chưa cấu hình đồng bộ.";
  const { error } = await c.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.origin + window.location.pathname },
  });
  return error ? error.message : null;
}

/** Đăng xuất. Tiến độ trên máy này vẫn giữ nguyên. */
export async function signOut() {
  await sb()?.auth.signOut();
}
