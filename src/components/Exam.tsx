"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_PRESET,
  EXAM_PRESETS,
  PASS_PERCENT,
  formatClock,
  isCorrect,
  pickQuestions,
  scoreExam,
  shuffle,
  type ExamPresetId,
  type ExamRecord,
  type ExamSession,
} from "@/lib/exam.ts";
import { removeKey } from "@/lib/kv.ts";
import { readJSON, recordAttempt, useHydrated, useNow, useStoredState, useStoredValue, writeJSON, type LangMode } from "@/lib/storage.ts";
import { loadQuestions, useQuestions } from "@/lib/questionLoader.ts";
import { TRAP_TAGS, type Cert, type OptionKey, type Question, type QuestionMeta } from "@/lib/types.ts";
import { QuestionCard } from "./QuestionCard.tsx";
import { QuestionLoading } from "./QuestionLoading.tsx";
import { SetNote, SetPicker, setName, useQuestionSet } from "./SetPicker.tsx";
import { filterBySet } from "@/data/questionSets.ts";
import { RichText } from "./RichText.tsx";

const NO_HISTORY: ExamRecord[] = [];

type Phase = "loading" | "setup" | "running" | "result";

export function Exam({ cert, questions }: { cert: Cert; questions: QuestionMeta[] }) {
  const sessionKey = `exam:session:${cert.code}`;
  const [phase, setPhase] = useState<Phase>("loading");
  const [session, setSession] = useState<ExamSession | null>(null);
  const [preset, setPreset] = useState<ExamPresetId>(DEFAULT_PRESET);
  const allHistory = useStoredValue<ExamRecord[]>("exam:history", NO_HISTORY);
  const history = useMemo(() => allHistory.filter((r) => r.cert === cert.code), [allHistory, cert.code]);
  const [lang, setLang] = useStoredState<LangMode>("lang", "bilingual");
  const [preparing, setPreparing] = useState(false);
  const [prepFailed, setPrepFailed] = useState(false);

  const byId = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  // Bộ đề chỉ quyết định nguồn chọn câu; chấm điểm và bài làm dở dùng toàn bộ câu của chứng chỉ.
  const [qset, setQset] = useQuestionSet();
  const pool = useMemo(() => filterBySet(questions, qset), [questions, qset]);
  // Nội dung đầy đủ của các câu trong bài (danh mục nhẹ không có đề và đáp án chi tiết).
  const full = useQuestions(session && (phase === "running" || phase === "result") ? session.ids : []);

  // Đọc bài đang làm dở (nếu có) ngay khi đọc được localStorage (sau hydrate), mỗi chứng chỉ một lần.
  const hydrated = useHydrated();
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  if (hydrated && loadedKey !== sessionKey) {
    setLoadedKey(sessionKey);
    const saved = readJSON<ExamSession | null>(sessionKey, null);
    if (saved && saved.ids.every((id) => byId.has(id))) {
      setSession(saved);
      setPhase(saved.submittedAt ? "result" : "setup");
    } else {
      setSession(null);
      setPhase("setup");
    }
  }
  const now = useNow();

  const save = useCallback(
    (s: ExamSession | null) => {
      setSession(s);
      if (s) writeJSON(sessionKey, s);
      else removeKey(sessionKey);
    },
    [sessionKey],
  );

  const start = async () => {
    const p = EXAM_PRESETS.find((x) => x.id === preset)!;
    const picked = pickQuestions(pool, p.count, cert.domains);
    // Tải đủ đề trước khi bắt đầu tính giờ.
    setPreparing(true);
    setPrepFailed(false);
    let loaded: Question[];
    try {
      loaded = await loadQuestions(picked.map((q) => q.id));
    } catch {
      setPrepFailed(true);
      return;
    } finally {
      setPreparing(false);
    }
    const now = Date.now();
    save({
      cert: cert.code,
      preset,
      set: qset,
      ids: picked.map((q) => q.id),
      // Xáo thứ tự đáp án từng câu; chữ cái hiển thị theo vị trí mới.
      order: Object.fromEntries(loaded.map((q) => [q.id, shuffle(q.options.map((o) => o.key))])),
      answers: {},
      flags: [],
      startedAt: now,
      endsAt: now + p.minutes * 60_000,
    });
    setPhase("running");
    window.scrollTo({ top: 0 });
  };

  const submit = useCallback(
    (s: ExamSession) => {
      const done: ExamSession = { ...s, submittedAt: Math.min(Date.now(), s.endsAt) };
      save(done);
      const result = scoreExam(done, questions, cert);
      const all = readJSON<ExamRecord[]>("exam:history", []);
      all.push({ cert: cert.code, preset: done.preset, set: done.set ?? "all", at: done.submittedAt!, correct: result.correct, total: result.total, seconds: result.seconds });
      writeJSON("exam:history", all);
      for (const id of done.ids) {
        const q = byId.get(id)!;
        const picked = done.answers[id] ?? [];
        recordAttempt({ qid: id, correct: isCorrect(q, picked), picked, at: done.submittedAt!, mode: "exam" });
      }
      setPhase("result");
      window.scrollTo({ top: 0 });
    },
    [save, questions, cert, byId],
  );

  if (phase === "loading") return <p className="empty">Đang tải…</p>;

  const langToggle = (
    <div className="seg" role="group" aria-label="Ngôn ngữ hiển thị">
      <button type="button" aria-pressed={lang === "bilingual"} onClick={() => setLang("bilingual")}>
        Song ngữ
      </button>
      <button type="button" aria-pressed={lang === "english"} onClick={() => setLang("english")}>
        Chỉ tiếng Anh
      </button>
    </div>
  );

  if ((phase === "running" || phase === "result") && session && !full.ready) {
    return <QuestionLoading failed={full.failed} onRetry={full.retry} />;
  }

  if (phase === "running" && session) {
    return (
      <Running
        session={session}
        byId={full.questions}
        cert={cert}
        showVi={lang === "bilingual"}
        langToggle={langToggle}
        onChange={save}
        onSubmit={submit}
      />
    );
  }

  if (phase === "result" && session?.submittedAt) {
    return (
      <Result
        session={session}
        questions={questions}
        byId={full.questions}
        cert={cert}
        showVi={lang === "bilingual"}
        langToggle={langToggle}
        onNew={() => {
          save(null);
          setPhase("setup");
        }}
      />
    );
  }

  const inProgress = session && !session.submittedAt;
  return (
    <div className="exam-setup">
      <h1>Thi thử {cert.code}</h1>
      <p className="muted">{cert.name}</p>

      {inProgress && (
        <div className="notice">
          <p>
            Bạn có một bài đang làm dở ({Object.keys(session.answers).length}/{session.ids.length} câu đã trả lời
            {session.endsAt > now ? `, còn ${formatClock((session.endsAt - now) / 1000)}` : ", đã hết giờ"}).
          </p>
          <div className="row">
            {session.endsAt > now ? (
              <button type="button" className="btn" onClick={() => setPhase("running")}>
                Làm tiếp
              </button>
            ) : (
              <button type="button" className="btn" onClick={() => submit(session)}>
                Xem kết quả
              </button>
            )}
            <button type="button" className="btn btn-ghost" onClick={() => save(null)}>
              Bỏ bài này
            </button>
          </div>
        </div>
      )}

      <h2>Bộ đề</h2>
      <div className="toolbar">
        <SetPicker questions={questions} value={qset} onChange={setQset} />
      </div>
      <SetNote value={qset} />

      <h2>Chọn đề</h2>
      <div className="preset-grid" role="radiogroup" aria-label="Chọn đề">
        {EXAM_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={preset === p.id}
            className={`preset${preset === p.id ? " is-active" : ""}`}
            onClick={() => setPreset(p.id)}
          >
            <strong>{p.label}</strong>
            <span>
              {Math.min(p.count, pool.length)} câu · {p.minutes} phút
            </span>
          </button>
        ))}
      </div>

      {prepFailed && (
        <p className="notice" role="alert">
          Không tải được đề. Hãy kiểm tra kết nối mạng rồi bấm Bắt đầu lại.
        </p>
      )}

      <ul className="rules">
        <li>Câu hỏi chọn ngẫu nhiên, chia theo tỷ lệ domain ước lượng từ đề thật; thứ tự đáp án cũng được xáo.</li>
        <li>Không hiện đáp án trong lúc làm. Có thể đánh dấu câu để xem lại trước khi nộp.</li>
        <li>Hết giờ bài tự nộp. Mốc đạt tham khảo: {PASS_PERCENT}%.</li>
        <li>Bài đang làm được lưu trên máy này; tải lại trang vẫn làm tiếp được.</li>
      </ul>

      <div className="row">
        <button type="button" className="btn" onClick={start} disabled={!!inProgress || pool.length === 0 || preparing}>
          {preparing ? "Đang chuẩn bị đề…" : "Bắt đầu"}
        </button>
        {langToggle}
      </div>

      {history.length > 0 && (
        <>
          <h2>Lần thi trước</h2>
          <ul className="history">
            {[...history]
              .reverse()
              .slice(0, 5)
              .map((r) => {
                const pct = Math.round((r.correct / r.total) * 100);
                return (
                  <li key={r.at}>
                    <span>{new Date(r.at).toLocaleString("vi-VN")}</span>
                    <span className="muted small">{setName(r.set)}</span>
                    <span>
                      {r.correct}/{r.total} câu
                    </span>
                    <strong className={pct >= PASS_PERCENT ? "ok" : "bad"}>{pct}%</strong>
                  </li>
                );
              })}
          </ul>
        </>
      )}
    </div>
  );
}

