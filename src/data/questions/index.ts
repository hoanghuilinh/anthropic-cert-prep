import type { CertCode, Question } from "@/lib/types.ts";
// CCAO-F: mỗi domain một file trong ccao-f/
import ccaoFProjects from "./ccao-f/projects-skills.json";
import ccaoFReliability from "./ccao-f/reliability.json";
import ccaoFFeatures from "./ccao-f/features.json";
import ccaoFPrompting from "./ccao-f/prompting.json";
import ccaoFResponsible from "./ccao-f/responsible-use.json";
import ccaoFModels from "./ccao-f/models-context.json";
import ccaoFFluency from "./ccao-f/ai-fluency.json";
import ccdvF from "./ccdv-f.json";
import ccdvP from "./ccdv-p.json";
import ccarF from "./ccar-f.json";
import ccarP from "./ccar-p.json";

const byId = (a: Question, b: Question) => a.id.localeCompare(b.id);

export const QUESTIONS: Record<CertCode, Question[]> = {
  "CCAO-F": (
    [ccaoFProjects, ccaoFReliability, ccaoFFeatures, ccaoFPrompting, ccaoFResponsible, ccaoFModels, ccaoFFluency] as Question[][]
  )
    .flat()
    .sort(byId),
  "CCDV-F": ccdvF as Question[],
  "CCDV-P": ccdvP as Question[],
  "CCAR-F": ccarF as Question[],
  "CCAR-P": ccarP as Question[],
};
