import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createSnapshot } from "../export-tokens.mjs";
import { generateRuntimeCss } from "../runtime-css.mjs";
import {
  extractAccordionVariants,
  extractTreeTypography,
  extractLoadingRules,
  extractProgressBarRules,
  extractLinkProperties,
  extractStructuredListRules,
} from "../component-rules.mjs";
import {
  extractProgressIndicatorRules,
  extractProgressIndicatorTypography,
} from "../progress-indicator-rules.mjs";
import { extractSliderRules } from "../slider-rules.mjs";
import { extractFormRules, extractFormTypography } from "../form-rules.mjs";
import { extractTextAreaRules } from "../text-area-rules.mjs";
import { extractNumberInputRules } from "../number-input-rules.mjs";
import { extractTabsRules } from "../tabs-rules.mjs";
import { extractFileUploaderRules } from "../file-uploader-rules.mjs";
import { extractPortalRules } from "../portal-rules.mjs";
import { extractTooltipContentRules } from "../tooltip-content-rules.mjs";
import { referenceRoot } from "../verify.mjs";

const source = (path) =>
  readFile(
    new URL(`node_modules/@carbon/styles/scss/${path}`, referenceRoot),
    "utf8",
  );

test("부품 고유 전환점·글자·로딩 모션은 원본 값을 생성하고 공통 척도를 바꾸지 않는다", async () => {
  const snapshot = await createSnapshot();
  const css = generateRuntimeCss(snapshot);
  assert.deepEqual(snapshot.componentStyles.variants, {
    "accordion-content-medium": "@container accordion (width >= 420px)",
    "accordion-content-wide": "@container accordion (width >= 640px)",
    "box-hide-above-lg": "(width >= 82rem)",
    "box-hide-above-md": "(width >= 66rem)",
    "box-hide-above-sm": "(width >= 42rem)",
    "box-hide-above-xlg": "(width >= 99rem)",
    "box-hide-below-lg": "(width <= 65.98rem)",
    "box-hide-below-max": "(width <= 98.98rem)",
    "box-hide-below-md": "(width <= 41.98rem)",
    "box-hide-below-xlg": "(width <= 81.98rem)",
    "file-uploader-filename-narrow": "(width <= 410px)",
    "page-header-grid-max": "(width >= 99rem)",
  });
  assert.equal(
    snapshot.typography.components.values.treeNodeLabel.lineHeight,
    "1.2",
  );
  assert.equal(
    snapshot.typography.components.values.treeNodeLabel.fontSize,
    snapshot.typography.fixed.bodyCompact01.fontSize,
  );
  assert.equal(snapshot.typography.fixed.bodyCompact01.lineHeight, 1.28572);
  assert.equal(
    snapshot.componentStyles.properties["--cds-loading-spin-duration"],
    "690ms",
  );
  assert.equal(
    snapshot.componentStyles.properties["--cds-loading-stop-duration"],
    "700ms",
  );
  assert.equal(
    snapshot.componentStyles.properties["--cds-loading-initial-duration"],
    "10ms",
  );
  assert.equal(
    snapshot.componentStyles.properties["--cds-loading-size"],
    "5.5rem",
  );
  assert.match(
    css["foundations.css"],
    /@custom-variant accordion-content-medium \(@container accordion \(width >= 420px\)\);/,
  );
  assert.match(css["type.css"], /@utility type-tree-node-label/);
  assert.match(css["type.css"], /@utility type-loading-small/);
});

