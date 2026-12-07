import { type KubaiIconComponent, Book, BookOpen, ChartBar, FileText, Home, Layers, ListChecks, RotateCcw, Route, Timer } from "kubai-icons-react";
import { CERTS, certSlug } from "@/data/certs.ts";

/** Một mục điều hướng. `section` là phần đầu đường dẫn (`/practice/<cert>`); trang chủ để rỗng. */
export interface NavItem {
  section: string;
  label: string;
  icon: KubaiIconComponent;
  /** Huy hiệu số câu Ôn câu sai đến hạn. */
  due?: "review";
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

/**
 * Điều hướng chính, chia nhóm theo việc người học đang làm. Thêm tính năng mới: thêm một mục vào nhóm hợp lý
 * (và một dòng trong bảng icon của docs/ui-rules.md).
 */
export const NAV: NavGroup[] = [
  {
    label: "Tổng quan",
    items: [
      { section: "", label: "Trang chủ", icon: Home },
      { section: "exam-info", label: "Về kỳ thi", icon: FileText },
      { section: "roadmap", label: "Lộ trình", icon: Route },
      { section: "stats", label: "Thống kê", icon: ChartBar },
    ],
  },
  {
    label: "Luyện thi",
    items: [
      { section: "practice", label: "Luyện tập", icon: ListChecks },
      { section: "exam", label: "Thi thử", icon: Timer },
      { section: "review", label: "Ôn câu sai", icon: RotateCcw, due: "review" },
    ],
  },
  {
    label: "Học",
    items: [
      { section: "lessons", label: "Bài học", icon: BookOpen },
      { section: "flashcards", label: "Flashcard", icon: Layers },
      { section: "glossary", label: "Thuật ngữ", icon: Book },
    ],
  },
];

const SECTIONS = new Set(NAV.flatMap((g) => g.items.map((i) => i.section)).filter(Boolean));
export const DEFAULT_CERT = certSlug(CERTS.find((c) => c.status === "active")!.code);

/** Mục và chứng chỉ (slug, chữ thường) của một đường dẫn. Trang không thuộc chứng chỉ nào dùng chứng chỉ mặc định. */
export function parsePath(pathname: string): { section: string; cert: string } {
  const [first = "", second] = pathname.split("/").filter(Boolean);
  if (SECTIONS.has(first)) {
    const cert = CERTS.find((c) => certSlug(c.code) === second);
    return { section: first, cert: cert ? certSlug(cert.code) : DEFAULT_CERT };
  }
  return { section: "", cert: DEFAULT_CERT };
}

export function navHref(item: Pick<NavItem, "section">, cert: string): string {
  return item.section ? `/${item.section}/${cert}` : "/";
}

export function navLabel(section: string): string {
  return NAV.flatMap((g) => g.items).find((i) => i.section === section)?.label ?? "Trang chủ";
}
