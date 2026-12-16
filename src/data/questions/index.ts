import type { CertCode, Question, QuestionMeta } from "@/lib/types.ts";
// CCAO-F, câu Claude tự viết: mỗi domain một file trong ccao-f/ai/
import aiTaskPrompting from "./ccao-f/ai/task-prompting.json";
import aiOutputQuality from "./ccao-f/ai/output-quality.json";
import aiCapability from "./ccao-f/ai/capability-selection.json";
import aiWorkflow from "./ccao-f/ai/workflow-design.json";
import aiConfig from "./ccao-f/ai/config-knowledge.json";
import aiResponsible from "./ccao-f/ai/responsible-governance.json";
// CCAO-F, câu của team (giữ số gốc): các lô đã làm giàu, xem ccao-f/team/index.ts
import { CCAO_F_TEAM } from "./ccao-f/team/index.ts";
// CCAO-F, bộ đề sưu tầm (giữ số gốc trong bộ): xem data/source/README.md
import ccaoExtra from "./ccao-f/extra/0001-0118.json";
// 4 chứng chỉ còn lại: chỉ có Bộ đề chính (nguồn NxSkillUp), id <mã>-0001… giữ số gốc; xem <mã>/team/index.ts
import { CCDV_F_TEAM } from "./ccdv-f/team/index.ts";
import { CCDV_P_TEAM } from "./ccdv-p/team/index.ts";
import { CCAR_F_TEAM } from "./ccar-f/team/index.ts";
import { CCAR_P_TEAM } from "./ccar-p/team/index.ts";

/** Thứ tự hiển thị: câu team theo số gốc, rồi câu sưu tầm theo số gốc, rồi câu tự viết theo id. */
const SOURCE_ORDER: Record<Question["source"], number> = { team: 0, extra: 1, ai: 2 };
function order(a: Question, b: Question): number {
  if (a.source !== b.source) return SOURCE_ORDER[a.source] - SOURCE_ORDER[b.source];
  if (a.source !== "ai") return (a.original?.n ?? 0) - (b.original?.n ?? 0);
  return a.id.localeCompare(b.id);
}

const CCAO_F_AI = [aiTaskPrompting, aiOutputQuality, aiCapability, aiWorkflow, aiConfig, aiResponsible] as Question[][];

export const QUESTIONS: Record<CertCode, Question[]> = {
  "CCAO-F": [...CCAO_F_TEAM, ...(ccaoExtra as Question[]), ...CCAO_F_AI.flat()].sort(order),
  "CCDV-F": [...CCDV_F_TEAM].sort(order),
  "CCDV-P": [...CCDV_P_TEAM].sort(order),
  "CCAR-F": [...CCAR_F_TEAM].sort(order),
  "CCAR-P": [...CCAR_P_TEAM].sort(order),
};

/** Mọi câu của mọi chứng chỉ theo id (id duy nhất toàn bộ dữ liệu). Dùng cho tệp tĩnh /data/q/<id>. */
export const QUESTION_BY_ID: Map<string, Question> = new Map(
  Object.values(QUESTIONS)
    .flat()
    .map((q) => [q.id, q]),
);

const PREVIEW_CHARS = 100;

function preview(text: string): string {
  if (text.length <= PREVIEW_CHARS) return text;
  const cut = text.slice(0, PREVIEW_CHARS);
  return cut.slice(0, cut.lastIndexOf(" ") > 60 ? cut.lastIndexOf(" ") : PREVIEW_CHARS).trimEnd() + "…";
}

export function toMeta(q: Question): QuestionMeta {
  const m: QuestionMeta = {
    id: q.id,
    source: q.source,
    domain: q.domain,
    type: q.type,
    answer: q.answer,
    lessonRef: q.lessonRef,
    trapTags: q.trapTags,
    preview: preview(q.stem.en),
  };
  if (q.set) m.set = q.set;
  if (q.skill) m.skill = q.skill;
  if (q.steps) m.ordering = true;
  return m;
}

/**
 * Danh mục nhẹ của từng chứng chỉ, truyền cho các trang Luyện tập, Thi thử, Ôn câu sai, Thống kê
 * thay vì toàn bộ câu hỏi (trước đây mỗi trang nặng khoảng 5,7 MB).
 */
export const QUESTION_META = Object.fromEntries(
  Object.entries(QUESTIONS).map(([code, qs]) => [code, qs.map(toMeta)]),
) as Record<CertCode, QuestionMeta[]>;
