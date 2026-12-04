import { Fragment, type ReactNode } from "react";
import { GLOSSARY } from "@/data/glossary.ts";

export interface Mark {
  phrase: string;
  /** Số thứ tự cặp từ khoá, để nối cụm trong đề với cụm trong đáp án. */
  n: number;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const glossaryLookup = new Map<string, string>();
for (const g of GLOSSARY) {
  glossaryLookup.set(g.term.toLowerCase(), g.vi);
  for (const a of g.aliases ?? []) glossaryLookup.set(a.toLowerCase(), g.vi);
}

/**
 * Hiển thị chuỗi tiếng Anh, gạch chân các cụm từ khoá tín hiệu (marks) và gắn
 * tooltip tiếng Việt cho thuật ngữ trong bảng thuật ngữ (khi glossary = true).
 */
export function RichText({ text, marks = [], glossary = true }: { text: string; marks?: Mark[]; glossary?: boolean }) {
  const markLookup = new Map(marks.map((m) => [m.phrase.toLowerCase(), m.n]));
  const phrases = [...markLookup.keys(), ...(glossary ? glossaryLookup.keys() : [])];
  if (phrases.length === 0) return <>{text}</>;

  // Cụm dài khớp trước để "system prompt" thắng "prompt".
  phrases.sort((a, b) => b.length - a.length);
  const re = new RegExp(`(?<![\\w-])(${phrases.map(escape).join("|")})(?![\\w-])`, "gi");

  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const word = m[0];
    const n = markLookup.get(word.toLowerCase());
    if (n !== undefined) {
      out.push(
        <mark key={i} className="kw" data-n={n}>
          {word}
          <sup className="kw-n">{n}</sup>
        </mark>,
      );
    } else {
      const vi = glossaryLookup.get(word.toLowerCase())!;
      out.push(
        <span key={i} className="term" tabIndex={0} aria-label={`${word}: ${vi}`}>
          {word}
          <span className="term-tip" role="tooltip">
            {vi}
          </span>
        </span>,
      );
    }
    last = i + word.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}
