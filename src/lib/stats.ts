import type { ExamRecord } from "./exam.ts";
import { PASS_PERCENT } from "./exam.ts";
import type { ReviewItem } from "./review.ts";
import { summarize } from "./review.ts";
import type { Cert, Question, TrapTag } from "./types.ts";

/**
 * Thống kê tổng hợp. Quy ước (mặc định tự chọn, hiển thị lại trên trang):
 * - "Độ chính xác" của một câu = lần trả lời GẦN NHẤT của câu đó (ở bất kỳ chế độ nào) đúng hay sai,
 *   để phản ánh mức nắm bài hiện tại thay vì cộng dồn cả các lần sai cũ đã sửa.
 * - Domain yếu nhất: tỷ lệ đúng thấp nhất trong các domain đã làm ít nhất 3 câu
 *   (nếu chưa domain nào đủ 3 câu thì xét mọi domain đã làm).
 * - Kiểu bẫy hay mắc: đếm trapTags của các câu mà lần gần nhất còn sai.
 * - Mức sẵn sàng (0–100), xem READINESS_WEIGHTS.
 */
export const MIN_DOMAIN_ANSWERS = 3;

/** Trọng số mức sẵn sàng khi đã có / chưa có bài thi thử. */
export const READINESS_WEIGHTS = {
  withExam: { exam: 0.5, accuracy: 0.3, coverage: 0.2 },
  noExam: { exam: 0, accuracy: 0.6, coverage: 0.4 },
} as const;

/** Số lần thi gần nhất dùng để tính điểm thi thử trung bình. */
export const RECENT_EXAMS = 3;

export const READINESS_LEVELS = [
  { min: 85, label: "Sẵn sàng đi thi", tone: "ok" },
  { min: 70, label: "Gần sẵn sàng", tone: "ok" },
  { min: 50, label: "Đang tiến bộ", tone: "warn" },
  { min: 0, label: "Chưa sẵn sàng", tone: "bad" },
] as const;

export interface AttemptLike {
  qid: string;
  correct: boolean;
  at: number;
  mode?: string;
}

export interface DomainStat {
  id: string;
  name: string;
  /** Số câu trong ngân hàng. */
  total: number;
  /** Số câu đã làm ít nhất một lần. */
  answered: number;
  /** Số câu mà lần gần nhất đúng. */
  correct: number;
  /** correct / answered, 0–100; null nếu chưa làm câu nào. */
  percent: number | null;
}

export interface SkillStat extends Omit<DomainStat, "name"> {
  /** Domain chứa kỹ năng. */
  domain: string;
  en: string;
  vi: string;
}

/** Tỷ lệ đúng theo kỹ năng (các kỹ năng của exam guide), cùng quy ước "lần trả lời gần nhất" như domain. */
export function skillStats(cert: Cert, questions: Pick<Question, "id" | "skill">[], latest: Map<string, { correct: boolean }>): SkillStat[] {
  return cert.domains.flatMap((d) =>
    (d.skills ?? []).map((k) => {
      const qs = questions.filter((q) => q.skill === k.id);
      const done = qs.filter((q) => latest.has(q.id));
      const correct = done.filter((q) => latest.get(q.id)!.correct).length;
      return {
        id: k.id,
        domain: d.id,
        en: k.en,
        vi: k.vi,
        total: qs.length,
        answered: done.length,
        correct,
        percent: done.length ? Math.round((correct / done.length) * 100) : null,
      };
    }),
  );
}

export function computeStats(cert: Cert, questions: Pick<Question, "id" | "domain" | "trapTags" | "skill">[], attempts: AttemptLike[], exams: ExamRecord[], review: ReviewItem[]) {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const mine = attempts.filter((a) => byId.has(a.qid)).sort((a, b) => a.at - b.at);

  const latest = new Map<string, AttemptLike>();
  for (const a of mine) latest.set(a.qid, a);

  const domains: DomainStat[] = cert.domains.map((d) => {
    const qs = questions.filter((q) => q.domain === d.id);
    const done = qs.filter((q) => latest.has(q.id));
    const correct = done.filter((q) => latest.get(q.id)!.correct).length;
    return {
      id: d.id,
      name: d.name.vi,
      total: qs.length,
      answered: done.length,
      correct,
      percent: done.length ? Math.round((correct / done.length) * 100) : null,
    };
  });

  const eligible = domains.filter((d) => d.answered >= MIN_DOMAIN_ANSWERS);
  const pool = eligible.length ? eligible : domains.filter((d) => d.answered > 0);
  const weakest = [...pool].sort((a, b) => a.percent! - b.percent! || a.answered - b.answered)[0];

  const traps = new Map<TrapTag, number>();
  for (const [qid, a] of latest) {
    if (a.correct) continue;
    for (const t of byId.get(qid)!.trapTags) traps.set(t, (traps.get(t) ?? 0) + 1);
  }

  const answered = latest.size;
  const coverage = questions.length ? answered / questions.length : 0;
  // Độ chính xác có trọng số theo tỷ lệ đích của domain (Domain.weight, giống cách ra đề thi thử);
  // chứng chỉ chưa có trọng số thì theo số câu mỗi domain trong ngân hàng.
  const weightOf = new Map(cert.domains.map((d) => [d.id, d.weight]));
  let wSum = 0;
  let accSum = 0;
  for (const d of domains) {
    if (d.percent === null) continue;
    const w = weightOf.get(d.id) ?? d.total;
    wSum += w;
    accSum += w * (d.percent / 100);
  }
  const accuracy = wSum ? accSum / wSum : 0;

  const myExams = exams.filter((e) => e.cert === cert.code).sort((a, b) => a.at - b.at);
  const recent = myExams.slice(-RECENT_EXAMS);
  const examAvg = recent.length ? recent.reduce((s, e) => s + e.correct / e.total, 0) / recent.length : null;

  const w = examAvg === null ? READINESS_WEIGHTS.noExam : READINESS_WEIGHTS.withExam;
  const readiness = Math.round(100 * (w.exam * (examAvg ?? 0) + w.accuracy * accuracy + w.coverage * coverage));
  const level = READINESS_LEVELS.find((l) => readiness >= l.min)!;

  return {
    hasData: mine.length > 0 || myExams.length > 0,
    totalAttempts: mine.length,
    answered,
    totalQuestions: questions.length,
    domains,
    skills: skillStats(cert, questions, latest),
    weakest,
    traps: [...traps].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count),
    exams: myExams.map((e) => ({ ...e, percent: Math.round((e.correct / e.total) * 100) })),
    review: summarize(review),
    readiness: {
      score: readiness,
      level,
      weights: w,
      parts: { exam: examAvg, accuracy, coverage },
      recentCount: recent.length,
      passMark: PASS_PERCENT,
    },
  };
}

export type Stats = ReturnType<typeof computeStats>;
