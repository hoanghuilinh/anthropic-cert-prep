// Kiểm tra dữ liệu câu hỏi: chạy `npm run validate` (cũng chạy tự động trước `npm run build`).
// Node 24 chạy thẳng file .ts (type stripping), không cần cài thêm gì.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CERTS } from "../src/data/certs.ts";
import { TRAP_TAGS, type Question } from "../src/lib/types.ts";

const dir = join(import.meta.dirname, "..", "src", "data", "questions");
const errors: string[] = [];
const ids = new Set<string>();
let total = 0;

for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  const list = JSON.parse(readFileSync(join(dir, file), "utf8")) as Question[];
  const expectedCert = file.replace(/\.json$/, "").toUpperCase();
  const cert = CERTS.find((c) => c.code === expectedCert);
  if (!cert) errors.push(`${file}: không có chứng chỉ ${expectedCert} trong certs.ts`);

  for (const q of list) {
    total++;
    const at = `${file} › ${q.id ?? "(thiếu id)"}`;
    const err = (m: string) => errors.push(`${at}: ${m}`);

    if (!q.id) err("thiếu id");
    else if (ids.has(q.id)) err("id bị trùng");
    else ids.add(q.id);
    if (q.cert !== expectedCert) err(`cert là ${q.cert}, nhưng file thuộc ${expectedCert}`);
    if (cert && !cert.domains.some((d) => d.id === q.domain)) err(`domain "${q.domain}" chưa khai báo cho ${expectedCert}`);
    if (!q.stem?.en || !q.stem?.vi) err("stem thiếu en hoặc vi");

    const keys = new Set<string>();
    for (const o of q.options ?? []) {
      if (keys.has(o.key)) err(`đáp án ${o.key} bị trùng`);
      keys.add(o.key);
      if (!o.en || !o.vi) err(`đáp án ${o.key} thiếu en hoặc vi`);
      if (!o.why) err(`đáp án ${o.key} thiếu giải thích (why)`);
    }
    if ((q.options?.length ?? 0) < 2) err("cần ít nhất 2 đáp án");

    const answer = q.answer ?? [];
    for (const a of answer) if (!keys.has(a)) err(`answer ${a} không có trong options`);
    if (q.type === "single" && answer.length !== 1) err("single phải có đúng 1 đáp án đúng");
    if (q.type === "multi" && answer.length < 2) err("multi phải có từ 2 đáp án đúng");

    const correctText = q.options.filter((o) => answer.includes(o.key)).map((o) => o.en.toLowerCase());
    for (const k of q.keywords ?? []) {
      if (!q.stem.en.toLowerCase().includes(k.stem.toLowerCase())) err(`từ khoá "${k.stem}" không có trong stem.en`);
      if (!correctText.some((t) => t.includes(k.option.toLowerCase()))) err(`từ khoá "${k.option}" không có trong đáp án đúng`);
    }
    for (const t of q.trapTags ?? []) if (!(t in TRAP_TAGS)) err(`trapTag "${t}" không hợp lệ`);
    for (const f of ["tip", "asks", "lessonRef"] as const) if (!q[f]) err(`thiếu ${f}`);
  }
}

if (errors.length) {
  console.error(`Dữ liệu câu hỏi có ${errors.length} lỗi:\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log(`OK: ${total} câu hỏi hợp lệ.`);
