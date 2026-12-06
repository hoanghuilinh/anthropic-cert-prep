import type { LessonDepth } from "../types.ts";
import { AI_FLUENCY } from "./ai-fluency.ts";
import { FEATURES } from "./features.ts";
import { MODELS_CONTEXT } from "./models-context.ts";
import { PROJECTS_SKILLS } from "./projects-skills.ts";
import { PROMPTING } from "./prompting.ts";
import { RELIABILITY } from "./reliability.ts";
import { RESPONSIBLE_USE } from "./responsible-use.ts";
import { V11 } from "./v11.ts";

/** Phần đào sâu của bài học, theo slug. */
export const DEPTH: Record<string, LessonDepth> = {
  ...PROJECTS_SKILLS,
  ...RELIABILITY,
  ...FEATURES,
  ...PROMPTING,
  ...RESPONSIBLE_USE,
  ...MODELS_CONTEXT,
  ...AI_FLUENCY,
  ...V11,
};
