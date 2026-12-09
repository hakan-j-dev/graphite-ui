import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractNumberInputAIRules } from "../number-input-ai-rules.mjs";

test("NumberInput AI의 gap과 Fluid 치수를 고정 원본에서 추출한다", async () => {
  const source = (name) =>
    readFile(
      new URL(
        `../node_modules/@carbon/styles/scss/components/${name}/_${name}.scss`,
        import.meta.url,
      ),
      "utf8",
    );
  const [number, fluid] = await Promise.all([
    source("number-input"),
    source("fluid-number-input"),
  ]);
  assert.deepEqual(extractNumberInputAIRules(number, fluid), {
    "--cds-number-input-ai-gap-min": "0.5625rem",
    "--cds-number-input-ai-gap-max": "1.0625rem",
    "--cds-fluid-number-input-ai-block-offset": "2.6875rem",
    "--cds-fluid-number-input-ai-status-inline-offset": "5.5rem",
    "--cds-fluid-number-input-ai-padding-inline-end": "7.5rem",
  });
  assert.throws(
    () =>
      extractNumberInputAIRules(
        number.replace("convert.to-rem(9px)", "$spacing-03"),
        fluid,
      ),
    /gap/,
  );
  assert.throws(
    () =>
      extractNumberInputAIRules(
        number,
        fluid.replaceAll("convert.to-rem(120px)", "$spacing-10"),
      ),
    /입력 여백/,
  );
});
