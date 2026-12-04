import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { FlashcardNavLink, ReviewNavLink } from "@/components/DueCount.tsx";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Luyện thi chứng chỉ Claude", template: "%s · Luyện thi chứng chỉ Claude" },
  description: "Ôn luyện các chứng chỉ Claude của Anthropic với câu hỏi song ngữ Anh – Việt và giải thích chi tiết.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <header className="site-head">
          <Link href="/" className="brand">
            Cert<span>Prep</span>
          </Link>
          <span className="site-sub">Luyện thi chứng chỉ Claude</span>
          <nav className="site-nav" aria-label="Chế độ học">
            <Link href="/practice/ccao-f" className="nav-link">
              Luyện tập
            </Link>
            <Link href="/exam/ccao-f" className="nav-link">
              Thi thử
            </Link>
            <ReviewNavLink />
            <FlashcardNavLink />
            <Link href="/lessons/ccao-f" className="nav-link">
              Bài học
            </Link>
            <Link href="/glossary/ccao-f" className="nav-link">
              Thuật ngữ
            </Link>
            <Link href="/stats/ccao-f" className="nav-link">
              Thống kê
            </Link>
          </nav>
        </header>
        <main className="site-main">{children}</main>
      </body>
    </html>
  );
}
