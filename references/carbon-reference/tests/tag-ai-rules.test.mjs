import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractTagAIRules } from "../tag-ai-rules.mjs";

test("Tag AI 필터의 고유 최소 너비는 원본 SCSS에서 읽는다", async () => {
  const source = await readFile(
    new URL(
      "../node_modules/@carbon/styles/scss/components/tag/_tag.scss",
      import.meta.url,
    ),
    "utf8",
  );
  assert.deepEqual(extractTagAIRules(source), {
    "--cds-tag-ai-filter-min-inline-size": "2.00875rem",
    "--cds-tag-ai-inline-margin-start": "0.0625rem",
  });
  assert.throws(() =>
    extractTagAIRules(source.replace("// AILabel styles", "// changed")),
  );
  assert.throws(() =>
    extractTagAIRules(
      source.replace("convert.to-rem(32.14px)", "calc(32.14px)"),
    ),
  );
});
