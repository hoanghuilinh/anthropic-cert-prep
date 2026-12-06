import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon.tsx";
import { notFound } from "next/navigation";
import { Stats } from "@/components/Stats.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { QUESTION_META } from "@/data/questions/index.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Thống kê ${cert.code}` : "Thống kê" };
}

export default async function StatsPage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon") {
    return <ComingSoon code={cert.code} text="Hiện bạn có thể xem thống kê của CCAO-F." href="/stats/ccao-f" />;
  }
  return <Stats cert={cert} questions={QUESTION_META[cert.code]} />;
}
