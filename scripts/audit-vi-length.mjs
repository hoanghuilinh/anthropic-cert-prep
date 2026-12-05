// Đo xem bản tiếng Việt có làm lộ đáp án qua độ dài không (chạy: npm run audit:vi).
// So với bản tiếng Anh: nếu ở tiếng Việt đáp án đúng dài hơn hẳn mọi đáp án sai mà ở tiếng Anh thì không,
// người học có thể đoán đáp án bằng cách chọn câu dài nhất. Xem mục dịch trong docs/ENRICHMENT.md.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(import.meta.dirname, "..", "src/data/questions");
const files = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".json")) files.push(p);
  }
};
walk(dir);

const MARGIN = 1.1;
const groups = {};
const flagged = [];
const longestOnlyVi = [];
for (const f of files) {
  for (const q of JSON.parse(fs.readFileSync(f, "utf8"))) {
    if (q.steps || !q.options?.length) continue;
    const g = (groups[`${q.cert} ${q.source}`] ??= { n: 0, en: 0, vi: 0, singles: 0, longestEn: 0, longestVi: 0 });
    g.n++;
    const right = q.options.filter((o) => q.answer.includes(o.key));
    const wrong = q.options.filter((o) => !q.answer.includes(o.key));
    const ratio = (k) => Math.min(...right.map((o) => o[k].length)) / Math.max(...wrong.map((o) => o[k].length));
    const en = ratio("en") > MARGIN, vi = ratio("vi") > MARGIN;
    if (en) g.en++;
    if (vi) g.vi++;
    if (vi && !en) flagged.push(`${q.id} (vi ${ratio("vi").toFixed(2)}, en ${ratio("en").toFixed(2)})`);
    if (q.type === "single") {
      g.singles++;
      const longest = (k) => q.options.reduce((a, b) => (b[k].length > a[k].length ? b : a)).key;
      if (longest("en") === q.answer[0]) g.longestEn++;
      if (longest("vi") === q.answer[0]) g.longestVi++;
      if (longest("vi") === q.answer[0] && longest("en") !== q.answer[0]) longestOnlyVi.push(q.id);
    }
  }
}
console.log(`Đáp án đúng dài hơn mọi đáp án sai trên ${Math.round((MARGIN - 1) * 100)}% (EN | VI), và đáp án đúng dài nhất ở câu chọn 1:`);
for (const [k, g] of Object.entries(groups).sort())
  console.log(`  ${k.padEnd(14)} ${g.n} câu: EN ${g.en} | VI ${g.vi}   ·   dài nhất: EN ${g.longestEn}/${g.singles} | VI ${g.longestVi}/${g.singles}`);
console.log(`\nCâu mà chỉ bản tiếng Việt lộ đáp án (${flagged.length}):`);
for (const x of flagged) console.log("  " + x);
console.log(`\nCâu chọn 1 có đáp án đúng dài nhất chỉ ở bản tiếng Việt (${longestOnlyVi.length}):`);
if (longestOnlyVi.length) console.log("  " + longestOnlyVi.join(", "));
