"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GLOSSARY } from "@/data/glossary.ts";
import type { Cert } from "@/lib/types.ts";

const SHOW_QUESTIONS = 5;

/** Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu. */
const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");

export function Glossary({ cert, usage }: { cert: Cert; usage: Record<string, string[]> }) {
  const slug = cert.code.toLowerCase();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("");
  const [open, setOpen] = useState<Set<string>>(new Set());

  const terms = useMemo(() => {
    const q = fold(query.trim());
    return GLOSSARY.filter((t) => (!domain || t.domain === domain) && (!q || fold([t.term, ...(t.aliases ?? []), t.vi, t.example.en, t.example.vi].join(" ")).includes(q))).sort((a, b) =>
      a.term.localeCompare(b.term, "en", { sensitivity: "base" }),
    );
  }, [query, domain]);

  const domainName = (id: string) => cert.domains.find((d) => d.id === id)?.name.vi ?? id;

  return (
    <div className="glossary">
      <div className="row glossary-head">
        <h1>Thuật ngữ {cert.code}</h1>
        <Link href={`/flashcards/${slug}`} className="btn">
          Học bằng flashcard
        </Link>
      </div>
      <p className="muted small">
        {GLOSSARY.length} thuật ngữ. Giữ nguyên tên tiếng Anh như trong đề; định nghĩa tiếng Việt ngắn gọn để nhớ nhanh.
      </p>

      <input
        className="search"
        type="search"
        placeholder="Tìm thuật ngữ, định nghĩa hoặc ví dụ… (không cần gõ dấu)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Tìm thuật ngữ"
      />
      <div className="chips" role="group" aria-label="Lọc theo domain">
        <button type="button" className="chip-btn" aria-pressed={!domain} onClick={() => setDomain("")}>
          Tất cả ({GLOSSARY.length})
        </button>
        {cert.domains.map((d) => (
          <button key={d.id} type="button" className="chip-btn" aria-pressed={domain === d.id} onClick={() => setDomain(domain === d.id ? "" : d.id)}>
            {d.name.vi} ({GLOSSARY.filter((t) => t.domain === d.id).length})
          </button>
        ))}
      </div>

      {terms.length === 0 && <p className="muted">Không tìm thấy thuật ngữ phù hợp.</p>}
      <ul className="term-list">
        {terms.map((t) => {
          const qs = usage[t.id] ?? [];
          const expanded = open.has(t.id);
          return (
            <li key={t.id} id={t.id} className="term-card">
              <div className="term-title">
                <strong lang="en">{t.term}</strong>
                <span className="chip chip-soft">{domainName(t.domain)}</span>
              </div>
              <p className="term-def">{t.vi}</p>
              <p className="term-ex">
                <span lang="en">{t.example.en}</span>
                <span className="vi">{t.example.vi}</span>
              </p>
              <div className="term-foot small">
                {qs.length > 0 ? (
                  <span>
                    Có trong {qs.length} câu:{" "}
                    {(expanded ? qs : qs.slice(0, SHOW_QUESTIONS)).map((id, i) => (
                      <span key={id}>
                        {i > 0 && ", "}
                        <Link href={`/practice/${slug}?q=${id}`}>{id.replace(`${slug}-`, "#")}</Link>
                      </span>
                    ))}
                    {qs.length > SHOW_QUESTIONS && (
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() =>
                          setOpen((s) => {
                            const n = new Set(s);
                            if (n.has(t.id)) n.delete(t.id);
                            else n.add(t.id);
                            return n;
                          })
                        }
                      >
                        {expanded ? " Thu gọn" : ` và ${qs.length - SHOW_QUESTIONS} câu khác`}
                      </button>
                    )}
                  </span>
                ) : (
                  <span className="muted">Chưa có câu hỏi nào dùng thuật ngữ này.</span>
                )}
                {t.sources?.map((s) => (
                  <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
                    {s.title} ↗
                  </a>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
