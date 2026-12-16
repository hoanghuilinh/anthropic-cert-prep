import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon.tsx";
import { notFound } from "next/navigation";
import { Glossary } from "@/components/Glossary.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { hasGlossary } from "@/data/glossary.ts";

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
    return <ComingSoon code={cert.code} text="Hiện có bảng thuật ngữ của CCAO-F." href="/glossary/ccao-f" />;
  }
  // Chứng chỉ đã mở nhưng chưa có thuật ngữ (bảng thuật ngữ hiện chỉ có của CCAO-F).
  if (!hasGlossary(cert.code)) {
    return <ComingSoon code={cert.code} text={`Chưa có bảng thuật ngữ cho ${cert.code}. Hiện có bảng thuật ngữ của CCAO-F.`} href="/glossary/ccao-f" />;
  }

  return <Glossary cert={cert} />;
}
