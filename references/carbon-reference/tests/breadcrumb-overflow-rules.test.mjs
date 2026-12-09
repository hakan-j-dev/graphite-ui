import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractBreadcrumbOverflowRules } from "../breadcrumb-overflow-rules.mjs";
test("Breadcrumb 넘침 메뉴 고유 치수는 고정 SCSS를 따른다", async () => {
  const source = await readFile(
    new URL(
      "../node_modules/@carbon/styles/scss/components/breadcrumb/_breadcrumb.scss",
      import.meta.url,
    ),
    "utf8",
  );
  assert.deepEqual(extractBreadcrumbOverflowRules(source), {
    "--cds-breadcrumb-overflow-height": "1.125rem",
    "--cds-breadcrumb-overflow-underline-width": "0.75rem",
    "--cds-breadcrumb-overflow-small-icon-offset": "0.1875rem",
    "--cds-breadcrumb-overflow-caret-size": "0.4375rem",
  });
  assert.throws(() =>
    extractBreadcrumbOverflowRules(
      source.replace("// Overflow Menu overrides", "// changed"),
    ),
  );
  assert.throws(() =>
    extractBreadcrumbOverflowRules(
      source.replace(
        "$caret-size: convert.to-rem(7px)",
        "$caret-size: changed",
      ),
    ),
  );
});
