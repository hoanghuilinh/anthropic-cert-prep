"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BookOpen, Check, RotateCcw, SquareStop } from "lucide-react";
import { GLOSSARY, type GlossaryTerm } from "@/data/glossary.ts";
import { STAGES, cardSrs, summarize } from "@/lib/review.ts";
import { useSrsItems, useStoredState } from "@/lib/storage.ts";
import type { Cert } from "@/lib/types.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.tsx";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";
import { HowItWorks } from "./HowItWorks.tsx";
import { PageHeader } from "./PageHeader.tsx";
import { StatCard } from "./StatCard.tsx";

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-md border bg-muted px-1.5 font-mono text-xs text-muted-foreground" aria-hidden>
      {children}
    </kbd>
  );
}

/** Số thẻ mới đưa vào mỗi lượt học. */
export const NEW_PER_SESSION = 10;

type Front = "term" | "meaning";
type FlashItem = { term: GlossaryTerm; isNew: boolean };

const fmtDate = (t: number) => new Date(t).toLocaleDateString("vi-VN", { weekday: "short", day: "2-digit", month: "2-digit" });

export function Flashcards({ cert }: { cert: Cert }) {
  const slug = cert.code.toLowerCase();
  const prefix = `${slug}:`;
  const byId = useMemo(() => new Map(GLOSSARY.map((t) => [t.id, t])), []);
  const stored = useSrsItems("cards", prefix);
  const items = useMemo(() => stored?.filter((x) => byId.has(x.qid.slice(prefix.length))) ?? null, [stored, prefix, byId]);
  const [front, setFront] = useStoredState<Front>("cards:front", "term");
  const [domain, setDomain] = useStoredState<string>("cards:domain", "");
  const [queue, setQueue] = useState<FlashItem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [requeued, setRequeued] = useState<Set<string>>(new Set());
  const [tally, setTally] = useState({ known: 0, again: 0 });


  const card = queue?.[index];

  const grade = useCallback(
    (known: boolean) => {
      if (!queue || !card) return;
      const key = prefix + card.term.id;
      if (card.isNew && known) cardSrs.enroll(key);
      else cardSrs.grade(key, known);
      setTally((t) => ({ known: t.known + (known ? 1 : 0), again: t.again + (known ? 0 : 1) }));
      // "Chưa nhớ": cho gặp lại một lần ở cuối lượt này.
      if (!known && !requeued.has(card.term.id)) {
        setQueue([...queue, { term: card.term, isNew: false }]);
        setRequeued((s) => new Set(s).add(card.term.id));
      }
      setIndex((i) => i + 1);
      setFlipped(false);
    },
    [queue, card, prefix, requeued],
  );

  // Phím tắt: Space lật thẻ, 1 = Chưa nhớ, 2 = Nhớ.
  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === "1") grade(false);
      else if (flipped && e.key === "2") grade(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, flipped, grade]);

  if (!items) return <p className="m-0 py-12 text-center text-sm text-muted-foreground">Đang tải…</p>;

  const inDomain = (t: GlossaryTerm) => !domain || t.domain === domain;
  const s = summarize(items);
  const dueCards = s.due.map((x) => byId.get(x.qid.slice(prefix.length))!).filter(inDomain);
  const seen = new Set(items.map((x) => x.qid.slice(prefix.length)));
  const newCards = GLOSSARY.filter((t) => !seen.has(t.id) && inDomain(t));
  const domainName = (id: string) => cert.domains.find((d) => d.id === id)?.name.vi ?? id;

  const start = (cards: FlashItem[]) => {
    setQueue(cards);
    setIndex(0);
    setFlipped(false);
    setRequeued(new Set());
    setTally({ known: 0, again: 0 });
    window.scrollTo({ top: 0 });
  };

  // Đang học
  if (queue && card) {
    const t = card.term;
    const showTerm = front === "term" ? !flipped : flipped;
    const st = cardSrs.get(prefix + t.id);
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title={`Flashcard thuật ngữ ${cert.code}`} />
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
            <span>
              Thẻ {index + 1}/{queue.length}
            </span>
            <span>{card.isNew ? "Thẻ mới" : st && !st.mastered ? `Mốc ${STAGES[st.stage]} ngày` : ""}</span>
          </div>
          <Progress value={((index + 1) / queue.length) * 100} aria-label="Tiến độ lượt học" />
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-live="polite"
          aria-label={flipped ? "Mặt sau của thẻ, bấm để lật lại" : "Mặt trước của thẻ, bấm để lật"}
          className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-3xl bg-card p-6 text-center shadow-sm ring-1 ring-foreground/5 outline-none transition-colors hover:bg-muted/30 focus-visible:ring-3 focus-visible:ring-ring/30 dark:ring-foreground/10"
        >
          <Badge variant="secondary">{domainName(t.domain)}</Badge>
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

        <div className="grid grid-cols-2 gap-2">
          {flipped ? (
            <>
              <Button size="lg" variant="outline" onClick={() => grade(false)}>
                <RotateCcw data-icon="inline-start" aria-hidden />
                Chưa nhớ <Kbd>1</Kbd>
              </Button>
              <Button size="lg" onClick={() => grade(true)}>
                <Check data-icon="inline-start" aria-hidden />
                Nhớ <Kbd>2</Kbd>
              </Button>
            </>
          ) : (
            <Button size="lg" className="col-span-2" onClick={() => setFlipped(true)}>
              Lật thẻ
            </Button>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/glossary/${slug}#${t.id}`}>
              <BookOpen data-icon="inline-start" aria-hidden />
              Xem thuật ngữ trong bảng
            </Link>
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setQueue(null)}>
            <SquareStop data-icon="inline-start" aria-hidden />
            Dừng
          </Button>
        </div>
      </div>
    );
  }

  // Xong lượt
  if (queue && !card) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Xong lượt flashcard" description={cert.code} />
        <Card>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="text-5xl font-semibold tracking-tight tabular-nums">{tally.known}</span>
            <p className="m-0 text-sm text-muted-foreground">
              {tally.known} lần Nhớ, {tally.again} lần Chưa nhớ. Thẻ Chưa nhớ sẽ gặp lại sau 1 ngày.
            </p>
          </CardContent>
        </Card>
        <div className="flex flex-wrap gap-2">
          <Button size="lg" onClick={() => setQueue(null)}>
            Về màn Flashcard
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href={`/glossary/${slug}`}>Bảng thuật ngữ</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Tổng quan
  const plan: FlashItem[] = [...dueCards.map((term) => ({ term, isNew: false })), ...newCards.slice(0, NEW_PER_SESSION).map((term) => ({ term, isNew: true }))];
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Flashcard thuật ngữ ${cert.code}`}
        description="Lật thẻ, tự chấm Nhớ hoặc Chưa nhớ; thẻ được hẹn ôn lại theo mốc 1, 3 rồi 7 ngày."
        when="lúc rảnh vài phút, để nhớ tên tính năng và thuật ngữ tiếng Anh trong đề."
      />

      <Card className={dueCards.length > 0 ? "ring-primary/40" : undefined}>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="text-5xl font-semibold tracking-tight tabular-nums">{dueCards.length}</span>
          <div className="flex flex-col gap-1">
            <span className="font-medium">thẻ đến hạn ôn hôm nay</span>
            <span className="text-sm text-muted-foreground">
              {newCards.length > 0 ? `${newCards.length} thẻ chưa học. ` : "Đã học hết thẻ mới. "}
              {!dueCards.length && s.nextDue ? `Lần ôn tiếp theo: ${fmtDate(s.nextDue)}.` : ""}
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button size="lg" disabled={!plan.length} onClick={() => start(plan)}>
          {plan.length
            ? `Bắt đầu (${dueCards.length} đến hạn${newCards.length ? ` + ${Math.min(NEW_PER_SESSION, newCards.length)} thẻ mới` : ""})`
            : "Không có thẻ để học"}
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href={`/glossary/${slug}`}>Bảng thuật ngữ</Link>
        </Button>
      </div>

      <div className="grid gap-2 *:min-w-0 sm:grid-cols-2">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          value={front}
          onValueChange={(v) => v && setFront(v as Front)}
          aria-label="Mặt trước của thẻ"
          className="w-full"
        >
          <ToggleGroupItem value="term" className="grow">
            Trước: thuật ngữ
          </ToggleGroupItem>
          <ToggleGroupItem value="meaning" className="grow">
            Trước: nghĩa
          </ToggleGroupItem>
        </ToggleGroup>
        <Select value={domain || "all"} onValueChange={(v) => setDomain(v === "all" ? "" : v)}>
          <SelectTrigger className="w-full min-w-0 *:data-[slot=select-value]:min-w-0" aria-label="Lọc theo domain">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">Tất cả domain ({GLOSSARY.length} thẻ)</SelectItem>
              {cert.domains.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name.vi} ({GLOSSARY.filter((t) => t.domain === d.id).length})
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STAGES.map((d, i) => (
          <StatCard key={d} label={`Mốc ${d} ngày`} value={s.byStage[i]} />
        ))}
        <StatCard label="Đã thuộc" value={s.mastered} />
      </div>

      <HowItWorks title="Cách tính lịch ôn thẻ">
        <ul>
          <li>Mỗi lượt gồm các thẻ đến hạn và tối đa {NEW_PER_SESSION} thẻ mới.</li>
          <li>Lật thẻ rồi tự chấm: Nhớ thì lên mốc 1, 3 rồi 7 ngày; Nhớ ở mốc 7 ngày là đã thuộc.</li>
          <li>Chưa nhớ thì về mốc 1 ngày và gặp lại một lần ở cuối lượt.</li>
          <li>Phím tắt: Space lật thẻ, 1 Chưa nhớ, 2 Nhớ. Lịch lưu trên máy này.</li>
        </ul>
      </HowItWorks>
    </div>
  );
}
