"use client";

import Link from "next/link";
import { Route, CircleX } from "kubai-icons-react";
import { setPlanTrail, usePlanTrail } from "@/lib/planTrail.ts";
import { Button } from "@/components/ui/button.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.tsx";

/** Các mục hiện thanh "Đang theo lộ trình" (không hiện ở Trang chủ, Lộ trình, Thống kê). */
const SECTIONS = new Set(["practice", "exam", "review", "lessons", "flashcards", "glossary"]);

/** Thanh nhỏ đầu trang khi người học đi từ lộ trình sang: việc đang làm và đường quay lại. */
export function PlanBar({ section, cert }: { section: string; cert: string }) {
  const trail = usePlanTrail();
  if (!trail || trail.cert !== cert || !SECTIONS.has(section)) return null;
  return (
    <div className="flex items-center gap-2 rounded-2xl border bg-card py-1 pr-1 pl-4 text-sm">
      <Route className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      <p className="m-0 min-w-0 flex-1 truncate">
        <span className="text-muted-foreground">Đang theo lộ trình: </span>
        {trail.task}
        <span className="text-muted-foreground"> · {trail.step}</span>
      </p>
      <Button variant="ghost" size="sm" asChild>
        <Link href={`/roadmap/${cert}`}>
          <span className="hidden sm:inline">Quay lại lộ trình</span>
          <span className="sm:hidden">Lộ trình</span>
        </Link>
      </Button>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Ẩn thanh lộ trình" onClick={() => setPlanTrail(null)}>
            <CircleX trigger="parent" aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Ẩn thanh lộ trình</TooltipContent>
      </Tooltip>
    </div>
  );
}
