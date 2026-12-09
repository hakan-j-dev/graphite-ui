import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";
import {
  checkFormWidthSources,
  fixedColumnLength,
} from "../check-form-width.mjs";

const imports = `<script>
  import TextField from "#lib/components/ui/TextField.svelte";
  import Quantity from "#lib/components/ui/Quantity.svelte";
  import ChoiceTiles from "#lib/components/ui/ChoiceTiles.svelte";
</script>`;

const check = (markup) =>
  checkFormWidthSources(
    new Map([["src/example/Example.svelte", imports + markup]]),
  );
const rules = (markup) => check(markup).map((error) => error.rule);

test("Graphite UI의 공개 경로에서 가져온 입력만 패키지 입력으로 검사한다", () => {
  for (const [importStatement, expected] of [
    ['import { Dropdown as Choice } from "graphite-ui";', ["form-field-width"]],
    ['import Choice from "graphite-ui/Dropdown.svelte";', ["form-field-width"]],
    ['import Choice from "other-graphite-ui/Dropdown.svelte";', []],
  ]) {
    const source = `<script>${importStatement}</script><div data-form-spacing="standalone"><Choice /></div>`;
    assert.deepEqual(
      checkFormWidthSources(new Map([["src/example/A.svelte", source]])).map(
        (error) => error.rule,
      ),
      expected,
    );
  }
});

test("한 열 폼의 입력은 cf-form 없이는 같은 너비를 쓸 수 없다", () => {
  // 고객 등록에서 텍스트 입력만 512px에 막히고 선택 타일은 전체 너비를 차지한 경우다.
  assert.deepEqual(
    rules(
      `<form class="max-inline-2xl"><fieldset data-form-spacing="standalone"><TextField /><ChoiceTiles /></fieldset></form>`,
    ),
    ["form-field-width"],
  );
  assert.deepEqual(
    rules(`<div data-form-spacing="standalone"><Quantity /></div>`),
    ["form-field-width"],
  );
});

test("cf-form이 컨테이너나 조상에 있으면 통과한다", () => {
  for (const markup of [
    `<form class="cf-form"><fieldset data-form-spacing="standalone"><TextField /></fieldset></form>`,
    `<div data-form-spacing="standalone" class="cf-form"><TextField /></div>`,
    `<svelte:element this="main" class="cf-page cf-form cf-stack"><form><div data-form-spacing="standalone"><TextField /></div></form></svelte:element>`,
    `<section class={["cf-form", wide && "x"]}><div data-form-spacing="standalone"><Quantity /></div></section>`,
  ])
    assert.deepEqual(check(markup), [], markup);
});

test("입력이 없거나 다른 간격 문맥이면 폼 너비를 요구하지 않는다", () => {
  for (const markup of [
    `<div data-form-spacing="standalone"><ChoiceTiles /></div>`,
    `<form data-form-spacing="compact"><TextField /></form>`,
    `<form><TextField /></form>`,
  ])
    assert.deepEqual(check(markup), [], markup);
  // 공통 입력이 아닌 같은 이름의 컴포넌트는 간섭하지 않는다.
  assert.deepEqual(
    checkFormWidthSources(
      new Map([
        [
          "src/example/Other.svelte",
          `<script>import TextField from "other-library";</script><div data-form-spacing="standalone"><TextField /></div>`,
        ],
      ]),
    ),
    [],
  );
});

test("그리드 열에는 고정 길이를 쓰지 않고 비율과 2x 열을 사용한다", () => {
  // 고객 목록과 상세를 임의 너비로 나눈 경우다.
  assert.deepEqual(
    rules(
      `<div class="grid md:grid-cols-[minmax(14rem,20rem)_minmax(0,1fr)]"></div>`,
    ),
    ["arbitrary-grid-width"],
  );
  for (const token of [
    "grid-cols-[100%]",
    "lg:grid-cols-[8rem_1fr]",
    "grid-cols-[320px_auto]",
    "[grid-template-columns:12rem_1fr]",
    "grid-cols-[repeat(3,10em)]",
  ])
    assert.deepEqual(
      rules(`<div class="grid ${token}"></div>`),
      ["arbitrary-grid-width"],
      token,
    );
  for (const token of [
    "grid-cols-1",
    "grid-cols-[minmax(0,1fr)_auto]",
    "md:grid-cols-[var(--detail-label-width)_minmax(0,1fr)]",
    "grid-cols-[repeat(var(--cds-grid-columns),minmax(0,1fr))]",
    "grid-cols-[repeat(min(var(--c),2),minmax(0,1fr))]",
    "md:grid-cols-[repeat(var(--cf-choice-columns),minmax(min-content,1fr))]",
    "col-span-full md:col-span-3 lg:col-span-4",
  ])
    assert.deepEqual(rules(`<div class="grid ${token}"></div>`), [], token);
});

test("배열·조건·인라인 style과 Svelte style 블록의 열 길이도 검사한다", () => {
  assert.deepEqual(
    rules(
      `<div class={["grid", wide ? "grid-cols-[20rem_1fr]" : "grid-cols-1"]}></div>`,
    ),
    ["arbitrary-grid-width"],
  );
  assert.deepEqual(
    rules(`<div style="grid-template-columns: 10rem 1fr"></div>`),
    ["arbitrary-grid-width"],
  );
  assert.deepEqual(
    rules(
      `<div style="grid-template-columns: repeat(2, minmax(0, 1fr))"></div>`,
    ),
    [],
  );
  assert.deepEqual(
    rules(
      `<div class="x"></div><style>.x { grid-template-columns: 8rem 1fr; }</style>`,
    ),
    ["arbitrary-grid-width"],
  );
});

test("열 값에서 고정 길이만 찾고 var 이름과 비율은 무시한다", () => {
  assert.equal(fixedColumnLength("minmax(14rem,20rem)_1fr"), "14rem");
  assert.equal(fixedColumnLength("var(--cds-spacing-12)_1fr"), undefined);
  assert.equal(fixedColumnLength("minmax(0,1fr)_auto"), undefined);
  assert.equal(fixedColumnLength("repeat(7,minmax(0,1fr))"), undefined);
  assert.equal(fixedColumnLength("50%_1fr"), "50%");
});

test("ESLint에서 같은 엔진의 오류를 소스 위치에 보고한다", async () => {
  const eslint = new ESLint();
  const results = await eslint.lintText(
    `${imports}<div data-form-spacing="standalone"><TextField /></div>`,
    { filePath: "src/routes/+error.svelte" },
  );
  const messages = results
    .flatMap((result) => result.messages)
    .filter((message) => message.ruleId === "ui/form-width");
  assert.equal(messages.length, 1);
  assert.ok(messages[0].message.includes("form-field-width"));
  assert.ok(messages[0].line > 0);
});
