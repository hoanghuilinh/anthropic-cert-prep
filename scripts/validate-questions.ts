// Kiểm tra dữ liệu câu hỏi: chạy `npm run validate` (cũng chạy tự động trước `npm run build`).
// Node 24 chạy thẳng file .ts (type stripping), không cần cài thêm gì.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CERTS } from "../src/data/certs.ts";
import { TRAP_TAGS, type Question } from "../src/lib/types.ts";
import { GLOSSARY } from "../src/data/glossary.ts";
import { LESSONS, readingMinutes } from "../src/data/lessons/index.ts";

const dir = join(import.meta.dirname, "..", "src", "data", "questions");
const errors: string[] = [];

// Bài học: slug duy nhất, domain hợp lệ, thuật ngữ có trong bảng thuật ngữ.
const lessonSlugs = new Set(LESSONS.map((l) => l.slug));
if (lessonSlugs.size !== LESSONS.length) errors.push("bài học: có slug bị trùng");
const termIds = new Set(GLOSSARY.map((t) => t.id));
const ccaoDomains = new Set(CERTS[0].domains.map((d) => d.id));
for (const l of LESSONS) {
  if (!l.slug.startsWith(l.domain + "/")) errors.push(`bài ${l.slug}: slug không bắt đầu bằng domain ${l.domain}`);
  if (!ccaoDomains.has(l.domain)) errors.push(`bài ${l.slug}: domain "${l.domain}" không có trong CCAO-F`);
  for (const t of l.terms) if (!termIds.has(t)) errors.push(`bài ${l.slug}: thuật ngữ "${t}" không có trong bảng thuật ngữ`);
  if (!l.sources.length) errors.push(`bài ${l.slug}: thiếu tài liệu chính thức`);
  const d = l.depth;
  if (!d) errors.push(`bài ${l.slug}: thiếu phần đào sâu (src/data/lessons/depth)`);
  else {
    if (d.why.length < 2) errors.push(`bài ${l.slug}: cần ít nhất 2 đoạn "vì sao"`);
    if (d.contrasts.length < 1) errors.push(`bài ${l.slug}: cần ít nhất 1 ví dụ sai/đúng`);
    if (d.trapNotes.length < 2) errors.push(`bài ${l.slug}: cần ít nhất 2 bẫy kèm cách nhận ra`);
    if (d.confusions.length < 1) errors.push(`bài ${l.slug}: cần ít nhất 1 khái niệm dễ nhầm`);
    if (d.checklist.length < 3) errors.push(`bài ${l.slug}: checklist cần ít nhất 3 mục`);
  }
  const minutes = readingMinutes(l);
  if (minutes < 3 || minutes > 5) errors.push(`bài ${l.slug}: thời gian đọc ${minutes} phút, ngoài khoảng 3–5`);
}
const ids = new Set<string>();
let total = 0;

// <cert>.json hoặc <cert>/<domain>.json
const files: { file: string; certSlug: string; domain?: string }[] = [];
for (const entry of readdirSync(dir, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith(".json")) {
    files.push({ file: entry.name, certSlug: entry.name.replace(/\.json$/, "") });
  } else if (entry.isDirectory()) {
    for (const f of readdirSync(join(dir, entry.name)).filter((f) => f.endsWith(".json"))) {
      files.push({ file: `${entry.name}/${f}`, certSlug: entry.name, domain: f.replace(/\.json$/, "") });
    }
  }
}

const perCert: Record<string, number> = {};
for (const { file, certSlug, domain: fileDomain } of files) {
  const list = JSON.parse(readFileSync(join(dir, file), "utf8")) as Question[];
  const expectedCert = certSlug.toUpperCase();
  perCert[expectedCert] = (perCert[expectedCert] ?? 0) + list.length;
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
    if (fileDomain && q.domain !== fileDomain) err(`domain là "${q.domain}" nhưng nằm trong file ${fileDomain}.json`);
    for (const s of q.sources ?? []) if (!s.title || !/^https:\/\//.test(s.url)) err(`source không hợp lệ: ${s.url}`);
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
    if (q.steps) {
      const n = q.steps.length;
      if (n < 3) err("câu thứ tự cần ít nhất 3 bước");
      for (const s of q.steps) if (!s.en || !s.vi) err("bước thiếu en hoặc vi");
      for (const o of q.options) {
        const seq = o.en.split(",").map((x) => Number(x.trim()));
        const ok = seq.length === n && new Set(seq).size === n && seq.every((x) => x >= 1 && x <= n);
        if (!ok) err(`đáp án ${o.key} không phải một thứ tự hợp lệ của 1..${n}`);
      }
      if (q.type !== "single") err("câu thứ tự phải là single");
    }
    const stems = (q.keywords ?? []).map((k) => k.stem.toLowerCase());
    if (new Set(stems).size !== stems.length) err("hai cặp từ khoá dùng trùng cụm trong đề (chỉ hiện được một số)");
    for (const k of q.keywords ?? []) {
      if (!q.stem.en.toLowerCase().includes(k.stem.toLowerCase())) err(`từ khoá "${k.stem}" không có trong stem.en`);
      if (!correctText.some((t) => t.includes(k.option.toLowerCase()))) err(`từ khoá "${k.option}" không có trong đáp án đúng`);
    }
    for (const t of q.trapTags ?? []) if (!(t in TRAP_TAGS)) err(`trapTag "${t}" không hợp lệ`);
    for (const f of ["tip", "asks", "lessonRef"] as const) if (!q[f]) err(`thiếu ${f}`);
    if (cert?.status === "active" && q.lessonRef && !lessonSlugs.has(q.lessonRef)) err(`lessonRef "${q.lessonRef}" chưa có bài học`);
  }
}

if (errors.length) {
  console.error(`Dữ liệu câu hỏi có ${errors.length} lỗi:\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log(`OK: ${total} câu hỏi hợp lệ.`, perCert);
