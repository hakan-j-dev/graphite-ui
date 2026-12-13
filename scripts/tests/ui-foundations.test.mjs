import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkFoundationSources,
  readApplicationSources,
  readFoundationContract,
} from "../check-ui-foundations.mjs";

const contract = readFoundationContract();
const check = (source, file = "src/example.svelte") =>
  checkFoundationSources(new Map([[file, source]]), contract, {
    packageSources: true,
  });
const reject = (source, pattern, file) => {
  const errors = check(source, file);
  assert.ok(
    errors.some((error) => pattern.test(error)),
    errors.join("\n"),
  );
};

test("원본의 선택적 Link 색상 입력은 토큰을 받고 고정 기초 토큰은 재정의하지 않는다", () => {
  assert.deepEqual(
    check(
      '<a style="--cds-link-text-color: var(--cds-text-secondary)">내용</a>',
    ),
    [],
  );
  reject('<a style="--cds-link-text-color: #ffffff">내용</a>', /직접 색상/);
  reject(
    '<a style="--cds-link-text-color: var(--cds-unknown)">내용</a>',
    /Carbon에 없는 토큰/,
  );
  reject(
    '<a style="--cds-link-primary: var(--cds-text-secondary)">내용</a>',
    /재정의/,
  );
});

test("SVG 선 두께의 정식 표기는 색상으로 오인하지 않고 직접 선 색상은 거부한다", () => {
  assert.deepEqual(
    check('<svg><circle class="stroke-10 stroke-interactive" /></svg>'),
    [],
  );
  assert.deepEqual(check('<svg><circle class="stroke-16" /></svg>'), []);
  reject('<svg><circle class="stroke-red-500" /></svg>', /의미 색상/);
  reject('<svg><circle class="[stroke:#ff0000]" /></svg>', /직접 색상/);
});

test("배경 gradient·크기의 정식 표기는 색상과 구분하고 직접색은 계속 거부한다", () => {
  assert.deepEqual(
    check(
      '<div class="bg-[linear-gradient(90deg,currentColor_12.5%,transparent_12.5%)] bg-size-[200%_100%]"></div>',
    ),
    [],
  );
  reject(
    '<div class="bg-[linear-gradient(90deg,#fff,transparent)]"></div>',
    /의미 색상/,
  );
  reject(
    '<div class="bg-[linear-gradient(90deg,red,transparent)]"></div>',
    /의미 색상/,
  );
  for (const color of [
    "tomato",
    "indigo",
    "lime",
    "var(--cds-text-primary,red)",
  ]) {
    reject(
      `<div class="bg-[linear-gradient(90deg,${color},transparent)]"></div>`,
      /의미 색상/,
    );
  }
  assert.deepEqual(
    check(
      '<div class="bg-[linear-gradient(to_right,var(--cds-text-primary,var(--cds-text-secondary)),transparent)]"></div>',
    ),
    [],
  );
  reject(
    '<div class="bg-[linear-gradient(90deg,rgb(0,0,0),transparent)]"></div>',
    /의미 색상/,
  );
  reject(
    '<div class="bg-[linear-gradient(90deg,var(--cds-unknown),transparent)]"></div>',
    /Carbon에 없는 토큰/,
  );
});

test("원본 부품 전환점은 생성한 변형만 제공하며 재정의와 임의 경계는 거부한다", () => {
  assert.equal(
    contract.componentVariants.get("accordion-content-medium"),
    "accordion-content-medium (@container accordion (width >= 420px))",
  );
  assert.deepEqual(
    check(
      '<div class="accordion-content-medium:pe-10 accordion-content-wide:pe-[25%]"></div>',
    ),
    [],
  );
  assert.deepEqual(
    check(
      '<ul class="@container/accordion"></ul>',
      "src/lib/accordion/Accordion.svelte",
    ),
    [],
  );
  reject('<div class="@container/accordion"></div>', /컴포넌트 너비/);
  reject(
    "@custom-variant accordion-content-medium (@container accordion (width >= 420px));",
    /생성한 컴포넌트 전환점/,
    "src/example.css",
  );
  reject(
    '<div class="min-[480px]:pe-09"></div>',
    /지정된 Tailwind 화면 전환점/,
  );
  reject(
    "@media (min-width: 480px) {.sample {display:block}}",
    /직접 미디어 쿼리/,
    "src/example.css",
  );
});

