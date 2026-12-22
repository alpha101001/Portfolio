import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Checked here instead of in tsconfig.json, which also covers files Next.js generates.
    files: ["**/*.ts", "**/*.tsx"],
    rules: { "@typescript-eslint/no-unused-vars": "error" },
  },
  globalIgnores([".next/**", "out/**", "next-env.d.ts", "profile-drafts/**"]),
]);
