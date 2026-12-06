"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronsUpDown } from "lucide-react";
import { CERTS, certSlug } from "@/data/certs.ts";
import { NAV, certMonogram, navHref, parsePath, type NavItem } from "@/lib/nav.ts";
import { cn } from "@/lib/utils.ts";
import { Badge } from "@/components/ui/badge.tsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.tsx";
import { AccountMenu } from "./AccountMenu.tsx";
import { ThemeToggle } from "./ThemeToggle.tsx";
import { useCardDueCount, useDueCount } from "./DueCount.tsx";

/** Ô vuông chữ viết tắt của chứng chỉ (AOF, DVP...). */
function Monogram({ code, muted }: { code: string; muted?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-xl border text-xs font-semibold tabular-nums",
        muted ? "bg-muted text-muted-foreground" : "bg-background text-foreground",
      )}
    >
      {certMonogram(code)}
    </span>
  );
}

/** Logo và tên trang, dẫn về Trang chủ. */
function Brand() {
  const { setOpenMobile } = useSidebar();
  return (
    <SidebarMenuItem>
      <SidebarMenuButton size="lg" tooltip="CertPrep, Trang chủ" asChild>
        <Link href="/" onClick={() => setOpenMobile(false)} className="no-underline">
          <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Check className="size-5" strokeWidth={3} />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-semibold tracking-tight">CertPrep</span>
            <span className="truncate text-xs text-muted-foreground">Luyện thi chứng chỉ Claude</span>
          </span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

/**
 * Chọn chứng chỉ. Đổi chứng chỉ thì ở lại cùng mục (Luyện tập của CCAO-F sang Luyện tập của chứng chỉ mới).
 * Chứng chỉ chưa có nội dung hiện "Sắp có" và không chọn được.
 */
function CertSwitcher({ section, cert }: { section: string; cert: string }) {
  const router = useRouter();
  const { isMobile, state, setOpenMobile } = useSidebar();
  const current = CERTS.find((c) => certSlug(c.code) === cert)!;
  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton size="lg" aria-label={`Chứng chỉ: ${current.code}. Đổi chứng chỉ`} className="data-open:bg-sidebar-accent">
                <Monogram code={current.code} />
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="truncate font-medium">{current.code}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {current.level} · {current.tier}
                  </span>
                </span>
                <ChevronsUpDown className="ml-auto text-muted-foreground" aria-hidden />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent side="right" hidden={state !== "collapsed" || isMobile}>
            {current.code}
          </TooltipContent>
        </Tooltip>
        <DropdownMenuContent side={isMobile ? "bottom" : "right"} align="start" className="w-96 max-w-[calc(100vw-2rem)]">
          <DropdownMenuLabel className="text-xs text-muted-foreground">Chứng chỉ</DropdownMenuLabel>
          <DropdownMenuGroup>
            {CERTS.map((c) => {
              const soon = c.status === "soon";
              const slug = certSlug(c.code);
              return (
                <DropdownMenuItem
                  key={c.code}
                  disabled={soon}
                  onSelect={() => {
                    if (slug === cert) return;
                    setOpenMobile(false);
                    router.push(navHref({ section }, slug));
                  }}
                  className="gap-3"
                >
                  <Monogram code={c.code} muted={soon} />
                  <span className="flex min-w-0 flex-1 flex-col leading-tight">
                    <span className="font-medium">{c.code}</span>
                    <span className="truncate text-xs text-muted-foreground">{c.name}</span>
                  </span>
                  {soon ? (
                    <Badge variant="outline">Sắp có</Badge>
                  ) : slug === cert ? (
                    <Check className="text-foreground" aria-label="Đang chọn" />
                  ) : null}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
}

/** Mục đang mở: nổi lên như một thẻ (nền background, viền mảnh), đủ rõ ở cả sáng và tối mà không dùng chữ amber. */
const activeItem =
  "data-active:bg-background data-active:shadow-xs data-active:ring-1 data-active:ring-sidebar-border dark:data-active:bg-sidebar-accent";

function NavLink({ item, cert, active, due }: { item: NavItem; cert: string; active: boolean; due: number | null }) {
  const { setOpenMobile } = useSidebar();
  const unit = item.due === "cards" ? "thẻ" : "câu";
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active} tooltip={due ? `${item.label} (${due} ${unit} đến hạn)` : item.label} className={activeItem}>
        <Link href={navHref(item, cert)} aria-current={active ? "page" : undefined} onClick={() => setOpenMobile(false)} className="no-underline">
          <span className="relative flex">
            <item.icon aria-hidden />
            {/* Thanh bên thu gọn: huy hiệu số bị ẩn, thay bằng chấm nhỏ trên icon. */}
            {!!due && (
              <span aria-hidden className="absolute -top-1 -right-1 hidden size-2 rounded-full bg-primary group-data-[collapsible=icon]:block" />
            )}
          </span>
          <span>{item.label}</span>
        </Link>
      </SidebarMenuButton>
      {!!due && (
        <SidebarMenuBadge className="bg-primary text-primary-foreground peer-hover/menu-button:text-primary-foreground peer-data-active/menu-button:text-primary-foreground">
          <span aria-hidden>{due}</span>
          <span className="sr-only">
            {due} {unit} đến hạn
          </span>
        </SidebarMenuBadge>
      )}
    </SidebarMenuItem>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const { section, cert } = parsePath(pathname);
  const reviewDue = useDueCount(cert);
  const cardDue = useCardDueCount(cert);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <Brand />
          <CertSwitcher section={section} cert={cert} />
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Điều hướng chính" className="contents">
          {NAV.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => (
                  <NavLink
                    key={item.section}
                    item={item}
                    cert={cert}
                    active={item.section === section}
                    due={item.due === "review" ? reviewDue : item.due === "cards" ? cardDue : null}
                  />
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <ThemeToggle />
          <AccountMenu />
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
