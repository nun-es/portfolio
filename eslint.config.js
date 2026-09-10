import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.node },
    },
    rules: {
      "no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
      ],
      "no-constant-binary-expression": "error",
    },
  },
  {
    files: [
      "assets/**/*.js",
      "src/client/**/*.js",
      "tests/e2e/**/*.js",
      "script.js",
    ],
    languageOptions: { globals: { ...globals.browser } },
  },
];
