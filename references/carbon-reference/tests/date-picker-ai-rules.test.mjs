import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  validateDatePickerAIRules,
  extractDatePickerSvelteIconPadding,
} from "../date-picker-ai-rules.mjs";

test("DatePicker AI는 기존 위치·간격 역할을 재사용한다", async () => {
  const source = (name) =>
    readFile(
      new URL(
        `../node_modules/@carbon/styles/scss/components/${name}/_${name}.scss`,
        import.meta.url,
      ),
      "utf8",
    );
  const [date, fluid] = await Promise.all([
    source("date-picker"),
    source("fluid-date-picker"),
  ]);
  assert.deepEqual(validateDatePickerAIRules(date, fluid), {
    end: "--cds-spacing-08",
    padding: "--cds-spacing-10",
    genericHeight: "--cds-spacing-05",
    fluidTop: "--cds-date-picker-fluid-icon-offset",
  });
  assert.throws(
    () =>
      validateDatePickerAIRules(
        date.replace(
          "inset-inline-end: $spacing-08;",
          "inset-inline-end: $spacing-07;",
        ),
        fluid,
      ),
    /끝 위치/,
  );
  assert.throws(
    () =>
      validateDatePickerAIRules(
        date,
        fluid.replace(
          /(\/\/ AI Label styles[^]*?inset-block-start:\s*)convert\.to-rem\(43px\)/,
          "$1convert.to-rem(42px)",
        ),
      ),
    /Fluid 날짜 AI 위치/,
  );
  const tokens = JSON.parse(
    await readFile(new URL("../carbon-tokens.json", import.meta.url), "utf8"),
  );
  assert.ok(
    JSON.stringify(tokens).includes("2.6875rem"),
    "기존 Fluid 아이콘 43px 역할을 재사용한다",
  );
});

test("고정 Svelte의 날짜 아이콘·지우기 여백을 별도 프로필로 보관한다", async () => {
  const css = await readFile(
    new URL(
      "../node_modules/carbon-components-svelte/css/white.css",
      import.meta.url,
    ),
    "utf8",
  );
  assert.deepEqual(extractDatePickerSvelteIconPadding(css), {
    icon: 48,
    rangeIcon: 32,
    clear: 48,
    rangeClear: 36,
    clearWithIcon: 64,
    clearIconEnd: 36,
  });
  assert.throws(
    () =>
      extractDatePickerSvelteIconPadding(
        css.replace(
          ".bx--date-picker__input--with-icon{padding-right:3rem}",
          "",
        ),
      ),
    /아이콘 여백/,
  );
});
