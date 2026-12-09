import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractSliderTooltipRules } from "../slider-rules.mjs";

test("Slider의 숨긴 입력 값 Tooltip은 원본 wrapper·icon Tooltip 규격을 추출한다", async () => {
  const source = (name) =>
    readFile(
      new URL(
        `../node_modules/@carbon/styles/scss/components/${name}/_${name}.scss`,
        import.meta.url,
      ),
      "utf8",
    );
  const [slider, tooltip] = await Promise.all([
    source("slider"),
    source("tooltip"),
  ]);
  assert.deepEqual(extractSliderTooltipRules(slider, tooltip), {
    "--cds-slider-tooltip-padding-inline": "var(--cds-spacing-03)",
    "--cds-slider-tooltip-single-gap": "var(--cds-spacing-03)",
    "--cds-slider-tooltip-range-gap": "0.25rem",
    "--cds-slider-tooltip-range-wrapper-inline-size": "1rem",
    "--cds-slider-tooltip-range-wrapper-block-size": "1.5rem",
  });
  assert.throws(
    () =>
      extractSliderTooltipRules(
        slider.replace(
          "'tooltip-padding-inline', $spacing-03",
          "'tooltip-padding-inline', $spacing-04",
        ),
        tooltip,
      ),
    /원본 간격/,
  );
  assert.throws(
    () =>
      extractSliderTooltipRules(
        slider.replace(
          "custom-property.get-var('popover-caret-height', $spacing-03)",
          "$spacing-03",
        ),
        tooltip,
      ),
    /원본 간격/,
  );
  assert.throws(
    () =>
      extractSliderTooltipRules(
        slider,
        tooltip.replace(
          /('popover-caret-height',\s*)convert\.to-rem\(4px\)/,
          "$1invalid",
        ),
      ),
    /값 Tooltip 범위 간격/,
  );
});
