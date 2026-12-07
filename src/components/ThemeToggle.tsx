"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun, type KubaiIconComponent } from "kubai-icons-react/line";
import { useTheme } from "next-themes";
import { writeJSON } from "@/lib/storage.ts";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar.tsx";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group.tsx";

const OPTIONS: { value: string; label: string; hint: string; icon: KubaiIconComponent }[] = [
  { value: "light", label: "Sáng", hint: "Giao diện sáng", icon: Sun },
  { value: "dark", label: "Tối", hint: "Giao diện tối", icon: Moon },
];

const noop = () => () => {};
/** `theme` của next-themes chỉ biết sau khi hydrate; trước đó không đánh dấu mục nào để HTML server và client khớp. */
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

/**
 * Giao diện sáng / tối (mặc định sáng, next-themes nhớ lựa chọn gần nhất), ở chân thanh bên: dải chọn kiểu tab (nền muted, mục đang chọn là
 * viên trắng nổi lên). Thanh bên thu gọn thì thay bằng một nút icon bấm để đổi sáng / tối.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  // Ghi cả khoá `theme` của app để lựa chọn đồng bộ qua tài khoản (ThemeSync áp ở máy khác).
  const choose = (v: string) => {
    setTheme(v);
    writeJSON("theme", v);
  };
  return (
    <SidebarMenuItem>
      <ToggleGroup
        type="single"
        spacing={0.5}
        aria-label="Giao diện"
        value={mounted ? (theme === "dark" ? "dark" : "light") : ""}
        onValueChange={(v) => v && choose(v)}
        className="w-full rounded-2xl bg-muted p-0.5 group-data-[collapsible=icon]:hidden"
      >
        {OPTIONS.map(({ value, label, hint, icon: Icon }) => (
          <ToggleGroupItem
            key={value}
            value={value}
            title={hint}
            className="h-7 grow basis-0 gap-1.5 rounded-2xl px-2 text-xs font-medium hover:bg-transparent hover:text-foreground aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm data-[state=on]:bg-background aria-[checked=false]:hover:bg-transparent dark:aria-checked:bg-input/50 dark:data-[state=on]:bg-input/50"
          >
            <Icon trigger="parent" data-icon="inline-start" aria-hidden />
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {/* Thu gọn: không đủ chỗ cho dải chọn. */}
      <SidebarMenuButton
        tooltip="Sáng / tối"
        aria-label="Đổi giao diện sáng / tối"
        onClick={() => choose(theme === "dark" ? "light" : "dark")}
        className="hidden group-data-[collapsible=icon]:flex"
      >
        <Moon trigger="parent" className="dark:hidden" aria-hidden />
        <Sun trigger="parent" className="hidden dark:block" aria-hidden />
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