test("컴포넌트 원본 구조가 달라지면 비슷한 수치로 계속하지 않는다", async () => {
  const [accordion, tree, vars, animation, loading, motion] = await Promise.all(
    [
      source("components/accordion/_accordion.scss"),
      source("components/treeview/_treeview.scss"),
      source("components/loading/_vars.scss"),
      source("components/loading/_animation.scss"),
      source("components/loading/_loading.scss"),
      source("_motion.scss"),
    ],
  );
  assert.throws(
    () =>
      extractAccordionVariants(
        accordion.replace(
          "padding-inline-end: 25%;",
          "padding-inline-end: 20%;",
        ),
      ),
    /원본 콘텐츠 전환점/,
  );
  assert.throws(
    () =>
      extractTreeTypography(
        tree.replace("line-height: 1.2;", "line-height: normal;"),
        {},
      ),
    /원본 글자 규격/,
  );
  assert.throws(
    () =>
      extractLoadingRules(
        vars.replace("$loading-size: 5.5rem;", ""),
        animation,
        loading,
        motion,
      ),
    /원본 치수·모션/,
  );
});

test("숫자·여러 줄 입력의 고유 치수와 선택적 Link 색상은 원본에서 생성한다", async () => {
  const snapshot = await createSnapshot();
  const values = snapshot.componentStyles.properties;
  assert.equal(values["--cds-number-input-min-width"], "9.375rem");
  assert.equal(values["--cds-form-skeleton-label-width"], "4.6875rem");
  assert.equal(values["--cds-form-skeleton-label-height"], "0.875rem");
  assert.equal(values["--cds-text-area-padding-block-start"], "0.6875rem");
  assert.equal(values["--cds-text-area-min-width"], "10rem");
  assert.equal(values["--cds-text-area-skeleton-height"], "6.25rem");
  assert.equal(
    values["--cds-fluid-text-area-invalid-padding-inline"],
    "0.875rem",
  );
  assert.equal(values["--cds-progress-bar-indeterminate-duration"], "1400ms");
  assert.equal(values["--cds-breadcrumb-skeleton-width"], "6.25rem");
  assert.equal(
    Number.parseFloat(values["--cds-breadcrumb-small-icon-size"]),
    0.875,
  );
  assert.equal(values["--cds-skeleton-placeholder-size"], "6.25rem");
  assert.equal(
    values["--cds-select-inline-invalid-padding-inline-end"],
    "3.5rem",
  );
  assert.equal(values["--cds-fluid-select-label-offset"], "0.8125rem");
  assert.equal(values["--cds-fluid-select-arrow-offset"], "2.125rem");
  assert.equal(values["--cds-fluid-select-status-offset"], "4.5625rem");
  assert.equal(values["--cds-fluid-select-skeleton-label-offset"], "2.25rem");
  for (const name of ["text", "hover-text", "visited-text", "focus-text"]) {
    assert.equal(values[`--cds-link-${name}-color`], "initial");
  }
});

test("새 입력·진행·링크의 원본 형식 변경은 추출 실패로 드러난다", async () => {
  const [text, fluid, number, numberFluid, form, fluidText, progress, link] =
    await Promise.all([
      source("components/text-area/_text-area.scss"),
      source("components/fluid-text-area/_fluid-text-area.scss"),
      source("components/number-input/_number-input.scss"),
      source("components/fluid-number-input/_fluid-number-input.scss"),
      source("components/form/_form.scss"),
      source("components/fluid-text-input/_fluid-text-input.scss"),
      source("components/progress-bar/_progress-bar.scss"),
      source("components/link/_link.scss"),
    ]);
  assert.throws(
    () =>
      extractTextAreaRules({
        text: text.replace("min-inline-size: 10rem;", ""),
        fluid,
      }),
    /TextArea 원본 치수/,
  );
  assert.throws(
    () =>
      extractNumberInputRules({
        number: number.replace("min-inline-size: 9.375rem;", ""),
        fluid: numberFluid,
        form,
        fluidText,
      }),
    /NumberInput 원본 최소 너비/,
  );
  assert.throws(
    () =>
      extractProgressBarRules(
        progress.replace("animation-duration: 1400ms;", ""),
      ),
    /ProgressBar 원본 모션/,
  );
  assert.throws(
    () =>
      extractLinkProperties(link.replace("'link-text-color'", "'other-color'")),
    /Link 원본 사용자 지정/,
  );
});

