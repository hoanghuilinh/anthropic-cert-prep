import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Practice } from "@/components/Practice.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { QUESTION_META } from "@/data/questions/index.ts";
import type { CertCode } from "@/lib/types.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Luyện tập ${cert.code}` : "Luyện tập" };
}

export default async function PracticePage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon") {
    return (
      <div className="placeholder">
        <h1>{cert.code}: Sắp có</h1>
        <p>
          {cert.name} đang được soạn. Hiện bạn có thể luyện <Link href="/practice/ccao-f">CCAO-F</Link>.
        </p>
      </div>
    );
  }

  const counts = Object.fromEntries(CERTS.map((c) => [c.code, QUESTION_META[c.code].length])) as Record<CertCode, number>;
  return (
    <Suspense fallback={<p className="empty">Đang tải…</p>}>
      <Practice cert={cert} questions={QUESTION_META[cert.code]} counts={counts} />
    </Suspense>
  );
}
