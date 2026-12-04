import { Fragment, type ReactNode } from "react";
import { GLOSSARY_RE, termForMatch } from "@/data/glossary.ts";

export interface Mark {
  phrase: string;
  /** Số thứ tự cặp từ khoá, để nối cụm trong đề với cụm trong đáp án. */
  n: number;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Hiển thị chuỗi tiếng Anh: gạch chân các cụm từ khoá tín hiệu (marks) và gắn
 * tooltip tiếng Việt cho thuật ngữ trong bảng thuật ngữ (lần xuất hiện đầu tiên
 * của mỗi thuật ngữ trong đoạn). Link sang trang Thuật ngữ nằm ở phần kết quả của câu
 * (tooltip có thể nằm trong nút đáp án nên không chứa link).
 */
export function RichText({ text, marks = [], glossary = true }: { text: string; marks?: Mark[]; glossary?: boolean }) {
  const markLookup = new Map(marks.map((m) => [m.phrase.toLowerCase(), m.n]));
  const markSrc = [...markLookup.keys()].sort((a, b) => b.length - a.length).map(escape);
  const parts = [...(markSrc.length ? [`(?<![\\w-])(?:${markSrc.join("|")})(?![\\w-])`] : []), ...(glossary ? [GLOSSARY_RE.source] : [])];
  if (!parts.length) return <>{text}</>;
  // Từ khoá xếp trước để thắng thuật ngữ trùng vị trí.
  const re = new RegExp(parts.join("|"), "gi");

  const out: ReactNode[] = [];
  const seen = new Set<string>();
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    const word = m[0];
    const n = markLookup.get(word.toLowerCase());
    if (n !== undefined) {
      if (i > last) out.push(text.slice(last, i));
      out.push(
        <mark key={i} className="kw" data-n={n}>
          {word}
          <sup className="kw-n">{n}</sup>
        </mark>,
      );
      last = i + word.length;
      continue;
    }
    const t = termForMatch(word);
    if (!t || seen.has(t.id)) continue;
    seen.add(t.id);
    if (i > last) out.push(text.slice(last, i));
    out.push(
      <span key={i} className="term" tabIndex={0} aria-label={`${word}: ${t.vi}`}>
        {word}
        <span className="term-tip" role="tooltip">
          {t.vi}
        </span>
      </span>,
    );
    last = i + word.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}
