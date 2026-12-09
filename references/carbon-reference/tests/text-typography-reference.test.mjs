import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import test from "node:test";
import {
  createTextTypographyReference,
  extractTextTypography,
} from "../text-typography-reference.mjs";

const referenceRequire = createRequire(
  new URL("../package.json", import.meta.url),
);
const api = referenceRequire("@carbon/type");
const themes = referenceRequire("@carbon/themes");
const declaration = await readFile(
  new URL(
    "../node_modules/carbon-components-svelte/src/Text/Text.svelte.d.ts",
    import.meta.url,
  ),
  "utf8",
);

test("Text v11 기준은 실제 패키지의 34개 역할과 출처를 보관한다", async () => {
  const result = await createTextTypographyReference();
  assert.equal(result.sources.typography.version, "11.70.0");
  assert.equal(result.sources.fluidLayout.version, "11.62.0");
  assert.equal(result.sources.publicTextScope.version, "0.113.1");
  assert.match(result.sources.typography.sha256, /^[a-f\d]{64}$/);
  assert.match(result.sources.publicTextScope.sha256, /^[a-f\d]{64}$/);
  assert.equal(result.roleCount, 34);
  assert.equal(
    Object.values(result.roles).filter((role) => role.kind === "fixed").length,
    23,
  );
  assert.equal(
    Object.values(result.roles).filter((role) => role.kind === "fluid").length,
    11,
  );
  assert.deepEqual(result.inherit, { declarations: {} });
  assert.ok(!Object.hasOwn(result.roles["body-short-01"].base, "fontFamily"));
  assert.ok(!Object.hasOwn(result.roles["helper-text-01"].base, "fontWeight"));
  assert.equal(result.roles["code-01"].base.fontFamily, api.fontFamilies.mono);
  assert.equal(
    result.roles["quotation-01"].base.fontFamily,
    api.fontFamilies.serif,
  );
  assert.deepEqual(
    result,
    JSON.parse(
      await readFile(
        new URL("../upstream/text-typography-v11.json", import.meta.url),
        "utf8",
      ),
    ),
  );
});

test("이전 Svelte CSS와 다른 유동 글자는 v11 API의 구간과 행간을 유지한다", () => {
  const { roles } = extractTextTypography(api, declaration);
  const paragraph = roles["expressive-paragraph-01"];
  assert.equal(
    paragraph.media.find((rule) => rule.query === "(min-width: 66rem)")
      .declarations.lineHeight,
    1.28572,
  );
  const display = roles["display-04"];
  for (const [query, expected] of [
    ["(min-width: 42rem)", 1.15],
    ["(min-width: 66rem)", 1.11],
    ["(min-width: 82rem)", 1.07],
  ])
    assert.equal(
      display.media.find((rule) => rule.query === query).declarations
        .lineHeight,
      expected,
    );
  const heading = roles["expressive-heading-04"];
  assert.equal(
    heading.base.fontSize,
    "calc(1.75rem + 0.25 * ((100vw - 20rem) / 62))",
  );
  assert.equal(
    heading.media.find((rule) => rule.query === "(min-width: 82rem)")
      .declarations.fontSize,
    "calc(2rem + 0 * ((100vw - 82rem) / 17))",
  );
});

test("원본의 역할·export·속성 형태가 달라지면 조용히 비교를 생략하지 않는다", () => {
  assert.throws(
    () =>
      extractTextTypography(api, declaration.replace('"caption-01" | ', "")),
    /역할 수/,
  );
  assert.throws(
    () =>
      extractTextTypography(
        api,
        declaration.replace('"caption-01"', '"caption-01" | "caption-01"'),
      ),
    /중복/,
  );
  assert.throws(
    () => extractTextTypography({ ...api, caption01: undefined }, declaration),
    /export/,
  );
  assert.throws(
    () =>
      extractTextTypography(
        { ...api, caption01: { ...api.caption01, unsupported: 1 } },
        declaration,
      ),
    /지원하지 않는 글자 속성/,
  );
  assert.throws(
    () =>
      extractTextTypography(
        { ...api, fluid: () => ({ fontSize: "1rem" }) },
        declaration,
      ),
    /유동 조건 수/,
  );
});

test("Text 색상은 이전 CSS 변수와 분리해 실제 v11 네 테마의 리터럴에서 읽는다", async () => {
  const result = await createTextTypographyReference();
  assert.equal(result.sources.colorThemes.version, "11.84.0");
  assert.match(result.sources.colorThemes.sha256, /^[a-f\d]{64}$/);
  assert.ok(result.sources.colorThemes.npm.integrity);
  const tokens = {
    primary: "textPrimary",
    secondary: "textSecondary",
    placeholder: "textPlaceholder",
    helper: "textHelper",
    "on-color": "textOnColor",
    inverse: "textInverse",
    error: "textError",
    link: "linkPrimary",
    disabled: "textDisabled",
  };
  assert.deepEqual(Object.keys(result.textColors), [
    "white",
    "g10",
    "g90",
    "g100",
  ]);
  for (const [name, colors] of Object.entries(result.textColors)) {
    assert.deepEqual(Object.keys(colors), Object.keys(tokens));
    assert.ok(!Object.hasOwn(colors, "success"));
    for (const [role, token] of Object.entries(tokens)) {
      assert.equal(colors[role], themes[name][token]);
      assert.ok(!colors[role].includes("var("));
    }
  }
  assert.equal(result.textColors.white.placeholder, "rgba(22, 22, 22, 0.4)");
  assert.equal(result.textColors.white.disabled, "rgba(22, 22, 22, 0.25)");
});
