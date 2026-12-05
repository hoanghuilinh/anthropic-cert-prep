import type { Metadata } from "next";
import Link from "next/link";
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
    return (
      <div className="placeholder">
        <h1>{cert.code}: Sắp có</h1>
        <p>
          Hiện bạn có thể xem thống kê của <Link href="/stats/ccao-f">CCAO-F</Link>.
        </p>
      </div>
    );
  }
  return <Stats cert={cert} questions={QUESTION_META[cert.code]} />;
}
