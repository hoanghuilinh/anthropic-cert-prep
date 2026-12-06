import { cn } from "@/lib/utils.ts";

/** Khối mở đầu mỗi trang: tiêu đề (h1) và mô tả ngắn, theo thang chữ trong docs/ui-rules.md. */
export function PageHeader({
  title,
  description,
  when,
  children,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Một dòng "Khi nào dùng" trang này, giúp người mới biết trang nằm ở đâu trong lộ trình. */
  when?: string;
  /** Nội dung phụ đặt bên phải tiêu đề (nút, badge). */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-3", className)}>
      <div className="flex min-w-0 flex-1 basis-64 flex-col gap-1">
        <h1 className="m-0 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h1>
        {description && <p className="m-0 text-sm text-muted-foreground">{description}</p>}
        {when && (
          <p className="m-0 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Khi nào dùng: </span>
            {when}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

/** Tiêu đề mục (h2) theo thang chữ. */
export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn("m-0 text-lg font-semibold", className)}>{children}</h2>;
}
