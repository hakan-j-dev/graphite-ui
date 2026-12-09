import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { generateFoundations } from "../runtime-css.mjs";
import { createSnapshot } from "../export-tokens.mjs";
import { referenceRoot } from "../verify.mjs";
import { extractToggleRules } from "../toggle-rules.mjs";
import { extractChoiceRules } from "../choice-rules.mjs";
import { extractTextInputRules } from "../text-input-rules.mjs";
import { extractCopyRules, extractCopyTypography } from "../copy-rules.mjs";

const source = (path) =>
  readFile(
    new URL(`node_modules/@carbon/styles/scss/${path}`, referenceRoot),
    "utf8",
  );
test("입력·선택·토글·복사 고유 규격은 실제 원본에서 추출하고 형식 변경을 거부한다", async () => {
  const snapshot = await createSnapshot();
  const values = snapshot.componentStyles.properties;
  assert.throws(
    () =>
      generateFoundations({
        ...snapshot,
        componentStyles: {
          ...snapshot.componentStyles,
          properties: { properties: {} },
        },
      }),
    /부품 고유 CSS 속성/,
  );
  assert.throws(
    () =>
      generateFoundations({
        ...snapshot,
        componentStyles: {
          ...snapshot.componentStyles,
          properties: { "--cds-example": {} },
        },
      }),
    /부품 고유 CSS 속성/,
  );
  for (const [name, value] of Object.entries({
    "--cds-toggle-radius": "0.75rem",
    "--cds-text-input-inline-label-max-width": "8.875rem",
    "--cds-fluid-text-input-label-offset": "0.8125rem",
    "--cds-fluid-text-input-padding-block-end": "0.8125rem",
    "--cds-fluid-text-input-status-offset": "5rem",
    "--cds-fluid-password-input-toggle-offset": "1.625rem",
    "--cds-toggle-knob-size": "1.125rem",
    "--cds-toggle-small-knob-size": "0.625rem",
    "--cds-toggle-knob-inset": "0.1875rem",
    "--cds-toggle-check-height": "0.3125rem",
    "--cds-toggle-check-width": "0.375rem",
    "--cds-radio-appearance-size": "1.125rem",
    "--cds-choice-skeleton-label-width": "6.25rem",
    "--cds-code-snippet-max-inline-size": "48rem",
    "--cds-code-snippet-skeleton-multi-height": "6.125rem",
    "--cds-code-snippet-skeleton-single-height": "3.5rem",
  }))
    assert.equal(values[name], value, name);
  assert.equal(snapshot.typography.components.values.copyButton.fontSize, "0");
  const [toggle, checkbox, radio, text, fluid, snippet, mixins, copy, svelte] =
    await Promise.all([
      source("components/toggle/_toggle.scss"),
      source("components/checkbox/_checkbox.scss"),
      source("components/radio-button/_radio-button.scss"),
      source("components/text-input/_text-input.scss"),
      source("components/fluid-text-input/_fluid-text-input.scss"),
      source("components/code-snippet/_code-snippet.scss"),
      source("components/code-snippet/_mixins.scss"),
      source("components/copy-button/_copy-button.scss"),
      readFile(
        new URL(
          "node_modules/carbon-components-svelte/css/white.css",
          referenceRoot,
        ),
        "utf8",
      ),
    ]);
  assert.throws(
    () =>
      extractToggleRules(
        toggle.replace("convert.to-rem(18px)", "auto"),
        svelte,
      ),
    /Toggle 원본/,
  );
  assert.throws(
    () =>
      extractToggleRules(
        toggle,
        svelte.replace(".bx--toggle__invalid-icon{", ".removed-icon{"),
      ),
    /Toggle 원본/,
  );
  assert.throws(
    () =>
      extractChoiceRules({
        checkbox,
        radio: radio.replace(
          ".#{$prefix}--radio-button__appearance {",
          ".removed-appearance {",
        ),
      }),
    /선택 컨트롤 원본/,
  );
  assert.throws(
    () =>
      extractTextInputRules({
        text,
        fluid: fluid.replaceAll("convert.to-rem(13px)", "auto"),
      }),
    /TextInput 원본/,
  );
  assert.throws(
    () =>
      extractCopyRules(
        snippet,
        mixins.replace("convert.to-rem(768px)", "auto"),
      ),
    /Copy 원본/,
  );
  assert.throws(
    () =>
      extractCopyTypography(
        copy.replace("font-size: 0;", "font-size: 1rem;"),
        {},
      ),
    /Copy 글자/,
  );
});
