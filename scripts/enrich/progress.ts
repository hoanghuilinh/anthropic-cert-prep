// Cập nhật docs/ENRICHMENT-PROGRESS.md: câu team nào đã làm giàu, câu nào chưa.
//   npm run enrich:progress
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", "..");
const teamDir = join(root, "src", "data", "questions", "ccao-f", "team");
const TOTAL = 810;

const done = new Map<number, { file: string; domain: string; type: string }>();
for (const f of readdirSync(teamDir).filter((f) => f.endsWith(".json"))) {
  for (const q of JSON.parse(readFileSync(join(teamDir, f), "utf8"))) done.set(q.original.n, { file: f, domain: q.domain, type: q.type });
}

const ranges: string[] = [];
let start: number | null = null;
for (let n = 1; n <= TOTAL + 1; n++) {
  const has = done.has(n) && n <= TOTAL;
  if (has && start === null) start = n;
  if (!has && start !== null) {
    ranges.push(start === n - 1 ? `${start}` : `${start}–${n - 1}`);
    start = null;
  }
}
let next = 1;
while (done.has(next)) next++;

const byDomain: Record<string, number> = {};
for (const v of done.values()) byDomain[v.domain] = (byDomain[v.domain] ?? 0) + 1;

const rows: string[] = [];
for (let s = 1; s <= TOTAL; s += 50) {
  const e = Math.min(s + 49, TOTAL);
  let c = 0;
  for (let n = s; n <= e; n++) if (done.has(n)) c++;
  rows.push(`| ${s}–${e} | ${c}/${e - s + 1} | ${c === e - s + 1 ? "xong" : c ? "đang làm" : ""} |`);
}

const pct = Math.round((done.size / TOTAL) * 100);
const md = `# Tiến độ làm giàu 810 câu team (CCAO-F)

> File này do \`npm run enrich:progress\` tạo ra. Đừng sửa tay; chạy lại lệnh sau mỗi lô.

- Đã xong: **${done.size}/${TOTAL}** câu (${pct}%).
- Các khoảng đã xong: ${ranges.length ? ranges.join(", ") : "chưa có"}.
- Câu tiếp theo cần làm: **${next <= TOTAL ? next : "hết"}**.
- Theo domain: ${Object.entries(byDomain).sort((a, b) => b[1] - a[1]).map(([d, c]) => `${d} ${c}`).join(", ") || "chưa có"}.

| Khoảng | Đã xong | Trạng thái |
|---|---|---|
${rows.join("\n")}
`;
writeFileSync(join(root, "docs", "ENRICHMENT-PROGRESS.md"), md);
console.log(`Đã cập nhật docs/ENRICHMENT-PROGRESS.md: ${done.size}/${TOTAL}, câu tiếp theo ${next}.`);
