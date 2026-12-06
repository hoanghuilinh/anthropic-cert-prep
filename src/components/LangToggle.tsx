"use client";

import type { LangMode } from "@/lib/storage.ts";
import { cn } from "@/lib/utils.ts";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";

/** Song ngữ hay chỉ tiếng Anh (thiết lập "lang" dùng chung giữa các trang). */
export function LangToggle({
  value,
  onChange,
  englishLabel = "Luyện đọc tiếng Anh",
  className,
}: {
  value: LangMode;
  onChange: (next: LangMode) => void;
  englishLabel?: string;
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
      <ToggleGroupItem value="bilingual" className="grow">
        Song ngữ
      </ToggleGroupItem>
      <ToggleGroupItem value="english" className="grow">
        {englishLabel}
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
