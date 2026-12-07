"use client";

import Link from "next/link";
import { CalendarDays, ChevronDown, ChevronRight, CircleCheck, Sliders } from "kubai-icons-react/line";
import { DAILY_QUESTIONS, formatDate, type Plan, type PlanStep } from "@/lib/plan.ts";
import type { Cert, QuestionMeta } from "@/lib/types.ts";
import { setPlanTrail } from "@/lib/planTrail.ts";
import { cn } from "@/lib/utils.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { PageHeader } from "./PageHeader.tsx";
import { PlanDialog, PlanSetupCard } from "./PlanSetup.tsx";
import { PrepCards } from "./PrepCards.tsx";
import { usePlan } from "./usePlan.ts";

/** Trang Lộ trình: thiết lập, tóm tắt tiến độ so với lịch, 4 giai đoạn dạng stepper. */
export function Roadmap({ cert, questions }: { cert: Cert; questions: QuestionMeta[] }) {
  const { hydrated, settings, plan } = usePlan(cert, questions);

  const header = (
    <PageHeader
      title={`Lộ trình ôn ${cert.code}`}
      description="Bốn giai đoạn từ nền tảng tới ngày thi. Tiến độ tự đánh dấu khi bạn đọc bài, luyện câu và thi thử."
    />
  );

  if (!hydrated) {
    return (
      <div className="flex flex-col gap-6">
        {header}
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  if (!settings || !plan) {
    return (
      <div className="flex flex-col gap-6">
        {header}
        <PlanSetupCard code={cert.code} />
        <PrepCards cert={cert} questions={questions} />
      </div>
    );
  }

  let n = 0;
  const numbers = new Map(plan.phases.flatMap((p) => p.steps).map((s) => [s.id, ++n]));

  return (
    <div className="flex flex-col gap-6">
      {header}
      <Summary plan={plan} settings={settings} code={cert.code} />
      {plan.phases.map((phase) => (
        <Card key={phase.id}>
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2">
              Giai đoạn {phase.id} · {phase.title}
              {phase.steps.every((s) => s.done) && (
                <Badge variant="success">
                  <CircleCheck aria-hidden />
                  Xong
                </Badge>
              )}
            </CardTitle>
            <CardDescription>{phase.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="m-0 flex list-none flex-col p-0">
              {phase.steps.map((s, i) => (
                <StepRow
                  key={s.id}
                  cert={cert.code.toLowerCase()}
                  step={s}
                  number={numbers.get(s.id)!}
                  current={plan.current?.id === s.id}
                  last={i === phase.steps.length - 1}
                />
              ))}
            </ol>
          </CardContent>
        </Card>
      ))}
      <PrepCards cert={cert} questions={questions} />
    </div>
  );
}

function Summary({ plan, settings, code }: { plan: Plan; settings: NonNullable<ReturnType<typeof usePlan>["settings"]>; code: string }) {
  const percent = Math.round((plan.doneCount / plan.totalSteps) * 100);
  return (
    <Card>
      <CardHeader className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <CardTitle className="flex flex-wrap items-center gap-2">
            {plan.finished ? "Bạn đã xong lộ trình" : `Đã xong ${plan.doneCount}/${plan.totalSteps} chặng`}
            {plan.examDay !== null &&
              plan.daysLeft! >= 0 &&
              (plan.behind ? (
                <Badge variant="secondary">Chậm {plan.behind} chặng</Badge>
              ) : (
                <Badge variant="success">Đúng tiến độ</Badge>
              ))}
          </CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
            {plan.examDay !== null ? (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden />
                Thi ngày {formatDate(plan.examDay)}
                {plan.daysLeft! >= 0 ? `, còn ${plan.daysLeft} ngày` : ", đã qua"}
              </span>
            ) : (
              <span>
                {plan.finished ? "Chưa đặt ngày thi" : `Còn khoảng ${plan.estimatedDays} ngày nếu học ${settings.minutes} phút mỗi ngày`}
              </span>
            )}
            <span>
              Mỗi ngày {settings.minutes} phút, khoảng {DAILY_QUESTIONS[settings.minutes]} câu
            </span>
          </CardDescription>
        </div>
        <PlanDialog
          code={code}
          initial={settings}
          trigger={
            <Button variant="outline" size="sm">
              <Sliders trigger="parent" data-icon="inline-start" aria-hidden />
              Đổi thiết lập
            </Button>
          }
        />
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Progress value={percent} aria-label="Số chặng đã xong" />
        {plan.behind > 0 && (
          <p className="m-0 text-sm text-muted-foreground">
            Theo lịch, lẽ ra bạn đã xong thêm {plan.behind} chặng. Học thêm khoảng 10 phút mỗi ngày, hoặc đổi ngày thi trong thiết lập.
          </p>
        )}
        {plan.current && plan.nextTask && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-muted/50 p-4">
            <div className="flex min-w-0 flex-col gap-0.5 text-sm">
              <span className="text-xs text-muted-foreground">Đang làm: {plan.current.title}</span>
              <span className="font-medium">{plan.nextTask.label}</span>
              <span className="text-muted-foreground">{plan.nextTask.detail}</span>
            </div>
            <Button asChild>
              <Link
                href={plan.nextTask.href}
                onClick={() => setPlanTrail({ cert: code.toLowerCase(), step: plan.current!.title, task: plan.nextTask!.label })}
              >
                Tiếp tục
                <ChevronRight trigger="parent" data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/** Một chặng: dấu trạng thái, tên, tiến độ; chặng đang làm mở sẵn các việc, chặng khác bấm để mở. */
function StepRow({ cert, step, number, current, last }: { cert: string; step: PlanStep; number: number; current: boolean; last: boolean }) {
  const marker = step.done ? (
    <CircleCheck className="size-6 text-success" aria-hidden />
  ) : (
    <span
      aria-hidden
      className={cn(
        "flex size-6 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
        current ? "bg-primary text-primary-foreground" : "border text-muted-foreground",
      )}
    >
      {number}
    </span>
  );
  const status = step.done ? "đã xong" : current ? "đang làm" : "chưa tới";

  return (
    <li className="flex gap-3" aria-current={current ? "step" : undefined}>
      <div className="flex flex-col items-center">
        {marker}
        {!last && <span aria-hidden className="w-px flex-1 bg-border" />}
      </div>
      <Collapsible defaultOpen={current} className={cn("flex min-w-0 flex-1 flex-col gap-3", !last && "pb-6")}>
        <CollapsibleTrigger className="group flex w-full items-start justify-between gap-3 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/30">
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className={cn("text-sm font-medium", step.done && "text-muted-foreground")}>
              {step.title}
              <span className="sr-only">, {status}</span>
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {step.caption}
              {step.due !== undefined && !step.done && ` · dự kiến xong ${formatDate(step.due)}`}
            </span>
          </span>
          <ChevronDown trigger="parent" className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" aria-hidden />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {step.tasks.map((t) => {
              const primary = current && !t.done && t === step.tasks.find((x) => !x.done && !x.optional);
              return (
                <li key={t.key} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3">
                  <span className="flex min-w-0 items-start gap-2 text-sm">
                    {t.done ? (
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-label="Xong" aria-hidden={false} />
                    ) : (
                      <span aria-hidden className="mt-0.5 size-4 shrink-0 rounded-full border" />
                    )}
                    <span className="flex min-w-0 flex-col">
                      <span className={cn(t.done && "text-muted-foreground")}>
                        {t.label}
                        {t.optional && <span className="text-muted-foreground"> (tuỳ chọn)</span>}
                      </span>
                      <span className="text-xs text-muted-foreground tabular-nums">{t.detail}</span>
                    </span>
                  </span>
                  {!t.done && (
                    <Button variant={primary ? "default" : "outline"} size="sm" asChild>
                      <Link href={t.href} onClick={() => setPlanTrail({ cert, step: step.title, task: t.label })}>
                        {primary ? "Bắt đầu" : "Mở"}
                      </Link>
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}
