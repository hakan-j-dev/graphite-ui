import assert from "node:assert/strict";
import test from "node:test";
import {
  checkTailwindSources,
  loadTailwindDesignSystem,
} from "../check-tailwind-classes.mjs";

const designSystem = await loadTailwindDesignSystem();
const check = (file, source) =>
  checkTailwindSources(new Map([[file, source]]), designSystem);

test("CSS 변수보다 짧은 프로젝트 토큰 별칭을 놓치지 않는다", () => {
  const diagnostics = check(
    "src/HeaderName.svelte",
    '<a class="focus:border-(--cds-focus) text-(--cds-text-primary) bg-(--cds-background)"></a>',
  );
  assert.deepEqual(
    diagnostics.map(({ canonical }) => canonical),
    ["focus:border-focus", "text-text-primary", "bg-background"],
  );
  assert.deepEqual(
    check(
      "src/HeaderName.svelte",
      '<a class="focus:border-focus text-text-primary bg-background"></a>',
    ),
    [],
  );
});

test("한글 뒤의 Svelte 클래스와 정확한 위치를 검사한다", () => {
  const source = '<p>한글</p>\n<div class="z-[8001]" />';
  const [diagnostic] = check("src/Tooltip.svelte", source);
  assert.equal(diagnostic.candidate, "z-[8001]");
  assert.equal(diagnostic.canonical, "z-8001");
  assert.equal(diagnostic.line, 2);
  assert.equal(diagnostic.column, 13);
  assert.equal(
    source.slice(diagnostic.position, diagnostic.position + 8),
    "z-[8001]",
  );
});

test("조건부 배열·클래스 맵·CSS apply의 표기도 검사한다", () => {
  for (const [file, source, expected] of [
    ["src/Tooltip.svelte", '<div class={[open && "z-[8001]"]} />', "z-8001"],
    [
      "src/classes.ts",
      'const classes = { panel: "focus:start-0" };',
      "focus:inset-s-0",
    ],
    ["src/layout.css", ".item { @apply flex-shrink; }", "shrink"],
    [
      "src/index.html",
      '<div class="[color:var(--tooltip-color)]" />',
      "text-(--tooltip-color)",
    ],
  ])
    assert.equal(check(file, source)[0]?.canonical, expected);
});

test("중첩 선택자와 논리 속성도 실제 Tailwind 엔진으로 판정한다", () => {
  const diagnostics = check(
    "src/Button.svelte",
    '<button class="[&:is(:disabled,[aria-disabled=true])]:cursor-not-allowed [padding-inline-start:calc(var(--cds-spacing-05)-1px)]" />',
  );
  assert.deepEqual(
    diagnostics.map(({ canonical }) => canonical),
    [
      "[:disabled,[aria-disabled=true]]:cursor-not-allowed",
      "ps-[calc(var(--cds-spacing-05)-1px)]",
    ],
  );
});

test("프로젝트 토큰·화면 구간·고정 px 변수와 이미 올바른 표기는 유지한다", () => {
  assert.deepEqual(
    check(
      "src/Tooltip.svelte",
      '<div class="cf-tooltip type-body mobile:hidden md:flex px-05 z-8001 before:-inset-be-(--tooltip-caret-size) [--tooltip-caret-size:4px]" />',
    ),
    [],
  );
});

test("CSS 선언과 선택자는 클래스 사용으로 오인하지 않는다", () => {
  assert.deepEqual(
    check("src/example.css", ".flex-shrink { flex-shrink: 0; }"),
    [],
  );
  assert.deepEqual(
    check(
      "src/example.svelte",
      "<div></div><style>.a { flex-shrink: 0; }</style>",
    ),
    [],
  );
  assert.equal(
    check(
      "src/example.svelte",
      '<div class="flex-shrink"></div><style>.a { @apply flex-shrink; }</style>',
    ).length,
    2,
  );
  assert.equal(
    check("src/example.css", '@source inline("z-[8001]");')[0]?.canonical,
    "z-8001",
  );
});

