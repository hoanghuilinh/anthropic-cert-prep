"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SYNC_ENABLED, getSyncState, sendLoginLink, signOut, startSync, subscribeSync, syncNow, type SyncState } from "@/lib/sync.ts";

const SERVER_STATE: SyncState = { phase: "loading" };
const fmtTime = (t: number) => new Date(t).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

/** Nút "Đồng bộ" trên thanh điều hướng: đăng nhập bằng email, xem trạng thái, đồng bộ ngay, đăng xuất. */
export function SyncButton() {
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
  const signedIn = s.phase === "idle" || s.phase === "syncing" || (s.phase === "error" && !!s.email);
  const dot = s.phase === "error" ? "bad" : signedIn ? "ok" : "off";

  return (
    <div className="sync" ref={root}>
      <button type="button" className="nav-link sync-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className={`sync-dot ${dot}`} aria-hidden />
        Đồng bộ
      </button>
      {open && (
        <div className="sync-pop" role="dialog" aria-label="Đồng bộ tiến độ">
          {signedIn ? <SignedIn s={s} /> : s.phase === "loading" ? <p className="muted">Đang kiểm tra…</p> : <SignIn />}
        </div>
      )}
    </div>
  );
}

function SignedIn({ s }: { s: SyncState }) {
  return (
    <>
      <p>
        Đã đăng nhập: <strong>{s.email}</strong>
      </p>
      <p className="muted small">
        {s.phase === "syncing"
          ? "Đang đồng bộ…"
          : s.lastSync
            ? `Đồng bộ lần cuối lúc ${fmtTime(s.lastSync)}. Tiến độ tự đồng bộ vài giây sau mỗi thay đổi.`
            : "Chưa đồng bộ lần nào."}
      </p>
      {s.phase === "error" && <p className="sync-error small">Lỗi đồng bộ: {s.error}</p>}
      <div className="row">
        <button type="button" className="btn" disabled={s.phase === "syncing"} onClick={() => void syncNow()}>
          Đồng bộ ngay
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => void signOut()}>
          Đăng xuất
        </button>
      </div>
      <p className="muted small">Đăng xuất không xoá tiến độ trên máy này.</p>
    </>
  );
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (sent)
    return (
      <>
        <p>
          Đã gửi link đăng nhập tới <strong>{sent}</strong>.
        </p>
        <p className="muted small">
          Mở email và bấm link trên máy bạn muốn đồng bộ. Không thấy thì xem thư mục Spam, hoặc đợi một phút rồi gửi lại.
        </p>
        <button type="button" className="link-btn" onClick={() => setSent(null)}>
          Gửi lại hoặc dùng email khác
        </button>
      </>
    );

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        const err = await sendLoginLink(email.trim());
        setBusy(false);
        if (err) setError(err);
        else setSent(email.trim());
      }}
    >
      <p>Đăng nhập để đồng bộ tiến độ giữa các máy.</p>
      <p className="muted small">
        Không cần mật khẩu: nhập email, bấm link được gửi tới. Tiến độ trên máy này được gộp với các máy khác, không mất gì.
        Chưa đăng nhập thì tiến độ chỉ lưu trên máy này.
      </p>
      <input
        className="sync-input"
        type="email"
        required
        autoComplete="email"
        placeholder="email@vidu.com"
        aria-label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <p className="sync-error small">{error}</p>}
      <button type="submit" className="btn" disabled={busy}>
        {busy ? "Đang gửi…" : "Gửi link đăng nhập"}
      </button>
    </form>
  );
}
