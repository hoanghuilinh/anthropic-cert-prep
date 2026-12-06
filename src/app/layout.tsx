import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/AppShell.tsx";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider.tsx";
import { TooltipProvider } from "@/components/ui/tooltip.tsx";
import { cn } from "@/lib/utils.ts";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-sans" });

const DESCRIPTION =
  "Trang ôn luyện các chứng chỉ Claude: câu hỏi tự soạn song ngữ Anh – Việt, giải thích từng đáp án, thi thử, ôn câu sai, bài học và thuật ngữ.";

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
  // Mặc định sáng (trùng --background); sau khi tải, ThemeSync đổi theo giao diện người dùng chọn.
  themeColor: "oklch(1 0 0)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={cn("font-sans", inter.variable)} suppressHydrationWarning>
      <body className="min-h-dvh">
        <ThemeProvider>
          <TooltipProvider>
            <AppShell>{children}</AppShell>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
