"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CERTS, certSlug } from "@/data/certs.ts";
import { getLesson } from "@/data/lessons/index.ts";
import { recordAttempt, useHydrated, useStoredState, type LangMode } from "@/lib/storage.ts";
import { prefetchQuestions, useQuestions } from "@/lib/questionLoader.ts";
import type { Cert, CertCode, QuestionMeta } from "@/lib/types.ts";
import { CertPicker } from "./CertPicker.tsx";
import { QuestionCard } from "./QuestionCard.tsx";
import { QuestionLoading } from "./QuestionLoading.tsx";
import { LoginNudge } from "./LoginNudge.tsx";
import { SetNote, SetPicker, useQuestionSet } from "./SetPicker.tsx";
import { filterBySet } from "@/data/questionSets.ts";
import { Button } from "@/components/ui/button.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.tsx";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";

export function Practice({
  cert,
  questions: certQuestions,
  counts,
}: {
  cert: Cert;
  questions: QuestionMeta[];
  counts: Record<CertCode, number>;
}) {
  const router = useRouter();
  const [lang, setLang] = useStoredState<LangMode>("lang", "bilingual");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState({ done: 0, correct: 0 });
  // Lọc theo bộ đề (lưu trên máy, dùng chung với Thi thử).
  const [qset, setQset] = useQuestionSet();
  const allQuestions = useMemo(() => filterBySet(certQuestions, qset), [certQuestions, qset]);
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
  // Nhảy một lần cho mỗi ?q=, sau khi đọc được bộ đề đã lưu. Chưa nhảy xong thì chưa tải câu,
  // tránh tải nhầm câu đầu danh sách.
  const hydrated = useHydrated();
  const [jumpedTo, setJumpedTo] = useState<string | null>(null);
  const jumping = !!qParam && jumpedTo !== qParam;
  const jumpIndex = jumping ? questions.findIndex((x) => x.id === qParam) : -1;
  // Câu cần tới không thuộc bộ đề đang chọn: chuyển sang tất cả bộ đề rồi mới nhảy.
  const needAllSets =
    jumping && hydrated && jumpIndex < 0 && qset !== "all" && certQuestions.some((x) => x.id === qParam);
  if (jumping && hydrated && !needAllSets) {
    setJumpedTo(qParam);
    if (jumpIndex >= 0) setIndex(jumpIndex);
  }
  useEffect(() => {
    if (needAllSets) setQset("all");
  }, [needAllSets, setQset]);

  // Câu đang xem: danh mục nhẹ có sẵn, nội dung đầy đủ tải khi cần (tải trước 2 câu kế tiếp).
  const meta = questions[index];
  const loaded = useQuestions(meta && !jumping ? [meta.id] : []);
  const q = meta && loaded.questions.get(meta.id);
  useEffect(() => {
    if (jumping) return;
    prefetchQuestions(questions.slice(index + 1, index + 3).map((x) => x.id));
  }, [questions, index, jumping]);
  const resetScore = () => {
    setIndex(0);
    setScore({ done: 0, correct: 0 });
  };

  const setDomain = (id: string) => {
    resetScore();
    router.replace(`/practice/${certSlug(cert.code)}${id ? `?domain=${id}` : ""}`);
  };

  return (
    <div data-ui className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="m-0 text-xl font-semibold tracking-tight sm:text-2xl">Luyện tập {cert.code}</h1>
        <p className="m-0 text-sm text-muted-foreground">
          Làm từng câu, xem giải thích ngay sau khi chọn. Tiến độ lưu trên máy này.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="grid gap-2 *:min-w-0 sm:grid-cols-2">
          <CertPicker
            certs={CERTS}
            value={cert.code}
            counts={counts}
            onChange={(code) => router.push(`/practice/${certSlug(code)}`)}
          />
          <SetPicker
            questions={certQuestions}
            value={qset}
            onChange={(next) => {
              resetScore();
              setQset(next);
            }}
          />
          <Select value={domain?.id ?? "all"} onValueChange={(v) => setDomain(v === "all" ? "" : v)}>
            <SelectTrigger className="w-full min-w-0 *:data-[slot=select-value]:min-w-0" aria-label="Lọc theo domain">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả domain ({allQuestions.length} câu)</SelectItem>
              {cert.domains.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name.vi} ({allQuestions.filter((x) => x.domain === d.id).length} câu)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ToggleGroup
            type="single"
            variant="outline"
            spacing={0}
            value={lang}
            onValueChange={(v) => v && setLang(v as LangMode)}
            aria-label="Ngôn ngữ hiển thị"
            className="w-full"
          >
            <ToggleGroupItem value="bilingual" className="flex-1">
              Song ngữ
            </ToggleGroupItem>
            <ToggleGroupItem value="english" className="flex-1">
              Luyện đọc tiếng Anh
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <SetNote value={qset} />
      </div>

      <LoginNudge />

      {lesson && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-muted/50 px-4 py-3 text-sm">
          <p className="m-0">
            Đang luyện {questions.length} câu của bài{" "}
            <Link href={`/lessons/${certSlug(cert.code)}/${lesson.slug}`} className="text-foreground underline underline-offset-4">
              {lesson.title}
            </Link>
            .
          </p>
          <Button variant="ghost" size="sm" onClick={() => setDomain("")}>
            Luyện tất cả câu
          </Button>
        </div>
      )}

      {!meta ? (
        <p className="m-0 py-12 text-center text-sm text-muted-foreground">
          {certQuestions.length ? "Bộ lọc này chưa có câu hỏi." : "Chứng chỉ này chưa có câu hỏi."}
        </p>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
              <span>
                Câu {index + 1}/{questions.length}
              </span>
              <span>
                Đúng {score.correct}/{score.done}
              </span>
            </div>
            <Progress value={((index + 1) / questions.length) * 100} aria-label="Tiến độ trong bộ lọc" />
          </div>

          {q ? (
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
          ) : (
            <QuestionLoading failed={loaded.failed} onRetry={loaded.retry} />
          )}

          <nav aria-label="Chuyển câu" className="flex justify-between gap-2">
            <Button variant="outline" size="lg" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              <ChevronLeft data-icon="inline-start" aria-hidden />
              Câu trước
            </Button>
            <Button
              size="lg"
              disabled={index === questions.length - 1}
              onClick={() => {
                setIndex(index + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Câu tiếp
              <ChevronRight data-icon="inline-end" aria-hidden />
            </Button>
          </nav>
        </>
      )}
    </div>
  );
}
