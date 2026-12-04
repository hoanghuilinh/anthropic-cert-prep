import { DEPTH } from "./depth/index.ts";
import { FEATURES } from "./features.ts";
import { AI_FLUENCY, MODELS_CONTEXT, RESPONSIBLE_USE } from "./others.ts";
import { PROJECTS_SKILLS } from "./projects-skills.ts";
import { PROMPTING } from "./prompting.ts";
import { RELIABILITY } from "./reliability.ts";
import type { Lesson } from "./types.ts";

export type { Lesson };

/** Bài học CCAO-F, xếp theo thứ tự domain trong certs.ts; phần đào sâu ghép theo slug. */
export const LESSONS: Lesson[] = [...PROJECTS_SKILLS, ...RELIABILITY, ...FEATURES, ...PROMPTING, ...RESPONSIBLE_USE, ...MODELS_CONTEXT, ...AI_FLUENCY].map(
  (l) => (DEPTH[l.slug] ? { ...l, depth: DEPTH[l.slug] } : l),
);

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

/** Tốc độ đọc giả định: khoảng 180 tiếng (âm tiết) mỗi phút cho tiếng Việt có thuật ngữ. */
export const WORDS_PER_MINUTE = 180;

export function lessonText(l: Lesson): string {
  const d = l.depth;
  return [
    l.summary,
    ...l.keyPoints,
    ...l.whenToUse,
    ...l.whenNot,
    l.example.situation,
    l.example.approach,
    ...(d ? d.trapNotes.flatMap((t) => [t.trap, t.spot]) : l.traps),
    ...l.recap,
    ...(d
      ? [...d.why, ...d.contrasts.flatMap((c) => [c.situation, c.wrong, c.right]), ...d.confusions.flatMap((c) => [c.with, c.diff]), ...d.checklist]
      : []),
  ].join(" ");
}

/** Ước lượng phút đọc. */
export function readingMinutes(l: Lesson): number {
  return Math.max(1, Math.round(lessonText(l).split(/\s+/).length / WORDS_PER_MINUTE));
}
