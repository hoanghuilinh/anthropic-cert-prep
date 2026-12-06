"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Sáng / tối theo class `.dark` trên <html>. Mặc định sáng; lựa chọn gần nhất được nhớ (localStorage `theme`, next-themes tự lưu). */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
