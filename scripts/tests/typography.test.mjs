import assert from "node:assert/strict";
import { test } from "node:test";
import { checkCss, checkMarkup } from "../check-typography.mjs";

test("역할 정의 밖의 글자 속성을 CSS에서 막는다", () => {
  for (const css of [
    ".a { font-size: 14px; }",
    ".a { font-size: var(--cf-touch-body-size); }",
    ".a { font-weight: 600; }",
    ".a { line-height: 1.5; }",
    ".a { letter-spacing: 0.1em; }",
    ".a { font-family: serif; }",
    ".a { font: 14px/1.4 sans-serif; }",
    "@media (width > 1px) { .a { font-size: 1rem; } }",
  ])
    assert.equal(checkCss(css, "src/lib/styles/careflow.css").length, 1, css);
});

test("역할 적용, 숫자 표기 기능, 글꼴 파일은 허용한다", () => {
  assert.deepEqual(
    checkCss(
      ".a { @apply type-body type-strong; font-variant-numeric: tabular-nums; }",
      "src/lib/styles/careflow.css",
    ),
    [],
  );
  assert.deepEqual(
    checkCss(
      "@font-face { font-family: X; font-weight: 400; }",
      "static/fonts/fonts.css",
    ),
    [],
  );
});

test("글자 속성은 역할 정의 파일의 @utility 안에서만 쓸 수 있다", () => {
  const css = "@utility type-x { font-size: var(--cf-touch-body-size); }";
  assert.deepEqual(checkCss(css, "src/routes/layout.css"), []);
  assert.equal(checkCss(css, "src/lib/styles/careflow.css").length, 1);
  assert.equal(
    checkCss(".a { font-size: 1px; }", "src/routes/layout.css").length,
    1,
  );
});

test("생성한 Carbon 글자 역할만 새 정의 위치에서 허용한다", () => {
  const css =
    "@utility type-body-compact-02 { font-size: var(--cds-body-compact-02-font-size); }";
  assert.deepEqual(checkCss(css, "src/styles/type.css"), []);
  assert.equal(checkCss(css, "src/styles/foundations.css").length, 1);
  assert.equal(checkCss(css, "src/lib/styles/example.css").length, 1);
  assert.equal(
    checkCss(".arbitrary { font-size: 14px; }", "src/styles/type.css").length,
    1,
  );
  assert.equal(
    checkCss("@utility arbitrary { font-size: 14px; }", "src/styles/type.css")
      .length,
    1,
  );
});

test("마크업의 Tailwind 기본 글자 유틸리티, 임의 값, 글자 style을 막는다", () => {
  for (const markup of [
    '<p class="text-sm">',
    '<p class="text-[13px]">',
    '<p class="font-bold">',
    '<p class="leading-tight">',
    '<p class="tracking-wide">',
    '<p class="wide:text-lg">',
    '<p class="[font-size:12px]">',
    '<p style="font-size: 12px">',
    '<p style:line-height="2">',
    "<script>el.style.fontSize = '12px';</script>",
    "<style>.a { font-size: 12px; }</style>",
  ])
    assert.ok(checkMarkup(markup, "a.svelte").length >= 1, markup);
});

test("글자 역할 클래스와 색, 여백 유틸리티는 허용한다", () => {
  assert.deepEqual(
    checkMarkup(
      '<p class="type-body type-strong cf-secondary text-center">',
      "a.svelte",
    ),
    [],
  );
});
