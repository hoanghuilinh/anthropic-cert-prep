import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { BookA, BookOpen, ChartColumn, ChevronRight, Layers, LayoutGrid, ListChecks, RotateCcw, Timer } from "lucide-react";
import { CardDueLine, DueLine } from "@/components/DueCount.tsx";
import { PageHeader, SectionTitle } from "@/components/PageHeader.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { CERTS, certSlug } from "@/data/certs.ts";
import { QUESTIONS } from "@/data/questions/index.ts";
import { cn } from "@/lib/utils.ts";

const MODES: { name: string; desc: string; href: string; icon: LucideIcon }[] = [
  { name: "Luyện tập", desc: "Kiểm tra ngay sau mỗi câu, xem giải thích từng đáp án.", href: "/practice/ccao-f", icon: ListChecks },
  { name: "Thi thử", desc: "Có đồng hồ, chỉ xem đáp án khi nộp bài, kết quả theo domain.", href: "/exam/ccao-f", icon: Timer },
  { name: "Ôn câu sai", desc: "Câu sai và bỏ trống, lặp lại ngắt quãng sau 1, 3, 7 ngày.", href: "/review/ccao-f", icon: RotateCcw },
  { name: "Theo domain", desc: "Luyện riêng từng nhóm kiến thức: chọn domain ở màn Luyện tập.", href: "/practice/ccao-f", icon: LayoutGrid },
  { name: "Bài học", desc: "Bài ngắn theo domain: ý chính, ví dụ, bẫy hay gặp, nhớ nhanh, kèm câu luyện tập.", href: "/lessons/ccao-f", icon: BookOpen },
  { name: "Thuật ngữ", desc: "Bảng thuật ngữ Anh – Việt có ví dụ, tìm kiếm, lọc theo domain.", href: "/glossary/ccao-f", icon: BookA },
  { name: "Flashcard", desc: "Lật thẻ thuật ngữ, tự chấm Nhớ / Chưa nhớ, lặp lại ngắt quãng.", href: "/flashcards/ccao-f", icon: Layers },
  { name: "Thống kê", desc: "Tỷ lệ đúng theo domain, kiểu bẫy hay mắc, mức sẵn sàng đi thi.", href: "/stats/ccao-f", icon: ChartColumn },
];

const card =
  "flex h-full rounded-2xl border bg-card p-4 text-sm no-underline outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Ôn thi chứng chỉ Claude, song ngữ Anh – Việt"
        description="Đề tiếng Anh kèm bản dịch, gạch chân từ khoá tín hiệu, giải thích vì sao đúng và vì sao sai cho từng đáp án."
      />

      <section className="flex flex-col gap-3">
        <SectionTitle>Chọn chứng chỉ để luyện tập</SectionTitle>
        <ul className="m-0 grid list-none gap-3 p-0 *:min-w-0">
          {CERTS.map((c) => {
            const soon = c.status === "soon";
            const inner = (
              <>
                <span
                  aria-hidden
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-semibold",
                    soon ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground",
                  )}
                >
                  {c.code.split("-")[0].slice(2)}
                  <span className="text-xs">{c.tier === "Professional" ? "P" : "F"}</span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-medium text-foreground">{c.code}</span>
                  <span className="truncate text-muted-foreground">{c.name}</span>
                  {!soon && <span className="text-xs text-muted-foreground tabular-nums sm:hidden">{QUESTIONS[c.code].length} câu</span>}
                </span>
                {soon ? (
                  <Badge variant="outline">Sắp có</Badge>
                ) : (
                  <>
                    <span className="hidden text-xs text-muted-foreground tabular-nums sm:inline">{QUESTIONS[c.code].length} câu</span>
                    <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                  </>
                )}
              </>
            );
            return (
              <li key={c.code}>
                {soon ? (
                  <div className={cn(card, "items-center gap-3 opacity-70")} aria-disabled>
                    {inner}
                  </div>
                ) : (
                  <Link href={`/practice/${certSlug(c.code)}`} className={cn(card, "items-center gap-3 hover:bg-muted/50")}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>Chế độ học</SectionTitle>
        <ul className="m-0 grid list-none gap-3 p-0 *:min-w-0 sm:grid-cols-2 lg:grid-cols-4">
          {MODES.map((m) => (
            <li key={m.name}>
              <Link href={m.href} className={cn(card, "flex-col gap-2 hover:bg-muted/50")}>
                <span className="flex items-center gap-2 text-base font-medium text-foreground">
                  <m.icon className="size-5 text-muted-foreground" aria-hidden />
                  {m.name}
                </span>
                <span className="flex-1 text-muted-foreground">{m.desc}</span>
                <span className="text-xs font-medium text-foreground">
                  {m.href.startsWith("/review") ? <DueLine /> : m.href.startsWith("/flashcards") ? <CardDueLine /> : "CCAO-F"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
