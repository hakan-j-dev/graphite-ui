import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractDatePickerRules } from "../date-picker-rules.mjs";
import { referenceRoot } from "../verify.mjs";

// 실행 부품의 고유 치수가 실제 원본을 따르고 원본 변경을 놓치지 않는지 확인한다.
test("날짜·시간 고유 치수는 고정 SCSS에서 추출한다", async () => {
  const inputs = {};
  for (const [key, path] of Object.entries({
    datePicker: "date-picker/_date-picker.scss",
    flatpickr: "date-picker/_flatpickr.scss",
    fluidDatePicker: "fluid-date-picker/_fluid-date-picker.scss",
    timePicker: "time-picker/_time-picker.scss",
  }))
    inputs[key] = await readFile(
      new URL(
        `node_modules/@carbon/styles/scss/components/${path}`,
        referenceRoot,
      ),
      "utf8",
    );
  inputs.svelte = await readFile(
    new URL(
      "node_modules/carbon-components-svelte/css/white.css",
      referenceRoot,
    ),
    "utf8",
  );
  const result = extractDatePickerRules(inputs);
  assert.deepEqual(result, {
    "--cds-date-picker-fluid-skeleton-value-offset": "2.25rem",
    "--cds-date-picker-select-calendar-height": "14rem",
    "--cds-date-picker-range-gap": "0.0625rem",
    "--cds-date-picker-select-grid-margin-block-start": ".625rem",
    "--cds-date-picker-select-grid-margin-inline": ".0625rem",
    "--cds-date-picker-select-grid-margin-block-end": ".1875rem",
    "--cds-date-picker-select-grid-padding": ".625rem",

    "--cds-date-picker-simple-width": "7.5rem",
    "--cds-date-picker-simple-invalid-width": "9.5rem",
    "--cds-date-picker-short-width": "5.7rem",
    "--cds-date-picker-range-width": "8.96875rem",
    "--cds-date-picker-calendar-width": "18rem",
    "--cds-date-picker-calendar-height": "21rem",
    "--cds-date-picker-days-height": "15.375rem",
    "--cds-date-picker-month-height": "1.75rem",
    "--cds-date-picker-year-width": "3.75rem",
    "--cds-date-picker-year-arrow-left": "2.6rem",
    "--cds-date-picker-year-arrow-down": "0.6875rem",
    "--cds-date-picker-today-offset": "0.4375rem",
    "--cds-date-picker-fluid-label-offset": "0.8125rem",
    "--cds-date-picker-fluid-icon-offset": "2.6875rem",
    "--cds-time-picker-input-width": "4.875rem",
    "--cds-time-picker-error-width": "6.175rem",
  });
  for (const key of Object.keys(inputs))
    assert.throws(
      () => extractDatePickerRules({ ...inputs, [key]: "" }),
      /규격을 찾지 못했습니다/,
    );
  assert.throws(
    () =>
      extractDatePickerRules({
        ...inputs,
        fluidDatePicker: inputs.fluidDatePicker.replace(
          "padding: convert.to-rem(32px) $spacing-05 convert.to-rem(13px)",
          "padding: convert.to-rem(32px) $spacing-05 convert.to-rem(15px)",
        ),
      }),
    /치수가 달라졌습니다/,
  );
});
