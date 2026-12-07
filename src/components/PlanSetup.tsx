"use client";

import { useId, useState } from "react";
import { Route } from "kubai-icons-react";
import { writeJSON } from "@/lib/kv.ts";
import { useNow } from "@/lib/storage.ts";
import { DAILY_QUESTIONS, planKey, startOfDay, type PlanLevel, type PlanMinutes, type PlanSettings } from "@/lib/plan.ts";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog.tsx";
import { Input } from "@/components/ui/input.tsx";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";

const MINUTES: PlanMinutes[] = [15, 30, 60];

function toDateInput(t: number): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Ba câu hỏi bấm chọn để tạo lộ trình. Gọi `onDone` sau khi lưu. */
function PlanForm({
  code,
  initial,
  submitLabel,
  onDone,
  footerExtra,
}: {
  code: string;
  initial?: PlanSettings | null;
  submitLabel: string;
  onDone?: () => void;
  footerExtra?: React.ReactNode;
}) {
  const uid = useId();
  // Form chỉ hiện sau khi hydrate nên đồng hồ đã có giá trị.
  const today = startOfDay(useNow());
  const [hasDate, setHasDate] = useState(initial ? initial.examDate !== null : true);
  const [date, setDate] = useState(initial?.examDate ?? toDateInput(today + 30 * 86_400_000));
  const [minutes, setMinutes] = useState<PlanMinutes>(initial?.minutes ?? 30);
  const [level, setLevel] = useState<PlanLevel>(initial?.level ?? "new");
  const dateOk = !hasDate || (/^\d{4}-\d{2}-\d{2}$/.test(date) && date > toDateInput(today));

  const save = () => {
    if (!dateOk) return;
    const next: PlanSettings = { examDate: hasDate ? date : null, minutes, level, createdAt: initial?.createdAt ?? Date.now() };
    writeJSON(planKey(code), next);
    onDone?.();
  };

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 text-sm font-medium">1. Bạn dự định thi khi nào?</legend>
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          value={hasDate ? "date" : "none"}
          onValueChange={(v) => v && setHasDate(v === "date")}
          aria-label="Ngày thi"
          className="w-full sm:w-fit"
        >
          <ToggleGroupItem value="date" className="grow">
            Đã có ngày thi
          </ToggleGroupItem>
          <ToggleGroupItem value="none" className="grow">
            Chưa có, tự học theo nhịp
          </ToggleGroupItem>
        </ToggleGroup>
        {hasDate && (
          <div className="flex flex-col gap-1">
            <Input
              id={`${uid}-date`}
              type="date"
              value={date}
              min={toDateInput(today + 86_400_000)}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Chọn ngày thi"
              aria-invalid={!dateOk}
              className="w-full sm:w-56"
            />
            {!dateOk && <p className="m-0 text-xs text-destructive">Chọn một ngày sau hôm nay.</p>}
          </div>
        )}
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 text-sm font-medium">2. Mỗi ngày bạn học được bao lâu?</legend>
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          value={String(minutes)}
          onValueChange={(v) => v && setMinutes(Number(v) as PlanMinutes)}
          aria-label="Số phút mỗi ngày"
          className="w-full sm:w-fit"
        >
          {MINUTES.map((m) => (
            <ToggleGroupItem key={m} value={String(m)} className="grow tabular-nums">
              {m} phút
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className="m-0 text-xs text-muted-foreground tabular-nums">Khoảng {DAILY_QUESTIONS[minutes]} câu mỗi ngày, kể cả đọc giải thích.</p>
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 text-sm font-medium">3. Bạn đã dùng Claude chưa?</legend>
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          value={level}
          onValueChange={(v) => v && setLevel(v as PlanLevel)}
          aria-label="Mức độ quen Claude"
          className="w-full sm:w-fit"
        >
          <ToggleGroupItem value="new" className="grow">
            Mới bắt đầu
          </ToggleGroupItem>
          <ToggleGroupItem value="regular" className="grow">
            Dùng thường xuyên
          </ToggleGroupItem>
        </ToggleGroup>
        <p className="m-0 text-xs text-muted-foreground">
          {level === "new" ? "Đọc bài học của từng domain trước khi luyện câu." : "Bài học là tuỳ chọn, bạn vào luyện câu sớm hơn."}
        </p>
      </fieldset>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={!dateOk}>
          {submitLabel}
        </Button>
        {footerExtra}
      </div>
    </form>
  );
}

/** Thẻ tạo lộ trình (Trang chủ, trang Lộ trình khi chưa thiết lập). */
export function PlanSetupCard({ code, compact }: { code: string; compact?: boolean }) {
  const skip = <SkipButton code={code} />;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Route className="size-5 text-muted-foreground" aria-hidden />
          Tạo lộ trình học trong 30 giây
        </CardTitle>
        <CardDescription>
          Trả lời 3 câu hỏi, bạn có lộ trình 4 giai đoạn và một việc cụ thể cho mỗi ngày. Tiến độ tự đánh dấu khi bạn đọc bài,
          luyện câu và thi thử.
        </CardDescription>
      </CardHeader>
      {compact ? (
        <CardFooter className="flex flex-wrap gap-2">
          <PlanDialog code={code} trigger={<Button>Tạo lộ trình</Button>} />
          {skip}
        </CardFooter>
      ) : (
        <CardContent>
          <PlanForm code={code} submitLabel="Tạo lộ trình" footerExtra={skip} />
        </CardContent>
      )}
    </Card>
  );
}

function SkipButton({ code }: { code: string }) {
  return (
    <Button type="button" variant="ghost" onClick={() => writeJSON(planKey(code), { skipped: true, at: Date.now() })}>
      Bỏ qua, tự học
    </Button>
  );
}

/** Hộp thoại tạo hoặc đổi thiết lập lộ trình. */
export function PlanDialog({ code, initial, trigger }: { code: string; initial?: PlanSettings | null; trigger: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{initial ? "Đổi thiết lập lộ trình" : "Tạo lộ trình học"}</DialogTitle>
          <DialogDescription>Tiến độ đã có được giữ nguyên; lịch tự tính lại theo thiết lập mới.</DialogDescription>
        </DialogHeader>
        <PlanForm code={code} initial={initial} submitLabel={initial ? "Lưu thiết lập" : "Tạo lộ trình"} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
