// Kiểm tra icon: thất bại nếu package.json hoặc file nguồn dùng thư viện icon ngoài Kubai (Layered, Line).
// Chạy trong `npm run lint` và `npm run build` (Vercel build mỗi lần push và mỗi PR).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { BANNED_PACKAGES, BANNED_SOURCE_RE, ICON_MESSAGE } from "./banned-icons.mjs";

const root = new URL("..", import.meta.url).pathname;
const errors = [];

const matches = (name, pattern) =>
  pattern.endsWith("*") ? name.startsWith(pattern.slice(0, -1)) : name === pattern;

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
for (const field of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
  for (const name of Object.keys(pkg[field] ?? {})) {
    if (BANNED_PACKAGES.some((p) => matches(name, p))) errors.push(`package.json (${field}): ${name}`);
  }
}

const EXT = /\.(tsx?|jsx?|mjs|cjs|css|html|json)$/;
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (EXT.test(entry)) {
      readFileSync(path, "utf8")
        .split("\n")
        .forEach((line, i) => {
          if (BANNED_SOURCE_RE.test(line)) errors.push(`${relative(root, path)}:${i + 1}: ${line.trim().slice(0, 120)}`);
        });
    }
  }
}
for (const dir of ["src", "public"]) walk(join(root, dir));

if (errors.length) {
  console.error(`${ICON_MESSAGE}\n${errors.map((e) => `  ${e}`).join("\n")}`);
  process.exit(1);
}
console.log("check-icons: OK, chỉ có Kubai Icons (Layered, Line).");
