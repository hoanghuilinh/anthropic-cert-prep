import type { Metadata, Viewport } from "next";
import Link from "next/link";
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
        </header>
        <main className="site-main">{children}</main>
      </body>
    </html>
  );
}
