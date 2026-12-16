import type { CertCode, ExamSetId, Question, QuestionSetFilter, QuestionSetId } from "@/lib/types.ts";
import examSetsJson from "./examSets.json";

export type { QuestionSetFilter };

/**
 * Các bộ đề. Thêm bộ mới: khai báo một mục ở đây, thêm id vào QuestionSetId
 * (src/lib/types.ts) và gắn `set: "<id>"` cho từng câu của bộ đó.
 * Câu không có `set` được xếp theo `source`: "team" → core, "ai" → claude.
 */
export interface QuestionSet {
  id: QuestionSetId;
  name: string;
  /** Mô tả ngắn hiện dưới bộ lọc. */
  description: string;
  /** Số câu dự kiến khi bộ đề hoàn thành (bỏ trống nếu đã đủ). */
  target?: number;
}

export const QUESTION_SETS: QuestionSet[] = [
  {
    id: "core",
    name: "Bộ đề chính",
    description: "810 câu do team sưu tầm, giữ số gốc, có dịch và giải thích từng đáp án.",
  },
  {
    id: "claude",
    name: "Claude biên soạn",
    description: "654 câu Claude viết mới, có link tài liệu chính thức.",
  },
  {
    id: "extra",
    name: "Bộ đề sưu tầm",
    description: "118 câu sưu tầm thêm, có bản dịch, giải thích từng đáp án, từ khoá và mẹo nhớ.",
  },
];

/**
 * Bộ đề con của Bộ đề chính, theo đề gốc trên NxSkillUp. Danh sách câu (số gốc, theo thứ tự
 * trong đề) ở examSets.json, tạo lại bằng `node scripts/nxskillup/match-exams.mjs`;
 * báo cáo đối chiếu ở docs/nxskillup-match.md. Bộ đề con chưa có câu nào vẫn hiện, không chọn được.
 */
export interface ExamSet {
  id: ExamSetId;
  /** Chứng chỉ của bộ đề con (hiện mọi bộ đề con trong examSets.json là của CCAO-F). */
  cert: CertCode;
  /** Bộ đề chứa các câu của bộ đề con. */
  parent: QuestionSetId;
  /** Tên ngắn, ví dụ "Maarek 1". */
  name: string;
  /** Mã đề trên NxSkillUp. */
  code: string;
  /** Số câu của đề gốc trên NxSkillUp. */
  total: number;
  /** Id câu (ccao-f-NNN) theo thứ tự trong đề gốc. */
  ids: string[];
  description: string;
}

const AUTHORS: Record<string, string> = {
  maarek: "Stephane Maarek (Udemy)",
  kane: "Frank Kane (Udemy)",
  purcell: "Matthew Purcell (LinkedIn)",
};

type ExamSetJson = Record<ExamSetId, { code: string; name: string; total: number; questions: number[] }>;

export const EXAM_SETS: ExamSet[] = Object.entries(examSetsJson as ExamSetJson)
  .map(([id, e]) => {
    const ids = e.questions.map((n) => `ccao-f-${String(n).padStart(3, "0")}`);
    const [author, num] = id.split("-");
    const missing = e.total - ids.length;
    if (id === "old") {
      return {
        id: "old" as const,
        cert: "CCAO-F" as const,
        parent: "core" as const,
        name: e.name,
        code: e.code,
        total: e.total,
        ids,
        description: `${ids.length} câu của Bộ đề chính không thuộc đề nào hiện có trên NxSkillUp (có thể là bản cũ của các đề đã được thay).`,
      };
    }
    return {
      id: id as ExamSetId,
      cert: "CCAO-F" as const,
      parent: "core" as const,
      name: e.name,
      code: e.code,
      total: e.total,
      ids,
      description: ids.length === 0
        ? `Practice Exam ${num} của ${AUTHORS[author]} trên NxSkillUp: chưa có câu nào trong Bộ đề chính.`
        : `Practice Exam ${num} của ${AUTHORS[author]} trên NxSkillUp: ${ids.length} câu của Bộ đề chính, theo thứ tự đề gốc` +
        (missing > 0 ? `; ${missing} câu còn lại của đề chưa có trong bộ.` : "."),
    };
  });

const EXAM_SET_IDS = new Map(EXAM_SETS.map((s) => [s.id, s]));

export function examSetOf(id: string): ExamSet | undefined {
  return EXAM_SET_IDS.get(id as ExamSetId);
}

/**
 * Giá trị bộ lọc còn dùng được (bộ đề hoặc bộ đề con đang có). Có `cert` thì bộ đề con của chứng chỉ khác
 * không hợp lệ (lựa chọn bộ đề dùng chung giữa các chứng chỉ).
 */
export function isValidSetFilter(value: unknown, cert?: CertCode): value is QuestionSetFilter {
  if (value === "all" || QUESTION_SETS.some((s) => s.id === value)) return true;
  const exam = EXAM_SET_IDS.get(value as ExamSetId);
  return !!exam && (!cert || exam.cert === cert);
}

/** Trường cần để xếp câu vào bộ đề (đủ với cả Question lẫn QuestionMeta). */
export type SetFields = Pick<Question, "id" | "source" | "set">;

export function setOf(q: Pick<Question, "source" | "set">): QuestionSetId {
  return q.set ?? (q.source === "ai" ? "claude" : q.source === "extra" ? "extra" : "core");
}

/** Lọc câu theo bộ đề; bộ đề con trả câu theo thứ tự đề gốc. */
export function filterBySet<T extends SetFields>(questions: T[], filter: QuestionSetFilter): T[] {
  if (filter === "all") return questions;
  const exam = examSetOf(filter);
  if (exam) {
    const byId = new Map(questions.map((q) => [q.id, q]));
    return exam.ids.flatMap((id) => byId.get(id) ?? []);
  }
  return questions.filter((q) => setOf(q) === filter);
}

/** Tên bộ đề hoặc bộ đề con để hiện kèm lịch sử thi, dòng tóm tắt. */
export function setFilterName(value: QuestionSetFilter | undefined): string {
  const exam = value ? examSetOf(value) : undefined;
  if (exam) return exam.name;
  return QUESTION_SETS.find((x) => x.id === value)?.name ?? "Tất cả bộ đề";
}

/** Mô tả bộ đề hoặc bộ đề con đang chọn. */
export function setFilterDescription(value: QuestionSetFilter): string | undefined {
  return examSetOf(value)?.description ?? QUESTION_SETS.find((x) => x.id === value)?.description;
}
