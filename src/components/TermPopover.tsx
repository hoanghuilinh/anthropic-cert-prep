"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover.tsx";

/**
 * Thuật ngữ trong đoạn tiếng Anh: bấm (hoặc Enter) để xem nghĩa tiếng Việt.
 * Nút nằm trong ô đáp án vẫn không chọn đáp án (nút là phần tử tương tác riêng trong label).
 */
export function TermPopover({ word, vi }: { word: string; vi: string }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="cursor-help rounded-sm underline decoration-muted-foreground decoration-dotted underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          {word}
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" className="w-64 text-sm">
        <span className="font-medium" lang="en">
          {word}
        </span>
        <span className="text-muted-foreground">: {vi}</span>
      </PopoverContent>
    </Popover>
  );
}