test("정식 Tailwind 표기도 임의 속성과 같은 간격·색상 규칙으로 검사한다", () => {
  assert.deepEqual(
    check(
      '<div class="ps-[calc(var(--cds-spacing-05)-1px)] py-[calc((var(--height)-2px)/2)] text-(--tooltip-color) text-ellipsis"></div>',
    ),
    [],
  );
  reject('<div class="ps-[17px]"></div>', /직접 간격/);
  reject('<div class="ps-[var(--cds-missing)]"></div>', /Carbon에 없는 토큰/);
  reject('<div class="text-(--cds-missing)"></div>', /Carbon에 없는 토큰/);
  reject('<div class="text-red-500"></div>', /의미 색상/);
});

test("생성된 Carbon 색상 별칭과 논리 간격만 허용한다", () => {
  assert.deepEqual(
    check(
      '<div class="text-text-primary bg-background fill-icon-primary mbs-size-lg"></div>',
    ),
    [],
  );
  reject('<div class="bg-made-up fill-red-500"></div>', /의미 색상/);
  reject('<div class="mbs-17"></div>', /간격 척도/);
});

test("색상 상속과 배경 클리핑은 정식 표기와 CSS 선언에서 같은 의미로 판정한다", () => {
  assert.deepEqual(
    check(
      '<div class="text-inherit text-current bg-transparent fill-current stroke-current bg-clip-content bg-clip-border bg-clip-padding bg-clip-text"></div>',
    ),
    [],
  );
  assert.deepEqual(
    check(
      ".a { color: inherit; background: transparent; background-clip: content-box; }",
      "src/example.css",
    ),
    [],
  );
  reject('<div class="text-red-500 bg-red-500"></div>', /의미 색상/);
  reject('<div class="bg-clip-made-up"></div>', /의미 색상/);
});

test("Carbon styles 원본의 호환 모션을 허용하되 임의의 시간과 곡선은 거부한다", () => {
  assert.deepEqual(
    check(
      ".a { transition: opacity 300ms cubic-bezier(0.5, 0, 0.1, 1); }",
      "src/example.css",
    ),
    [],
  );
  reject(
    ".a { transition: opacity 301ms cubic-bezier(0.5, 0, 0.1, 1); }",
    /모션 시간/,
    "src/example.css",
  );
  reject(
    ".a { transition: opacity 300ms cubic-bezier(0.5, 0, 0.2, 1); }",
    /모션 곡선/,
    "src/example.css",
  );
});

test("현재 컴포넌트를 바꾸거나 특정 선택을 고정하지 않아도 검사한다", () => {
  assert.deepEqual(
    checkFoundationSources(readApplicationSources(), contract, {
      packageSources: true,
    }),
    [],
  );
  for (const size of ["xs", "sm", "md", "lg", "xl", "2xl"])
    assert.deepEqual(
      check(
        `:root { --cf-control-size: var(--cds-size-${size}); }`,
        "src/example.css",
      ),
      [],
    );
  assert.deepEqual(
    check(
      '<div class="type-body-01 p-03 w-size-sm rounded-02 grid-cols-3"></div>',
    ),
    [],
  );
  assert.deepEqual(
    check('<div class="type-body-02 p-07 w-size-xl rounded-08 grid-2x"></div>'),
    [],
  );
});

test("척도 이름은 원본 생성 결과에서 읽는다", () => {
  const changed = {
    ...contract,
    spacing: new Set([...contract.spacing, "future"]),
  };
  assert.deepEqual(
    checkFoundationSources(
      new Map([["src/example.svelte", '<div class="p-future"></div>']]),
      changed,
    ),
    [],
  );
  reject('<div class="p-future"></div>', /간격 척도/);
});

