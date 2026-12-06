"use client";

import type { LangMode } from "@/lib/storage.ts";
import { cn } from "@/lib/utils.ts";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.tsx";

const MODES: { value: LangMode; label: string; hint: string }[] = [
  { value: "bilingual", label: "Song ngữ", hint: "Tiếng Anh, kèm bản dịch nhỏ bên dưới" },
  { value: "english", label: "Tiếng Anh", hint: "Chỉ tiếng Anh, như đề thi thật" },
  { value: "vietnamese", label: "Tiếng Việt", hint: "Đọc bằng tiếng Việt; tiếng Anh hiện lại khi gợi ý và sau khi kiểm tra" },
];

/** Ngôn ngữ hiển thị đề và đáp án (thiết lập "lang" dùng chung giữa Luyện tập, Thi thử, Ôn câu sai). */
export function LangToggle({
  value,
  onChange,
  className,
}: {
  value: LangMode;
  onChange: (next: LangMode) => void;
  className?: string;
}) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      spacing={0}
      value={value}
      onValueChange={(v) => v && onChange(v as LangMode)}
      aria-label="Ngôn ngữ hiển thị"
      className={cn("w-full sm:w-fit", className)}
    >
      {MODES.map((m) => (
        <Tooltip key={m.value}>
          <TooltipTrigger asChild>
            <ToggleGroupItem value={m.value} className="grow">
              {m.label}
            </ToggleGroupItem>
          </TooltipTrigger>
          <TooltipContent side="bottom">{m.hint}</TooltipContent>
        </Tooltip>
      ))}
    </ToggleGroup>
  );
}
