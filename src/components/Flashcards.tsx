"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { GLOSSARY, type GlossaryTerm } from "@/data/glossary.ts";
import { STAGES, cardSrs, summarize, type ReviewItem } from "@/lib/review.ts";
import { useStoredState } from "@/lib/storage.ts";
import type { Cert } from "@/lib/types.ts";

/** Số thẻ mới đưa vào mỗi lượt học. */
export const NEW_PER_SESSION = 10;

type Front = "term" | "meaning";
type Card = { term: GlossaryTerm; isNew: boolean };

const fmtDate = (t: number) => new Date(t).toLocaleDateString("vi-VN", { weekday: "short", day: "2-digit", month: "2-digit" });

export function Flashcards({ cert }: { cert: Cert }) {
  const slug = cert.code.toLowerCase();
  const prefix = `${slug}:`;
  const byId = useMemo(() => new Map(GLOSSARY.map((t) => [t.id, t])), []);
  const [items, setItems] = useState<ReviewItem[] | null>(null);
  const [front, setFront] = useStoredState<Front>("cards:front", "term");
  const [domain, setDomain] = useStoredState<string>("cards:domain", "");
  const [queue, setQueue] = useState<Card[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [requeued, setRequeued] = useState<Set<string>>(new Set());
  const [tally, setTally] = useState({ known: 0, again: 0 });

  const refresh = useCallback(() => setItems(cardSrs.items(prefix).filter((x) => byId.has(x.qid.slice(prefix.length)))), [prefix, byId]);
  useEffect(() => {
    refresh();
    return cardSrs.onChange(refresh);
  }, [refresh]);

  const card = queue?.[index];

  const grade = useCallback(
    (known: boolean) => {
      if (!queue || !card) return;
      const key = prefix + card.term.id;
      if (card.isNew && known) cardSrs.enroll(key);
      else cardSrs.grade(key, known);
      setTally((t) => ({ known: t.known + (known ? 1 : 0), again: t.again + (known ? 0 : 1) }));
      // "Chưa nhớ": cho gặp lại một lần ở cuối lượt này.
      if (!known && !requeued.has(card.term.id)) {
        setQueue([...queue, { term: card.term, isNew: false }]);
        setRequeued((s) => new Set(s).add(card.term.id));
      }
      setIndex((i) => i + 1);
      setFlipped(false);
    },
    [queue, card, prefix, requeued],
  );

  // Phím tắt: Space lật thẻ, 1 = Chưa nhớ, 2 = Nhớ.
  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === "1") grade(false);
      else if (flipped && e.key === "2") grade(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, flipped, grade]);

  if (!items) return <p className="empty">Đang tải…</p>;

  const inDomain = (t: GlossaryTerm) => !domain || t.domain === domain;
  const s = summarize(items);
  const dueCards = s.due.map((x) => byId.get(x.qid.slice(prefix.length))!).filter(inDomain);
  const seen = new Set(items.map((x) => x.qid.slice(prefix.length)));
  const newCards = GLOSSARY.filter((t) => !seen.has(t.id) && inDomain(t));
  const domainName = (id: string) => cert.domains.find((d) => d.id === id)?.name.vi ?? id;

  const start = (cards: Card[]) => {
    setQueue(cards);
    setIndex(0);
    setFlipped(false);
    setRequeued(new Set());
    setTally({ known: 0, again: 0 });
    window.scrollTo({ top: 0 });
  };

  // Đang học
  if (queue && card) {
    const t = card.term;
    const showTerm = front === "term" ? !flipped : flipped;
    const st = cardSrs.get(prefix + t.id);
    return (
      <div className="flash">
        <div className="progress-row">
          <span>
            Thẻ {index + 1}/{queue.length}
          </span>
          <span>{card.isNew ? "Thẻ mới" : st && !st.mastered ? `Mốc ${STAGES[st.stage]} ngày` : ""}</span>
        </div>
        <div className="progress-bar" aria-hidden>
          <span style={{ width: `${((index + 1) / queue.length) * 100}%` }} />
        </div>

        <button type="button" className={`flashcard${flipped ? " is-flipped" : ""}`} onClick={() => setFlipped((f) => !f)} aria-live="polite">
          <span className="chip chip-soft">{domainName(t.domain)}</span>
          {showTerm ? (
            <span className="flash-term" lang="en">
              {t.term}
            </span>
          ) : (
            <span className="flash-def">{t.vi}</span>
          )}
          {flipped && (
            <span className="flash-ex">
              <span lang="en">{t.example.en}</span>
              <span className="vi">{t.example.vi}</span>
            </span>
          )}
          {!flipped && <span className="muted small">Bấm để lật thẻ (phím Space)</span>}
        </button>

        {flipped ? (
          <div className="grade-row">
            <button type="button" className="btn btn-again" onClick={() => grade(false)}>
              Chưa nhớ <small>(1)</small>
            </button>
            <button type="button" className="btn btn-known" onClick={() => grade(true)}>
              Nhớ <small>(2)</small>
            </button>
          </div>
        ) : (
          <div className="grade-row">
            <button type="button" className="btn" onClick={() => setFlipped(true)}>
              Lật thẻ
            </button>
          </div>
        )}
        <p className="muted small center">
          <Link href={`/glossary/${slug}#${t.id}`}>Xem thuật ngữ trong bảng</Link> ·{" "}
          <button type="button" className="link-btn" onClick={() => setQueue(null)}>
            Dừng
          </button>
        </p>
      </div>
    );
  }

  // Xong lượt
  if (queue && !card) {
    return (
      <div className="flash">
        <section className="score-card is-pass">
          <div className="score-big">{tally.known}</div>
          <div>
            <strong>Xong lượt flashcard</strong>
            <p>
              {tally.known} lần Nhớ, {tally.again} lần Chưa nhớ. Thẻ Chưa nhớ sẽ gặp lại sau 1 ngày.
            </p>
          </div>
        </section>
        <div className="row" style={{ marginTop: "1rem" }}>
          <button type="button" className="btn" onClick={() => setQueue(null)}>
            Về màn Flashcard
          </button>
          <Link href={`/glossary/${slug}`} className="btn btn-ghost">
            Bảng thuật ngữ
          </Link>
        </div>
      </div>
    );
  }

  // Tổng quan
  const plan: Card[] = [...dueCards.map((term) => ({ term, isNew: false })), ...newCards.slice(0, NEW_PER_SESSION).map((term) => ({ term, isNew: true }))];
  return (
    <div className="flash">
      <h1>Flashcard thuật ngữ {cert.code}</h1>

      <section className={`due-card${dueCards.length ? " has-due" : ""}`}>
        <div className="score-big">{dueCards.length}</div>
        <div>
          <strong>thẻ đến hạn ôn hôm nay</strong>
          <p className="muted">
            {newCards.length > 0 ? `${newCards.length} thẻ chưa học. ` : "Đã học hết thẻ mới. "}
            {!dueCards.length && s.nextDue ? `Lần ôn tiếp theo: ${fmtDate(s.nextDue)}.` : ""}
          </p>
        </div>
      </section>

      <div className="row" style={{ margin: "1rem 0" }}>
        <button type="button" className="btn" disabled={!plan.length} onClick={() => start(plan)}>
          {plan.length
            ? `Bắt đầu (${dueCards.length} đến hạn${newCards.length ? ` + ${Math.min(NEW_PER_SESSION, newCards.length)} thẻ mới` : ""})`
            : "Không có thẻ để học"}
        </button>
        <Link href={`/glossary/${slug}`} className="btn btn-ghost">
          Bảng thuật ngữ
        </Link>
      </div>

      <div className="row flash-settings">
        <div className="seg" role="group" aria-label="Mặt trước của thẻ">
          <button type="button" aria-pressed={front === "term"} onClick={() => setFront("term")}>
            Thuật ngữ → Nghĩa
          </button>
          <button type="button" aria-pressed={front === "meaning"} onClick={() => setFront("meaning")}>
            Nghĩa → Thuật ngữ
          </button>
        </div>
        <select className="domain-select" aria-label="Lọc theo domain" value={domain} onChange={(e) => setDomain(e.target.value)}>
          <option value="">Tất cả domain ({GLOSSARY.length} thẻ)</option>
          {cert.domains.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name.vi} ({GLOSSARY.filter((t) => t.domain === d.id).length})
            </option>
          ))}
        </select>
      </div>

      <ul className="stage-stats">
        {STAGES.map((d, i) => (
          <li key={d}>
            <strong>{s.byStage[i]}</strong>
            <span>Mốc {d} ngày</span>
          </li>
        ))}
        <li>
          <strong>{s.mastered}</strong>
          <span>Đã thuộc</span>
        </li>
      </ul>

      <details className="how">
        <summary>Cách tính lịch ôn thẻ</summary>
        <ul>
          <li>Mỗi lượt gồm các thẻ đến hạn và tối đa {NEW_PER_SESSION} thẻ mới.</li>
          <li>Lật thẻ rồi tự chấm: Nhớ thì lên mốc 1 → 3 → 7 ngày, Nhớ ở mốc 7 ngày là đã thuộc.</li>
          <li>Chưa nhớ thì về mốc 1 ngày và gặp lại một lần ở cuối lượt.</li>
          <li>Phím tắt: Space lật thẻ, 1 Chưa nhớ, 2 Nhớ. Lịch lưu trên máy này.</li>
        </ul>
      </details>
    </div>
  );
}
