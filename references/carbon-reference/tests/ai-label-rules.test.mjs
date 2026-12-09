import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { extractAILabelRules } from "../ai-label-rules.mjs";

const source = (path) =>
  readFile(
    new URL(`../node_modules/@carbon/styles/scss/${path}`, import.meta.url),
    "utf8",
  );
test("AI label의 일곱 크기와 그림자를 고정 원본에서 읽는다", async () => {
  const slug = await source("components/slug/_slug.scss");
  const gradient = await source("utilities/_ai-gradient.scss");
  const toggletip = await source("components/toggletip/_toggletip.scss");
  const popover = await source("components/popover/_popover.scss");
  const result = extractAILabelRules(slug, gradient, toggletip, popover);
  assert.equal(result.properties["--cds-ai-label-mini-block-size"], "1rem");
  assert.equal(result.properties["--cds-ai-label-xl-inline-size"], "4rem");
  assert.equal(result.typography.aiLabelMini.fontSize, "0.5625rem");
  assert.equal(result.typography.aiLabelInlineSmall.lineHeight, "normal");
  assert.match(
    result.properties["--cds-ai-label-shadow"],
    /var\(--cds-ai-inner-shadow\)/,
  );
  assert.match(
    result.properties["--cds-ai-label-background"],
    /var\(--cds-ai-popover-background\)/,
  );
  assert.doesNotMatch(
    result.properties["--cds-ai-label-background"],
    /theme\./,
  );
  assert.throws(() =>
    extractAILabelRules(
      slug.replace("font-size: convert.to-rem(9px)", "font-size: changed"),
      gradient,
      toggletip,
      popover,
    ),
  );
});
