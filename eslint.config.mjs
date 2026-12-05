import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Tiến độ học nằm ở localStorage, chỉ đọc được sau khi trang đã chạy trên trình duyệt,
      // nên các component đọc nó trong useEffect rồi setState (tránh lệch HTML giữa server và
      // trình duyệt). Chuyển sang useSyncExternalStore thì bỏ được cảnh báo này.
      "react-hooks/set-state-in-effect": "warn",
      // Date.now() khi render để hiện "còn bao lâu", "đến hạn": giá trị đổi theo thời gian là chủ ý.
      "react-hooks/purity": "warn",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "data/**"]),
]);

export default eslintConfig;
