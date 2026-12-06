import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon.tsx";
import { notFound } from "next/navigation";
import { Roadmap } from "@/components/Roadmap.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { QUESTION_META } from "@/data/questions/index.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Lộ trình ôn ${cert.code}` : "Lộ trình" };
}

export default async function RoadmapPage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon") {
    return <ComingSoon code={cert.code} text="Hiện bạn có thể xem lộ trình ôn CCAO-F." href="/roadmap/ccao-f" />;
  }
  return <Roadmap cert={cert} questions={QUESTION_META[cert.code]} />;
}
