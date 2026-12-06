"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Sáng / tối theo class `.dark` trên <html>, mặc định theo hệ điều hành. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
