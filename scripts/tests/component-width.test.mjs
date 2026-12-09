import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";
import { checkComponentWidthSources } from "../check-component-width.mjs";

const imports = `<script>
  import Button from "graphite-ui/Button.svelte";
  import ButtonGroup from "graphite-ui/ButtonGroup.svelte";
  import ContentSwitcher from "graphite-ui/ContentSwitcher.svelte";
</script>`;

function check(markup, extra = []) {
  return checkComponentWidthSources(
    new Map([["src/example/Example.svelte", imports + markup], ...extra]),
  );
}
function hasRule(markup, rule, extra) {
  assert.ok(check(markup, extra).some((error) => error.rule === rule));
}

test("공통 글자 조작과 묶음에는 배치 문맥을 명시한다", () => {
  for (const component of ["Button", "ContentSwitcher", "ButtonGroup"]) {
    hasRule(`<${component}>내용</${component}>`, "control-layout");
    for (const layout of ["block", "inline"])
      assert.deepEqual(
        check(`<${component} layout="${layout}">내용</${component}>`),
        [],
      );
  }
  for (const layout of ['"wide"', "{unknown}", "{true}"])
    hasRule(`<Button layout=${layout}>저장</Button>`, "control-layout");
  hasRule("<Button fullWidth>저장</Button>", "control-layout");
});

test("실제 import를 따라 별칭을 검사하고 다른 부품 이름은 간섭하지 않는다", () => {
  assert.equal(
    checkComponentWidthSources(
      new Map([
        [
          "src/example/A.svelte",
          '<script>import { Button as Action } from "graphite-ui";</script><Action>저장</Action>',
        ],
      ]),
    )[0].rule,
    "control-layout",
  );
  const source = `<script>import Action from "../lib/components/ui/Button.svelte";</script><Action>저장</Action>`;
  assert.equal(
    checkComponentWidthSources(new Map([["src/example/A.svelte", source]]))[0]
      .rule,
    "control-layout",
  );
  for (const path of ["./Button.svelte", "graphite-ui/button/Button.svelte"]) {
    assert.equal(
      checkComponentWidthSources(
        new Map([
          [
            "src/lib/button/Example.svelte",
            `<script>import Action from "${path}";</script><Action>저장</Action>`,
          ],
        ]),
      )[0].rule,
      "control-layout",
    );
  }
  assert.deepEqual(
    checkComponentWidthSources(
      new Map([
        [
          "src/example/A.svelte",
          '<script>import Button from "other-library";</script><Button class="w-full">저장</Button>',
        ],
      ]),
    ),
    [],
  );
});

test("아이콘 버튼은 고유 크기를 유지하고 글자와 아이콘이 함께 있으면 문맥을 요구한다", () => {
  assert.deepEqual(check('<Button icon={Icon} iconDescription="추가" />'), []);
  assert.deepEqual(
    check('<Button hasIconOnly iconDescription="추가"><Icon /></Button>'),
    [],
  );
  hasRule("<Button icon={Icon}>추가</Button>", "control-layout");
  hasRule('<Button icon={Icon} layout="block" />', "control-layout");
});

test("버튼 묶음은 조건부 항목도 같은 칸을 채우고 개별 너비 문맥을 금지한다", () => {
  assert.deepEqual(
    check(
      '<ButtonGroup layout="block"><Button>취소</Button>{#if ready}<Button>저장</Button>{/if}</ButtonGroup>',
    ),
    [],
  );
  hasRule(
    '<ButtonGroup layout="inline"><Button layout="inline">저장</Button></ButtonGroup>',
    "group-width",
  );
  hasRule(
    '<ButtonGroup layout="block"><Button icon={Icon} /></ButtonGroup>',
    "group-width",
  );
  hasRule(
    '<ButtonGroup layout="block"><div><Button>저장</Button></div></ButtonGroup>',
    "group-width",
  );
  hasRule(
    '<ButtonGroup layout="block"><Button>저장</Button></ButtonGroup><Button>밖</Button>',
    "control-layout",
  );
});

test("너비·최소·최대·flex 크기의 직접 유틸리티와 반응형 덮어쓰기를 잡는다", () => {
  for (const value of [
    "w-full",
    "inline-32",
    "min-inline-0",
    "max-w-full",
    "basis-1/2",
    "flex-1",
    "grow",
    "shrink-0",
    "size-lg",
    "md:inline-full!",
    "[inline-size:50%]",
  ])
    hasRule(
      `<Button layout="inline" class="${value}">저장</Button>`,
      "width-override",
    );
  assert.deepEqual(
    check(
      '<Button layout="inline" class="col-span-2 mobile:hidden [&>svg]:inline-icon-01 before:inline-full">저장</Button>',
    ),
    [],
  );
});

