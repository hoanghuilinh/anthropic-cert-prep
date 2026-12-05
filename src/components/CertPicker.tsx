"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Cert, CertCode } from "@/lib/types.ts";

function CertBadge({ cert }: { cert: Cert }) {
  return (
    <span className={`badge badge-${cert.level.toLowerCase()}`} aria-hidden>
      {cert.code.split("-")[0].slice(2)}
      <small>{cert.tier === "Professional" ? "P" : "F"}</small>
    </span>
  );
}

/** Dropdown chọn chứng chỉ có ô tìm kiếm (theo code hoặc tên). */
export function CertPicker({
  certs,
  value,
  onChange,
  counts,
}: {
  certs: Cert[];
  value: CertCode;
  onChange: (code: CertCode) => void;
  counts?: Partial<Record<CertCode, number>>;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const current = certs.find((c) => c.code === value)!;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return certs;
    return certs.filter((c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q));
  }, [certs, query]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const close = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const pick = (c: Cert) => {
    if (c.status === "soon") return;
    setOpen(false);
    if (c.code !== value) onChange(c.code);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      pick(filtered[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="picker" ref={root}>
      <button
        type="button"
        className="picker-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          if (!open) {
            setQuery("");
            setActive(Math.max(0, certs.findIndex((c) => c.code === value)));
          }
          setOpen(!open);
        }}
      >
        <CertBadge cert={current} />
        <span className="picker-text">
          <strong>{current.code}</strong>
          <span>{current.name}</span>
        </span>
        <span className="picker-caret" aria-hidden>
          ▾
        </span>
      </button>

      {open && (
        <div className="picker-pop">
          <input
            ref={input}
            className="picker-search"
            placeholder="Tìm theo mã hoặc tên chứng chỉ…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKey}
            role="combobox"
            aria-controls={listId}
            aria-expanded
            aria-activedescendant={filtered[active] ? `${listId}-${filtered[active].code}` : undefined}
          />
          <ul id={listId} role="listbox" className="picker-list">
            {filtered.map((c, i) => (
              <li
                key={c.code}
                id={`${listId}-${c.code}`}
                role="option"
                aria-selected={c.code === value}
                aria-disabled={c.status === "soon" || undefined}
                className={`picker-item${i === active ? " is-active" : ""}${c.status === "soon" ? " is-soon" : ""}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(c)}
              >
                <CertBadge cert={c} />
                <span className="picker-text">
                  <strong>{c.code}</strong>
                  <span>{c.name}</span>
                </span>
                {c.status === "soon" ? (
                  <span className="soon-tag">Sắp có</span>
                ) : (
                  counts && <span className="picker-count">{counts[c.code] ?? 0} câu</span>
                )}
              </li>
            ))}
            {filtered.length === 0 && <li className="picker-empty">Không tìm thấy chứng chỉ phù hợp.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
