// Tạo file nháp cho một lô câu team từ dữ liệu gốc.
//   npm run enrich:prepare -- 21 45
// Kết quả: data/drafts/ccao-f/0021-0045.json với các trường đã điền sẵn từ bản gốc
// (đề, đáp án, đáp án đúng, giải thích gốc, link tài liệu, các bước của câu thứ tự)
// và "TODO" ở những chỗ cần viết (bản dịch, why, từ khoá, mẹo nhớ, domain, lessonRef...).
// Viết xong: chuyển file sang src/data/questions/ccao-f/team/, thêm dòng import vào team/index.ts,
// chạy npm run validate và npm run enrich:progress. Xem docs/ENRICHMENT.md.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", "..");
const [fromArg, toArg] = process.argv.slice(2);
const from = Number(fromArg);
const to = Number(toArg ?? fromArg);
if (!from || !to || to < from) {
  console.error("Cách dùng: npm run enrich:prepare -- <từ> <đến>   ví dụ: npm run enrich:prepare -- 21 45");
  process.exit(1);
}

type Src = { n: number; type: string; question: string; options: { key: string; text: string }[]; correct: string[]; explanation: string; links?: { text: string; href: string }[] };
const bank: Src[] = JSON.parse(readFileSync(join(root, "data", "source", "ccao-f-810.json"), "utf8")).questions;

// Gợi ý domain theo link tài liệu, dùng id 7 nhóm cũ (docs/ccao-f-analysis.md). Domain trong app nay là 6 domain chính thức
// (docs/exam-guide-ccao-f.md): chỉ coi đây là gợi ý chủ đề, chốt domain theo kỹ năng chính thức.
const RULES: [string, RegExp][] = [
  ["ai-fluency", /4-ds-of-ai-fluency|ai-fluency|teaching-and-learning-ai|diligence-statement|discernment/],
  ["responsible-use", /legal\/aup|usage-policy|sensitive-data|owns-and-manages-the-data|roles-and-permissions|audit-logs|privacy\.|data-processor|commercial-terms|legal\/archive|discrimination|cowork-safely|role-based-permissions|project-sharing-for-your-organization|baa|tool-access/],
  ["reliability", /incorrect-or-misleading|develop-tests|strengthen-guardrails|evaluating-ai-systems|citations|links-that-don-t-work|mathematical-equations/],
  ["prompting", /prompt-isn-t-giving|prompt-engineering|introduction-to-prompt-design|adapt-content|context-engineering|use-case-guides/],
  ["projects-skills", /projects|what-are-projects|retrieval-augmented|personalization|chat-search-and-memory|incognito|memory-from-claude|skills/],
  ["models-context", /choosing-the-right-claude-model|about-claude\/models|effort|thinking|usage-limit|length-limits|context-window|claude-(haiku|opus|sonnet)|claude\/(haiku|opus|sonnet)/],
  ["features", /research|web-search|connectors|create-and-edit-files|create-files|artifacts|upload-files|excel|cowork|integrations|remote-mcp|claude-docs/],
];
function domainHint(q: Src): string {
  const votes: Record<string, number> = {};
  for (const l of q.links ?? []) for (const [d, re] of RULES) if (re.test(l.href)) { votes[d] = (votes[d] ?? 0) + 1; break; }
  return Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "?";
}

const isOrdering = (q: Src) => q.options.every((o) => /^\d(\s*,\s*\d)+$/.test(o.text.trim()));

function draft(q: Src) {
  const id = `ccao-f-${String(q.n).padStart(3, "0")}`;
  let stemEn = q.question.trim();
  let steps: { en: string; vi: string }[] | undefined;
  if (isOrdering(q)) {
    const parts = stemEn.split(/\n+\((\d+)\)\s*/);
    stemEn = parts[0].trim();
    steps = [];
    for (let i = 1; i < parts.length; i += 2) steps.push({ en: parts[i + 1].trim(), vi: "TODO" });
  }
  return {
    id,
    source: "team",
    original: { n: q.n, explanationEn: q.explanation.trim(), notes: [] as string[] },
    cert: "CCAO-F",
    domain: `TODO (gợi ý theo link: ${domainHint(q)})`,
    type: q.type === "MULTIPLE_CHOICE" ? "multi" : "single",
    stem: { en: stemEn, vi: "TODO" },
    ...(steps ? { steps } : {}),
    options: q.options.map((o) => ({ key: o.key, en: o.text.trim(), vi: steps ? o.text.trim() : "TODO", why: "TODO" })),
    answer: q.correct,
    keywords: [{ stem: "TODO cụm trong đề", option: "TODO cụm trong đáp án đúng" }],
    tip: "TODO",
    asks: "TODO",
    lessonRef: "TODO",
    trapTags: [] as string[],
    sources: (q.links ?? []).filter((l) => /^https:\/\//.test(l.href)).map((l) => ({ title: l.text.trim(), url: l.href })),
  };
}

const list = bank.filter((q) => q.n >= from && q.n <= to).map(draft);
const pad = (n: number) => String(n).padStart(4, "0");
const outDir = join(root, "data", "drafts", "ccao-f");
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${pad(from)}-${pad(to)}.json`);
if (existsSync(out)) {
  console.error(`Đã có ${out}, không ghi đè.`);
  process.exit(1);
}
writeFileSync(out, JSON.stringify(list, null, 2) + "\n");
console.log(`Đã tạo ${out} (${list.length} câu).`);
console.log(`Viết xong thì chuyển sang src/data/questions/ccao-f/team/${pad(from)}-${pad(to)}.json và thêm vào team/index.ts:`);
console.log(`  import batch${pad(from)} from "./${pad(from)}-${pad(to)}.json";   (rồi thêm batch${pad(from)} vào mảng)`);
