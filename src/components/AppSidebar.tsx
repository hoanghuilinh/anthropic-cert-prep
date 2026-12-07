"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronsUpDown } from "kubai-icons-react/line";
import { CERTS, certSlug } from "@/data/certs.ts";
import { NAV, navHref, parsePath, type NavItem } from "@/lib/nav.ts";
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
  useSidebar,
} from "@/components/ui/sidebar.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip.tsx";
import { CertLogo } from "./BrandLogo.tsx";
import { AccountMenu } from "./AccountMenu.tsx";
import { ThemeToggle } from "./ThemeToggle.tsx";
import { useDueCount } from "./DueCount.tsx";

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
                <CertLogo code={current.code} />
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="truncate font-medium">{current.code}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {current.level} · {current.tier}
                  </span>
                </span>
                <ChevronsUpDown trigger="parent" className="ml-auto text-muted-foreground" aria-hidden />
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
                  <CertLogo code={c.code} muted={soon} />
                  <span className="flex min-w-0 flex-1 flex-col leading-tight">
                    <span className="font-medium">{c.code}</span>
                    <span className="truncate text-xs text-muted-foreground">{c.name}</span>
                  </span>
                  {soon ? (
                    <Badge variant="outline">Sắp có</Badge>
                  ) : slug === cert ? (
                    <Check trigger="parent" className="text-foreground" aria-label="Đang chọn" aria-hidden={false} />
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

/**
 * Mục đang mở: nổi lên như một thẻ (nền background, viền mảnh), đủ rõ ở cả sáng và tối mà không dùng chữ amber.
 * Rê chuột lên mục đang mở: vẫn nền trắng, bóng đậm hơn (mục chưa mở thì hover nền xám như cũ). Tối: giữ nền accent.
 */
const activeItem =
  "transition-[width,height,padding,box-shadow] data-active:bg-background data-active:shadow-xs data-active:ring-1 data-active:ring-sidebar-border data-active:hover:bg-background data-active:hover:shadow-md dark:data-active:bg-sidebar-accent dark:data-active:hover:bg-sidebar-accent dark:data-active:hover:shadow-none";

function NavLink({ item, cert, active, due }: { item: NavItem; cert: string; active: boolean; due: number | null }) {
  const { setOpenMobile } = useSidebar();
  const unit = "câu";
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active} tooltip={due ? `${item.label} (${due} ${unit} đến hạn)` : item.label} className={`${activeItem} group-data-[collapsible=icon]:p-1.5!`}>
        <Link href={navHref(item, cert)} aria-current={active ? "page" : undefined} onClick={() => setOpenMobile(false)} className="no-underline" data-kubai-trigger>
          <span className="relative flex">
            <item.icon trigger="parent" className={active ? "size-5! text-cert" : "size-5!"} aria-hidden />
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

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <CertSwitcher section={section} cert={cert} />
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Điều hướng chính" className="contents" data-cert={cert}>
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
                    due={item.due === "review" ? reviewDue : null}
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
    </Sidebar>
  );
}
