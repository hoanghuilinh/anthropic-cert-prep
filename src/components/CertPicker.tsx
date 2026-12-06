"use client";

import type { Cert, CertCode } from "@/lib/types.ts";
import { cn } from "@/lib/utils.ts";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.tsx";

/** Ô chọn chứng chỉ (mã, tên, số câu); chứng chỉ chưa có câu hiện "Sắp có" và không chọn được. */
export function CertPicker({
  certs,
  value,
  onChange,
  counts,
  className,
}: {
  certs: Cert[];
  value: CertCode;
  onChange: (code: CertCode) => void;
  counts?: Partial<Record<CertCode, number>>;
  className?: string;
}) {
  const current = certs.find((c) => c.code === value)!;
  return (
    <Select value={value} onValueChange={(v) => v !== value && onChange(v as CertCode)}>
      <SelectTrigger className={cn("w-full min-w-0 *:data-[slot=select-value]:min-w-0", className)} aria-label="Chọn chứng chỉ">
        <SelectValue>
          <span className="font-medium">{current.code}</span>
          <span className="truncate text-muted-foreground">{current.name}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {certs.map((c) => (
            <SelectItem key={c.code} value={c.code} disabled={c.status === "soon"}>
              <span className="font-medium">{c.code}</span>
              <span className="text-muted-foreground">
                {c.status === "soon" ? "Sắp có" : counts ? `${counts[c.code] ?? 0} câu` : c.name}
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