function Running({
  session,
  byId,
  cert,
  showVi,
  langToggle,
  onChange,
  onSubmit,
}: {
  session: ExamSession;
  byId: Map<string, Question>;
  cert: Cert;
  showVi: boolean;
  langToggle: React.ReactNode;
  onChange: (s: ExamSession) => void;
  onSubmit: (s: ExamSession) => void;
}) {
  // Làm tiếp bài dở: mở ở câu đầu tiên chưa trả lời (hoặc câu cuối nếu đã trả lời hết).
  const [index, setIndex] = useState(() => {
    const i = session.ids.findIndex((x) => (session.answers[x] ?? []).length === 0);
    return i === -1 ? session.ids.length - 1 : i;
  });
  const [now, setNow] = useState(() => Date.now());
  const [confirming, setConfirming] = useState(false);
  const remaining = (session.endsAt - now) / 1000;

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (remaining <= 0) onSubmit(session);
  }, [remaining, onSubmit, session]);

  const id = session.ids[index];
  const q = byId.get(id)!;
  const picked = session.answers[id] ?? [];
  const order = session.order?.[id];
  const options = order
    ? order.map((k) => q.options.find((o) => o.key === k)).filter((o): o is Question["options"][number] => !!o)
    : q.options;
  const flagged = session.flags.includes(id);
  const answeredCount = session.ids.filter((x) => (session.answers[x] ?? []).length > 0).length;
  const unanswered = session.ids.length - answeredCount;

  const choose = (key: OptionKey) => {
    let next: OptionKey[];
    if (q.type === "multi") {
      if (picked.includes(key)) next = picked.filter((k) => k !== key);
      else next = [...picked, key].slice(-q.answer.length);
    } else {
      next = [key];
    }
    onChange({ ...session, answers: { ...session.answers, [id]: next } });
  };

  const toggleFlag = () =>
    onChange({ ...session, flags: flagged ? session.flags.filter((x) => x !== id) : [...session.flags, id] });

  // Hộp xác nhận nằm ở đầu trang, ngay dưới thanh thời gian: cuộn lên để người dùng thấy.
  const askSubmit = () => {
    setConfirming(true);
    window.scrollTo({ top: 0 });
  };

  const go = (i: number) => {
    setIndex(i);
    setConfirming(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="exam">
      <div className="exam-bar">
        <span className={`timer${remaining < 300 ? " is-low" : ""}`} aria-live="off" title="Thời gian còn lại">
          {formatClock(remaining)}
        </span>
        <span className="muted">
          Đã làm {answeredCount}/{session.ids.length}
        </span>
        <button type="button" className="btn" onClick={askSubmit}>
          Nộp bài
        </button>
      </div>

      {confirming && (
        <div className="notice" role="alertdialog" aria-label="Xác nhận nộp bài">
          <p>
            {unanswered > 0 ? `Còn ${unanswered} câu chưa trả lời. ` : "Bạn đã trả lời tất cả các câu. "}
            {session.flags.length > 0 && `${session.flags.length} câu đang đánh dấu. `}
            Nộp bài ngay?
          </p>
          <div className="row">
            <button type="button" className="btn" onClick={() => onSubmit(session)}>
              Nộp bài
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>
              Làm tiếp
            </button>
          </div>
        </div>
      )}

      <div className="row exam-tools">
        {langToggle}
        <button type="button" className={`btn btn-ghost flag-btn${flagged ? " is-on" : ""}`} aria-pressed={flagged} onClick={toggleFlag}>
          {flagged ? "Bỏ đánh dấu" : "Đánh dấu câu này"}
        </button>
      </div>

      <article className="qcard">
        <header className="qcard-head">
          <span className="chip chip-soft">
            Câu {index + 1}/{session.ids.length}
          </span>
          <span className="chip chip-soft">
            {q.steps ? "Sắp xếp thứ tự" : q.type === "multi" ? `Chọn ${q.answer.length} đáp án` : "Chọn 1 đáp án"}
          </span>
          {flagged && <span className="chip chip-warn">Đã đánh dấu</span>}
        </header>
        <div className="stem">
          <p className="en">
            <RichText text={q.stem.en} />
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
        <ul className="options">
          {options.map((o, i) => {
            const on = picked.includes(o.key);
            return (
              <li key={o.key}>
                <button type="button" className={`option${on ? " is-picked" : ""}`} aria-pressed={on} onClick={() => choose(o.key)}>
                  <span className={`option-key${q.type === "multi" ? " is-square" : ""}`}>{order ? "ABCDEF"[i] : o.key}</span>
                  <span className="option-body">
                    <span className="en">
                      <RichText text={o.en} />
                    </span>
                    {showVi && o.vi !== o.en && <span className="vi">{o.vi}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </article>

      <nav className="pager">
        <button type="button" className="btn btn-ghost" disabled={index === 0} onClick={() => go(index - 1)}>
          ← Câu trước
        </button>
        {index < session.ids.length - 1 ? (
          <button type="button" className="btn" onClick={() => go(index + 1)}>
            Câu tiếp →
          </button>
        ) : (
          <button type="button" className="btn" onClick={askSubmit}>
            Nộp bài
          </button>
        )}
      </nav>

      <section className="palette" aria-label="Danh sách câu hỏi">
        <h2>Danh sách câu</h2>
        <div className="palette-grid">
          {session.ids.map((x, i) => {
            const done = (session.answers[x] ?? []).length > 0;
            const fl = session.flags.includes(x);
            return (
              <button
                key={x}
                type="button"
                className={`pal${done ? " is-done" : ""}${fl ? " is-flag" : ""}${i === index ? " is-current" : ""}`}
                onClick={() => go(i)}
                aria-label={`Câu ${i + 1}${done ? ", đã trả lời" : ", chưa trả lời"}${fl ? ", đã đánh dấu" : ""}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <p className="legend">
          <span className="pal is-done" aria-hidden /> Đã trả lời <span className="pal" aria-hidden /> Chưa trả lời{" "}
          <span className="pal is-flag" aria-hidden /> Đánh dấu
        </p>
      </section>
      <p className="muted small">{cert.code} · Bài được lưu tự động trên máy này.</p>
    </div>
  );
}

type Filter = "all" | "wrong" | "flagged";

function Result({
  session,
  questions,
  byId,
  cert,
  showVi,
  langToggle,
  onNew,
}: {
  session: ExamSession;
  questions: QuestionMeta[];
  byId: Map<string, Question>;
  cert: Cert;
  showVi: boolean;
  langToggle: React.ReactNode;
  onNew: () => void;
}) {
  const r = useMemo(() => scoreExam(session, questions, cert), [session, questions, cert]);
  const [filter, setFilter] = useState<Filter>("wrong");
  const [open, setOpen] = useState<string | null>(null);

  const items = session.ids
    .map((id, i) => ({ id, n: i + 1, q: byId.get(id)!, picked: session.answers[id] ?? [] }))
    .filter((x) =>
      filter === "all" ? true : filter === "wrong" ? !isCorrect(x.q, x.picked) : session.flags.includes(x.id),
    );

  return (
    <div className="exam-result">
      <section className={`score-card ${r.passed ? "is-pass" : "is-fail"}`}>
        <div className="score-big">{r.percent}%</div>
        <div>
          <strong>{r.passed ? "Đạt mốc tham khảo" : "Chưa đạt mốc tham khảo"}</strong>
          <p>
            Đúng {r.correct}/{r.total} câu · Mốc {PASS_PERCENT}% · Thời gian {formatClock(r.seconds)}
          </p>
        </div>
      </section>

      <h2>Theo domain</h2>
      <ul className="domain-bars">
        {r.byDomain.map((d) => {
          const pct = Math.round((d.correct / d.total) * 100);
          return (
            <li key={d.id}>
              <span className="domain-name">{d.name}</span>
              <span className="bar" aria-hidden>
                <span style={{ width: `${pct}%` }} className={pct >= PASS_PERCENT ? "ok" : "bad"} />
              </span>
              <span className="domain-num">
                {d.correct}/{d.total}
              </span>
            </li>
          );
        })}
      </ul>

      {r.traps.length > 0 && (
        <>
          <h2>Kiểu bẫy bạn hay mắc</h2>
          <ul className="trap-list">
            {r.traps.slice(0, 4).map((t) => (
              <li key={t.tag}>
                <span className="chip chip-warn">{TRAP_TAGS[t.tag]}</span> <span className="muted">{t.count} câu sai</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="row review-head">
        <h2>Xem lại từng câu</h2>
        {langToggle}
      </div>
      <div className="seg filter" role="group" aria-label="Lọc câu">
        {(
          [
            ["wrong", "Câu sai / bỏ trống"],
            ["flagged", "Đã đánh dấu"],
            ["all", "Tất cả"],
          ] as const
        ).map(([k, label]) => (
          <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {label}
          </button>
        ))}
      </div>

      {items.length === 0 && <p className="muted">Không có câu nào trong mục này.</p>}
      <ul className="review-list">
        {items.map((x) => {
          const ok = isCorrect(x.q, x.picked);
          const isOpen = open === x.id;
          return (
            <li key={x.id}>
              <button type="button" className="review-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : x.id)}>
                <span className={`dot ${ok ? "ok" : "bad"}`} aria-hidden />
                <span className="review-n">Câu {x.n}</span>
                <span className="review-stem">{x.q.stem.en}</span>
                <span className="review-state">{ok ? "Đúng" : x.picked.length ? "Sai" : "Bỏ trống"}</span>
              </button>
              {isOpen && (
                <QuestionCard
                  q={x.q}
                  domain={cert.domains.find((d) => d.id === x.q.domain)}
                  showViGlobal={showVi}
                  review={x.picked}
                  order={session.order?.[x.id]}
                />
              )}
            </li>
          );
        })}
      </ul>

      <div className="row">
        <button type="button" className="btn" onClick={onNew}>
          Làm đề mới
        </button>
        <Link href={`/practice/${cert.code.toLowerCase()}`} className="btn btn-ghost">
          Về luyện tập
        </Link>
      </div>
    </div>
  );
}
