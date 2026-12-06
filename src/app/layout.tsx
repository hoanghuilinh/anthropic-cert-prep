import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { FlashcardNavLink, ReviewNavLink } from "@/components/DueCount.tsx";
import { AccountMenu } from "@/components/AccountMenu.tsx";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider.tsx";
import { TooltipProvider } from "@/components/ui/tooltip.tsx";
import { cn } from "@/lib/utils.ts";
import "./globals.css";
import "./legacy.css";

const inter = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-sans" });

const DESCRIPTION =
  "Trang ôn luyện không chính thức cho các chứng chỉ Claude: câu hỏi tự soạn song ngữ Anh – Việt, giải thích từng đáp án, thi thử, ôn câu sai, bài học và thuật ngữ.";

export const metadata: Metadata = {
  title: { default: "CertPrep · Luyện thi chứng chỉ Claude", template: "%s · CertPrep" },
  description: DESCRIPTION,
  applicationName: "CertPrep",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "CertPrep",
    title: "CertPrep · Luyện thi chứng chỉ Claude",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    // Trùng --background của preset (sáng / tối).
    { media: "(prefers-color-scheme: light)", color: "oklch(1 0 0)" },
    { media: "(prefers-color-scheme: dark)", color: "oklch(0.145 0 0)" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={cn("font-sans", inter.variable)} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TooltipProvider>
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
            <AccountMenu />
          </nav>
        </header>
        <main className="site-main">{children}</main>
        <footer className="site-foot">
          Trang ôn luyện không chính thức, không liên kết với Anthropic. Câu hỏi và bài học do nhóm tự soạn; tiến độ học lưu trên trình duyệt của bạn, đăng nhập để lưu vào tài khoản và học tiếp trên máy khác.
        </footer>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
