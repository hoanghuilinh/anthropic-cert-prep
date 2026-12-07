"use client";

import Link from "next/link";
import { useMemo } from "react";
import { BookOpen, ChevronRight } from "kubai-icons-react/line";
import { PREP_GROUPS, PREP_TASKS, SELF_LEVELS, prepKey, selfKey, type SelfLevel } from "@/data/prep.ts";
import { lastResults } from "@/lib/practice.ts";
import { skillStats } from "@/lib/stats.ts";
import { useStoredState, useStoredValue, type Attempt } from "@/lib/storage.ts";
import type { Cert, QuestionMeta } from "@/lib/types.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Checkbox } from "@/components/ui/checkbox.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.tsx";

const NO_ATTEMPTS: Attempt[] = [];
const NO_DONE: string[] = [];
const NO_SELF: Record<string, SelfLevel> = {};
/** Mốc tham khảo giống Thống kê. */
const PASS = 70;

/**
 * Hai thẻ chuẩn bị theo mục 6 exam guide, đặt ở trang Lộ trình:
 * tự đánh giá theo từng kỹ năng (đối chiếu với kết quả luyện tập) và việc thực hành trên Claude.
 */
export function PrepCards({ cert, questions }: { cert: Cert; questions: QuestionMeta[] }) {
  const tasks = PREP_TASKS[cert.code];
  const hasSkills = cert.domains.some((d) => d.skills?.length);
  if (!tasks && !hasSkills) return null;
  return (
    <>
      {hasSkills && <SelfCheck cert={cert} questions={questions} />}
      {tasks && <HandsOn cert={cert} />}
    </>
  );
}

function SelfCheck({ cert, questions }: { cert: Cert; questions: QuestionMeta[] }) {
  const slug = cert.code.toLowerCase();
  const [self, setSelf] = useStoredState<Record<string, SelfLevel>>(selfKey(cert.code), NO_SELF);
  const attempts = useStoredValue<Attempt[]>("attempts", NO_ATTEMPTS);
  const stats = useMemo(() => skillStats(cert, questions, lastResults(attempts)), [cert, questions, attempts]);
  const rated = stats.filter((k) => self[k.id]).length;
  const strong = stats.filter((k) => self[k.id] === "strong").length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tự đánh giá theo {stats.length} kỹ năng</CardTitle>
        <CardDescription>
          Exam guide khuyên tự đánh giá theo từng mục tiêu của đề. Chấm theo cảm nhận của bạn; app đặt cạnh tỷ lệ đúng khi luyện
          tập để bạn thấy chỗ tự tin chưa khớp với kết quả.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Progress value={(rated / stats.length) * 100} aria-label="Số kỹ năng đã tự đánh giá" />
          <p className="m-0 text-xs text-muted-foreground tabular-nums">
            Đã tự đánh giá {rated}/{stats.length} kỹ năng, {strong} kỹ năng chấm Vững.
          </p>
        </div>
        {cert.domains.map((d, i) => {
          const rows = stats.filter((k) => k.domain === d.id);
          if (!rows.length) return null;
          return (
            <div key={d.id} className="flex flex-col gap-2">
              <p className="m-0 text-xs text-muted-foreground">
                Domain {i + 1}: {d.name.vi}
              </p>
              <ul className="m-0 list-none divide-y rounded-2xl border p-0">
                {rows.map((k) => {
                  const level = self[k.id];
                  const mismatch = level === "strong" && k.percent !== null && k.percent < PASS;
                  return (
                    <li key={k.id} className="flex flex-col gap-2 px-4 py-3 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="font-medium">{k.vi}</span>
                          <span className="text-xs text-muted-foreground" lang="en">
                            {k.en}
                          </span>
                        </span>
                        <ToggleGroup
                          type="single"
                          variant="outline"
                          size="sm"
                          spacing={0}
                          value={level ?? ""}
                          onValueChange={(v) => v && setSelf({ ...self, [k.id]: v as SelfLevel })}
                          aria-label={`Tự đánh giá kỹ năng ${k.vi}`}
                        >
                          {SELF_LEVELS.map((l) => (
                            <Tooltip key={l.value}>
                              <TooltipTrigger asChild>
                                <ToggleGroupItem value={l.value}>{l.label}</ToggleGroupItem>
                              </TooltipTrigger>
                              <TooltipContent side="bottom">{l.hint}</TooltipContent>
                            </Tooltip>
                          ))}
                        </ToggleGroup>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="tabular-nums">
                          Luyện tập:{" "}
                          {k.percent === null ? "chưa làm câu nào" : `${k.percent}% đúng (${k.answered}/${k.total} câu)`}
                        </span>
                        {mismatch && <Badge variant="destructive">Chấm Vững nhưng dưới {PASS}%</Badge>}
                        <Button variant="ghost" size="xs" className="ml-auto" asChild>
                          <Link href={`/practice/${slug}?skill=${k.id}`}>
                            Luyện kỹ năng này
                            <ChevronRight trigger="parent" data-icon="inline-end" aria-hidden />
                          </Link>
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function HandsOn({ cert }: { cert: Cert }) {
  const slug = cert.code.toLowerCase();
  const tasks = PREP_TASKS[cert.code] ?? [];
  const [done, setDone] = useStoredState<string[]>(prepKey(cert.code), NO_DONE);
  const count = tasks.filter((t) => done.includes(t.id)).length;
  const toggle = (id: string, on: boolean) => setDone(on ? [...done.filter((x) => x !== id), id] : done.filter((x) => x !== id));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Thực hành trên Claude</CardTitle>
        <CardDescription>
          Theo mục &quot;How to Prepare&quot; của exam guide: đề hỏi tình huống khi dùng Claude thật, nên hãy làm các việc này trong
          công việc của bạn. App không thấy được Claude của bạn, nên bạn tự đánh dấu khi làm xong.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Progress value={(count / tasks.length) * 100} aria-label="Số việc thực hành đã làm" />
          <p className="m-0 text-xs text-muted-foreground tabular-nums">
            Đã làm {count}/{tasks.length} việc.
          </p>
        </div>
        {PREP_GROUPS.map((g) => {
          const rows = tasks.filter((t) => t.group === g.id);
          if (!rows.length) return null;
          return (
            <div key={g.id} className="flex flex-col gap-2">
              <p className="m-0 text-xs text-muted-foreground">{g.title}</p>
              <ul className="m-0 list-none divide-y rounded-2xl border p-0">
                {rows.map((t) => {
                  const on = done.includes(t.id);
                  const inputId = `prep-${t.id}`;
                  return (
                    <li key={t.id} className="flex items-start gap-3 px-4 py-3 text-sm">
                      <Checkbox id={inputId} checked={on} onCheckedChange={(v) => toggle(t.id, v === true)} className="mt-0.5" />
                      <label htmlFor={inputId} className="min-w-0 flex-1 cursor-pointer leading-relaxed">
                        {t.text}
                      </label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon-sm" asChild>
                            <Link href={`/lessons/${slug}/${t.lesson}`} aria-label="Đọc bài học liên quan">
                              <BookOpen trigger="parent" aria-hidden />
                            </Link>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="left">Đọc bài học liên quan</TooltipContent>
                      </Tooltip>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