test("줄바꿈한 스크립트의 부정식과 산술식은 클래스 후보가 아니다", () => {
  const script = `const row = 0;
    const quantity = 2 ** 3;
    if (
      !row
    ) quantity;
    const label = \`상태: \${!row}\`;
  `;
  for (const extension of ["js", "ts", "mjs", "cjs"])
    assert.deepEqual(check(`src/example.${extension}`, script), []);
  for (const attributes of ['lang="ts"', 'lang="ts" module'])
    assert.deepEqual(
      check(
        "src/example.svelte",
        `<script ${attributes}>${script}</script><div></div>`,
      ),
      [],
    );
  // 같은 표기가 실제 문자열이면 기존처럼 Tailwind의 중요 표시로 검사한다.
  assert.equal(
    check("src/classes.ts", 'const classes = "!row";')[0]?.canonical,
    "row!",
  );
});

test("스크립트의 문자열·클래스 맵과 템플릿 정적 조각은 계속 검사한다", () => {
  const script = `const classes = ["z-[8001]", { "bg-(--cds-background)": visible }];
    const label = \`text-(--cds-text-primary) \${!row ? "flex-shrink" : ""} focus:start-0\`;
  `;
  const expected = [
    "z-8001",
    "bg-background",
    "text-text-primary",
    "shrink",
    "focus:inset-s-0",
  ];
  for (const [file, source] of [
    ["src/classes.ts", script],
    ["src/example.svelte", `<script lang="ts">${script}</script><div></div>`],
  ])
    assert.deepEqual(
      check(file, source).map(({ canonical }) => canonical),
      expected,
    );
});

test("Svelte의 두 스크립트와 마크업에서 원문 위치를 보존한다", () => {
  const source = `<script lang="ts" module>
    export const shared = "한글😀 z-[8001]";
  </script>
  <script lang="ts">
    const classes = \`focus:start-0 \${!row ? "flex-shrink" : ""}\`;
  </script>
  <div class="text-(--cds-text-primary)"></div>`;
  const diagnostics = check("src/example.svelte", source);
  assert.equal(diagnostics.length, 4);
  for (const diagnostic of diagnostics) {
    const position = source.indexOf(diagnostic.candidate);
    const prefix = source.slice(0, position);
    assert.equal(diagnostic.position, position);
    assert.equal(diagnostic.line, prefix.split("\n").length);
    assert.equal(diagnostic.column, position - prefix.lastIndexOf("\n"));
  }
});

test("JavaScript 부정 연산자를 중요한 클래스 표기로 오인하지 않는다", () => {
  for (const [file, source] of [
    [
      "src/portal.ts",
      "const closed = !hidden && !container; const different = hidden !== container;",
    ],
    [
      "src/Tooltip.svelte",
      "<script>let hidden = false; let container; const closed = !hidden && !container;</script>{#if !hidden}<div class:visible={!container}></div>{/if}",
    ],
    [
      "src/Tooltip.svelte",
      '<div class={[!hidden && "block", !container && "inline"]}></div>',
    ],
  ])
    assert.deepEqual(check(file, source), []);
});

test("실제 문자열의 중요한 클래스와 템플릿 정적 조각은 검사한다", () => {
  const source =
    'const classes = [!hidden && "!hidden", `flex ${!container ? "z-[8001]" : ""} !block`];';
  const diagnostics = check("src/classes.ts", source);
  assert.deepEqual(
    diagnostics.map(({ canonical }) => canonical),
    ["hidden!", "z-8001", "block!"],
  );
  for (const diagnostic of diagnostics)
    assert.equal(
      source.slice(
        diagnostic.position,
        diagnostic.position + diagnostic.candidate.length,
      ),
      diagnostic.candidate,
    );
  assert.deepEqual(
    check(
      "src/Tooltip.svelte",
      '<script>let hidden = false; const classes = `!block ${!hidden ? "z-[8001]" : ""}`;</script><div class={[!hidden && "!hidden"]}></div>',
    ).map(({ canonical }) => canonical),
    ["block!", "z-8001", "hidden!"],
  );
});
