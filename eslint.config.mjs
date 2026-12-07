import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Icon: chỉ Kubai Icons, Layered ("kubai-icons-react") và Line ("kubai-icons-react/line"). Danh sách cấm
// dùng chung với scripts/check-icons.mjs (chạy trong lint và build).
import { BANNED_IMPORT_PATTERNS, ICON_MESSAGE } from "./scripts/banned-icons.mjs";

// Dữ liệu trên máy (localStorage) đọc qua useStoredValue / useStoredState / useSrsItems,
// thời gian hiện tại qua useNow (src/lib/storage.ts), nên giữ mặc định của React Compiler.
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "no-restricted-imports": ["error", { patterns: [{ group: BANNED_IMPORT_PATTERNS, message: ICON_MESSAGE }] }],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "data/**"]),
]);

export default eslintConfig;