test("CSS와 Svelte, 스크립트의 원본 토큰 재정의를 막는다", () => {
  reject(".a { --cds-size-lg: 60px; }", /재정의/, "src/example.css");
  reject("<div style:--cds-size-lg={size}></div>", /재정의/);
  reject('<div style="--cds-background: red"></div>', /재정의/);
  reject(
    'node.style.setProperty("--cds-grid-columns", value);',
    /재정의/,
    "src/example.ts",
  );
  reject('node.style["--cds-spacing-05"] = value;', /재정의/, "src/example.ts");
});

test("이름이 없는 토큰은 fallback이 있어도 거부한다", () => {
  reject(
    ".a { gap: var(--cds-spacing-99, 0); }",
    /Carbon에 없는 토큰/,
    "src/example.css",
  );
  reject('<div style="color:var(--cds-missing)"></div>', /Carbon에 없는 토큰/);
  assert.deepEqual(
    check('<div style="color:var(--cds-text-primary)"></div>'),
    [],
  );
});

test("Tailwind 척도와 원본 유틸리티를 다른 값으로 덮어쓸 수 없다", () => {
  for (const property of [
    "--breakpoint-md",
    "--spacing-05",
    "--radius-04",
    "--text-sm",
  ])
    reject(`@theme { ${property}: 7rem; }`, /재정의/, "src/example.css");
  reject(
    "@utility type-body-02 { font-size: 20px; }",
    /재정의/,
    "src/example.css",
  );
  reject("@utility grid-2x { display: block; }", /재정의/, "src/example.css");
  reject(
    ".somewhere .grid-2x { grid-template-columns: repeat(3, 1fr); }",
    /선택자/,
    "src/example.css",
  );
});

test("역할 별칭은 다른 Carbon 역할을 고를 수 있지만 글자 속성을 변형할 수 없다", () => {
  assert.deepEqual(
    check(
      "@utility type-message { @apply type-heading-03; } .a { @apply type-message; }",
      "src/example.css",
    ),
    [],
  );
  reject(
    "@utility type-message { @apply type-body-02; font-size: 18px; }",
    /속성을 따로/,
    "src/example.css",
  );
  reject('<div class="type-missing"></div>', /정의되지 않은/);
  reject('<div class="grid-2x-missing"></div>', /정의되지 않은/);
});

test("조건부 클래스와 클래스 변수에서도 잘못된 척도를 찾는다", () => {
  reject(
    '<script>const cls = "p-3";</script><div class={cls}></div>',
    /간격 척도/,
  );
  reject('<div class={selected ? "gap-99" : "gap-05"}></div>', /간격 척도/);
  reject('<div class={["w-14", {"rounded-lg": selected}]}></div>', /크기 척도/);
  reject("<div class:font-bold={selected}></div>", /type-\*/);
  reject('node.classList.add("p-3");', /간격 척도/, "src/example.ts");
});

test("직접 간격과 모서리를 막되 실제 콘텐츠 치수와 비율은 선택하지 않는다", () => {
  reject(".a { padding: 7px; }", /직접 간격/, "src/example.css");
  reject(
    ".a { padding-bottom: calc(3 * 1rem); }",
    /직접 간격/,
    "src/example.css",
  );
  assert.deepEqual(
    check(
      ".a { margin-left: calc(100vw - 1px); padding-left: calc(20ch - 1px); }",
      "src/example.css",
    ),
    [],
  );
  reject(
    ":root { --gap: 7px; } .a { gap: var(--gap); }",
    /직접 간격/,
    "src/example.css",
  );
  reject('<div style:padding="7px"></div>', /직접 간격/);
  reject(".a { border-radius: 7px; }", /직접 간격/, "src/example.css");
  assert.deepEqual(
    check(
      ".a { padding: 0; margin: auto; gap: var(--cds-spacing-05); width: 27ch; height: 117px; border-radius: 50%; }",
      "src/example.css",
    ),
    [],
  );
  assert.deepEqual(
    check(
      ":root { --panel-width: 250px; } .panel { width: var(--panel-width); } .content { margin-left: var(--panel-width); }",
      "src/example.css",
    ),
    [],
  );
});

