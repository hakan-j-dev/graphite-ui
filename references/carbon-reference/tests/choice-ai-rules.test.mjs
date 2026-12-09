import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractChoiceAIRules } from "../choice-ai-rules.mjs";

test("고정 선택 컨트롤의 inline AI 보정과 원본 변경을 확인한다", async () => {
  const [checkbox, radio] = await Promise.all(
    ["checkbox/_checkbox.scss", "radio-button/_radio-button.scss"].map((file) =>
      readFile(
        new URL(
          `../node_modules/@carbon/styles/scss/components/${file}`,
          import.meta.url,
        ),
        "utf8",
      ),
    ),
  );
  const base = {
    fontSize: "0.875rem",
    fontWeight: "600",
    lineHeight: "normal",
  };
  const value = extractChoiceAIRules(checkbox, radio, base);
  assert.deepEqual(value.properties, {
    "--cds-choice-ai-inline-block-offset": "-0.0625rem",
  });
  assert.deepEqual(value.typography.choiceAILabelInline, {
    ...base,
    lineHeight: "inherit",
  });
  assert.throws(
    () =>
      extractChoiceAIRules(
        checkbox,
        radio.replaceAll("convert.to-rem(-1px)", "convert.to-rem(-2px)"),
        base,
      ),
    /다릅니다/,
  );
  assert.throws(
    () =>
      extractChoiceAIRules(
        checkbox.replaceAll("line-height: inherit", "line-height: normal"),
        radio,
        base,
      ),
    /바뀌었습니다/,
  );
});
