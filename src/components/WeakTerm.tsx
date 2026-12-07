"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { GLOSSARY, confusablesOf, type GlossaryTerm } from "@/data/glossary.ts";
import { useStoredState } from "@/lib/storage.ts";
import { WEAK_KEY, asTermIds, toggleId } from "@/lib/terms.ts";
import { cn } from "@/lib/utils.ts";
import { Button } from "@/components/ui/button.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.tsx";

const NO_IDS: string[] = [];
const TERM_NAME = new Map(GLOSSARY.map((t) => [t.id, t.term]));

/** Các thuật ngữ đánh dấu "Chưa nắm" (khoá `terms:weak`, đồng bộ qua tài khoản) và hàm bật / tắt một thuật ngữ. */
export function useWeakTerms() {
  const [raw, set] = useStoredState<unknown>(WEAK_KEY, NO_IDS);
  const ids = useMemo(() => asTermIds(raw), [raw]);
  return { ids, toggle: (id: string) => set(toggleId(ids, id)) };
}

/** Nút "Chưa nắm" dùng chung (Thuật ngữ, Flashcard, Bài học). */
export function WeakToggle({ active, onToggle, className }: { active: boolean; onToggle: () => void; className?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn("text-muted-foreground aria-pressed:bg-muted aria-pressed:text-foreground", className)}
          aria-pressed={active}
          onClick={onToggle}
        >
          {active ? <BookmarkCheck data-icon="inline-start" aria-hidden /> : <Bookmark data-icon="inline-start" aria-hidden />}
          Chưa nắm
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{active ? "Bỏ đánh dấu khi đã nhớ" : "Đánh dấu để ôn riêng bằng Flashcard (lọc Chưa nắm)"}</TooltipContent>
    </Tooltip>
  );
}

/**
 * Các dòng "Đừng nhầm với <thuật ngữ>: <điểm khác>". Có `onGoTo` thì tên thuật ngữ là nút (cuộn trong trang),
 * không thì là link tới thẻ ở trang Thuật ngữ.
 */
export function Confusables({ id, slug, onGoTo }: { id: string; slug: string; onGoTo?: (id: string) => void }) {
  const items = confusablesOf(id);
  if (!items.length) return null;
  const link = "rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/30";
  return (
    <div className="flex flex-col gap-1 text-sm">
      {items.map((c) => (
        <p key={c.id} className="m-0 text-muted-foreground">
          <span className="font-medium text-foreground">Đừng nhầm với </span>
          {onGoTo ? (
            <button type="button" onClick={() => onGoTo(c.id)} className={link} lang="en">
              {TERM_NAME.get(c.id)}
            </button>
          ) : (
            <Link href={`/glossary/${slug}#${c.id}`} className={link} lang="en">
              {TERM_NAME.get(c.id)}
            </Link>
          )}
          <span className="text-foreground">: </span>
          {c.vi}
        </p>
      ))}
    </div>
  );
}

/** Thuật ngữ liên quan cuối bài học: tên (link tới trang Thuật ngữ), định nghĩa, "Đừng nhầm với", nút "Chưa nắm". */
export function LessonTerms({ terms, slug }: { terms: GlossaryTerm[]; slug: string }) {
  const weak = useWeakTerms();
  return (
    <ul className="m-0 flex list-none flex-col divide-y rounded-2xl border p-0">
      {terms.map((t) => (
        <li key={t.id} className="flex flex-col gap-2 px-4 py-3">
          <div className="flex items-start gap-2">
            <Link
              href={`/glossary/${slug}#${t.id}`}
              className="min-w-0 flex-1 self-center font-semibold text-foreground underline-offset-4 hover:underline"
              lang="en"
            >
              {t.term}
            </Link>
            <WeakToggle active={weak.ids.includes(t.id)} onToggle={() => weak.toggle(t.id)} className="shrink-0" />
          </div>
          <p className="m-0 text-sm">{t.vi}</p>
          <Confusables id={t.id} slug={slug} />
        </li>
      ))}
    </ul>
  );
}
