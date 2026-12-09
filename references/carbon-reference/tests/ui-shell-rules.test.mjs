import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  extractHeaderNavRules,
  extractHeaderNavTypography,
  extractHeaderSearchRules,
  extractHeaderSearchTypography,
} from "../ui-shell-rules.mjs";
import { referenceRoot } from "../verify.mjs";

test("헤더 검색의 고유 치수·모션·글자 규격을 고정 Svelte CSS에서 추출한다", async () => {
  const source = await readFile(
    new URL(
      "node_modules/carbon-components-svelte/css/white.css",
      referenceRoot,
    ),
    "utf8",
  );
  assert.deepEqual(extractHeaderSearchRules(source), {
    "--cds-header-panel-link-padding-block": ".375rem",
    "--cds-header-panel-divider-width": "14rem",
    "--cds-header-search-max-width": "28rem",
    "--cds-header-search-duration": "110ms",
    "--cds-header-search-easing": "cubic-bezier(.2,0,.38,.9)",
    "--cds-header-search-menu-shadow": "0 4px 8px #00000026",
    "--cds-header-search-menu-max-height": "min(22.5rem,100vh - 3rem)",
    "--cds-header-search-result-padding-block": "6px",
    "--cds-header-search-result-duration": "70ms",
    "--cds-header-search-result-easing": "cubic-bezier(.2,0,.38,.9)",
  });
  const type = extractHeaderSearchTypography(source);
  assert.equal(type.headerSearchResult.fontSize, ".875rem");
  assert.equal(type.headerSearchResult.fontWeight, "600");
  assert.equal(type.headerSearchResult.lineHeight, "1.29");
  assert.equal(type.headerSearchDescription.fontSize, ".75rem");
  assert.equal(type.headerSearchDescription.lineHeight, "1.34");
  assert.equal(type.headerPanelDivider.lineHeight, "1.3");
  assert.equal(type.searchMenuHighlight.fontWeight, "600");
  assert.throws(() => extractHeaderSearchRules(""), /원본 규격/);
  assert.throws(() => extractHeaderSearchTypography(""), /원본 규격/);
  assert.throws(
    () =>
      extractHeaderSearchRules(
        source.replace(
          "transition:max-width .11s cubic-bezier(.2,0,.38,.9)",
          "transition:max-width inherit",
        ),
      ),
    /transition 형식/,
  );
});

test("헤더 탐색 메뉴의 치수와 글자 규격을 고정 v11 SCSS에서 추출한다", async () => {
  const source = await readFile(
    new URL(
      "node_modules/@carbon/styles/scss/components/ui-shell/header/_header.scss",
      referenceRoot,
    ),
    "utf8",
  );
  assert.deepEqual(extractHeaderNavRules(source), {
    "--cds-header-nav-menu-width": "12.5rem",
    "--cds-header-nav-menu-shadow": "0 4px 8px 0 rgb(0 0 0 / 50%)",
    "--cds-header-nav-current-indicator-size": "3px",
    "--cds-header-nav-focus-indicator-size": "5px",
  });
  assert.deepEqual(extractHeaderNavTypography(source), {
    uiShellNavItem: {
      fontFamily: "inherit",
      fontSize: "0.875rem",
      fontWeight: "400",
      lineHeight: "1.125rem",
      letterSpacing: "0",
    },
  });
  assert.throws(() => extractHeaderNavRules(""), /원본 규격/);
  assert.throws(() => extractHeaderNavTypography(""), /원본 글자 규격/);
});
