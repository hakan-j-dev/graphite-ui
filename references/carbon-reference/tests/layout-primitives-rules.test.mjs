import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  extractLayoutPrimitiveRules,
  extractTextComponentTokens,
} from "../layout-primitives-rules.mjs";
import { generateType } from "../runtime-css.mjs";

test("공개 레이아웃의 고유 규격과 Box 표시 경계는 고정 원본에서 읽는다", async () => {
  const source = await readFile(
    new URL(
      "../node_modules/carbon-components-svelte/css/all.css",
      import.meta.url,
    ),
    "utf8",
  );
  const rules = extractLayoutPrimitiveRules(source);
  assert.equal(rules.properties["--cds-page-header-eyebrow-gap"], ".375rem");
  assert.equal(
    rules.properties["--cds-page-header-description-max-inline-size"],
    "40rem",
  );
  assert.equal(rules.properties["--cds-box-shadow"], "0 2px 6px #0003");
  assert.equal(rules.typography.textWeightSemibold.fontWeight, "600");
  assert.equal(rules.typography.textItalic.fontStyle, "italic");
  assert.equal(
    rules.typography.textFamilySans.fontFamily,
    "IBM Plex Sans,Helvetica Neue,Arial,sans-serif",
  );
  assert.deepEqual(rules.variants, {
    "box-hide-above-sm": "(width >= 42rem)",
    "box-hide-below-md": "(width <= 41.98rem)",
    "box-hide-above-md": "(width >= 66rem)",
    "box-hide-below-lg": "(width <= 65.98rem)",
    "box-hide-above-lg": "(width >= 82rem)",
    "box-hide-below-xlg": "(width <= 81.98rem)",
    "box-hide-above-xlg": "(width >= 99rem)",
    "box-hide-below-max": "(width <= 98.98rem)",
    "page-header-grid-max": "(width >= 99rem)",
  });
  assert.throws(
    () =>
      extractLayoutPrimitiveRules(
        source.replace(
          "--ccs-page-header-row-gap:.75rem",
          "--ccs-page-header-row-gap:1rem",
        ),
      ),
    /관계가 바뀌었습니다/,
  );
  assert.throws(
    () =>
      extractLayoutPrimitiveRules(
        source.replace(".bx--box-hide-above-sm", ".bx--box-hide-above-new"),
      ),
    /여덟/,
  );
});

test("Text 성공 색은 네 테마의 실제 부품 원본을 따르고 support-success로 대체하지 않는다", async () => {
  const sources = Object.fromEntries(
    await Promise.all(
      ["white", "g10", "g90", "g100"].map(async (name) => [
        name,
        await readFile(
          new URL(
            `../node_modules/carbon-components-svelte/css/${name}.css`,
            import.meta.url,
          ),
          "utf8",
        ),
      ]),
    ),
  );
  assert.deepEqual(extractTextComponentTokens(sources), {
    textSuccess: {
      whiteTheme: "#198038",
      g10: "#198038",
      g90: "#42be65",
      g100: "#42be65",
    },
  });
  assert.throws(() =>
    extractTextComponentTokens({
      ...sources,
      white: sources.white.replaceAll(
        ".bx--type-text-success",
        ".removed-text-success",
      ),
    }),
  );
});

test("Text의 굵기·기울임만 선택해도 다른 글자 역할과 글꼴을 덮어쓰지 않는다", async () => {
  const snapshot = JSON.parse(
    await readFile(new URL("../carbon-tokens.json", import.meta.url), "utf8"),
  );
  const rules = extractLayoutPrimitiveRules(
    await readFile(
      new URL(
        "../node_modules/carbon-components-svelte/css/all.css",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  snapshot.typography.components.values = rules.typography;
  const css = generateType(snapshot);
  const weight = css.match(
    /@utility type-text-weight-semibold \{([^]*?)\}/,
  )?.[1];
  const italic = css.match(/@utility type-text-italic \{([^]*?)\}/)?.[1];
  assert.match(weight, /font-weight: 600;/);
  assert.match(italic, /font-style: italic;/);
  assert.doesNotMatch(weight, /font-family|font-size|line-height/);
  assert.doesNotMatch(italic, /font-family|font-size|line-height/);
  assert.match(css, /@utility type-text-family-mono \{[^}]*font-family:/);
});
