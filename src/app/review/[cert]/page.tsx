import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon.tsx";
import { notFound } from "next/navigation";
import { Review } from "@/components/Review.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { QUESTION_META } from "@/data/questions/index.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Ôn câu sai ${cert.code}` : "Ôn câu sai" };
}

export default async function ReviewPage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon") {
    return <ComingSoon code={cert.code} text="Hiện bạn có thể ôn câu sai của CCAO-F." href="/review/ccao-f" />;
  }
  return <Review cert={cert} questions={QUESTION_META[cert.code]} />;
}
