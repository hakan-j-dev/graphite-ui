import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractListBoxRules } from "../list-box-rules.mjs";

const sources = async () => ({
  listBox: await readFile(
    new URL(
      "../node_modules/@carbon/styles/scss/components/list-box/_list-box.scss",
      import.meta.url,
    ),
    "utf8",
  ),
  fluid: await readFile(
    new URL(
      "../node_modules/@carbon/styles/scss/components/fluid-list-box/_fluid-list-box.scss",
      import.meta.url,
    ),
    "utf8",
  ),
});
test("ListBox의 입력·선택 해제·AI 고유 치수는 고정 원본에서 추출한다", async () => {
  const result = extractListBoxRules(await sources());
  assert.deepEqual(result, {
    "--cds-list-box-filled-padding": "4.375rem",
    "--cds-list-box-filled-status-padding": "6.5625rem",
    "--cds-list-box-filled-status-offset": "5.125rem",
    "--cds-list-box-selection-inline-offset": "2.8125rem",
    "--cds-list-box-selection-divider-margin": "2.0625rem",
    "--cds-list-box-ai-inline-offset":
      "calc(var(--cds-spacing-08) + 0.5625rem)",
    "--cds-list-box-ai-selected-inline-offset":
      "calc(var(--cds-spacing-10) + 1.125rem)",
    "--cds-list-box-ai-block-margin": "0.03125rem",
    "--cds-list-box-ai-divider-offset": "0.5625rem",
    "--cds-list-box-ai-status-offset": "5.0625rem",
    "--cds-list-box-ai-selected-status-offset": "7.125rem",
    "--cds-list-box-ai-filled-status-padding": "8.5625rem",
    "--cds-fluid-list-box-ai-block-offset": "2.625rem",
    "--cds-fluid-list-box-ai-filled-status-padding": "5.5rem",
    "--cds-fluid-list-box-selection-inline-offset": "2.5625rem",
  });
});
test("ListBox의 AI 원본 구성이 없으면 추출을 중단한다", async () => {
  const source = await sources();
  assert.throws(
    () => extractListBoxRules({ ...source, fluid: "" }),
    /원본 구성/,
  );
  assert.throws(
    () =>
      extractListBoxRules({
        ...source,
        listBox: source.listBox.replace("convert.to-rem(0.5px)", "0"),
      }),
    /AI 보정/,
  );
});
