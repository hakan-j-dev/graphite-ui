import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractDataTableAIRules } from "../data-table-ai-rules.mjs";

test("Data table AI의 네 배경과 행·확장 배치는 고정 SCSS에서 추출한다", async () => {
  const read = (path) =>
    readFile(
      new URL(`../node_modules/@carbon/styles/scss/${path}`, import.meta.url),
      "utf8",
    );
  const [table, sort, expandable, aiGradient] = await Promise.all([
    read("components/data-table/_data-table.scss"),
    read("components/data-table/sort/_data-table-sort.scss"),
    read("components/data-table/expandable/_data-table-expandable.scss"),
    read("utilities/_ai-gradient.scss"),
  ]);
  const source = { table, sort, expandable, aiGradient };
  const rules = extractDataTableAIRules(source);
  assert.equal(Object.keys(rules).length, 20);
  assert.equal(rules["--cds-data-table-ai-border-size"], "1px");
  assert.equal(rules["--cds-data-table-ai-decorator-xl-offset"], "1px");
  assert.equal(rules["--cds-data-table-expanded-padding"], "3.5rem");
  assert.equal(rules["--cds-data-table-expanded-control-padding"], "5.5rem");
  assert.equal(
    rules["--cds-data-table-expanded-two-control-padding"],
    "7.5rem",
  );
  assert.match(
    rules["--cds-data-table-ai-background"],
    /to right.*var\(--cds-ai-aura-start-sm\)/,
  );
  assert.match(
    rules["--cds-data-table-ai-hover-background"],
    /var\(--cds-ai-aura-hover-background\)/,
  );
  assert.match(
    rules["--cds-data-table-ai-selected-background"],
    /var\(--cds-layer-selected\)/,
  );
  assert.match(rules["--cds-data-table-ai-full-background"], /to top/);
  assert.equal(rules["--cds-data-table-cell-padding-block-start"], "0.4375rem");
  assert.equal(rules["--cds-data-table-cell-padding-block-end"], "0.375rem");
  assert.equal(
    rules["--cds-data-table-header-label-padding-block"],
    "0.4375rem",
  );
  assert.equal(
    rules["--cds-data-table-expand-xl-padding-block-start"],
    "0.625rem",
  );
  assert.equal(
    rules["--cds-data-table-expand-xl-padding-block-end"],
    "1.375rem",
  );
  assert.equal(rules["--cds-data-table-selection-padding-block"], "0.1875rem");
  assert.equal(
    rules["--cds-data-table-selection-adjacent-padding"],
    "0.375rem",
  );
  assert.equal(
    rules["--cds-data-table-selection-xl-padding-block-start"],
    "0.8125rem",
  );
  assert.throws(
    () => extractDataTableAIRules({ ...source, sort: "" }),
    /정렬 장식 간격/,
  );
  assert.throws(
    () =>
      extractDataTableAIRules({
        ...source,
        aiGradient: aiGradient.replace(
          "@mixin ai-table-gradient",
          "@mixin missing",
        ),
      }),
    /그라데이션/,
  );
});
