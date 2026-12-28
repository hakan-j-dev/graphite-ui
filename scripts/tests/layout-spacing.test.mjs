import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";
import { sourcePath } from "../source-path.mjs";
import { checkLayoutSpacingSources } from "../check-layout-spacing.mjs";

const formStyles = "src/lib/styles/form-spacing.css";
const formCss = `
[data-form-spacing] { display: flex; flex-direction: column; min-inline-size: 0; gap: var(--cf-form-field-gap, var(--cds-spacing-06)); }
[data-form-spacing="standalone"] { --cf-form-field-gap: var(--cds-spacing-07); }
[data-form-spacing="contained"] { --cf-form-field-gap: var(--cds-spacing-06); }
[data-form-spacing="compact"] { --cf-form-field-gap: var(--cds-spacing-05); }
[data-form-spacing="fluid"] { --cf-form-field-gap: 0; }
`;
const fields =
  '<script>import Field from "#lib/components/ui/TextField.svelte";</script>';
const animation =
  '<script>import { animateHeight as expand } from "graphite-ui/animate-height.js";</script>';
function check(source, extra = [], file = "src/new-feature/Example.svelte") {
  return checkLayoutSpacingSources(
    new Map([[formStyles, formCss], ...extra, [file, source]]),
  );
}
function hasRule(source, rule, extra) {
  assert.ok(check(source, extra).some((error) => error.rule === rule));
}

