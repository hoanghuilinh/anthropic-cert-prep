import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon.tsx";
import { PageHeader } from "@/components/PageHeader.tsx";
import { notFound } from "next/navigation";
import { LessonIndex } from "@/components/LessonRead.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { lessonsFor, readingMinutes } from "@/data/lessons/index.ts";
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
    return <ComingSoon code={cert.code} text="Hiện có bài học của CCAO-F." href="/lessons/ccao-f" />;
  }
  // Chứng chỉ đã mở nhưng chưa có bài học: báo "Sắp có" thay vì danh sách trống.
  const lessons = lessonsFor(cert.code);
  if (!lessons.length) {
    return <ComingSoon code={cert.code} text={`Chưa có bài học cho ${cert.code}. Hiện có bài học của CCAO-F.`} href="/lessons/ccao-f" />;
  }
  const qs = QUESTIONS[cert.code];
  const groups = cert.domains
    .map((d) => ({
      id: d.id,
      name: d.name.vi,
      lessons: lessons.filter((l) => l.domain === d.id).map((l) => ({
        slug: l.slug,
        title: l.title,
        summary: l.summary,
        minutes: readingMinutes(l),
        questions: qs.filter((q) => q.lessonRef === l.slug).length,
      })),
    }))
    .filter((g) => g.lessons.length);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Bài học ${cert.code}`}
        description="Mỗi bài tóm ý chính, khi nào dùng, ví dụ tình huống, bẫy hay gặp khi thi và phần nhớ nhanh, kèm câu luyện tập của bài."
        when="trước khi luyện câu của một domain, hoặc khi sai nhiều ở domain đó."
      />
      <LessonIndex cert={certSlug(cert.code)} groups={groups} />
    </div>
  );
}
