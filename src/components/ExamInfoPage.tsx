import Link from "next/link";
import { ChevronRight, ExternalLink } from "kubai-icons-react/line";
import { PageHeader, SectionTitle } from "@/components/PageHeader.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { certSlug } from "@/data/certs.ts";
import type { ExamInfo } from "@/data/examInfo.ts";
import type { Cert } from "@/lib/types.ts";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-disc flex-col gap-1 pl-5 text-sm leading-7 sm:text-base">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-foreground underline underline-offset-4"
    >
      {children}
      <ExternalLink trigger="parent" className="size-3" aria-hidden />
    </a>
  );
}

/** Trang "Về kỳ thi": thông tin chính thức từ exam guide (src/data/examInfo.ts), domain và kỹ năng từ certs.ts. */
export function ExamInfoPage({ cert, info }: { cert: Cert; info: ExamInfo }) {
  const slug = certSlug(cert.code);
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Về kỳ thi ${cert.code}`}
        description={`Thông tin chính thức theo exam guide v${info.guide.version} của Anthropic, hiệu lực từ ${info.guide.effective}.`}
        when="trước khi bắt đầu lộ trình, và đọc lại trước khi đăng ký thi."
      />

      <Card>
        <CardHeader>
          <CardTitle>Định dạng đề</CardTitle>
          <CardDescription>
            Nguồn: <SourceLink href={info.guide.url}>Exam guide v{info.guide.version} (PDF)</SourceLink>, kiểm tra lần
            cuối {info.guide.checked}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="m-0 grid gap-x-6 gap-y-3 sm:grid-cols-[10rem_1fr]">
            {info.facts.map((f) => (
              <div key={f.label} className="contents">
                <dt className="text-xs text-muted-foreground sm:text-sm">{f.label}</dt>
                <dd className="m-0 text-sm sm:text-base">{f.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-3">
        <SectionTitle>Cách chấm điểm</SectionTitle>
        <Bullets items={info.scoring} />
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>Câu hỏi đo gì</SectionTitle>
        <Bullets items={info.itemStyle} />
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>6 domain và kỹ năng</SectionTitle>
        <p className="m-0 text-sm text-muted-foreground">
          Tỷ lệ là phần câu tính điểm lấy từ mỗi domain (xấp xỉ). Tên domain và kỹ năng giữ tiếng Anh như trong exam
          guide, kèm diễn giải tiếng Việt.
        </p>
        <div className="flex flex-col gap-4">
          {cert.domains.map((d, i) => (
            <Card key={d.id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-col gap-1">
                    <CardTitle>
                      <span className="tabular-nums">{i + 1}. </span>
                      <span lang="en">{d.name.en}</span>
                    </CardTitle>
                    <CardDescription>{d.name.vi}</CardDescription>
                  </div>
                  {d.weight !== undefined && (
                    <Badge variant="outline" className="tabular-nums">
                      {d.weight}%
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <ul className="m-0 flex list-none flex-col divide-y rounded-2xl border p-0">
                  {d.skills?.map((s) => (
                    <li key={s.en} className="flex flex-col gap-1 px-4 py-3">
                      <span className="text-sm font-medium sm:text-base">
                        <span lang="en">{s.en}</span>
                        <span className="text-muted-foreground"> · {s.vi}</span>
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">{s.desc}</span>
                    </li>
                  ))}
                </ul>
                <div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/practice/${slug}?domain=${d.id}`}>
                      Luyện domain này
                      <ChevronRight trigger="parent" data-icon="inline-end" aria-hidden />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>Đăng ký thi</SectionTitle>
        <ol className="m-0 flex list-decimal flex-col gap-1 pl-5 text-sm leading-7 sm:text-base">
          {info.registration.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>Quy định</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {info.policies.map((p) => (
            <Card key={p.title} size="sm">
              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="m-0 flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed">
                  {p.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {info.previous && (
        <section className="flex flex-col gap-3">
          <SectionTitle>
            Thay đổi so với bản {info.previous.version} ({info.previous.effective})
          </SectionTitle>
          <Bullets items={info.previous.changes} />
          <p className="m-0 text-xs text-muted-foreground">
            <SourceLink href={info.previous.url}>Exam guide v{info.previous.version} (PDF)</SourceLink>
          </p>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <SectionTitle>App mô phỏng kỳ thi tới đâu</SectionTitle>
        <Bullets items={info.simulation} />
      </section>
    </div>
  );
}
