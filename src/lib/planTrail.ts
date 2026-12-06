import { useSyncExternalStore } from "react";

/**
 * Việc đang làm theo lộ trình: ghi khi bấm một việc ở trang Lộ trình hoặc thẻ Hôm nay, để các trang khác hiện
 * thanh "Đang theo lộ trình" dẫn về. Lưu trong sessionStorage (chỉ trong tab đang mở, không đồng bộ).
 */
export interface PlanTrail {
  cert: string;
  step: string;
  task: string;
}

const KEY = "acp:plan-trail";
const EVENT = "acp:plan-trail";
let cache: { raw: string | null; value: PlanTrail | null } = { raw: null, value: null };

function read(): PlanTrail | null {
  const raw = window.sessionStorage.getItem(KEY);
  if (raw !== cache.raw) {
    let value: PlanTrail | null = null;
    try {
      value = raw ? (JSON.parse(raw) as PlanTrail) : null;
    } catch {
      value = null;
    }
    cache = { raw, value };
  }
  return cache.value;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function setPlanTrail(trail: PlanTrail | null) {
  try {
    if (trail) window.sessionStorage.setItem(KEY, JSON.stringify(trail));
    else window.sessionStorage.removeItem(KEY);
  } catch {
    // Chế độ riêng tư chặn sessionStorage: bỏ qua.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function usePlanTrail(): PlanTrail | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
