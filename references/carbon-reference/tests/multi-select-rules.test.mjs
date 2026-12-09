import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractMultiSelectRules } from "../multi-select-rules.mjs";
const sourceRoot =
  process.env.CAREFLOW_REFERENCE_ROOT ??
  new URL("../../..", import.meta.url).pathname;
async function source() {
  const [multiselect, fluid] = await Promise.all([
    readFile(
      `${sourceRoot}/references/carbon-reference/node_modules/@carbon/styles/scss/components/multiselect/_multiselect.scss`,
      "utf8",
    ),
    readFile(
      `${sourceRoot}/references/carbon-reference/node_modules/@carbon/styles/scss/components/fluid-multiselect/_fluid-multiselect.scss`,
      "utf8",
    ),
  ]);
  return { multiselect, fluid };
}
test("MultiSelect 고유 치수 네 개를 고정 SCSS에서 추출한다", async () => {
  assert.deepEqual(extractMultiSelectRules(await source()), {
    "--cds-multi-select-checkbox-padding-inline-start": "1.75rem",
    "--cds-multi-select-checkbox-check-block-offset": "0.3125rem",
    "--cds-multi-select-checkbox-mixed-block-offset": "0.5625rem",
    "--cds-multi-select-fluid-tag-margin-block-start": "1.25rem",
  });
});
test("원본의 체크박스·Fluid 태그 규격이 빠지면 실패한다", async () => {
  const original = await source();
  for (const [key, raw] of [
    ["multiselect", "padding-inline-start: convert.to-rem(28px);"],
    ["multiselect", "inset-block-start: convert.to-rem(5px);"],
    ["multiselect", "inset-block-start: convert.to-rem(9px);"],
    ["fluid", "margin-block-start: 1.25rem;"],
  ]) {
    assert.throws(() =>
      extractMultiSelectRules({
        ...original,
        [key]: original[key].replace(raw, ""),
      }),
    );
  }
});
