"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readJSON, writeJSON } from "@/lib/kv.ts";
import type { Lesson } from "@/data/lessons/types.ts";

const KEY = "lessons:read";
const EVENT = "acp:lessons-read";

function useReadSet() {
  const [read, setRead] = useState<Set<string> | null>(null);
  useEffect(() => {
    const load = () => setRead(new Set(readJSON<string[]>(KEY, [])));
    load();
    window.addEventListener(EVENT, load);
    return () => window.removeEventListener(EVENT, load);
  }, []);
  const toggle = (slug: string) => {
    const s = new Set(readJSON<string[]>(KEY, []));
    if (s.has(slug)) s.delete(slug);
    else s.add(slug);
    writeJSON(KEY, [...s]);
    window.dispatchEvent(new Event(EVENT));
  };
  return { read, toggle };
}

/** Nút đánh dấu đã đọc ở cuối bài (lưu trên máy). */
export function ReadToggle({ slug }: { slug: string }) {
  const { read, toggle } = useReadSet();
  const done = read?.has(slug) ?? false;
  return (
    <button type="button" className={`btn ${done ? "btn-ghost" : ""}`} onClick={() => toggle(slug)} aria-pressed={done}>
      {done ? "✓ Đã đọc (bấm để bỏ đánh dấu)" : "Đánh dấu đã đọc"}
    </button>
  );
}

/** Mục lục bài học theo domain, có dấu đã đọc. */
export function LessonIndex({
  cert,
  groups,
}: {
  cert: string;
  groups: { id: string; name: string; lessons: (Pick<Lesson, "slug" | "title" | "summary"> & { minutes: number; questions: number })[] }[];
}) {
  const { read } = useReadSet();
  const total = groups.reduce((s, g) => s + g.lessons.length, 0);
  const done = read ? groups.flatMap((g) => g.lessons).filter((l) => read.has(l.slug)).length : 0;
  return (
    <>
      <p className="muted small">
        {total} bài · đã đọc {done}/{total} (lưu trên máy này)
      </p>
      <div className="progress-bar" aria-hidden>
        <span style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
      </div>
      {groups.map((g) => (
        <section key={g.id} className="lesson-group">
          <h2>{g.name}</h2>
          <ul className="lesson-list">
            {g.lessons.map((l) => {
              const isRead = read?.has(l.slug);
              return (
                <li key={l.slug}>
                  <Link href={`/lessons/${cert}/${l.slug}`} className={`lesson-card${isRead ? " is-read" : ""}`}>
                    <span className="lesson-title">
                      {isRead && <span className="ok" aria-label="Đã đọc">✓ </span>}
                      {l.title}
                    </span>
                    <span className="muted small">{l.summary}</span>
                    <span className="muted small">
                      {l.minutes} phút đọc · {l.questions} câu luyện tập
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
