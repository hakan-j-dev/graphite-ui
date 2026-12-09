#!/usr/bin/env node
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkCarbonBoundary } from "./check-carbon-boundary.mjs";
import { checkCarbonStyles } from "./check-carbon-styles.mjs";
import {
  checkFoundationSources,
  readApplicationSources,
} from "./check-ui-foundations.mjs";
import { checkLayoutSpacingSources } from "./check-layout-spacing.mjs";
import { checkComponentWidthSources } from "./check-component-width.mjs";
import { checkFormWidthSources } from "./check-form-width.mjs";
import { checkTypography } from "./check-typography.mjs";
import {
  checkTailwindSources,
  loadTailwindDesignSystem,
} from "./check-tailwind-classes.mjs";

if (process.argv[2] !== "check")
  throw new Error("사용법: graphite-ui check [프로젝트 경로]");
const root = resolve(process.argv[3] ?? process.cwd());
const sources = readApplicationSources(root);
const errors = [
  ...checkCarbonBoundary(root),
  ...checkFoundationSources(sources, undefined, {
    packageSources:
      root === resolve(fileURLToPath(new URL("../", import.meta.url))),
  }),
  ...checkLayoutSpacingSources(sources),
  ...checkComponentWidthSources(sources),
  ...checkFormWidthSources(sources),
  ...checkTypography(root),
  ...checkTailwindSources(sources, await loadTailwindDesignSystem(root)),
];
checkCarbonStyles(root);
if (errors.length) {
  console.error(
    errors
      .map((error) =>
        typeof error === "string"
          ? error
          : `${error.file}:${error.line} ${error.message}`,
      )
      .join("\n"),
  );
  process.exitCode = 1;
} else console.log("UI 계약 검사 완료");
