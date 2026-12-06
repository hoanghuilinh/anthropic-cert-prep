"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet.tsx";
import { AccountMenu } from "./AccountMenu.tsx";
import { ThemeToggle } from "./ThemeToggle.tsx";
import { useCardDueCount, useDueCount } from "./DueCount.tsx";

interface NavItem {
  href: string;
  /** Phần đầu đường dẫn để biết mục đang mở (không phụ thuộc chứng chỉ). */
  base: string;
  label: string;
  due?: "review" | "cards";
}

const NAV: NavItem[] = [
  { href: "/practice/ccao-f", base: "/practice", label: "Luyện tập" },
  { href: "/exam/ccao-f", base: "/exam", label: "Thi thử" },
  { href: "/review/ccao-f", base: "/review", label: "Ôn câu sai", due: "review" },
  { href: "/flashcards/ccao-f", base: "/flashcards", label: "Flashcard", due: "cards" },
  { href: "/lessons/ccao-f", base: "/lessons", label: "Bài học" },
  { href: "/glossary/ccao-f", base: "/glossary", label: "Thuật ngữ" },
  { href: "/stats/ccao-f", base: "/stats", label: "Thống kê" },
];

function DueBadge({ count, unit }: { count: number | null; unit: string }) {
  if (!count) return null;
  return (
    <Badge className="min-w-5 px-1.5 tabular-nums" aria-label={`${count} ${unit} đến hạn`}>
      {count}
    </Badge>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const reviewDue = useDueCount();
  const cardDue = useCardDueCount();
  const isActive = (item: NavItem) => pathname === item.base || pathname.startsWith(item.base + "/");
  const badge = (item: NavItem) =>
    item.due === "review" ? (
      <DueBadge count={reviewDue} unit="câu" />
    ) : item.due === "cards" ? (
      <DueBadge count={cardDue} unit="thẻ" />
    ) : null;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-md font-semibold tracking-tight text-foreground no-underline outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          CertPrep
        </Link>
        <span className="hidden text-xs text-muted-foreground xl:inline">Luyện thi chứng chỉ Claude</span>

        <nav aria-label="Chế độ học" className="ml-auto hidden h-14 items-stretch lg:flex">
          {NAV.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-3 text-sm no-underline outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:ring-inset",
                  active
                    ? "font-medium text-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                {badge(item)}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <ThemeToggle />
          <AccountMenu />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Mở menu">
                <Menu aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>CertPrep</SheetTitle>
                <SheetDescription>Luyện thi chứng chỉ Claude</SheetDescription>
              </SheetHeader>
              <nav aria-label="Chế độ học" className="flex flex-col gap-1 px-4">
                {NAV.map((item) => {
                  const active = isActive(item);
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative flex h-10 items-center justify-between gap-2 rounded-xl px-3 text-sm no-underline outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/30",
                          active
                            ? "bg-muted font-medium text-foreground before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-primary"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                        )}
                      >
                        {item.label}
                        {badge(item)}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

/** Các trang đã làm lại theo docs/ui-rules.md. */
const MIGRATED = ["/practice"];

/** Vùng nội dung chính: trang học hẹp để dễ đọc, Trang chủ và Thống kê rộng hơn. */
export function SiteMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wide = pathname === "/" || pathname.startsWith("/stats");
  // Trang chưa chuyển sang shadcn còn dùng CSS cũ (legacy.css), xoá dần khi chuyển xong.
  const legacy = !MIGRATED.some((base) => pathname.startsWith(base));
  return (
    <main
      className={cn(
        "mx-auto w-full flex-1 px-4 py-6 sm:px-6 sm:py-8",
        wide ? "max-w-5xl" : "max-w-3xl",
        legacy && "legacy-ui",
      )}
    >
      {children}
    </main>
  );
}
