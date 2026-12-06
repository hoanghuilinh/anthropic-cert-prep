"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookA, ChevronLeft, ChevronRight } from "lucide-react";
import { GLOSSARY } from "@/data/glossary.ts";
import { useStoredState } from "@/lib/storage.ts";
import type { Cert } from "@/lib/types.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";
import { PageHeader } from "./PageHeader.tsx";

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-md border bg-muted px-1.5 font-mono text-xs text-muted-foreground" aria-hidden>
      {children}
    </kbd>
  );
}

type Front = "term" | "meaning";

/** Flashcard thuật ngữ: vào là học ngay, lật thẻ và chuyển thẻ, không chấm điểm hay hẹn lịch ôn. */
export function Flashcards({ cert }: { cert: Cert }) {
  const slug = cert.code.toLowerCase();
  const total = GLOSSARY.length;
  const [front, setFront] = useStoredState<Front>("cards:front", "term");
  const [pos, setPos] = useStoredState<number>("cards:pos", 0);
  const [flipped, setFlipped] = useState(false);
  const index = Number.isInteger(pos) && pos >= 0 && pos < total ? pos : 0;
  const t = GLOSSARY[index];

  const go = (delta: number) => {
    setPos((index + delta + total) % total);
    setFlipped(false);
  };

  // Phím tắt: Space lật thẻ, mũi tên trái / phải chuyển thẻ. Bỏ qua khi đang ở ô nhập hoặc control tự xử lý phím.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, [role=radiogroup], [role=group]")) return;
      if (e.key === " ") {
        if (el?.closest("button, a")) return; // nút tự xử lý Space
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        setPos((index + (e.key === "ArrowRight" ? 1 : -1) + total) % total);
        setFlipped(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, setPos, total]);

  const domainName = cert.domains.find((d) => d.id === t.domain)?.name.vi ?? t.domain;
  const showTerm = front === "term" ? !flipped : flipped;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Flashcard thuật ngữ ${cert.code}`}
        description={`${total} thẻ thuật ngữ. Bấm vào thẻ để lật, chuyển thẻ để học tiếp.`}
        when="lúc rảnh vài phút, để nhớ tên tính năng và thuật ngữ tiếng Anh trong đề."
      />

      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          value={front}
          onValueChange={(v) => {
            if (!v) return;
            setFront(v as Front);
            setFlipped(false);
          }}
          aria-label="Mặt trước của thẻ"
          className="w-full sm:w-fit"
        >
          <ToggleGroupItem value="term" className="grow">
            Trước: thuật ngữ
          </ToggleGroupItem>
          <ToggleGroupItem value="meaning" className="grow">
            Trước: nghĩa
          </ToggleGroupItem>
        </ToggleGroup>
        <Button variant="outline" asChild className="w-full sm:ml-auto sm:w-auto">
          <Link href={`/glossary/${slug}`}>
            <BookA data-icon="inline-start" aria-hidden />
            Bảng thuật ngữ
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground tabular-nums">
          Thẻ {index + 1}/{total}
        </span>
        <Progress value={((index + 1) / total) * 100} aria-label="Vị trí thẻ" />
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-live="polite"
        aria-label={flipped ? "Mặt sau của thẻ, bấm để lật lại" : "Mặt trước của thẻ, bấm để lật"}
        className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-3xl bg-card p-6 text-center shadow-sm ring-1 ring-foreground/5 outline-none transition-colors hover:bg-muted/30 focus-visible:ring-3 focus-visible:ring-ring/30 dark:ring-foreground/10"
      >
        <Badge variant="secondary">{domainName}</Badge>
        {showTerm ? (
          <span className="text-2xl font-semibold tracking-tight" lang="en">
            {t.term}
          </span>
        ) : (
          <span className="text-lg">{t.vi}</span>
        )}
        {flipped && (
          <span className="flex max-w-prose flex-col gap-1 text-sm">
            <span lang="en">{t.example.en}</span>
            <span className="text-muted-foreground">{t.example.vi}</span>
          </span>
        )}
        {!flipped && (
          <span className="text-xs text-muted-foreground">
            Bấm để lật thẻ <Kbd>Space</Kbd>
          </span>
        )}
      </button>

      <div className="grid grid-cols-3 gap-2">
        <Button size="lg" variant="outline" onClick={() => go(-1)}>
          <ChevronLeft data-icon="inline-start" aria-hidden />
          <span className="sr-only sm:not-sr-only">Thẻ trước</span>
        </Button>
        <Button size="lg" onClick={() => setFlipped((f) => !f)}>
          Lật thẻ
        </Button>
        <Button size="lg" variant="outline" onClick={() => go(1)}>
          <span className="sr-only sm:not-sr-only">{index === total - 1 ? "Về thẻ 1" : "Thẻ tiếp"}</span>
          <ChevronRight data-icon="inline-end" aria-hidden />
        </Button>
      </div>
      <p className="m-0 hidden text-center text-xs text-muted-foreground sm:block">
        <Kbd>Space</Kbd> lật thẻ, phím mũi tên trái / phải chuyển thẻ
      </p>
    </div>
  );
}
