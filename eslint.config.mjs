import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import prettier from "eslint-config-prettier";
import svelte from "eslint-plugin-svelte";
import globals from "globals";
import ts from "typescript-eslint";
import ui from "./scripts/eslint/index.mjs";
import magicNumbers from "./scripts/eslint/no-magic-numbers.mjs";
const plugin = { rules: { ...ui.rules, "no-magic-numbers": magicNumbers } };
export default defineConfig(
  {
    ignores: [
      "**/node_modules/**",
      "**/.svelte-kit/**",
      "dist/**",
      "output/**",
      ".playwright-cli/**",
      "references/carbon-reference/upstream/**",
      "references/docs/upstream/**",
    ],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  { files: ["**/*.{ts,svelte}"], extends: [ts.configs.recommended] },
  svelte.configs.recommended,
  {
    files: [
      "src/**/*.{ts,js,svelte}",
      "preview/**/*.{ts,svelte}",
      "scripts/component-tests/*.mjs",
      "scripts/package-tests/*.mjs",
      "scripts/fixtures/**/src/**/*.{ts,svelte}",
    ],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["src/**/*.{ts,js,svelte}"],
    plugins: { ui: plugin },
    rules: { "ui/no-magic-numbers": "error" },
  },
  {
    files: ["src/**/*.svelte"],
    plugins: { ui: plugin },
    rules: {
      "ui/layout-spacing": "error",
      "ui/component-width": "error",
      "ui/form-width": "error",
    },
  },
  {
    files: ["**/*.svelte", "**/*.svelte.ts"],
    languageOptions: {
      parserOptions: {
        parser: ts.parser,
        extraFileExtensions: [".svelte"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  { linterOptions: { reportUnusedDisableDirectives: "error" } },
  prettier,
  svelte.configs.prettier,
);
