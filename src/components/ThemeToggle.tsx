"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar.tsx";

/**
 * Chuyển sáng / tối, đặt ở chân thanh bên. Icon và chữ đổi theo class `.dark` (không theo state)
 * nên không lệch khi hydrate.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <SidebarMenuItem>
      <SidebarMenuButton tooltip="Sáng / tối" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
        <Moon className="dark:hidden" aria-hidden />
        <Sun className="hidden dark:block" aria-hidden />
        <span className="dark:hidden">Giao diện tối</span>
        <span className="hidden dark:inline">Giao diện sáng</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
