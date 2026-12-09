import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { extractSelectAIRules } from "../select-ai-rules.mjs";

const select = fs.readFileSync(
  new URL(
    "../node_modules/@carbon/styles/scss/components/select/_select.scss",
    import.meta.url,
  ),
  "utf8",
);
const fluid = fs.readFileSync(
  new URL(
    "../node_modules/@carbon/styles/scss/components/fluid-select/_fluid-select.scss",
    import.meta.url,
  ),
  "utf8",
);

test("고정 Select SCSS의 AI 위치와 구분선 계산을 읽는다", () => {
  assert.deepEqual(extractSelectAIRules({ select, fluid }).properties, {
    "--cds-select-ai-divider-width": "0.0625rem",
    "--cds-select-ai-inline-end": "calc(var(--cds-spacing-08) + 0.5625rem)",
    "--cds-select-ai-margin-block-start": "0.03125rem",
    "--cds-select-ai-revert-inline-end": "2.5625rem",
    "--cds-select-ai-divider-inline-offset":
      "calc(-1 * var(--cds-spacing-03) - 0.0625rem)",
    "--cds-fluid-select-ai-block-start": "2.625rem",
  });
});

test("장식 위치의 원본 구성이 없어지면 생성을 중단한다", () => {
  assert.throws(
    () =>
      extractSelectAIRules({
        select: select.replace("// AILabel styles", ""),
        fluid,
      }),
    /원본의 위치/,
  );
  assert.throws(
    () =>
      extractSelectAIRules({
        select,
        fluid: fluid.replace(
          "inset-inline-end: $spacing-09",
          "inset-inline-end: $spacing-08",
        ),
      }),
    /원본의 위치/,
  );
});