test("파일 경로와 무관하게 여러 입력에는 폼 문맥을 요구한다", () => {
  for (const file of [
    "src/new-feature/Example.svelte",
    "src/routes/future/+page.svelte",
  ]) {
    const errors = check(
      `${fields}<section><Field /><div><Field /></div></section>`,
      [],
      file,
    );
    assert.equal(errors.length, 1);
    assert.equal(errors[0].rule, "form-context");
    assert.equal(errors[0].file, file);
  }
});
test("폼 문맥별 간격과 중첩 입력 조합의 상속을 허용한다", () => {
  for (const mode of ["standalone", "contained", "compact", "fluid", "inherit"])
    assert.deepEqual(
      check(
        `${fields}<div data-form-spacing="${mode}"><Field /><Field /></div>`,
      ),
      [],
    );
  assert.deepEqual(
    check(
      `${fields}<form data-form-spacing="standalone"><fieldset data-form-spacing="inherit"><Field /><Field /></fieldset></form>`,
    ),
    [],
  );
  hasRule('<div data-form-spacing="anything"></div>', "form-context");
  hasRule("<div data-form-spacing={unknown}></div>", "form-context");
});
test("업무용 입력 래퍼도 별칭과 무관하게 폼 문맥을 요구한다", () => {
  const imports =
    '<script>import Name from "#lib/components/ui/CareFlowTextInput.svelte"; import Secret from "#lib/components/ui/CareFlowPasswordInput.svelte";</script>';
  hasRule(`${imports}<section><Name /><Secret /></section>`, "form-context");
  assert.deepEqual(
    check(
      `${imports}<section data-form-spacing="contained"><Name /><Secret /></section>`,
    ),
    [],
  );
});
test("상호 배타적인 입력은 여러 입력으로 세지 않는다", () => {
  assert.deepEqual(
    check(
      `${fields}<div>{#if long}<Field />{:else if short}<Field />{:else}<Field />{/if}</div>`,
    ),
    [],
  );
  assert.deepEqual(
    check('<form><input type="hidden" /><button>보내기</button></form>'),
    [],
  );
  hasRule(
    `${fields}<div><Field />{#if extra}<Field />{/if}</div>`,
    "form-context",
  );
  hasRule("<form><input /><textarea></textarea></form>", "form-context");
});
test("반복 입력에는 배치 문맥이 필요하며 반복 내부의 단일 입력은 중복 계산하지 않는다", () => {
  hasRule(
    `${fields}<div>{#each rows as row}<div><Field /></div>{/each}</div>`,
    "form-context",
  );
  assert.deepEqual(
    check(
      `${fields}<div data-form-spacing="contained">{#each rows as row}<div><Field /></div>{/each}</div>`,
    ),
    [],
  );
  assert.deepEqual(
    check(
      `${fields}<div>{#await request}<Field />{:then value}<Field />{:catch error}<Field />{/await}</div>`,
    ),
    [],
  );
});
test("다른 화면에서도 클래스·조건부 클래스·인라인 CSS의 폼 간격 덮어쓰기를 거절한다", () => {
  for (const attribute of [
    'class="gap-07"',
    'class={compact ? "gap-05" : "gap-07"}',
    'class={["flex", { "gap-05": compact }]}',
    "class:gap-05={compact}",
    'class="md:gap-07"',
    'style="gap: var(--cds-spacing-07)"',
    'style:gap="var(--cds-spacing-07)"',
  ])
    hasRule(
      `<div data-form-spacing="compact" ${attribute}></div>`,
      "form-override",
    );
  hasRule(
    '<div data-form-spacing="contained" class="custom"></div>',
    "form-override",
    [["src/shared.css", ".custom { gap: var(--cds-spacing-07); }"]],
  );
  hasRule(
    '<div data-form-spacing="contained" class="custom"></div><style>.custom { @apply gap-07; }</style>',
    "form-override",
  );
  for (const css of [
    "@media (width >= 672px) { .custom { gap: var(--cds-spacing-07); } }",
    "@variant md { .custom { gap: var(--cds-spacing-07); } }",
  ])
    hasRule(
      '<div data-form-spacing="contained" class="custom"></div>',
      "form-override",
      [["src/responsive.css", css]],
    );
  hasRule(
    '<div style="--cf-form-field-gap: var(--cds-spacing-10)"></div>',
    "form-override",
  );
  assert.ok(
    checkLayoutSpacingSources(
      new Map([
        [
          "src/shared.css",
          ".ancestor { --cf-form-field-gap: var(--cds-spacing-10); }",
        ],
      ]),
    ).some((error) => error.rule === "form-override"),
  );
});
test("부모 간격과 자식 여백의 같은 축 중복만 검사한다", () => {
  for (const source of [
    '<div class="flex flex-col gap-05"><div class="mb-05"></div></div>',
    '<div class="flex gap-05"><div class="ms-05"></div></div>',
    '<div class="grid gap-05"><div class="mt-05"></div></div>',
  ])
    hasRule(source, "double-spacing");
  for (const source of [
    '<div class="flex flex-col gap-05"><div class="ms-05"></div></div>',
    '<div class="flex gap-05"><div class="ms-auto"></div></div>',
    '<div class="flex flex-col gap-05"><div class="absolute mt-05"></div></div>',
    '<div class="flex flex-col gap-0"><div class="mt-05"></div></div>',
    '<div class="flex flex-col gap-05 mobile:gap-0"><div class="mobile:mb-05"></div></div>',
    '<div class="grid gap-x-05 gap-y-0"><div class="mt-05"></div></div>',
    '<div data-form-spacing="fluid"><div class="mt-05"></div></div>',
    '<div class="flex flex-col gap-05"><div style="margin:0 var(--cds-spacing-05)"></div></div>',
    '<div class="flex flex-col gap-05"><div style="margin-top:var(--cds-spacing-05); margin:0"></div></div>',
  ])
    assert.deepEqual(check(source), []);
  hasRule(
    '<div class="flex flex-col gap-0 md:gap-05"><div class="md:mt-05"></div></div>',
    "double-spacing",
  );
  assert.deepEqual(
    check('<div class="stack"><div class="extra"></div></div>', [
      [
        "src/shared.css",
        ".stack { display:flex; flex-direction:column; gap:var(--cds-spacing-05); } @variant mobile { .stack { gap:0; } .extra { margin-bottom:var(--cds-spacing-05); } }",
      ],
    ]),
    [],
  );
  hasRule(
    '<div class="stack"><div class="extra"></div></div>',
    "double-spacing",
    [
      [
        "src/shared.css",
        ".stack { display: flex; flex-direction: column; gap: var(--cds-spacing-05); } .stack > .extra { margin-top: var(--cds-spacing-05); }",
      ],
    ],
  );
});
test("비어 있을 수 있는 높이 전환 영역에 공간을 예약하지 않는다", () => {
  for (const attribute of [
    'class="min-block-10"',
    'class="pb-07"',
    'style="height: 100px"',
  ])
    hasRule(
      `${animation}<div use:expand ${attribute}>{#if error}<p>오류</p>{/if}</div>`,
      "reserved-feedback",
    );
  assert.deepEqual(
    check(
      `${animation}<div use:expand class="min-block-0">{#if error}<p>오류</p>{/if}</div>`,
    ),
    [],
  );
  assert.deepEqual(check('<div class="min-block-10">일반 콘텐츠</div>'), []);
});
test("임의 간격을 거절하고 Carbon 토큰과 문맥에 맞는 일반 배치를 허용한다", () => {
  for (const attribute of [
    'class="gap-4"',
    'class="mt-[17px]"',
    'style="gap: 24px"',
    'class="pb-[calc(3*1rem)]"',
  ])
    hasRule(`<div ${attribute}></div>`, "spacing-token");
  assert.deepEqual(check('<div class="grid gap-07 p-05 md:gap-09"></div>'), []);
});
test("동적 style을 완성된 선언으로 읽고 앞뒤의 임의 간격을 계속 거절한다", () => {
  for (const attribute of [
    "style={`--position:${position}%`}",
    'style="--position: {position}%; transform: translate({offset}px)"',
    "style={`${motionStyle};--position:${position}%`}",
    "style={`padding:var(--cds-spacing-05);--position:${position}%;gap:var(--cds-spacing-03)`}",
  ])
    assert.deepEqual(check(`<div ${attribute}></div>`), []);
  for (const attribute of [
    "style={`gap:17px;--position:${position}%`}",
    "style={`--position:${position}%;padding:17px`}",
    "style={`${motionStyle};--position:${position}%;gap:17px`}",
    "style={`--position:${position}%;gap:${17}px`}",
    "style={active ? `--position:${position}%;padding:17px` : `gap:var(--cds-spacing-05)`}",
  ])
    hasRule(`<div ${attribute}></div>`, "spacing-token");
});
test("공통 폼 규격을 바꾸거나 다른 CSS에서 재정의하면 실패한다", () => {
  assert.ok(
    checkLayoutSpacingSources(
      new Map([
        [
          formStyles,
          formCss.replace(
            "gap: var(--cf-form-field-gap, var(--cds-spacing-06))",
            "gap: var(--cds-spacing-10)",
          ),
        ],
      ]),
    ).some((error) => error.rule === "form-contract"),
  );
  assert.ok(
    checkLayoutSpacingSources(
      new Map([
        [
          formStyles,
          formCss.replace("var(--cds-spacing-07)", "var(--cds-spacing-10)"),
        ],
      ]),
    ).some((error) => error.rule === "form-contract"),
  );
  assert.ok(
    checkLayoutSpacingSources(
      new Map([
        [
          "src/shared.css",
          '[data-form-spacing="compact"] { gap: var(--cds-spacing-10); }',
        ],
      ]),
    ).some((error) => error.rule === "form-override"),
  );
});
test("실제 ESLint 설정이 Svelte 소스의 줄과 규칙 이름을 보고한다", async () => {
  const eslint = new ESLint();
  const [result] = await eslint.lintText(
    '<div class="flex flex-col gap-05">\n<div class="mt-05"></div>\n</div>',
    { filePath: "src/routes/+error.svelte" },
  );
  const error = result.messages.find(
    (message) => message.ruleId === "ui/layout-spacing",
  );
  assert.equal(error?.line, 2);
  assert.match(error.message, /double-spacing/);
  const [valid] = await eslint.lintText(
    '<div class="flex flex-col gap-05"><div></div></div>',
    { filePath: "src/routes/+error.svelte" },
  );
  assert.equal(
    valid.messages.filter((message) => message.ruleId === "ui/layout-spacing")
      .length,
    0,
  );
});

test("Windows와 POSIX에서 폼 기준 파일을 인식하고 실제 위반은 유지한다", () => {
  for (const separator of ["\\", "/"]) {
    const key = (file) =>
      sourcePath(process.cwd(), file.replaceAll("/", separator));
    const file = key("src/routes/Example.svelte");
    const sources = new Map([
      [key(formStyles), formCss],
      [
        file,
        `${fields}<form data-form-spacing="compact"><Field /><Field /></form>`,
      ],
    ]);
    assert.equal(file, "src/routes/Example.svelte");
    assert.equal(key(formStyles), formStyles);
    assert.deepEqual(checkLayoutSpacingSources(sources), []);
    sources.set(file, `${fields}<section><Field /><Field /></section>`);
    assert.deepEqual(
      checkLayoutSpacingSources(sources).map((error) => error.rule),
      ["form-context"],
    );
  }
});
