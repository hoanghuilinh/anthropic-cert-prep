import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Exam } from "@/components/Exam.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { QUESTION_META } from "@/data/questions/index.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Thi thử ${cert.code}` : "Thi thử" };
}

export default async function ExamPage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon" || QUESTION_META[cert.code].length === 0) {
    return (
      <div className="placeholder">
        <h1>{cert.code}: Sắp có</h1>
        <p>
          Chưa có đề thi thử cho {cert.name}. Hiện bạn có thể thi thử <Link href="/exam/ccao-f">CCAO-F</Link>.
        </p>
      </div>
    );
  }
  return <Exam cert={cert} questions={QUESTION_META[cert.code]} />;
}