test("화면 표시 분기는 지정된 Tailwind 변형으로만 작성한다", () => {
  for (const query of [
    "(min-width: 768px)",
    "(width >= 48rem)",
    "(48em <= width)",
  ])
    reject(
      `@media ${query} { .a { display: block; } }`,
      /전환점/,
      "src/example.css",
    );
  reject(
    'window.matchMedia("(min-width: 768px)");',
    /전환점/,
    "src/example.ts",
  );
  reject(
    "const limit = 768; const wide = window.innerWidth >= limit;",
    /전환점/,
    "src/example.ts",
  );
  reject('<div class="xl:p-05"></div>', /전환점/);
  for (const name of contract.breakpoints.keys())
    assert.deepEqual(
      check(`<div class="${name}:p-05 max-${name}:hidden"></div>`),
      [],
    );
  for (const name of ["mobile", "tablet", "desktop"])
    assert.deepEqual(check(`<div class="${name}:hidden"></div>`), []);
  assert.deepEqual(
    check("@variant md { .a { display: block; } }", "src/example.css"),
    [],
  );
  reject(
    "@media (width >= 672px) { .a { display: block; } }",
    /Tailwind 화면 전환점/,
    "src/example.css",
  );
  for (const variant of [
    "min-[672px]",
    "max-[777px]",
    "[@media(width>=777px)]",
    "[@media(672px_<=_width)]",
    "[@media(height<672px)]",
    "portrait",
    "landscape",
    "min-unknown",
  ])
    reject(`<div class="hover:${variant}:hidden"></div>`, /화면 전환점/);
  assert.deepEqual(
    check(
      '<div class="[@media(hover:hover)]:bg-(--cds-background-hover)"></div>',
    ),
    [],
  );
});

test("컴포넌트 너비에 따른 독립 전환과 자동 열 수 전환은 거부한다", () => {
  reject(
    "@container heading (width < 34rem) { .a { display: none; } }",
    /컴포넌트 너비/,
    "src/example.css",
  );
  for (const variant of ["@md", "@min-[544px]", "@max-lg/heading"])
    reject(`<div class="${variant}:hidden"></div>`, /화면 전환점/);
  reject('<div class="@container"></div>', /컴포넌트 너비/);
  reject(
    ".a { container: heading / inline-size; }",
    /컴포넌트 너비/,
    "src/example.css",
  );
  reject(".a { container-type: size; }", /컴포넌트 너비/, "src/example.css");
  reject(
    ".a { grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); }",
    /열 수/,
    "src/example.css",
  );
  reject('<div class="grid-cols-[repeat(auto-fill,1fr)]"></div>', /열 수/);
  assert.deepEqual(check('<div class="flex flex-wrap gap-05"></div>'), []);
});

test("화면 구간 별칭은 한곳에서 원본 md·lg 경계에 연결한다", () => {
  const source = `@custom-variant mobile (@media (width < ${contract.breakpoints.get("md")}px));
@custom-variant tablet (@media (width >= ${contract.breakpoints.get("md")}px) and (width < ${contract.breakpoints.get("lg")}px));
@custom-variant desktop (@media (width >= ${contract.breakpoints.get("lg")}px));`;
  assert.deepEqual(check(source, "src/styles/theme.css"), []);
  reject("", /구간 별칭이 없습니다/, "src/styles/theme.css");
  reject(source, /구간 별칭/, "src/other.css");
  reject(
    "@custom-variant mobile (@media (width < 544px));",
    /구간 별칭/,
    "src/styles/theme.css",
  );
  reject(
    "@custom-variant narrow (@media (width < 672px));",
    /별도 별칭/,
    "src/styles/theme.css",
  );
});

