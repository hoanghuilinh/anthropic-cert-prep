import type { CertCode, Question } from "@/lib/types.ts";
import ccaoF from "./ccao-f.json";
import ccdvF from "./ccdv-f.json";
import ccdvP from "./ccdv-p.json";
import ccarF from "./ccar-f.json";
import ccarP from "./ccar-p.json";

export const QUESTIONS: Record<CertCode, Question[]> = {
  "CCAO-F": ccaoF as Question[],
  "CCDV-F": ccdvF as Question[],
  "CCDV-P": ccdvP as Question[],
  "CCAR-F": ccarF as Question[],
  "CCAR-P": ccarP as Question[],
};
