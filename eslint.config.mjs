/**
 * ESLint config for the Next.js app.
 * Uses the Next.js core-web-vitals rules, including React and hooks checks.
 */

import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      // Static export with unoptimized images: keep the original img tags so markup stays the same.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

export default eslintConfig