test("JavaScript의 화면 너비 분기도 동일한 경계의 이상·미만만 허용한다", () => {
  for (const width of contract.breakpoints.values()) {
    assert.deepEqual(
      check(
        `window.matchMedia("(min-width: ${width}px)"); window.matchMedia("(width < ${width}px)");`,
        "src/example.ts",
      ),
      [],
    );
    assert.deepEqual(
      check(
        `const width = window.innerWidth; const compact = width < ${width}; const wide = ${width} <= width;`,
        "src/example.ts",
      ),
      [],
    );
  }
  for (const source of [
    "const width = window.innerWidth; const narrow = width < 777;",
    "const { innerWidth: width } = window; const narrow = width < 777;",
    "const screen = { width: window.innerWidth }; const narrow = screen.width < 777;",
    "const width = window.innerWidth / 2; const narrow = width < 672;",
    "const narrow = window.innerWidth <= 672;",
    "const narrow = window.innerWidth > 672;",
    "const narrow = window.innerWidth === 672;",
    "const narrow = element.clientWidth < 256;",
    "const bounds = element.getBoundingClientRect(); const narrow = bounds.width < 544;",
  ])
    reject(source, /화면 전환점/, "src/example.ts");
  for (const source of [
    'const query = window.matchMedia; query("(width < 777px)");',
    'const { matchMedia: query } = window; query("(width < 777px)");',
    'const query = window.matchMedia.bind(window); query("(width < 777px)");',
    'window.matchMedia("(max-width: 672px)");',
    'window.matchMedia("(width < calc(672px + 1px))");',
    "window.matchMedia(condition);",
  ])
    reject(source, /화면 조건|화면 전환점/, "src/example.ts");
  // 툴팁 좌표·긴 글자 높이의 측정은 UI 종류를 바꾸는 너비 분기가 아니다.
  assert.deepEqual(
    check(
      'window.matchMedia("(prefers-color-scheme: dark)"); const left = Math.min(x, window.innerWidth - bounds.width); const height = element.getBoundingClientRect().height;',
      "src/example.ts",
    ),
    [],
  );
});

test("인라인 색상도 Carbon 원본 역할을 사용한다", () => {
  reject('<div style="color: red"></div>', /의미 색상/);
  reject('<div class="bg-red-500"></div>', /의미 색상/);
  assert.deepEqual(
    check(
      '<div class="bg-(--cds-background) text-(--cds-text-primary)"></div>',
    ),
    [],
  );
});

test("같은 요소의 콘텐츠 넘침 측정은 너비에 따른 화면 전환과 구분한다", () => {
  for (const source of [
    "const overflow = element.clientWidth < element.scrollWidth;",
    "const overflow = element.scrollWidth > element.offsetWidth;",
    "const measured = latest.measure ?? node; const overflow = measured.offsetWidth < measured.scrollWidth;",
    "const alias = element; const visible = alias.clientWidth; const content = element.scrollWidth; const overflow = visible < content;",
    "const { clientWidth: visible, scrollWidth: content } = element; const overflow = visible < content;",
  ])
    assert.deepEqual(check(source, "src/example.ts"), [], source);
  assert.deepEqual(
    check(
      "<div title={label.offsetWidth < label.scrollWidth ? text : undefined}></div>",
    ),
    [],
  );
  for (const source of [
    "const narrow = element.clientWidth < 256;",
    "const narrow = element.scrollWidth < 256;",
    "const narrow = element.clientWidth < another.scrollWidth;",
    "const narrow = element.clientWidth < element.offsetWidth;",
    "const narrow = element.clientWidth < element.scrollWidth / 2;",
    "const narrow = element.clientWidth + 1 < element.scrollWidth;",
    "const narrow = window.innerWidth < element.scrollWidth;",
  ])
    reject(source, /화면 전환점/, "src/example.ts");
});

test("스크롤 끝의 측정은 같은 요소의 이동량·표시 너비·작은 반올림 오차만 허용한다", () => {
  for (const source of [
    "const end = node.scrollLeft + node.clientWidth < node.scrollWidth;",
    "const offset = rtl ? -node.scrollLeft : node.scrollLeft; const end = Math.ceil(offset + node.clientWidth) < node.scrollWidth;",
    "function remaining(node, epsilon = 0) { const offset = rtl ? -node.scrollLeft : node.scrollLeft; return Math.ceil(offset + node.clientWidth) + epsilon < node.scrollWidth; }",
    "const end = node.scrollWidth > Math.round(Math.abs(node.scrollLeft) + node.offsetWidth) + 1;",
  ])
    assert.deepEqual(check(source, "src/example.ts"), [], source);
  for (const source of [
    "const end = node.scrollLeft + other.clientWidth < node.scrollWidth;",
    "const end = node.scrollLeft + node.clientWidth * 2 < node.scrollWidth;",
    "const end = node.scrollLeft + node.clientWidth + 100 < node.scrollWidth;",
    "const end = Math.ceil(node.clientWidth) + 1 < node.scrollWidth;",
    "const end = node.scrollLeft + window.innerWidth < node.scrollWidth;",
    "const end = node.scrollLeft - node.clientWidth < node.scrollWidth;",
  ])
    reject(source, /화면 전환점/, "src/example.ts");
});

