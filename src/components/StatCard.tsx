import { cn } from "@/lib/utils.ts";
import { Card, CardContent, CardDescription } from "@/components/ui/card.tsx";

/** Ô số liệu: nhãn, số lớn, chú thích (docs/ui-rules.md, mục Biểu đồ). */
export function StatCard({
  label,
  value,
  caption,
  className,
  valueClassName,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  caption?: React.ReactNode;
  className?: string;
  valueClassName?: string;
}) {
  return (
    <Card size="sm" className={className}>
      <CardContent className="flex flex-col gap-1">
        <CardDescription>{label}</CardDescription>
        <span className={cn("text-2xl font-semibold tabular-nums", valueClassName)}>{value}</span>
        {caption && <span className="text-xs text-muted-foreground">{caption}</span>}
      </CardContent>
    </Card>
  );
}
