"use client";

import Link from "next/link";
import { useState } from "react";
import { TRAP_TAGS, type Domain, type OptionKey, type Question } from "@/lib/types.ts";
import { GLOSSARY, termsInText } from "@/data/glossary.ts";
import { getLesson } from "@/data/lessons/index.ts";
import { RichText, type Mark } from "./RichText.tsx";

const REPO = "https://github.com/hoanghuilinh/anthropic-cert-prep";

function reportUrl(q: Question) {
  const title = `Báo lỗi câu ${q.id}`;
  const body = `Câu hỏi: ${q.id} (${q.cert})\n\nMô tả lỗi (đề, bản dịch, đáp án hay giải thích?):\n`;
  return `${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

const ID_TITLE: Record<Question["source"], string> = {
  team: "Câu trong bộ câu hỏi của team (giữ số gốc)",
  extra: "Câu trong bộ đề sưu tầm (giữ số gốc của bộ)",
  ai: "Câu do Claude tự viết",
};

const POSITION_LABELS = ["A", "B", "C", "D", "E", "F"] as const;

export function QuestionCard({
  q,
  domain,
  showViGlobal,
  onAnswered,
  review,
  order,
}: {
  q: Question;
  domain?: Domain;
  showViGlobal: boolean;
  onAnswered?: (correct: boolean, picked: OptionKey[]) => void;
  /** Chế độ xem lại (sau khi thi): hiện sẵn lựa chọn đã nộp và toàn bộ giải thích. */
  review?: OptionKey[];
  /**
   * Thứ tự hiển thị đáp án (Thi thử xáo đáp án). Khi có, chữ cái hiển thị theo vị trí
   * (A, B, C…) thay vì mã gốc; dữ liệu chấm điểm vẫn dùng mã gốc.
   */
  order?: OptionKey[];
}) {
  const [picked, setPicked] = useState<OptionKey[]>(review ?? []);
  const [checked, setChecked] = useState(review !== undefined);
  const [hint, setHint] = useState(false);
  /** null = theo thiết lập chung; true/false = bật/tắt riêng cho câu này. */
  const [viOverride, setViOverride] = useState<boolean | null>(null);
  const showVi = viOverride ?? showViGlobal;

  const isMulti = q.type === "multi";
  const options = order
    ? order.map((k) => q.options.find((o) => o.key === k)).filter((o): o is Question["options"][number] => !!o)
    : q.options;
  const labelOf = (key: OptionKey) => (order ? POSITION_LABELS[options.findIndex((o) => o.key === key)] : key);
  const answerLabels = q.answer.map(labelOf).sort().join(", ");
  const correct = picked.length === q.answer.length && q.answer.every((k) => picked.includes(k));

  const check = (keys: OptionKey[]) => {
    setChecked(true);
    const ok = keys.length === q.answer.length && q.answer.every((k) => keys.includes(k));
    onAnswered?.(ok, keys);
  };

  const choose = (key: OptionKey) => {
    if (checked) return;
    if (isMulti) {
      setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));
    } else {
      setPicked([key]);
      check([key]);
    }
  };

  const stemMarks: Mark[] = checked || hint ? q.keywords.map((k, i) => ({ phrase: k.stem, n: i + 1 })) : [];
  const optionMarks: Mark[] = checked ? q.keywords.map((k, i) => ({ phrase: k.option, n: i + 1 })) : [];

  return (
    <article className="qcard">
      <header className="qcard-head">
        <span className="chip">{domain ? domain.name.vi : q.domain}</span>
        <span className="chip chip-soft">{isMulti ? `Chọn ${q.answer.length} đáp án` : "Chọn 1 đáp án"}</span>
        <span className="qcard-id" title={ID_TITLE[q.source]}>
          {q.source === "team" ? `Câu #${q.original?.n}` : q.source === "extra" ? `Sưu tầm #${q.original?.n}` : `AI #${q.id.slice(-3)}`}
        </span>
        <button type="button" className="link-btn" onClick={() => setViOverride(!showVi)}>
          {showVi ? "Ẩn bản dịch" : "Hiện bản dịch"}
        </button>
      </header>

      <div className="stem">
        <p className="en">
          <RichText text={q.stem.en} marks={stemMarks} />
        </p>
        {showVi && <p className="vi">{q.stem.vi}</p>}
        {q.steps && (
          <ol className="steps">
            {q.steps.map((s, i) => (
              <li key={i}>
                <span className="en">
                  <RichText text={s.en} />
                </span>
                {showVi && <span className="vi">{s.vi}</span>}
              </li>
            ))}
          </ol>
        )}
      </div>

      {!checked && q.keywords.length > 0 && (
        <button type="button" className="link-btn hint-btn" onClick={() => setHint((h) => !h)}>
          {hint ? "Ẩn gợi ý từ khoá" : "Gợi ý: gạch chân từ khoá trong đề"}
        </button>
      )}

      <ul className="options">
        {options.map((o) => {
          const isPicked = picked.includes(o.key);
          const isAnswer = q.answer.includes(o.key);
          const state = checked ? (isAnswer ? "is-correct" : isPicked ? "is-wrong" : "is-dim") : isPicked ? "is-picked" : "";
          return (
            <li key={o.key}>
              <button
                type="button"
                className={`option ${state}`}
                onClick={() => choose(o.key)}
                aria-pressed={isPicked}
                disabled={checked}
              >
                <span className={`option-key${isMulti ? " is-square" : ""}`}>{labelOf(o.key)}</span>
                <span className="option-body">
                  <span className="en">
                    <RichText text={o.en} marks={isAnswer ? optionMarks : []} />
                  </span>
                  {showVi && o.vi !== o.en && <span className="vi">{o.vi}</span>}
                  {checked && (
                    <span className="why">
                      <strong>{isAnswer ? "Vì sao đúng: " : "Vì sao sai: "}</strong>
                      {o.why.replace(/^(Đúng|Sai)\.\s*/, "")}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {isMulti && !checked && (
        <button type="button" className="btn" disabled={picked.length === 0} onClick={() => check(picked)}>
          Kiểm tra
        </button>
      )}

      {checked && (
        <section className={`result ${correct ? "is-correct" : "is-wrong"}`} aria-live="polite">
          <p className="result-title">
            {correct
              ? "Chính xác!"
              : picked.length === 0
                ? `Bỏ trống. Đáp án: ${answerLabels}`
                : `Chưa đúng. Đáp án: ${answerLabels}`}
          </p>

          <dl className="result-grid">
            {q.asks && (
              <>
                <dt>Đề hỏi gì</dt>
                <dd>{q.asks}</dd>
              </>
            )}

            {q.keywords.length > 0 && (
              <>
                <dt>Từ khoá tín hiệu</dt>
                <dd>
                  <ul className="kw-pairs">
                    {q.keywords.map((k, i) => (
                      <li key={i}>
                        <span className="kw-n-dot">{i + 1}</span>
                        <em>{k.stem}</em> <span aria-hidden>→</span> <em>{k.option}</em>
                      </li>
                    ))}
                  </ul>
                </dd>
              </>
            )}

            {q.trapTags.length > 0 && (
              <>
                <dt>Kiểu bẫy</dt>
                <dd className="traps">
                  {q.trapTags.map((t) => (
                    <span key={t} className="chip chip-warn">
                      {TRAP_TAGS[t]}
                    </span>
                  ))}
                </dd>
              </>
            )}
          </dl>

          {q.tip && (
            <div className="tip">
              <strong>Mẹo nhớ</strong>
              <p>{q.tip}</p>
            </div>
          )}

          <QuestionTerms q={q} />

          {q.original?.explanationEn && (
            <details className="original-expl">
              <summary>Giải thích gốc (tiếng Anh)</summary>
              <p lang="en">{q.original.explanationEn.replace(/\*\*/g, "")}</p>
              {q.original.notes?.map((n) => (
                <p key={n} className="muted small">
                  Ghi chú: {n}
                </p>
              ))}
            </details>
          )}
          {!q.original?.explanationEn && q.original?.notes?.map((n) => (
            <p key={n} className="muted small">
              Ghi chú: {n}
            </p>
          ))}

          {q.sources && q.sources.length > 0 && (
            <div className="sources">
              <strong>Tài liệu chính thức</strong>
              <ul>
                {q.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="result-links">
            <Link href={`/lessons/${q.cert.toLowerCase()}/${q.lessonRef}`}>Học lại bài: {getLesson(q.lessonRef)?.title ?? q.lessonRef}</Link>
            <a href={reportUrl(q)} target="_blank" rel="noreferrer">
              Báo lỗi câu này
            </a>
          </div>
        </section>
      )}
    </article>
  );
}

/** Các thuật ngữ trong bảng thuật ngữ xuất hiện ở đề và đáp án, kèm link sang trang Thuật ngữ. */
function QuestionTerms({ q }: { q: Question }) {
  const ids = termsInText([q.stem.en, ...(q.steps ?? []).map((s) => s.en), ...q.options.map((o) => o.en)].join("\n"));
  const terms = GLOSSARY.filter((t) => ids.has(t.id));
  if (!terms.length) return null;
  return (
    <div className="q-terms">
      <strong>Thuật ngữ trong câu</strong>
      <div>
        {terms.map((t) => (
          <Link key={t.id} href={`/glossary/${q.cert.toLowerCase()}#${t.id}`} className="chip chip-soft">
            {t.term}
          </Link>
        ))}
      </div>
    </div>
  );
}
