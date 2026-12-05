"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { STAGES, backfillFromAttempts, getItems, onReviewChange, reviewAnswer, summarize, type ReviewItem } from "@/lib/review.ts";
import { readJSON, recordAttempt, useStoredState, type Attempt, type LangMode } from "@/lib/storage.ts";
import { prefetchQuestions, useQuestions } from "@/lib/questionLoader.ts";
import type { Cert, QuestionMeta } from "@/lib/types.ts";
import { seededShuffle } from "@/lib/exam.ts";
import { QuestionCard } from "./QuestionCard.tsx";
import { QuestionLoading } from "./QuestionLoading.tsx";
import { SetNote, SetPicker, useQuestionSet } from "./SetPicker.tsx";
import { filterBySet } from "@/data/questionSets.ts";

/** Ôn sớm tối đa bao nhiêu câu khi hôm nay không còn câu đến hạn. */
const EARLY_LIMIT = 10;

const fmtDate = (t: number) => new Date(t).toLocaleDateString("vi-VN", { weekday: "short", day: "2-digit", month: "2-digit" });
const stageLabel = (i: number) => `Mốc ${STAGES[i]} ngày`;

type Outcome = { qid: string; correct: boolean; after: ReviewItem };

export function Review({ cert, questions }: { cert: Cert; questions: QuestionMeta[] }) {
  const prefix = cert.code.toLowerCase() + "-";
  // Bộ đề (dùng chung với Luyện tập, Thi thử, Thống kê): chỉ ôn các câu thuộc bộ đang chọn.
  const [qset, setQset] = useQuestionSet();
  const allById = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const byId = useMemo(() => new Map(filterBySet(questions, qset).map((q) => [q.id, q])), [questions, qset]);
  // Toàn bộ hàng ôn của chứng chỉ; null = chưa đọc localStorage xong.
  const [allItems, setAllItems] = useState<ReviewItem[] | null>(null);
  // Tính ngay theo bộ đang chọn để đổi bộ không bị lệch một lượt render.
  const items = useMemo(() => allItems?.filter((x) => byId.has(x.qid)) ?? null, [allItems, byId]);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  // Seed xáo đáp án của từng câu trong lượt ôn, để người học không nhớ vị trí đáp án.
  const [seeds, setSeeds] = useState<Record<string, number>>({});
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [lang, setLang] = useStoredState<LangMode>("lang", "bilingual");
  // Câu đang ôn: tải nội dung đầy đủ khi cần, tải trước 2 câu kế tiếp.
  const currentId = queue && index < queue.length ? queue[index] : null;
  const loaded = useQuestions(currentId ? [currentId] : []);
  useEffect(() => {
    if (queue) prefetchQuestions(queue.slice(index + 1, index + 3));
  }, [queue, index]);

  const refresh = useCallback(() => {
    setAllItems(getItems(prefix).filter((x) => allById.has(x.qid)));
  }, [prefix, allById]);

  useEffect(() => {
    backfillFromAttempts(readJSON<Attempt[]>("attempts", []));
    refresh();
    return onReviewChange(refresh);
  }, [refresh]);

  if (!items) return <p className="empty">Đang tải…</p>;
  const s = summarize(items);

  const langToggle = (
    <div className="seg" role="group" aria-label="Ngôn ngữ hiển thị">
      <button type="button" aria-pressed={lang === "bilingual"} onClick={() => setLang("bilingual")}>
        Song ngữ
      </button>
      <button type="button" aria-pressed={lang === "english"} onClick={() => setLang("english")}>
        Luyện đọc tiếng Anh
      </button>
    </div>
  );

  const begin = (ids: string[]) => {
    setQueue(ids);
    setSeeds(Object.fromEntries(ids.map((id) => [id, Math.floor(Math.random() * 2 ** 32)])));
    setIndex(0);
    setOutcomes([]);
    window.scrollTo({ top: 0 });
  };

  // Đang ôn
  if (queue && index < queue.length) {
    const qid = queue[index];
    const q = allById.get(qid)!;
    const full = loaded.questions.get(qid);
    const before = items.find((x) => x.qid === qid);
    const outcome = outcomes.find((o) => o.qid === qid);
    return (
      <div className="review">
        <div className="toolbar">
          <span className="chip">{cert.code} · Ôn câu sai</span>
          {langToggle}
        </div>
        <div className="progress-row">
          <span>
            Câu {index + 1}/{queue.length}
          </span>
          <span>{before && !before.mastered ? stageLabel(before.stage) : ""}</span>
        </div>
        <div className="progress-bar" aria-hidden>
          <span style={{ width: `${((index + 1) / queue.length) * 100}%` }} />
        </div>

        {full ? (
          <QuestionCard
            key={qid}
            q={full}
            order={seeds[qid] === undefined ? undefined : seededShuffle(full.options.map((o) => o.key), seeds[qid])}
            domain={cert.domains.find((d) => d.id === q.domain)}
            showViGlobal={lang === "bilingual"}
            onAnswered={(correct, picked) => {
              const at = Date.now();
              recordAttempt({ qid, correct, picked, at, mode: "review" });
              const after = reviewAnswer(qid, correct, at);
              setOutcomes((o) => [...o, { qid, correct, after }]);
            }}
          />
        ) : (
          <QuestionLoading failed={loaded.failed} onRetry={loaded.retry} />
        )}

        {outcome && (
          <p className={`srs-note ${outcome.correct ? "ok" : "bad"}`} aria-live="polite">
            {outcome.after.mastered
              ? "Đúng ở mốc 7 ngày: câu này đã thuộc, ra khỏi hàng ôn."
              : outcome.correct
                ? `Đúng: lên ${stageLabel(outcome.after.stage)}, ôn lại ${fmtDate(outcome.after.due)}.`
                : `Sai: về ${stageLabel(0)}, ôn lại ${fmtDate(outcome.after.due)}.`}
          </p>
        )}

        <nav className="pager">
          <button type="button" className="btn btn-ghost" onClick={() => setQueue(null)}>
            Dừng
          </button>
          <button
            type="button"
            className="btn"
            disabled={!outcome}
            onClick={() => {
              setIndex(index + 1);
              window.scrollTo({ top: 0 });
            }}
          >
            {index === queue.length - 1 ? "Xem kết quả" : "Câu tiếp →"}
          </button>
        </nav>
      </div>
    );
  }

  // Xong một lượt
  if (queue && index >= queue.length) {
    const right = outcomes.filter((o) => o.correct).length;
    const mastered = outcomes.filter((o) => o.after.mastered).length;
    return (
      <div className="review">
        <section className="score-card is-pass">
          <div className="score-big">
            {right}/{outcomes.length}
          </div>
          <div>
            <strong>Xong lượt ôn hôm nay</strong>
            <p>
              {right} câu đúng (lên mốc), {outcomes.length - right} câu sai (về mốc 1 ngày)
              {mastered > 0 && `, ${mastered} câu đã thuộc`}.
            </p>
          </div>
        </section>
        <div className="row" style={{ marginTop: "1rem" }}>
          <button type="button" className="btn" onClick={() => setQueue(null)}>
            Về màn Ôn câu sai
          </button>
          <Link href={`/practice/${cert.code.toLowerCase()}`} className="btn btn-ghost">
            Luyện tập tiếp
          </Link>
        </div>
      </div>
    );
  }

  // Tổng quan
  const early = s.upcoming.slice(0, EARLY_LIMIT);
  const active = s.due.length + s.upcoming.length;
  return (
    <div className="review">
      <h1>Ôn câu sai {cert.code}</h1>

      <div className="toolbar">
        <SetPicker
          questions={(allItems ?? []).filter((x) => !x.mastered).map((x) => allById.get(x.qid)!)}
          value={qset}
          onChange={setQset}
          emptyLabel="không có câu"
          showTarget={false}
        />
      </div>
      <SetNote value={qset} />

      <section className={`due-card${s.due.length ? " has-due" : ""}`}>
        <div className="score-big">{s.due.length}</div>
        <div>
          <strong>câu cần ôn hôm nay</strong>
          <p className="muted">
            {s.due.length
              ? "Gồm các câu bạn từng làm sai hoặc bỏ trống đã đến hạn."
              : s.nextDue
                ? `Không còn câu đến hạn. Lần ôn tiếp theo: ${fmtDate(s.nextDue)}.`
                : "Chưa có câu sai nào. Làm Luyện tập hoặc Thi thử, câu sai sẽ tự vào đây."}
          </p>
        </div>
      </section>

      <div className="row" style={{ margin: "1rem 0" }}>
        {s.due.length > 0 ? (
          <button type="button" className="btn" onClick={() => begin(s.due.map((x) => x.qid))}>
            Bắt đầu ôn ({s.due.length} câu)
          </button>
        ) : (
          early.length > 0 && (
            <button type="button" className="btn btn-ghost" onClick={() => begin(early.map((x) => x.qid))}>
              Ôn sớm {early.length} câu sắp đến hạn
            </button>
          )
        )}
        {active === 0 && (
          <>
            <Link href={`/practice/${cert.code.toLowerCase()}`} className="btn">
              Luyện tập
            </Link>
            <Link href={`/exam/${cert.code.toLowerCase()}`} className="btn btn-ghost">
              Thi thử
            </Link>
          </>
        )}
      </div>

      <ul className="stage-stats">
        {STAGES.map((d, i) => (
          <li key={d}>
            <strong>{s.byStage[i]}</strong>
            <span>{stageLabel(i)}</span>
          </li>
        ))}
        <li>
          <strong>{s.mastered}</strong>
          <span>Đã thuộc</span>
        </li>
      </ul>

      <details className="how">
        <summary>Cách tính lịch ôn</summary>
        <ul>
          <li>Câu sai hoặc bỏ trống ở Luyện tập, Thi thử hay Ôn câu sai được hẹn ôn lại sau 1 ngày.</li>
          <li>Ôn đúng thì lên mốc tiếp theo: 1 → 3 → 7 ngày. Đúng ở mốc 7 ngày là đã thuộc.</li>
          <li>Ôn sai thì về lại mốc 1 ngày.</li>
          <li>Ôn sớm cũng tính như ôn đúng hạn. Lịch lưu trên máy này.</li>
        </ul>
      </details>

      {active > 0 && (
        <>
          <h2>Hàng ôn ({active} câu)</h2>
          <ul className="queue">
            {[...s.due, ...s.upcoming].map((x) => {
              const q = allById.get(x.qid)!;
              return (
                <li key={x.qid}>
                  <span className={`dot ${x.due <= Date.now() ? "bad" : "ok"}`} aria-hidden />
                  <span className="review-stem">{q.preview}</span>
                  <span className="queue-meta">
                    {stageLabel(x.stage)} · {x.due <= Date.now() ? "đến hạn" : fmtDate(x.due)}
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