test("스위처와 묶음에도 같은 덮어쓰기 검사를 적용한다", () => {
  hasRule(
    '<ContentSwitcher layout="block" class="inline-32" />',
    "width-override",
  );
  hasRule(
    '<ButtonGroup layout="block" class="max-inline-lg"><Button>저장</Button></ButtonGroup>',
    "width-override",
  );
});

test("변수·조건부 배열·클래스 객체에 옮겨도 너비 위반을 검사한다", () => {
  const source = `<script>
    import Button from "graphite-ui/Button.svelte";
    const override = [active && "md:w-full", { "inline-32": compact }];
    const layout = "inline";
  </script><Button {layout} class={override}>저장</Button>`;
  const errors = checkComponentWidthSources(
    new Map([["src/example/A.svelte", source]]),
  );
  assert.ok(errors.some((error) => error.rule === "width-override"));
  assert.ok(!errors.some((error) => error.rule === "control-layout"));
});

test("인라인 스타일과 style 지시자의 너비 덮어쓰기를 잡는다", () => {
  hasRule(
    '<Button layout="inline" style="width: 100%">저장</Button>',
    "width-override",
  );
  hasRule(
    '<Button layout="inline" style:min-width={width}>저장</Button>',
    "width-override",
  );
  assert.deepEqual(
    check('<Button layout="inline" style="--custom-state: 1">저장</Button>'),
    [],
  );
});

test("화면의 조상 선택자에서 공통 조작 너비를 바꾸는 것도 검사한다", () => {
  hasRule(
    '<div class="[&_.cf-button]:inline-full"><Button layout="inline">저장</Button></div>',
    "width-override",
  );
  assert.deepEqual(
    check(
      '<div class="[&_.cf-button_svg]:inline-icon-01"><Button layout="inline">저장</Button></div>',
    ),
    [],
  );
  hasRule(
    '<Button layout="inline">저장</Button><style>:global(.cf-button) { inline-size: 100%; }</style>',
    "width-override",
  );
  const errors = check('<Button layout="inline">저장</Button>', [
    ["src/override.css", ".page .cf-content-switcher__tab { flex: 1; }"],
  ]);
  assert.ok(
    errors.some(
      (error) =>
        error.file === "src/override.css" && error.rule === "width-override",
    ),
  );
});

test("너비를 가진 별도 CSS 클래스와 @apply로 옮겨도 조작에서 사용하면 실패한다", () => {
  for (const css of [
    ".custom { width: 100%; }",
    ".custom { @apply inline-full; }",
  ])
    hasRule(
      '<Button layout="inline" class="custom">저장</Button>',
      "width-override",
      [["src/custom.css", css]],
    );
  assert.deepEqual(
    check('<div class="custom"><Button layout="inline">저장</Button></div>', [
      ["src/custom.css", ".custom { width: 100%; }"],
    ]),
    [],
  );
});

test("다른 파일에만 적용되는 scoped CSS는 오탐하지 않는다", () => {
  assert.deepEqual(
    check('<Button layout="inline" class="custom">저장</Button>', [
      [
        "src/Other.svelte",
        '<div class="custom"></div><style>.custom { width: 100%; }</style>',
      ],
    ]),
    [],
  );
});

test("가상 요소의 너비는 버튼 루트의 너비와 구분한다", () => {
  assert.deepEqual(
    check('<Button layout="inline" class="custom">저장</Button>', [
      [
        "src/custom.css",
        ".custom::before { width: 100%; } .cf-button::after { inline-size: 100%; }",
      ],
    ]),
    [],
  );
});

test("ESLint에서 같은 엔진의 오류를 소스 위치에 보고한다", async () => {
  const eslint = new ESLint();
  const results = await eslint.lintText(
    `${imports}<Button layout="inline" class="w-full">저장</Button>`,
    { filePath: "src/routes/+error.svelte" },
  );
  const messages = results
    .flatMap((result) => result.messages)
    .filter((message) => message.ruleId === "ui/component-width");
  assert.equal(messages.length, 1);
  assert.ok(messages[0].message.includes("width-override"));
  assert.ok(messages[0].line > 0);
});