test("단계 진행·슬라이더·구조 목록의 고유 규격을 원본에서 생성한다", async () => {
  const snapshot = await createSnapshot();
  const values = snapshot.componentStyles.properties;
  assert.equal(
    snapshot.typography.components.values.progressIndicatorLabel.lineHeight,
    "1.45",
  );
  assert.equal(values["--cds-progress-indicator-step-width"], "8rem");
  assert.equal(values["--cds-progress-indicator-step-min-width"], "7rem");
  assert.equal(values["--cds-progress-indicator-icon-margin-top"], "0.625rem");
  assert.equal(values["--cds-progress-indicator-label-max-width"], "5.5rem");
  assert.equal(
    values["--cds-progress-indicator-optional-margin-top"],
    "1.75rem",
  );
  assert.equal(
    values["--cds-progress-indicator-vertical-step-min-height"],
    "3.625rem",
  );
  assert.equal(
    values["--cds-progress-indicator-skeleton-label-height"],
    "0.875rem",
  );
  assert.equal(
    values["--cds-progress-indicator-vertical-top-offset"],
    "0.0625rem",
  );
  assert.equal(values["--cds-structured-list-cell-max-inline-size"], "36rem");
  assert.equal(values["--cds-slider-min-inline-size"], "12.5rem");
  assert.equal(values["--cds-slider-max-inline-size"], "40rem");
  assert.equal(values["--cds-slider-thumb-size"], "0.875rem");
  assert.equal(values["--cds-slider-midpoint-offset"], "-0.3125rem");
  assert.equal(values["--cds-slider-thumb-track-cover-size"], "0.375rem");
  assert.equal(values["--cds-slider-skeleton-range-label-size"], "1.25rem");
  assert.equal(values["--cds-slider-vertical-block-size"], "12.5rem");
  const [progress, structured, slider] = await Promise.all([
    source("components/progress-indicator/_progress-indicator.scss"),
    source("components/structured-list/_structured-list.scss"),
    source("components/slider/_slider.scss"),
  ]);
  const svelte = await readFile(
    new URL("node_modules/carbon-components-svelte/css/all.css", referenceRoot),
    "utf8",
  );
  assert.throws(
    () =>
      extractProgressIndicatorRules(
        progress.replace(
          "inline-size: convert.to-rem(128px)",
          "inline-size: auto",
        ),
      ),
    /ProgressIndicator 원본 치수/,
  );
  assert.throws(
    () =>
      extractProgressIndicatorTypography(
        progress.replace("line-height: 1.45", "line-height: normal"),
        {},
      ),
    /ProgressIndicator 원본 글자/,
  );
  assert.throws(
    () =>
      extractStructuredListRules(
        structured.replace("max-inline-size: 36rem", "max-inline-size: none"),
      ),
    /StructuredList 원본 셀/,
  );
  assert.throws(
    () =>
      extractSliderRules(
        slider.replace(
          "min-inline-size: convert.to-rem(200px)",
          "min-inline-size: auto",
        ),
        svelte,
      ),
    /Slider 원본 치수/,
  );
  assert.throws(
    () =>
      extractSliderRules(
        slider,
        svelte.replace(
          /(\.bx--slider--vertical\{[^{}]*?)height:12\.5rem/,
          "$1height:auto",
        ),
      ),
    /Slider 원본 세로/,
  );
});

test("폼 레이블과 Svelte 전용 메시지 치수를 원본에서 생성한다", async () => {
  const snapshot = await createSnapshot();
  assert.equal(
    snapshot.typography.components.values.formLabel.lineHeight,
    "1rem",
  );
  assert.equal(
    Number.parseFloat(
      snapshot.componentStyles.properties["--cds-form-group-icon-margin-top"],
    ),
    0.0625,
  );
  assert.equal(
    Number.parseFloat(
      snapshot.componentStyles.properties["--cds-form-group-icon-margin-left"],
    ),
    0.1875,
  );
  assert.equal(
    Number.parseFloat(
      snapshot.componentStyles.properties["--cds-fluid-form-label-offset"],
    ),
    0.8125,
  );
  const form = await source("components/form/_form.scss");
  const svelte = await readFile(
    new URL(
      "node_modules/carbon-components-svelte/css/white.css",
      referenceRoot,
    ),
    "utf8",
  );
  assert.throws(
    () => extractFormTypography(form.replace("line-height: 1rem;", ""), {}),
    /Form label 원본 글자/,
  );
  assert.throws(
    () =>
      extractFormRules(
        svelte.replace(".bx--form__requirement-icon{", ".removed-icon{"),
      ),
    /Form Svelte 원본 치수/,
  );
});

test("탭·파일·포털·설명의 고유 치수와 사용자 지정 속성은 원본 계약에서 읽는다", async () => {
  const snapshot = await createSnapshot();
  const values = snapshot.componentStyles.properties;
  for (const [name, value] of Object.entries({
    "--cds-tabs-vertical-inline-size": "clamp(12.5rem,20%,20rem)",
    "--cds-tabs-item-gap": ".0625rem",
    "--cds-tabs-skeleton-inline-size": "10rem",
    "--cds-file-uploader-max-inline-size": "20rem",
    "--cds-file-uploader-drop-block-size": "6rem",
    "--cds-file-uploader-skeleton-description-size": "14.0625rem",
    "--cds-popover-svelte-max-width": "23rem",
    "--cds-popover-svelte-caret-size": ".5rem",
    "--cds-tooltip-icon-max-width": "13rem",
    "--cds-tooltip-portal-caret-border": ".3125rem",
    "--cds-tooltip-box-caret-size": ".429688rem",
    "--cds-tooltip-box-align-offset": "1.375rem",
    "--cds-toggletip-max-inline-size": "18rem",
    "--cds-popover-offset": "initial",
    "--cds-popover-caret-offset": "initial",
    "--cds-button-focus-color": "initial",
  }))
    assert.equal(values[name], value, name);
  assert.equal(
    snapshot.typography.components.values.tooltipContentTrigger.fontSize,
    "1rem",
  );
  assert.equal(
    snapshot.typography.components.values.tooltipIconTrigger.fontSize,
    "1rem",
  );
  const [tabs, uploader, button, popover, toggletip, css, skeleton] =
    await Promise.all([
      source("components/tabs/_tabs.scss"),
      source("components/file-uploader/_file-uploader.scss"),
      source("components/button/_button.scss"),
      source("components/popover/_popover.scss"),
      source("components/toggletip/_toggletip.scss"),
      readFile(
        new URL(
          "node_modules/carbon-components-svelte/css/white.css",
          referenceRoot,
        ),
        "utf8",
      ),
      readFile(
        new URL(
          "node_modules/carbon-components-svelte/src/FileUploader/FileUploaderSkeleton.svelte",
          referenceRoot,
        ),
        "utf8",
      ),
    ]);
  assert.throws(
    () =>
      extractTabsRules(
        tabs.replace("inline-size: 10rem;", "inline-size: auto;"),
        css,
      ),
    /Tabs 원본/,
  );
  assert.throws(
    () =>
      extractFileUploaderRules({
        fileUploader: uploader.replace(
          "max-inline-size: convert.to-rem(320px)",
          "max-inline-size: none",
        ),
        button,
        skeleton,
        svelteCss: css,
      }),
    /FileUploader 원본/,
  );
  assert.throws(
    () =>
      extractPortalRules(
        css.replaceAll(".bx--tooltip-portal__caret", ".removed-caret"),
        popover,
      ),
    /Portal 원본/,
  );
  assert.throws(
    () =>
      extractTooltipContentRules(
        css.replaceAll(".bx--tooltip .bx--tooltip__caret", ".removed-caret"),
        toggletip,
      ),
    /Tooltip Svelte 원본/,
  );
  assert.throws(
    () =>
      extractTooltipContentRules(
        css,
        toggletip.replace("'button-focus-color'", "'removed-color'"),
      ),
    /Button 포커스/,
  );
});
