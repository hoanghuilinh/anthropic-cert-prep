import type { Cert, OptionKey, Question, QuestionSetId, TrapTag } from "./types.ts";

/** Trường cần để chấm điểm (đủ với cả Question lẫn QuestionMeta). */
export type Scorable = Pick<Question, "id" | "domain" | "answer" | "trapTags">;

/**
 * Cấu hình Thi thử. Chưa có số liệu chính thức về đề thi thật, nên đây là mặc định
 * tự chọn: khoảng 75 giây mỗi câu, mốc đạt tham khảo 70%.
 */
export const EXAM_PRESETS = [
  { id: "short", label: "Đề ngắn", count: 20, minutes: 25 },
  { id: "full", label: "Đề đầy đủ", count: 40, minutes: 50 },
] as const;
export type ExamPresetId = (typeof EXAM_PRESETS)[number]["id"];
export const DEFAULT_PRESET: ExamPresetId = "full";
export const PASS_PERCENT = 70;

export interface ExamSession {
  cert: string;
  preset: ExamPresetId;
  /** Bộ đề dùng để chọn câu ("all" hoặc mã bộ đề). Bản ghi cũ không có trường này = tất cả. */
  set?: QuestionSetId | "all";
  ids: string[];
  answers: Record<string, OptionKey[]>;
  flags: string[];
  startedAt: number;
  endsAt: number;
  submittedAt?: number;
}

export interface ExamRecord {
  cert: string;
  preset: ExamPresetId;
  /** Bộ đề của lần thi. Bản ghi cũ không có trường này = tất cả. */
  set?: QuestionSetId | "all";
  at: number;
  correct: number;
  total: number;
  seconds: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Chọn câu theo tỷ lệ domain của ngân hàng câu hỏi (phân bổ phần dư lớn nhất),
 * rồi xáo thứ tự để các domain xen kẽ nhau.
 */
export function pickQuestions<T extends Pick<Question, "domain">>(pool: T[], count: number): T[] {
  const n = Math.min(count, pool.length);
  const byDomain = new Map<string, T[]>();
  for (const q of pool) byDomain.set(q.domain, [...(byDomain.get(q.domain) ?? []), q]);

  const quotas = [...byDomain].map(([domain, qs]) => {
    const exact = (qs.length / pool.length) * n;
    return { domain, qs, take: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  let left = n - quotas.reduce((s, x) => s + x.take, 0);
  for (const x of [...quotas].sort((a, b) => b.rest - a.rest)) {
    if (left <= 0) break;
    if (x.take < x.qs.length) {
      x.take++;
      left--;
    }
  }
  return shuffle(quotas.flatMap((x) => shuffle(x.qs).slice(0, x.take)));
}

export function isCorrect(q: Pick<Question, "answer">, picked: OptionKey[] = []): boolean {
  return picked.length === q.answer.length && q.answer.every((k) => picked.includes(k));
}

export interface ExamResult {
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
  seconds: number;
  byDomain: { id: string; name: string; correct: number; total: number }[];
  traps: { tag: TrapTag; count: number }[];
}

export function scoreExam(session: ExamSession, questions: Scorable[], cert: Cert): ExamResult {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const qs = session.ids.map((id) => byId.get(id)).filter((q): q is Scorable => !!q);
  const domain = new Map<string, { correct: number; total: number }>();
  const traps = new Map<TrapTag, number>();
  let correct = 0;
  for (const q of qs) {
    const ok = isCorrect(q, session.answers[q.id]);
    if (ok) correct++;
    else for (const t of q.trapTags) traps.set(t, (traps.get(t) ?? 0) + 1);
    const d = domain.get(q.domain) ?? { correct: 0, total: 0 };
    d.total++;
    if (ok) d.correct++;
    domain.set(q.domain, d);
  }
  const percent = qs.length ? Math.round((correct / qs.length) * 100) : 0;
  const end = session.submittedAt ?? Date.now();
  return {
    correct,
    total: qs.length,
    percent,
    passed: percent >= PASS_PERCENT,
    seconds: Math.max(0, Math.round((Math.min(end, session.endsAt) - session.startedAt) / 1000)),
    byDomain: cert.domains
      .filter((d) => domain.has(d.id))
      .map((d) => ({ id: d.id, name: d.name.vi, ...domain.get(d.id)! })),
    traps: [...traps].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count),
  };
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