test("앵커 옆의 남은 공간과 콘텐츠 치수의 비교는 배치 계산으로 구분한다", () => {
  for (const source of [
    "const remaining = viewport.innerWidth - rect.right; const fits = remaining > content.width + gap;",
    "const remaining = window.innerWidth - anchor.left; const fits = calendar.width <= remaining;",
    "const anchor = input.getBoundingClientRect(); const calendar = menu.getBoundingClientRect(); const remaining = document.documentElement.clientWidth - anchor.left; const rightMost = calendar.width > remaining;",
    "const root = document.documentElement; const width = root.clientWidth; const anchor = input.getBoundingClientRect(); const calendar = menu.getBoundingClientRect(); const rightMost = calendar.width > width - anchor.left;",
    "const remaining = viewport.innerWidth - rect.right; const moreRoom = rect.left > remaining;",
    "function place({gap = 6}) { const space = window.innerWidth - anchor.right; return space < overlay.width + gap; }",
    "const box = anchor.getBoundingClientRect(); const floating = tooltip.getBoundingClientRect(); const room = window.innerWidth - box.right; const flip = room < floating.width + 8;",
  ])
    assert.deepEqual(check(source, "src/example.ts"), [], source);
  for (const source of [
    "const remaining = viewport.innerWidth - 16; const narrow = remaining < content.width;",
    "const remaining = other.clientWidth - rect.left; const narrow = remaining < content.width;",
    "const remaining = document.body.clientWidth - rect.left; const narrow = remaining < content.width;",
    "const remaining = viewport.innerWidth - rect.width; const narrow = remaining < content.width;",
    "const remaining = viewport.innerWidth - rect.right; const narrow = remaining < 600;",
    "const remaining = viewport.innerWidth - rect.right; const narrow = remaining < content.width * 2;",
    "const remaining = viewport.innerWidth - rect.right; const narrow = remaining < another.innerWidth;",
    "const remaining = viewport.innerWidth - rect.right; const narrow = remaining < other.left;",
  ])
    reject(source, /화면 전환점/, "src/example.ts");
});

test("시스템 색상은 forced-colors 활성 문맥에서만 사용한다", () => {
  for (const color of [
    "SelectedItem",
    "SelectedItemText",
    "ButtonBorder",
    "Canvas",
    "CanvasText",
    "GrayText",
  ]) {
    assert.deepEqual(
      check(
        `<div class="forced-colors:peer-checked:before:bg-[${color}] forced-colors:[border-color:${color}]"></div>`,
      ),
      [],
    );
    assert.deepEqual(
      check(
        `@media (forced-colors: active) { .a { color: ${color}; background-color: ${color}; border-color: ${color}; } }`,
        "src/example.css",
      ),
      [],
    );
    reject(`<div class="bg-[${color}]"></div>`, /의미 색상/);
    reject(`<div class="border-[${color}]"></div>`, /의미 색상/);
    reject(`.a { color: ${color}; }`, /의미 색상/, "src/example.css");
  }
  for (const source of [
    '<div class="forced-colors:text-[canvastext] [@media(forced-colors:active)]:fill-[SelectedItemText]"></div>',
    "<style>@variant forced-colors { .a { background: Canvas; @apply text-[CanvasText]; } }</style>",
    "<style>@media (forced-colors: active) { @media (hover: hover) { .a { @apply bg-[Canvas]; } } }</style>",
  ])
    assert.deepEqual(check(source), []);
  for (const source of [
    '<div class="forced-colors:bg-red-500"></div>',
    '<div class="forced-colors:bg-[SelectedItemm]"></div>',
    '<div class="forced-colors:[color:red]"></div>',
    '<div class="not-forced-colors:bg-[Canvas]"></div>',
    '<div class="[@media(forced-colors:none)]:bg-[Canvas]"></div>',
    '<div style="color:CanvasText"></div>',
  ])
    reject(source, /의미 색상/);
  for (const query of [
    "(forced-colors: none)",
    "not (forced-colors: active)",
    "(forced-colors: active), (hover: hover)",
  ])
    reject(
      `@media ${query} { .a { color: CanvasText; } }`,
      /의미 색상/,
      "src/example.css",
    );
});

