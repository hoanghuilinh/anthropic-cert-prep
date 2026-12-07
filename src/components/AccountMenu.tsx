"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ChevronsUpDown, LogIn, LogOut, Sync } from "kubai-icons-react/line";
import { cn } from "@/lib/utils.ts";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.tsx";
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar.tsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";
import {
  SYNC_ENABLED,
  getSyncState,
  signInWithGoogle,
  signOut,
  startSync,
  subscribeSync,
  syncNow,
  type SyncState,
} from "@/lib/sync.ts";

const SERVER_STATE: SyncState = { phase: "loading" };
/** Khối tài khoản: thẻ trắng có viền mảnh (sáng), nền accent (tối), dễ đọc hơn nền xám của thanh bên; rê chuột hoặc mở menu thì bóng đậm hơn như mục nav đang mở. Thu gọn thì bỏ viền. */
const accountCard =
  "bg-background shadow-xs ring-1 ring-sidebar-border transition-[width,height,padding,box-shadow] hover:bg-background hover:shadow-md data-open:bg-background data-open:shadow-md data-open:hover:bg-background group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:shadow-none group-data-[collapsible=icon]:ring-0 dark:bg-sidebar-accent dark:hover:bg-sidebar-accent dark:hover:shadow-none dark:data-open:bg-sidebar-accent dark:data-open:hover:bg-sidebar-accent dark:data-open:shadow-none";
const fmtTime = (t: number) => new Date(t).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

/**
 * Tài khoản ở chân thanh bên. Chưa đăng nhập: "Đăng nhập" bằng Google.
 * Đã đăng nhập: chữ cái đầu, tên và email; tiến độ tự lưu vào tài khoản, không cần thao tác.
 */
export function AccountMenu() {
  const s = useSyncExternalStore(subscribeSync, getSyncState, () => SERVER_STATE);
  const { isMobile, state } = useSidebar();

  useEffect(() => {
    startSync();
  }, []);

  if (!SYNC_ENABLED) return null;
  const signedIn = !!s.email && s.phase !== "signed-out" && s.phase !== "loading";
  const label = s.name || s.email?.split("@")[0] || "";

  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <Tooltip>
        <TooltipTrigger asChild>
        <DropdownMenuTrigger asChild>
          {signedIn ? (
            <SidebarMenuButton size="lg" aria-label={`Tài khoản ${s.email}`} className={accountCard}>
              <span
                aria-hidden
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-sm font-semibold text-foreground dark:bg-background",
                  s.phase === "error" && "bg-destructive/10 text-destructive",
                )}
              >
                {(label[0] ?? "?").toUpperCase()}
              </span>
              <span className="flex min-w-0 flex-1 flex-col leading-tight">
                <span className="truncate font-medium">{label}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {s.phase === "error" ? "Chưa lưu được tiến độ" : s.phase === "syncing" ? "Đang lưu tiến độ…" : s.email}
                </span>
              </span>
              <ChevronsUpDown trigger="parent" className="ml-auto text-muted-foreground" aria-hidden />
            </SidebarMenuButton>
          ) : (
            <SidebarMenuButton disabled={s.phase === "loading"}>
              <LogIn trigger="parent" aria-hidden />
              <span>Đăng nhập</span>
            </SidebarMenuButton>
          )}
        </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent side="right" hidden={state !== "collapsed" || isMobile}>
          {signedIn ? s.email : "Đăng nhập"}
        </TooltipContent>
        </Tooltip>
        <DropdownMenuContent side={isMobile ? "top" : "right"} align="end" className="w-72">
          {signedIn ? <SignedIn s={s} /> : <SignIn />}
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
}

function SignedIn({ s }: { s: SyncState }) {
  return (
    <>
      <DropdownMenuLabel className="flex flex-col gap-0.5">
        {s.name && <span className="text-sm font-medium text-foreground">{s.name}</span>}
        <span className="text-xs font-normal text-muted-foreground">{s.email}</span>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      {s.phase === "error" ? (
        <>
          <p className="px-2 py-1.5 text-xs text-destructive">Chưa lưu được tiến độ vào tài khoản: {s.error}</p>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              void syncNow();
            }}
          >
            <Sync trigger="parent" aria-hidden />
            Thử lại
          </DropdownMenuItem>
        </>
      ) : (
        <p className="px-2 py-1.5 text-xs text-muted-foreground">
          {s.phase === "syncing"
            ? "Đang lưu tiến độ…"
            : `Tiến độ tự lưu vào tài khoản, dùng được trên mọi máy.${s.lastSync ? ` Lưu lần cuối lúc ${fmtTime(s.lastSync)}.` : ""}`}
        </p>
      )}
      <DropdownMenuSeparator />
      <DropdownMenuItem onSelect={() => void signOut()}>
        <LogOut trigger="parent" aria-hidden />
        Đăng xuất
      </DropdownMenuItem>
    </>
  );
}

function SignIn() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <>
      <DropdownMenuLabel className="flex flex-col gap-1">
        <span className="text-sm font-medium text-foreground">Đăng nhập để lưu tiến độ</span>
        <span className="text-xs font-normal text-muted-foreground">
          Tiến độ được lưu vào tài khoản và dùng được trên mọi máy. Không đăng nhập vẫn học bình thường, tiến độ chỉ lưu
          trên máy này.
        </span>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        disabled={busy}
        onSelect={async (e) => {
          // Giữ menu mở để thấy trạng thái và lỗi (nếu có).
          e.preventDefault();
          setBusy(true);
          setError(null);
          const err = await signInWithGoogle();
          // Thành công thì trình duyệt chuyển sang trang Google; chỉ quay lại đây khi có lỗi.
          if (err) {
            setBusy(false);
            setError(err);
          }
        }}
      >
        <LogIn trigger="parent" aria-hidden />
        {busy ? "Đang chuyển sang Google…" : "Tiếp tục với Google"}
      </DropdownMenuItem>
      {error && <p className="px-2 py-1.5 text-xs text-destructive">{error}</p>}
    </>
  );
}
