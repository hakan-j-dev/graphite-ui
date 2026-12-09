import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  extractAIGradient,
  extractAIPopoverGradient,
} from "../ai-gradient-rules.mjs";
const source = () =>
  readFile(
    new URL(
      "../node_modules/@carbon/styles/scss/utilities/_ai-gradient.scss",
      import.meta.url,
    ),
    "utf8",
  );

test("기본 AI 그라데이션의 방향·범위는 실제 원본 선언에서 추출한다", async () => {
  const original = await source();
  assert.equal(
    extractAIGradient(original),
    "linear-gradient( 0deg, var(--cds-ai-aura-start-sm) 0%, 15%, var(--cds-ai-aura-end) 50%, transparent 100% )",
  );
  for (const [direction, angle] of [
    ["bottom", 0],
    ["left", 90],
    ["top", 180],
    ["right", 270],
  ])
    assert.match(
      extractAIGradient(original, { direction, span: "33%" }),
      new RegExp(`${angle}deg,.*33%`),
    );
  assert.throws(() => extractAIGradient(original, { direction: "diagonal" }));
  assert.throws(() =>
    extractAIGradient(original.replace("background-image:", "changed:")),
  );
});
test("AI popover의 기본·hover·selected를 같은 원본 분기에서 읽는다", async () => {
  const original = await source();
  const baseline = extractAIPopoverGradient(original);
  const existing = JSON.parse(
    await readFile(new URL("../carbon-tokens.json", import.meta.url), "utf8"),
  );
  assert.equal(
    baseline,
    existing.componentStyles.properties["--cds-ai-label-background"],
  );
  assert.equal(
    extractAIPopoverGradient(original, { type: "default" }),
    baseline,
  );
  assert.match(baseline, /var\(--cds-ai-popover-background\)/);
  assert.match(
    extractAIPopoverGradient(original, { type: "hover", background: "layer" }),
    /var\(--cds-ai-aura-hover-start\)/,
  );
  assert.match(
    extractAIPopoverGradient(original, {
      type: "selected",
      background: "layer",
    }),
    /var\(--cds-border-inverse\)/,
  );
  assert.doesNotMatch(
    extractAIPopoverGradient(original, { type: "selected" }),
    /theme\.|\$|\/\//,
  );
  assert.throws(() => extractAIPopoverGradient(original, { type: "unknown" }));
});
