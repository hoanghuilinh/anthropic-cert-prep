import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonIndex } from "@/components/LessonRead.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { LESSONS, readingMinutes } from "@/data/lessons/index.ts";
import { QUESTIONS } from "@/data/questions/index.ts";

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: certSlug(c.code) }));
}

export async function generateMetadata({ params }: { params: Promise<{ cert: string }> }): Promise<Metadata> {
  const cert = getCert((await params).cert);
  return { title: cert ? `Bài học ${cert.code}` : "Bài học" };
}

export default async function LessonsIndexPage({ params }: { params: Promise<{ cert: string }> }) {
  const cert = getCert((await params).cert);
  if (!cert) notFound();
  if (cert.status === "soon") {
    return (
      <div className="placeholder">
        <h1>{cert.code}: Sắp có</h1>
        <p>
          Hiện có bài học của <Link href="/lessons/ccao-f">CCAO-F</Link>.
        </p>
      </div>
    );
  }
  const qs = QUESTIONS[cert.code];
  const groups = cert.domains
    .map((d) => ({
      id: d.id,
      name: d.name.vi,
      lessons: LESSONS.filter((l) => l.domain === d.id).map((l) => ({
        slug: l.slug,
        title: l.title,
        summary: l.summary,
        minutes: readingMinutes(l),
        questions: qs.filter((q) => q.lessonRef === l.slug).length,
      })),
    }))
    .filter((g) => g.lessons.length);

  return (
    <div className="lessons">
      <h1>Bài học {cert.code}</h1>
      <p className="muted">
        Mỗi bài tóm ý chính, khi nào dùng, ví dụ tình huống, bẫy hay gặp khi thi và phần nhớ nhanh, kèm câu luyện tập của bài.
      </p>
      <LessonIndex cert={certSlug(cert.code)} groups={groups} />
    </div>
  );
}
