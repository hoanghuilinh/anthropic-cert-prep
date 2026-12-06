import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/ComingSoon.tsx";
import { ExamInfoPage } from "@/components/ExamInfoPage.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { EXAM_INFO } from "@/data/examInfo.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Về kỳ thi ${cert.code}` : "Về kỳ thi" };
}

export default async function ExamInfoRoute({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  const info = EXAM_INFO[cert.code];
  if (cert.status === "soon" || !info) {
    return <ComingSoon code={cert.code} text="Hiện có thông tin kỳ thi của CCAO-F." href="/exam-info/ccao-f" />;
  }
  return <ExamInfoPage cert={cert} info={info} />;
}
