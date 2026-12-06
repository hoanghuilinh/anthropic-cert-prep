"use client";

import { useEffect } from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useStoredValue } from "@/lib/storage.ts";

/** Màu thanh địa chỉ trên điện thoại, trùng `--background` của preset (sáng / tối). */
const THEME_COLOR = { light: "oklch(1 0 0)", dark: "oklch(0.145 0 0)" } as const;

/**
 * Sáng / tối theo class `.dark` trên <html>. Mặc định sáng; next-themes nhớ lựa chọn trên máy (localStorage `theme`).
 * Lựa chọn người dùng bấm còn được ghi vào khoá `acp:theme` để đồng bộ qua tài khoản (xem `ThemeToggle`).
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      <ThemeSync />
      {children}
    </NextThemesProvider>
  );
}

/**
 * - Nhận lựa chọn sáng / tối từ máy khác (khoá `theme` đồng bộ qua tài khoản) và áp vào next-themes.
 *   Chưa từng chọn thì không ghi gì, để không đè lựa chọn của máy khác bằng giá trị mặc định.
 * - Màu thanh địa chỉ (`<meta name="theme-color">`) theo giao diện đang dùng, không theo hệ điều hành.
 */
function ThemeSync() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const saved = useStoredValue<"light" | "dark" | null>("theme", null);

  useEffect(() => {
    if (saved && saved !== theme) setTheme(saved);
  }, [saved, theme, setTheme]);

  useEffect(() => {
    const color = THEME_COLOR[resolvedTheme === "dark" ? "dark" : "light"];
    const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
    metas.forEach((m, i) => (i === 0 ? m.removeAttribute("media") : m.remove()));
    let meta = metas[0];
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = color;
  }, [resolvedTheme]);

  return null;
}
