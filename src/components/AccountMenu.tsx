"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  SYNC_ENABLED,
  getSyncState,
  signInWithGoogle,
  signOut,
  startSync,
  subscribeSync,
  syncNow,
  type SyncState,
} from "@/lib/sync.ts";

const SERVER_STATE: SyncState = { phase: "loading" };
const fmtTime = (t: number) => new Date(t).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

/**
 * Nút tài khoản trên thanh điều hướng. Chưa đăng nhập: "Đăng nhập" bằng Google.
 * Đã đăng nhập: chữ cái đầu và tên; tiến độ tự lưu vào tài khoản, không cần thao tác.
 */
export function AccountMenu() {
  const s = useSyncExternalStore(subscribeSync, getSyncState, () => SERVER_STATE);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startSync();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  if (!SYNC_ENABLED) return null;
  const signedIn = !!s.email && s.phase !== "signed-out" && s.phase !== "loading";
  const label = s.name?.split(" ").at(-1) || s.email?.split("@")[0] || "";

  return (
    <div className="account" ref={root}>
      {signedIn ? (
        <button
          type="button"
          className="nav-link account-trigger"
          aria-expanded={open}
          aria-label={`Tài khoản ${s.email}`}
          onClick={() => setOpen(!open)}
        >
          <span className={`account-initial${s.phase === "error" ? " has-error" : ""}`} aria-hidden>
            {(label[0] ?? "?").toUpperCase()}
          </span>
          <span className="account-name">{label}</span>
        </button>
      ) : (
        <button
          type="button"
          className="nav-link account-trigger account-login"
          aria-expanded={open}
          disabled={s.phase === "loading"}
          onClick={() => setOpen(!open)}
        >
          Đăng nhập
        </button>
      )}
      {open && (
        <div className="account-pop" role="dialog" aria-label={signedIn ? "Tài khoản" : "Đăng nhập"}>
          {signedIn ? <SignedIn s={s} /> : <SignIn />}
        </div>
      )}
    </div>
  );
}

function SignedIn({ s }: { s: SyncState }) {
  return (
    <>
      <div>
        {s.name && <p className="account-pop-name">{s.name}</p>}
        <p className="muted small">{s.email}</p>
      </div>
      {s.phase === "error" ? (
        <>
          <p className="account-error small">Chưa lưu được tiến độ vào tài khoản: {s.error}</p>
          <button type="button" className="btn" onClick={() => void syncNow()}>
            Thử lại
          </button>
        </>
      ) : (
        <p className="muted small">
          {s.phase === "syncing"
            ? "Đang lưu tiến độ…"
            : `Tiến độ tự lưu vào tài khoản, dùng được trên mọi máy.${s.lastSync ? ` Lưu lần cuối lúc ${fmtTime(s.lastSync)}.` : ""}`}
        </p>
      )}
      <button type="button" className="btn btn-ghost" onClick={() => void signOut()}>
        Đăng xuất
      </button>
    </>
  );
}

function SignIn() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <>
      <div>
        <p className="account-pop-name">Đăng nhập để lưu tiến độ</p>
        <p className="muted small">
          Tiến độ được lưu vào tài khoản và dùng được trên mọi máy. Không đăng nhập vẫn học bình thường, tiến độ chỉ lưu trên
          máy này.
        </p>
      </div>
      <button
        type="button"
        className="btn"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError(null);
          const err = await signInWithGoogle();
          // Thành công thì trình duyệt chuyển sang trang Google; chỉ quay lại đây khi có lỗi.
          if (err) {
            setBusy(false);
            setError(err);
          }
        }}
      >
        {busy ? "Đang chuyển sang Google…" : "Tiếp tục với Google"}
      </button>
      {error && <p className="account-error small">{error}</p>}
    </>
  );
}
