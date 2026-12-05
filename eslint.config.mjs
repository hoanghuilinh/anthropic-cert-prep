import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Dữ liệu trên máy (localStorage) đọc qua useStoredValue / useStoredState / useSrsItems,
// thời gian hiện tại qua useNow (src/lib/storage.ts), nên giữ mặc định của React Compiler.
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "data/**"]),
]);

export default eslintConfig;
