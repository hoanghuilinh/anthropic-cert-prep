import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flashcards } from "@/components/Flashcards.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Flashcard ${cert.code}` : "Flashcard" };
}

export default async function FlashcardsPage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon") {
    return (
      <div className="placeholder">
        <h1>{cert.code}: Sắp có</h1>
        <p>
          Hiện có flashcard của <Link href="/flashcards/ccao-f">CCAO-F</Link>.
        </p>
      </div>
    );
  }
  return <Flashcards cert={cert} />;
}
