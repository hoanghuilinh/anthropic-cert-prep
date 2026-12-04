import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadToggle } from "@/components/LessonRead.tsx";
import { CERTS, certSlug, getCert } from "@/data/certs.ts";
import { GLOSSARY } from "@/data/glossary.ts";
import { LESSONS, getLesson, readingMinutes } from "@/data/lessons/index.ts";
import { QUESTIONS } from "@/data/questions/index.ts";

export function generateStaticParams() {
  return CERTS.filter((c) => c.status === "active").flatMap((c) => LESSONS.map((l) => ({ cert: certSlug(c.code), slug: l.slug.split("/") })));
}

type Params = Promise<{ cert: string; slug: string[] }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lesson = getLesson((await params).slug.join("/"));
  return { title: lesson ? lesson.title : "Bài học" };
}

export default async function LessonPage({ params }: { params: Params }) {
  const p = await params;
  const cert = getCert(p.cert);
  const lesson = getLesson(p.slug.join("/"));
  if (!cert || !lesson || cert.status === "soon") notFound();

  const slug = certSlug(cert.code);
  const d = lesson.depth;
  const domain = cert.domains.find((d) => d.id === lesson.domain);
  const questions = QUESTIONS[cert.code].filter((q) => q.lessonRef === lesson.slug);
  const terms = GLOSSARY.filter((t) => lesson.terms.includes(t.id));
  const inDomain = LESSONS.filter((l) => l.domain === lesson.domain);
  const i = LESSONS.indexOf(lesson);
  const prev = LESSONS[i - 1];
  const next = LESSONS[i + 1];

  return (
    <article className="lesson">
      <nav className="crumbs small">
        <Link href={`/lessons/${slug}`}>Bài học {cert.code}</Link> › <span>{domain?.name.vi}</span>
      </nav>
      <h1>{lesson.title}</h1>
      <p className="muted small">
        {readingMinutes(lesson)} phút đọc · {questions.length} câu luyện tập
      </p>
      <p className="lesson-summary">{lesson.summary}</p>

      <section>
        <h2>Ý chính</h2>
        <ul>
          {lesson.keyPoints.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      {d && (
        <section>
          <h2>Vì sao lại như vậy</h2>
          {d.why.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </section>
      )}

      <div className="use-grid">
        <section>
          <h2>Khi nào dùng</h2>
          <ul>
            {lesson.whenToUse.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Khi nào không</h2>
          <ul>
            {lesson.whenNot.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="lesson-example">
        <h2>Ví dụ tình huống</h2>
        <p>
          <strong>Tình huống: </strong>
          {lesson.example.situation}
        </p>
        <p>
          <strong>Cách làm: </strong>
          {lesson.example.approach}
        </p>
      </section>

      {d && d.contrasts.length > 0 && (
        <section>
          <h2>So sánh cách làm sai và đúng</h2>
          <div className="contrast-list">
            {d.contrasts.map((c) => (
              <div key={c.situation} className="contrast">
                <p className="contrast-situation">{c.situation}</p>
                <div className="contrast-pair">
                  <p className="contrast-wrong">
                    <strong>Sai: </strong>
                    {c.wrong}
                  </p>
                  <p className="contrast-right">
                    <strong>Đúng: </strong>
                    {c.right}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="lesson-traps">
        <h2>Bẫy hay gặp khi thi</h2>
        {d ? (
          <ul className="trap-notes">
            {d.trapNotes.map((t) => (
              <li key={t.trap}>
                <strong>{t.trap}</strong>
                <span>Cách nhận ra: {t.spot}</span>
              </li>
            ))}
          </ul>
        ) : (
          <ul>
            {lesson.traps.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      </section>

      {d && d.confusions.length > 0 && (
        <section>
          <h2>Dễ nhầm với</h2>
          <dl className="confusions">
            {d.confusions.map((c) => (
              <div key={c.with}>
                <dt>{c.with}</dt>
                <dd>{c.diff}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {d && (
        <section className="checklist">
          <h2>Checklist áp dụng</h2>
          <ul>
            {d.checklist.map((x) => (
              <li key={x}>
                <span aria-hidden>☐</span> {x}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="tip">
        <strong>Nhớ nhanh</strong>
        <ul>
          {lesson.recap.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      {terms.length > 0 && (
        <section className="q-terms">
          <strong>Thuật ngữ liên quan</strong>
          <div>
            {terms.map((t) => (
              <Link key={t.id} href={`/glossary/${slug}#${t.id}`} className="chip chip-soft">
                {t.term}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="sources">
        <strong>Tài liệu chính thức</strong>
        <ul>
          {lesson.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="row lesson-actions">
        {questions.length > 0 && (
          <Link href={`/practice/${slug}?lesson=${encodeURIComponent(lesson.slug)}`} className="btn">
            Luyện {questions.length} câu của bài này
          </Link>
        )}
        <ReadToggle slug={lesson.slug} />
      </div>

      {inDomain.length > 1 && (
        <p className="small muted">
          Cùng domain:{" "}
          {inDomain
            .filter((l) => l.slug !== lesson.slug)
            .map((l, k) => (
              <span key={l.slug}>
                {k > 0 && " · "}
                <Link href={`/lessons/${slug}/${l.slug}`}>{l.title}</Link>
              </span>
            ))}
        </p>
      )}
      <nav className="pager">
        {prev ? (
          <Link href={`/lessons/${slug}/${prev.slug}`} className="btn btn-ghost">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/lessons/${slug}/${next.slug}`} className="btn btn-ghost">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}
