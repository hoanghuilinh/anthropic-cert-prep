import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon.tsx";
import { notFound } from "next/navigation";
import { Flashcards } from "@/components/Flashcards.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { hasGlossary } from "@/data/glossary.ts";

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
    return <ComingSoon code={cert.code} text="Hiện có flashcard của CCAO-F." href="/flashcards/ccao-f" />;
  }
  // Flashcard lấy từ bảng thuật ngữ: chứng chỉ chưa có thuật ngữ thì chưa có thẻ.
  if (!hasGlossary(cert.code)) {
    return <ComingSoon code={cert.code} text={`Chưa có flashcard cho ${cert.code}. Hiện có flashcard của CCAO-F.`} href="/flashcards/ccao-f" />;
  }
  return <Flashcards cert={cert} />;
}
