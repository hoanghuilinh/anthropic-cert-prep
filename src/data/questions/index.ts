import type { CertCode, Question } from "@/lib/types.ts";
// CCAO-F, câu Claude tự viết: mỗi domain một file trong ccao-f/ai/
import aiProjects from "./ccao-f/ai/projects-skills.json";
import aiReliability from "./ccao-f/ai/reliability.json";
import aiFeatures from "./ccao-f/ai/features.json";
import aiPrompting from "./ccao-f/ai/prompting.json";
import aiResponsible from "./ccao-f/ai/responsible-use.json";
import aiModels from "./ccao-f/ai/models-context.json";
import aiFluency from "./ccao-f/ai/ai-fluency.json";
// CCAO-F, câu của team (giữ số gốc): các lô đã làm giàu, xem ccao-f/team/index.ts
import { CCAO_F_TEAM } from "./ccao-f/team/index.ts";
import ccdvF from "./ccdv-f.json";
import ccdvP from "./ccdv-p.json";
import ccarF from "./ccar-f.json";
import ccarP from "./ccar-p.json";

/** Thứ tự hiển thị: câu team theo số gốc, rồi câu tự viết theo id. */
function order(a: Question, b: Question): number {
  if (a.source !== b.source) return a.source === "team" ? -1 : 1;
  if (a.source === "team") return (a.original?.n ?? 0) - (b.original?.n ?? 0);
  return a.id.localeCompare(b.id);
}

const CCAO_F_AI = [aiProjects, aiReliability, aiFeatures, aiPrompting, aiResponsible, aiModels, aiFluency] as Question[][];

export const QUESTIONS: Record<CertCode, Question[]> = {
  "CCAO-F": [...CCAO_F_TEAM, ...CCAO_F_AI.flat()].sort(order),
  "CCDV-F": ccdvF as Question[],
  "CCDV-P": ccdvP as Question[],
  "CCAR-F": ccarF as Question[],
  "CCAR-P": ccarP as Question[],
};