test("Carbon 모션의 여러 선택을 허용하고 존재하지 않는 이름을 거부한다", () => {
  const code = (call) =>
    `import { resolveDuration, resolveEasing, motion, getMotionSurface } from "@carbon/motion"; ${call};`;
  for (const call of [
    'resolveDuration("fast-01")',
    'resolveDuration("slow-02")',
    'resolveEasing("entrance", "expressive")',
    'motion("exit", "productive")',
    'getMotionSurface("disclosure")',
  ])
    assert.deepEqual(check(code(call), "src/example.ts"), []);
  for (const call of [
    'resolveDuration("instant")',
    'resolveEasing("standard", "fast")',
    'motion("bounce", "productive")',
    'getMotionSurface("unknown")',
  ])
    reject(code(call), /모션 이름/, "src/example.ts");
  reject(
    'import { resolveDuration as duration } from "@carbon/motion"; duration("wrong");',
    /모션 이름/,
    "src/example.ts",
  );
  reject(
    'import * as carbon from "@carbon/motion"; carbon.resolveDuration("wrong");',
    /모션 이름/,
    "src/example.ts",
  );
});

test("직접 모션의 시간과 곡선도 원본 척도를 확인한다", () => {
  reject(
    ".a { transition: opacity 333ms ease; }",
    /시간 척도/,
    "src/example.css",
  );
  reject(
    ".a { transition-timing-function: cubic-bezier(0, 0, 1, 1); }",
    /모션 곡선/,
    "src/example.css",
  );
  assert.deepEqual(
    check(
      ".a { transition: opacity 150ms cubic-bezier(0.2, 0, 0.38, 0.9); }",
      "src/example.css",
    ),
    [],
  );
  assert.deepEqual(
    check(".a { transition-duration: 0s; }", "src/example.css"),
    [],
  );
});

test("정식 duration·delay 변수는 생성된 시간 값을 대조하고 없는 토큰·간격·임의 시간은 거부한다", () => {
  for (const classes of [
    "duration-(--cds-header-search-duration)",
    "hover:delay-(--cds-side-nav-resize-hover-delay)",
    "duration-[var(--cds-header-search-duration)]",
    "duration-150 delay-0",
  ])
    assert.deepEqual(check(`<span class="${classes}"></span>`), [], classes);
  assert.deepEqual(
    check(
      ".a { --local-delay:var(--cds-header-search-duration); @apply delay-(--local-delay); }",
      "src/example.css",
    ),
    [],
  );
  for (const classes of [
    "duration-(--cds-spacing-05)",
    "delay-[333ms]",
    "duration-333",
  ])
    reject(`<span class="${classes}"></span>`, /모션 시간/);
  reject(
    '<span class="delay-(--cds-not-a-token)"></span>',
    /Carbon에 없는 토큰/,
  );
  const changedContract = {
    ...contract,
    tokenValues: new Map(contract.tokenValues),
  };
  changedContract.tokenValues.set(
    "--cds-header-search-duration",
    new Set(["333ms"]),
  );
  assert.ok(
    checkFoundationSources(
      new Map([
        [
          "src/example.svelte",
          '<span class="duration-(--cds-header-search-duration)"></span>',
        ],
      ]),
      changedContract,
    ).some((error) => /모션 시간/.test(error)),
  );
});

