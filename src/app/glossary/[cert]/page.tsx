import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Glossary } from "@/components/Glossary.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { GLOSSARY, termsInText } from "@/data/glossary.ts";
import { QUESTIONS } from "@/data/questions/index.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Thuật ngữ ${cert.code}` : "Thuật ngữ" };
}

export default async function GlossaryPage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon") {
    return (
      <div className="placeholder">
        <h1>{cert.code}: Sắp có</h1>
        <p>
          Hiện có bảng thuật ngữ của <Link href="/glossary/ccao-f">CCAO-F</Link>.
        </p>
      </div>
    );
  }

  // Thuật ngữ → các câu hỏi có dùng (tính lúc build).
  const usage: Record<string, string[]> = Object.fromEntries(GLOSSARY.map((t) => [t.id, [] as string[]]));
  for (const q of QUESTIONS[cert.code]) {
    const text = [q.stem.en, ...(q.steps ?? []).map((s) => s.en), ...q.options.map((o) => o.en)].join("\n");
    for (const id of termsInText(text)) usage[id].push(q.id);
  }
  return <Glossary cert={cert} usage={usage} />;
}
