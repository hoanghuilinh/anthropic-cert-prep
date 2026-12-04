import { FEATURES } from "./features.ts";
import { AI_FLUENCY, MODELS_CONTEXT, RESPONSIBLE_USE } from "./others.ts";
import { PROJECTS_SKILLS } from "./projects-skills.ts";
import { PROMPTING } from "./prompting.ts";
import { RELIABILITY } from "./reliability.ts";
import type { Lesson } from "./types.ts";

export type { Lesson };

/** Bài học CCAO-F, xếp theo thứ tự domain trong certs.ts. */
export const LESSONS: Lesson[] = [...PROJECTS_SKILLS, ...RELIABILITY, ...FEATURES, ...PROMPTING, ...RESPONSIBLE_USE, ...MODELS_CONTEXT, ...AI_FLUENCY];

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

/** Ước lượng phút đọc (~180 từ/phút cho tiếng Việt). */
export function readingMinutes(l: Lesson): number {
  const text = [l.summary, ...l.keyPoints, ...l.whenToUse, ...l.whenNot, l.example.situation, l.example.approach, ...l.traps, ...l.recap].join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 180));
}
