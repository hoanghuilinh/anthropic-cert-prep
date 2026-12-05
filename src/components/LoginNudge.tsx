"use client";

import { useState, useSyncExternalStore } from "react";
import { writeJSON } from "@/lib/kv.ts";
import { useStoredValue } from "@/lib/storage.ts";
import { SYNC_ENABLED, getSyncState, signInWithGoogle, subscribeSync, type SyncState } from "@/lib/sync.ts";

/** Số câu đã làm trên máy trước khi nhắc đăng nhập. */
const AFTER_ANSWERS = 10;
const DISMISS_KEY = "nudge:login";
const NONE: unknown[] = [];
const SERVER_STATE: SyncState = { phase: "loading" };

/**
 * Lời nhắc nhẹ: chưa đăng nhập và đã làm từ 10 câu thì gợi ý đăng nhập Google để không mất tiến độ
 * khi đổi máy. Bấm "Để sau" thì không hiện lại trên máy này.
 */
export function LoginNudge() {
  const s = useSyncExternalStore(subscribeSync, getSyncState, () => SERVER_STATE);
  const attempts = useStoredValue<unknown[]>("attempts", NONE);
  const dismissed = useStoredValue<boolean>(DISMISS_KEY, false);
  const [busy, setBusy] = useState(false);

  if (!SYNC_ENABLED || s.phase !== "signed-out" || dismissed || attempts.length < AFTER_ANSWERS) return null;
  return (
    <div className="notice small login-nudge" role="note">
      <p>
        Bạn đã làm {attempts.length} câu trên máy này. Đăng nhập bằng Google để lưu tiến độ vào tài khoản, đổi máy hay xoá dữ
        liệu trình duyệt cũng không mất.
      </p>
      <div className="row">
        <button
          type="button"
          className="btn"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            if (await signInWithGoogle()) setBusy(false);
          }}
        >
          {busy ? "Đang chuyển sang Google…" : "Tiếp tục với Google"}
        </button>
        <button type="button" className="link-btn" onClick={() => writeJSON(DISMISS_KEY, true)}>
          Để sau
        </button>
      </div>
    </div>
  );
}