test("정식 ease 변수도 생성 원본·지역 별칭을 대조하며 임의 곡선과 없는 토큰은 거부한다", () => {
  for (const classes of [
    "ease-(--cds-header-search-easing)",
    "after:ease-(--runtime-easing)",
    "ease-[cubic-bezier(0.2,0,0.38,0.9)]",
  ])
    assert.deepEqual(check(`<span class="${classes}"></span>`), [], classes);
  assert.deepEqual(
    check(
      ".a { --local-curve: var(--cds-header-search-easing); @apply ease-(--local-curve); }",
      "src/example.css",
    ),
    [],
  );
  for (const classes of [
    "ease-in",
    "ease-(--cds-spacing-05)",
    "ease-[cubic-bezier(0,0,1,1)]",
  ])
    reject(`<span class="${classes}"></span>`, /모션 곡선/);
  reject('<span class="ease-(--cds-no-easing)"></span>', /Carbon에 없는 토큰/);
  const changed = { ...contract, tokenValues: new Map(contract.tokenValues) };
  changed.tokenValues.set("--cds-header-search-easing", new Set(["ease"]));
  assert.ok(
    checkFoundationSources(
      new Map([
        [
          "src/example.svelte",
          '<span class="ease-(--cds-header-search-easing)"></span>',
        ],
      ]),
      changed,
    ).some((error) => /모션 곡선/.test(error)),
  );
});

test("같은 요소의 두 축 0 검사는 표시 여부로 구분하고 단독·다른 요소·OR 너비 조건은 거부한다", () => {
  for (const source of [
    "const hidden = node.offsetWidth === 0 && node.offsetHeight === 0;",
    "const hidden = node.offsetParent !== null && 0 == node.offsetHeight && 0 === node.offsetWidth;",
    "const alias = node; const width = alias.offsetWidth; const height = node.offsetHeight; const hidden = width === 0 && height === 0;",
    "const noWidth = node.offsetWidth === 0; const hidden = noWidth && node.offsetHeight === 0;",
  ])
    assert.deepEqual(check(source, "src/example.ts"), [], source);
  for (const source of [
    "const hidden = node.offsetWidth === 0;",
    "const hidden = node.offsetWidth === 0 && other.offsetHeight === 0;",
    "const hidden = node.offsetWidth === 0 || node.offsetHeight === 0;",
    "const hidden = node.offsetWidth === 1 && node.offsetHeight === 0;",
    "const visible = node.offsetWidth > 0 && node.offsetHeight > 0;",
  ])
    reject(source, /화면 전환점/, "src/example.ts");
});

test("그리드와 전환점의 원본 정의만 보호하고 자식의 배치는 강제하지 않는다", () => {
  reject(
    "@custom-variant md (@media (width >= 1056px));",
    /재정의/,
    "src/example.css",
  );
  reject(
    ".page { @apply grid-2x; grid-template-columns: repeat(3, 1fr); }",
    /열 정의/,
    "src/example.css",
  );
  assert.deepEqual(
    check(
      ".grid-2x .content { display: grid; grid-template-columns: repeat(3, 1fr); }",
      "src/example.css",
    ),
    [],
  );
});

test("부품 고유 크기·모서리의 정식 표기도 생성 토큰만 허용한다", () => {
  assert.deepEqual(
    check(
      '<span class="size-(--cds-toggle-knob-size) rounded-(--cds-toggle-radius)"></span>',
    ),
    [],
  );
  reject('<span class="size-[18px]"></span>', /직접 간격/);
  reject('<span class="rounded-[12px]"></span>', /직접 간격/);
  reject('<span class="size-(--cds-unknown)"></span>', /Carbon에 없는 토큰/);
  reject('<span class="rounded-(--cds-unknown)"></span>', /Carbon에 없는 토큰/);
});

// 소비자의 파일 이름이 같아도 패키지의 기초 정의를 복제할 수 없다.
test("소비자는 패키지의 글꼴 유틸리티와 화면 구간 별칭을 재정의하지 않는다", () => {
  const errors = checkFoundationSources(
    new Map([
      [
        "src/styles/theme.css",
        `
@utility type-sans { font-family: Arial; }
@custom-variant mobile (@media (width < 672px));
`,
      ],
    ]),
  );
  assert.ok(errors.some((error) => error.includes("원본 유틸리티")));
  assert.ok(errors.some((error) => error.includes("화면 구간 별칭")));
});
