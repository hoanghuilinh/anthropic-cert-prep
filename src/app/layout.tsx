import type { Metadata, Viewport } from "next";
import { SiteHeader, SiteMain } from "@/components/SiteHeader.tsx";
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
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <TooltipProvider>
            <SiteHeader />
            <SiteMain>{children}</SiteMain>
            <footer className="border-t">
              <p className="mx-auto w-full max-w-5xl px-4 py-6 text-xs leading-relaxed text-muted-foreground sm:px-6">
                Trang ôn luyện không chính thức, không liên kết với Anthropic. Câu hỏi và bài học do nhóm tự soạn; tiến độ học
                lưu trên trình duyệt của bạn, đăng nhập để lưu vào tài khoản và học tiếp trên máy khác.
              </p>
            </footer>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
