"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ExternalLink, Layers, Search } from "lucide-react";
import { GLOSSARY } from "@/data/glossary.ts";
import { SORTED_TERMS } from "@/lib/terms.ts";
import type { Cert } from "@/lib/types.ts";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.tsx";
import { PageHeader } from "./PageHeader.tsx";

/** Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu. */
const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");

export function Glossary({ cert }: { cert: Cert }) {
  const slug = cert.code.toLowerCase();
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState("");

  const terms = useMemo(() => {
    const q = fold(query.trim());
    return SORTED_TERMS.filter(
      (t) => (!domain || t.domain === domain) && (!q || fold([t.term, ...(t.aliases ?? []), t.vi, t.example.en, t.example.vi].join(" ")).includes(q)),
    );
  }, [query, domain]);

  const domainName = (id: string) => cert.domains.find((d) => d.id === id)?.name.vi ?? id;

  const link = "text-foreground underline underline-offset-4";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Thuật ngữ ${cert.code}`}
        description={`${GLOSSARY.length} thuật ngữ. Giữ nguyên tên tiếng Anh như trong đề; định nghĩa tiếng Việt ngắn gọn, dễ hiểu.`}
        when="tra cứu khi gặp thuật ngữ lạ trong câu hỏi hoặc bài học."
      >
        <Button variant="outline" asChild>
          <Link href={`/flashcards/${slug}`}>
            <Layers data-icon="inline-start" aria-hidden />
            Học bằng flashcard
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-2 *:min-w-0 sm:grid-cols-2">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            type="search"
            placeholder="Tìm thuật ngữ (không cần gõ dấu)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Tìm thuật ngữ"
            className="pl-9"
          />
        </div>
        <Select value={domain || "all"} onValueChange={(v) => setDomain(v === "all" ? "" : v)}>
          <SelectTrigger className="w-full min-w-0" aria-label="Lọc theo domain">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="all">Tất cả domain ({GLOSSARY.length})</SelectItem>
              {cert.domains.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name.vi} ({GLOSSARY.filter((t) => t.domain === d.id).length})
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {terms.length === 0 && <p className="m-0 text-sm text-muted-foreground">Không tìm thấy thuật ngữ phù hợp.</p>}
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {terms.map((t) => {
          return (
            <li key={t.id} id={t.id} className="group scroll-mt-20">
              <Card size="sm" className="group-target:ring-2 group-target:ring-primary/40">
                <CardContent className="flex flex-col gap-3 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-base font-semibold" lang="en">
                      {t.term}
                    </strong>
                    <Badge variant="secondary">{domainName(t.domain)}</Badge>
                  </div>
                  <p className="m-0 text-sm sm:text-base">{t.vi}</p>
                  <p className="m-0 flex flex-col gap-1 rounded-xl bg-muted/50 px-3 py-2">
                    <span lang="en">{t.example.en}</span>
                    <span className="text-muted-foreground">{t.example.vi}</span>
                  </p>
                  {t.sources && t.sources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      {t.sources.map((s) => (
                        <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 ${link}`}>
                          {s.title}
                          <ExternalLink className="size-3 shrink-0" aria-hidden />
                        </a>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
