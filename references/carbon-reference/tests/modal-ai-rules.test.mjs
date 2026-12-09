import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractModalAIRules } from "../modal-ai-rules.mjs";
import { extractAIPopoverGradient } from "../ai-gradient-rules.mjs";
const source = (path) =>
  readFile(
    new URL(`../node_modules/@carbon/styles/scss/${path}`, import.meta.url),
    "utf8",
  );

test("Modal AI 표면과 푸터 오프셋·그림자를 고정 원본에서 읽는다", async () => {
  const modal = await source("components/modal/_modal.scss");
  const gradient = await source("utilities/_ai-gradient.scss");
  const rules = extractModalAIRules(modal, gradient);
  assert.equal(rules["--cds-modal-ai-label-block-offset"], "0.625rem");
  assert.equal(rules["--cds-modal-ai-revert-block-offset"], "1.475rem");
  assert.match(rules["--cds-modal-ai-background"], /var\(--cds-layer\) 0%/);
  assert.match(rules["--cds-modal-ai-footer-background"], /calc\(0% \+ 64px\)/);
  assert.match(
    rules["--cds-modal-ai-footer-shadow"],
    /inset 0 -80px 0 -16px var\(--cds-layer\)/,
  );
  assert.doesNotMatch(rules["--cds-modal-ai-shadow"], /\$/);
  assert.throws(() =>
    extractModalAIRules(
      modal.replace("// AIlabel styles", "// changed"),
      gradient,
    ),
  );
  assert.throws(() =>
    extractAIPopoverGradient(
      gradient.replace("@mixin ai-popover-gradient", "@mixin changed"),
    ),
  );
});
