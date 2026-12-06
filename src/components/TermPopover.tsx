"use client";

import { usePathname } from "next/navigation";
import { EXTENDED_LABEL, type GlossaryTerm } from "@/data/glossary.ts";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover.tsx";
import { Confusables, WeakToggle, useWeakTerms } from "./WeakTerm.tsx";

/**
 * Thuật ngữ trong đoạn tiếng Anh: bấm (hoặc Enter) để xem nghĩa tiếng Việt, "Đừng nhầm với" và đánh dấu "Chưa nắm".
 * Nút nằm trong ô đáp án vẫn không chọn đáp án (nút là phần tử tương tác riêng trong label; nội dung popup chặn sự kiện bấm).
 */
export function TermPopover({ word, term }: { word: string; term: GlossaryTerm }) {
  const slug = usePathname().split("/")[2] || "ccao-f";
  const weak = useWeakTerms();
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
      <PopoverContent side="top" className="flex w-80 flex-col gap-2 text-sm" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-2">
          <span className="min-w-0 flex-1 self-center font-medium" lang="en">
            {term.term}
          </span>
          <WeakToggle active={weak.ids.includes(term.id)} onToggle={() => weak.toggle(term.id)} className="-mt-1 -mr-2 shrink-0" />
        </div>
        <p className="m-0">{term.vi}</p>
        {term.extended && <p className="m-0 text-xs text-muted-foreground">{EXTENDED_LABEL}: kiến thức mở rộng, đề thi không tập trung vào đây.</p>}
        <Confusables id={term.id} slug={slug} />
      </PopoverContent>
    </Popover>
  );
}
