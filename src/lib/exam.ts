import type { Cert, Domain, OptionKey, Question, QuestionSetId, TrapTag } from "./types.ts";

/** Trường cần để chấm điểm (đủ với cả Question lẫn QuestionMeta). */
export type Scorable = Pick<Question, "id" | "domain" | "answer" | "trapTags">;

/**
 * Cấu hình Thi thử theo đề thật CCAO-F (exam guide v1.1, áp dụng từ 7/12/2026):
 * 70 câu trong 120 phút, 60 câu tính điểm và 10 câu thử nghiệm không tính điểm,
 * thí sinh không biết câu nào không tính. Đề đầy đủ mô phỏng đúng như vậy.
 * Đề ngắn giữ cùng nhịp (khoảng 1,7 phút mỗi câu), không có câu thử nghiệm.
 * Đổi định dạng đề thì sửa ở đây và ghi nguồn vào docs/HANDOFF.md.
 */
export const EXAM_PRESETS = [
  { id: "short", label: "Đề ngắn", count: 20, minutes: 35, unscored: 0 },
  { id: "full", label: "Đề đầy đủ", count: 70, minutes: 120, unscored: 10 },
] as const;
export type ExamPresetId = (typeof EXAM_PRESETS)[number]["id"];
export const DEFAULT_PRESET: ExamPresetId = "full";
/**
 * Mốc đạt tham khảo. Đề thật chấm theo thang 100–1000, đạt từ 720 điểm (điểm quy đổi,
 * không phải đúng 72% số câu), nên app chỉ dùng 70% làm mốc ước lượng.
 */
export const PASS_PERCENT = 70;

export interface ExamSession {
  cert: string;
  preset: ExamPresetId;
  /** Bộ đề dùng để chọn câu ("all" hoặc mã bộ đề). Bản ghi cũ không có trường này = tất cả. */
  set?: QuestionSetId | "all";
  ids: string[];
  /**
   * Thứ tự hiển thị đáp án của từng câu (xáo khi bắt đầu, để không nhớ vị trí).
   * Bài làm cũ không có trường này = thứ tự gốc. Đáp án lưu theo mã gốc.
   */
  order?: Record<string, OptionKey[]>;
  answers: Record<string, OptionKey[]>;
  /** Câu thử nghiệm không tính điểm (chọn ngẫu nhiên, chỉ lộ ra sau khi nộp). Bài cũ không có = tính hết. */
  unscored?: string[];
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

/** Xáo theo seed (cùng seed thì cùng thứ tự), dùng khi cần thứ tự ổn định qua các lần render. */
export function seededShuffle<T>(arr: T[], seed: number): T[] {
  // mulberry32
  let t = seed >>> 0;
  const rand = () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Chọn câu theo tỷ lệ domain rồi xáo thứ tự để các domain xen kẽ nhau.
 * Tỷ lệ: trọng số đích của domain (Domain.weight, giống đề thật) nếu có, nếu không thì
 * theo số câu mỗi domain trong pool. Chia bằng phần dư lớn nhất; domain không đủ câu thì
 * lấy hết và chia phần thiếu cho các domain còn lại theo cùng tỷ lệ.
 */
export function pickQuestions<T extends Pick<Question, "domain">>(
  pool: T[],
  count: number,
  domains: Pick<Domain, "id" | "weight">[] = [],
): T[] {
  const n = Math.min(count, pool.length);
  const byDomain = new Map<string, T[]>();
  for (const q of pool) byDomain.set(q.domain, [...(byDomain.get(q.domain) ?? []), q]);
  const weightOf = new Map(domains.map((d) => [d.id, d.weight]));
  const useWeights = [...byDomain.keys()].every((id) => (weightOf.get(id) ?? 0) > 0);

  const groups = [...byDomain].map(([domain, qs]) => ({
    domain,
    qs,
    weight: useWeights ? weightOf.get(domain)! : qs.length,
    take: 0,
  }));
  let left = n;
  let open = groups;
  // Mỗi vòng chia phần còn lại cho các domain còn chỗ; vòng sau chỉ xử lý phần bị giới hạn bởi số câu.
  while (left > 0 && open.length > 0) {
    const total = open.reduce((s, g) => s + g.weight, 0);
    const shares = open.map((g) => {
      const exact = (g.weight / total) * left;
      const take = Math.min(Math.floor(exact), g.qs.length - g.take);
      return { g, take, rest: exact - Math.floor(exact) };
    });
    let given = shares.reduce((s, x) => s + x.take, 0);
    for (const x of shares) x.g.take += x.take;
    for (const x of [...shares].sort((a, b) => b.rest - a.rest)) {
      if (given >= left) break;
      if (x.g.take < x.g.qs.length) {
        x.g.take++;
        given++;
      }
    }
    if (given === 0) break;
    left -= given;
    open = open.filter((g) => g.take < g.qs.length);
  }
  return shuffle(groups.flatMap((g) => shuffle(g.qs).slice(0, g.take)));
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
  const skip = new Set(session.unscored ?? []);
  const qs = session.ids
    .filter((id) => !skip.has(id))
    .map((id) => byId.get(id))
    .filter((q): q is Scorable => !!q);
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
