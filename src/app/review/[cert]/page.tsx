import type { Metadata } from "next";
import Link from "next/link";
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
    return (
      <div className="placeholder">
        <h1>{cert.code}: Sắp có</h1>
        <p>
          Hiện bạn có thể ôn câu sai của <Link href="/review/ccao-f">CCAO-F</Link>.
        </p>
      </div>
    );
  }
  return <Review cert={cert} questions={QUESTION_META[cert.code]} />;
}
