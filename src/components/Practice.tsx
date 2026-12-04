"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CERTS, certSlug } from "@/data/certs.ts";
import { getLesson } from "@/data/lessons/index.ts";
import { recordAttempt, useStoredState, type LangMode } from "@/lib/storage.ts";
import type { Cert, CertCode, Question } from "@/lib/types.ts";
import { CertPicker } from "./CertPicker.tsx";
import { QuestionCard } from "./QuestionCard.tsx";

export function Practice({
  cert,
  questions: allQuestions,
  counts,
}: {
  cert: Cert;
  questions: Question[];
  counts: Record<CertCode, number>;
}) {
  const router = useRouter();
  const [lang, setLang] = useStoredState<LangMode>("lang", "bilingual");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState({ done: 0, correct: 0 });
  // Lọc theo domain qua ?domain=<id> (trang Thống kê dẫn sang đây).
  const params = useSearchParams();
  const domainParam = params.get("domain");
  const domain = cert.domains.find((d) => d.id === domainParam);
  // Lọc theo bài học qua ?lesson=<slug> (nút "Luyện các câu của bài này").
  const lesson = getLesson(params.get("lesson") ?? "");
  const questions = useMemo(
    () =>
      lesson
        ? allQuestions.filter((x) => x.lessonRef === lesson.slug)
        : domain
          ? allQuestions.filter((x) => x.domain === domain.id)
          : allQuestions,
    [allQuestions, domain, lesson],
  );

  // Nhảy tới một câu cụ thể qua ?q=<id> (trang Thuật ngữ dẫn sang đây).
  const qParam = params.get("q");
  useEffect(() => {
    if (!qParam) return;
    const i = questions.findIndex((x) => x.id === qParam);
    if (i >= 0) setIndex(i);
  }, [qParam, questions]);

  const q = questions[index];
  const setDomain = (id: string) => {
    setIndex(0);
    setScore({ done: 0, correct: 0 });
    router.replace(`/practice/${certSlug(cert.code)}${id ? `?domain=${id}` : ""}`);
  };

  return (
    <div className="practice">
      <div className="toolbar">
        <CertPicker
          certs={CERTS}
          value={cert.code}
          counts={counts}
          onChange={(code) => router.push(`/practice/${certSlug(code)}`)}
        />
        <Link href={`/exam/${certSlug(cert.code)}`} className="btn btn-ghost toolbar-link">
          Thi thử
        </Link>
        <select
          className="domain-select"
          aria-label="Lọc theo domain"
          value={domain?.id ?? ""}
          onChange={(e) => setDomain(e.target.value)}
        >
          <option value="">Tất cả domain ({allQuestions.length} câu)</option>
          {cert.domains.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name.vi} ({allQuestions.filter((x) => x.domain === d.id).length} câu)
            </option>
          ))}
        </select>
        <div className="seg" role="group" aria-label="Ngôn ngữ hiển thị">
          <button type="button" aria-pressed={lang === "bilingual"} onClick={() => setLang("bilingual")}>
            Song ngữ
          </button>
          <button type="button" aria-pressed={lang === "english"} onClick={() => setLang("english")}>
            Luyện đọc tiếng Anh
          </button>
        </div>
      </div>

      {lesson && (
        <p className="notice small">
          Đang luyện {questions.length} câu của bài <Link href={`/lessons/${certSlug(cert.code)}/${lesson.slug}`}>{lesson.title}</Link>.{" "}
          <button type="button" className="link-btn" onClick={() => setDomain("")}>
            Luyện tất cả câu
          </button>
        </p>
      )}

      {!q ? (
        <p className="empty">Chứng chỉ này chưa có câu hỏi.</p>
      ) : (
        <>
          <div className="progress-row">
            <span>
              Câu {index + 1}/{questions.length}
            </span>
            <span>
              Đúng {score.correct}/{score.done}
            </span>
          </div>
          <div className="progress-bar" aria-hidden>
            <span style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
          </div>

          <QuestionCard
            key={q.id}
            q={q}
            domain={cert.domains.find((d) => d.id === q.domain)}
            showViGlobal={lang === "bilingual"}
            onAnswered={(correct, picked) => {
              setScore((s) => ({ done: s.done + 1, correct: s.correct + (correct ? 1 : 0) }));
              recordAttempt({ qid: q.id, correct, picked, at: Date.now() });
            }}
          />

          <nav className="pager">
            <button type="button" className="btn btn-ghost" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              ← Câu trước
            </button>
            <button
              type="button"
              className="btn"
              disabled={index === questions.length - 1}
              onClick={() => {
                setIndex(index + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Câu tiếp →
            </button>
          </nav>
        </>
      )}
    </div>
  );
}
