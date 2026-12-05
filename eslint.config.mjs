import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Static hosts serve each navigation directly from its exported HTML file.
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    ".cache/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
