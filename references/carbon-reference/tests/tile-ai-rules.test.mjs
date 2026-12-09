import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractTileAIRules } from "../tile-ai-rules.mjs";

test("Tile AI 세 표면과 공유·호버 그림자를 고정 원본에서 읽는다", async () => {
  const source = (path) =>
    readFile(
      new URL(`../node_modules/@carbon/styles/scss/${path}`, import.meta.url),
      "utf8",
    );
  const tile = await source("components/tile/_tile.scss");
  const gradient = await source("utilities/_ai-gradient.scss");
  const rules = extractTileAIRules(tile, gradient);
  assert.equal(Object.keys(rules).length, 5);
  assert.match(rules["--cds-tile-ai-background"], /var\(--cds-layer\) 0%/);
  assert.match(
    rules["--cds-tile-ai-hover-background"],
    /var\(--cds-ai-aura-hover-start\)/,
  );
  assert.match(
    rules["--cds-tile-ai-selected-background"],
    /var\(--cds-border-inverse\)/,
  );
  assert.equal(
    rules["--cds-tile-ai-shadow"],
    "inset 0 -80px 70px -65px var(--cds-ai-inner-shadow), 0 4px 8px 0 var(--cds-ai-drop-shadow)",
  );
  assert.equal(
    rules["--cds-tile-ai-hover-shadow"],
    "inset 0 -80px 70px -65px var(--cds-ai-inner-shadow), 0 4px 10px 2px var(--cds-ai-drop-shadow)",
  );
  assert.throws(() =>
    extractTileAIRules(
      tile.replace("// AILabel styles", "// changed"),
      gradient,
    ),
  );
  assert.throws(() =>
    extractTileAIRules(
      tile.replace(
        "ai-popover-gradient('selected'",
        "ai-popover-gradient('hover'",
      ),
      gradient,
    ),
  );
  assert.throws(() =>
    extractTileAIRules(
      tile.replace(
        "0 4px 8px 0 $ai-drop-shadow",
        "0 4px 9px 0 $ai-drop-shadow",
      ),
      gradient,
    ),
  );
});
