import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { compile } from "@tailwindcss/node";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../../", import.meta.url));
let temporary, server, render, createRawSnippet;

before(async () => {
  temporary = await mkdtemp(join(tmpdir(), "careflow-regressions-ssr-"));
  server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte", "@carbon/motion"] },
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  ({ render } = await server.ssrLoadModule("svelte/server"));
  ({ createRawSnippet } = await server.ssrLoadModule("svelte"));
});

after(async () => {
  try {
    await server?.close();
  } finally {
    if (temporary) await rm(temporary, { recursive: true, force: true });
  }
});

async function renderComponent(path, props = {}) {
  const { default: Component } = await server.ssrLoadModule(
    `/src/lib/${path}.svelte`,
  );
  return render(Component, { props }).body;
}

async function renderShellComponent(name, props = {}) {
  const shell = await server.ssrLoadModule("/src/lib/ui-shell/index.ts");
  return render(shell[name], { props }).body;
}

test("StatusIndicator의 읽기 전용 compact 표시와 기본 툴팁을 서버에서 구분한다", async () => {
  const path = "status-indicator/StatusIndicator";
  const props = { kind: "caution-minor", label: "주의", compact: true };
  const readonlyProps = { ...props, hideTooltip: true, id: "status" };
  const hasTooltip = (html) =>
    elements(html).some(({ classes }) =>
      classes.includes("cf-definition-tooltip"),
    );
  const namedStatus = await renderComponent(path, {
    ...readonlyProps,
    shapeDescription: "가벼운 주의 상태",
  });
  const status = await renderComponent(path, readonlyProps);
  for (const html of [namedStatus, status]) {
    assert.match(html, /<div\b[^>]*\bid="status"/);
    assert.match(html, /<svg\b[^>]*aria-hidden="true"/);
    assert.match(html, /fill-status-yellow/);
    assert.doesNotMatch(html, /<button\b|tabindex=/);
    assert.equal(hasTooltip(html), false);
  }
  assert.match(
    namedStatus,
    /<span class="carbon-visually-hidden">가벼운 주의 상태<\/span>/,
  );
  assert.doesNotMatch(namedStatus, />주의</);
  assert.match(status, /<span class="carbon-visually-hidden">주의<\/span>/);

  const interactive = await renderComponent(path, props);
  assert.match(interactive, /<button\b[^>]*aria-expanded="false"/);
  assert.equal(hasTooltip(interactive), true);

  const regular = await renderComponent(path, {
    ...readonlyProps,
    compact: false,
  });
  assert.match(regular.replace(/<!--.*?-->/g, ""), /<\/svg>\s*주의\s*<\/div>/);
  assert.doesNotMatch(regular, /<button\b|carbon-visually-hidden/);
});

async function buildCss(classes) {
  const entry = join(root, "src/styles/entry.css");
  const compiler = await compile(await readFile(entry, "utf8"), {
    base: dirname(entry),
    onDependency() {},
  });
  return compiler.build(classes);
}

function snippet(markup) {
  return createRawSnippet(() => ({ render: () => markup }));
}

function elements(html) {
  return [
    ...html.matchAll(/<([a-z][\w-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g),
  ].map(([, tag, raw]) => {
    const attrs = Object.fromEntries(
      [...raw.matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g)].map(
        ([, name, value]) => [name, value ?? true],
      ),
    );
    const classes = (attrs.class ?? "").replaceAll("&amp;", "&").split(/\s+/);
    return { tag, attrs, classes };
  });
}

function element(html, predicate, description) {
  const found = elements(html).find(predicate);
  assert.ok(found, `${description} 요소가 있어야 한다`);
  return found;
}

function byClass(html, className) {
  return element(html, ({ classes }) => classes.includes(className), className);
}

function assertClasses({ classes }, expected, absent = []) {
  for (const name of expected)
    assert.ok(classes.includes(name), `${name} 클래스가 있어야 한다`);
  for (const name of absent)
    assert.ok(!classes.includes(name), `${name} 클래스가 없어야 한다`);
}

const verticalAlignments = [
  ["top", "start", "inset-s-0"],
  ["top", "end", "inset-e-0"],
  ["bottom", "start", "inset-s-0"],
  ["bottom", "end", "inset-e-0"],
];

function inlineEdgeClasses({ classes }) {
  return classes.filter((name) => /^(?:inset-[se]|left|right)-/.test(name));
}

test("ModalBody는 기본 레이어를 제공하고 명시적인 data-layer를 보존한다", async () => {
  for (const [props, layer] of [
    [{}, "2"],
    [{ "data-layer": "3" }, "3"],
  ]) {
    const html = await renderComponent("modal/ModalBody", props);
    const { attrs } = element(
      html,
      ({ tag, attrs }) => tag === "div" && "data-modal-body" in attrs,
      "모달 본문",
    );
    assert.equal(attrs["data-layer"], layer);
  }
});

test("ModalBody는 focus-visible 상태에서 Carbon 포커스 테두리를 표시한다", async () => {
  const html = await renderComponent("modal/ModalBody", {
    hasScrollingContent: true,
  });
  const body = byClass(html, "cf-modal__content");
  assertClasses(
    body,
    [
      "focus:outline-none",
      "focus-visible:outline-2",
      "focus-visible:outline-focus",
      "focus-visible:-outline-offset-2",
      "focus-visible:outline-solid",
    ],
    ["focus:outline-2", "focus:outline-focus", "focus:-outline-offset-2"],
  );

  const css = await buildCss(body.classes);
  assert.match(
    css,
    /\.focus\\:outline-none:focus\s*\{[^}]*outline-style: none;[^}]*\}[\s\S]*\.focus-visible\\:outline-solid:focus-visible\s*\{[^}]*outline-style: solid;/,
  );
});

test("OverflowMenu는 실제 메뉴가 렌더링될 때만 aria-controls를 출력한다", async () => {
  for (const portalMenu of [false, true]) {
    const props = { id: "row-actions", portalMenu };
    for (const attributes of [{}, { "aria-controls": "caller-menu" }]) {
      const closed = await renderComponent("menu/OverflowMenu", {
        ...props,
        ...attributes,
        open: false,
      });
      const closedTrigger = byClass(closed, "cf-overflow-menu").attrs;
      assert.equal(closedTrigger["aria-expanded"], "false");
      assert.equal(closedTrigger["aria-controls"], undefined);
      assert.ok(!elements(closed).some(({ attrs }) => attrs.role === "menu"));
    }

    const opened = await renderComponent("menu/OverflowMenu", {
      ...props,
      open: true,
    });
    const openTrigger = byClass(opened, "cf-overflow-menu").attrs;
    const menu = element(opened, ({ attrs }) => attrs.role === "menu", "메뉴");
    assert.equal(openTrigger["aria-expanded"], "true");
    assert.equal(menu.attrs.id, "menu-row-actions");
    assert.equal(openTrigger["aria-controls"], menu.attrs.id);
  }
});

test("MenuButton과 ComboButton은 열린 메뉴에만 aria-controls를 연결한다", async () => {
  for (const [name, variant] of [
    ["MenuButton", { iconOnly: false }],
    ["MenuButton", { iconOnly: true }],
    ["ComboButton", {}],
  ]) {
    for (const open of [false, true]) {
      const html = await renderComponent(`menu/${name}`, {
        ...variant,
        labelText: "주문 저장",
        open,
      });
      const { attrs: trigger } = element(
        html,
        ({ tag, attrs }) =>
          tag === "button" && attrs["aria-haspopup"] === "menu",
        `${name} 메뉴 버튼`,
      );
      const menu = elements(html).find(({ attrs }) => attrs.role === "menu");
      assert.equal(trigger["aria-expanded"], String(open));
      if (open) {
        assert.ok(menu?.attrs.id, `${name}의 열린 메뉴에는 ID가 있어야 한다`);
        assert.equal(trigger["aria-controls"], menu.attrs.id);
      } else {
        assert.equal(menu, undefined);
        assert.equal(trigger["aria-controls"], undefined);
      }
    }
  }
});

test("ComboButton은 호출자가 지정한 aria-label을 주 행동 버튼에만 적용한다", async () => {
  const label = "현재 주문 저장";
  const html = await renderComponent("menu/ComboButton", {
    labelText: "저장",
    "aria-label": label,
    iconDescription: "추가 행동 열기",
  });
  const root = byClass(html, "cf-combo-button");
  assert.equal(root.tag, "div");
  assert.equal(root.attrs["aria-label"], undefined);

  const primary = byClass(html, "cf-combo-button-primary");
  assert.equal(primary.tag, "button");
  assert.equal(primary.attrs["aria-label"], label);
  assert.equal(
    byClass(html, "cf-combo-button-trigger").attrs["aria-label"],
    "추가 행동 열기",
  );
  assert.equal(
    elements(html).filter(({ attrs }) => attrs["aria-label"] === label).length,
    1,
  );
});

test("Toggletip은 렌더링된 내용에만 aria-controls를 연결한다", async () => {
  for (const portalTooltip of [false, true]) {
    for (const open of [false, true]) {
      const html = await renderComponent("tooltip/Toggletip", {
        open,
        portalTooltip,
        iconDescription: "도움말 열기",
      });
      const { attrs } = element(
        html,
        ({ tag, attrs }) =>
          tag === "button" && attrs["aria-label"] === "도움말 열기",
        "도움말 버튼",
      );
      assert.equal(attrs["aria-expanded"], String(open));
      const content = elements(html).find(({ attrs }) =>
        attrs.id?.endsWith("-content"),
      );
      if (portalTooltip && !open) {
        assert.equal(content, undefined);
        assert.equal(attrs["aria-controls"], undefined);
      } else {
        assert.ok(content, "도움말 본문이 있어야 한다");
        assert.equal(attrs["aria-controls"], content.attrs.id);
      }
    }
  }
});

test("DatePickerInput의 활성 달력 아이콘과 감싼 요소는 포인터 입력을 받는다", async () => {
  const fixture = join(temporary, "CalendarIcon.svelte");
  const source = join(root, "src/lib/date-picker");
  await writeFile(
    fixture,
    `<script>
      import DatePicker from ${JSON.stringify(join(source, "DatePicker.svelte"))};
      import DatePickerInput from ${JSON.stringify(join(source, "DatePickerInput.svelte"))};
      let { disabled, readonly } = $props();
    </script>
    <DatePicker datePickerType="single">
      <DatePickerInput id="delivery-date" labelText="배송 날짜" iconDescription="달력 열기" {disabled} {readonly} />
    </DatePicker>`,
  );
  const { default: Fixture } = await server.ssrLoadModule(fixture);
  for (const props of [{}, { disabled: true }, { readonly: true }]) {
    const html = render(Fixture, { props }).body.replaceAll(
      /<!--[\s\S]*?-->/g,
      "",
    );
    const [iconMarkup] =
      html.match(/<span\b[^>]*>\s*<svg\b[^>]*\saria-label="달력 열기"[^>]*>/) ??
      [];
    assert.ok(iconMarkup, "달력 아이콘과 감싼 span이 있어야 한다");
    const [wrapper, icon] = elements(iconMarkup);
    assertClasses(icon, [], ["pointer-events-none"]);
    assert.equal(
      wrapper.classes.includes("pointer-events-none"),
      Boolean(props.disabled || props.readonly),
      JSON.stringify(props),
    );
  }
});

test("InlineLoading의 렌더링과 생성 CSS는 인라인 끝 여백 me-03을 사용한다", async () => {
  const html = await renderComponent("loading/InlineLoading", {
    status: "active",
  });
  const animation = byClass(html, "cf-inline-loading__animation");
  assertClasses(animation, ["me-03"], ["mie-03"]);

  const css = await buildCss(animation.classes);
  assert.match(css, /\.me-03\s*\{\s*margin-inline-end:/);
  assert.doesNotMatch(css, /\.mie-03\b/);
});

test("Table의 compact, xs, md 펼침 셀은 Carbon v11의 고정 왼쪽 여백을 사용한다", async () => {
  for (const size of ["compact", "xs", "md"]) {
    const html = await renderComponent("data-table/Table", {
      size,
      dir: "rtl",
    });
    const table = element(html, ({ tag }) => tag === "table", `${size} 표`);
    const cell = "[&_td[data-table-expand-cell]]:";
    assertClasses(
      table,
      [`${cell}pl-03`, `${cell}pr-0`],
      [`${cell}ps-03`, `${cell}pe-0`],
    );
  }
});

test("FormGroup의 오류 아이콘과 Fluid 범례는 논리 방향 여백과 위치를 사용한다", async () => {
  const source = join(root, "src/lib/form");
  const fixture = join(temporary, "FluidGroup.svelte");
  await writeFile(
    fixture,
    `<script>
      import FluidForm from ${JSON.stringify(join(source, "FluidForm.svelte"))};
      import FormGroup from ${JSON.stringify(join(source, "FormGroup.svelte"))};
    </script>
    <FluidForm dir="rtl">
      <FormGroup legendText="배송 정보" message invalid messageText="주소를 입력하세요" />
    </FluidForm>`,
  );
  const { default: Fixture } = await server.ssrLoadModule(fixture);
  const html = render(Fixture).body;
  const legend = element(html, ({ tag }) => tag === "legend", "Fluid 범례");
  const icon = element(html, ({ tag }) => tag === "svg", "오류 아이콘");
  assertClasses(
    legend,
    ["inset-bs-(--cds-fluid-form-label-offset)", "inset-s-05"],
    ["top-(--cds-fluid-form-label-offset)", "left-05"],
  );
  assertClasses(
    icon,
    ["me-02", "ms-(--cds-form-group-icon-margin-left)"],
    ["mr-02", "ml-(--cds-form-group-icon-margin-left)"],
  );
});

test("Fluid TimePicker와 인라인 알림의 생성 CSS는 Carbon 크기 토큰에 연결된다", async () => {
  const timePicker = await renderComponent("time-picker/TimePicker", {
    fluid: true,
    size: "sm",
    labelText: "배송 시간",
  });
  const field = byClass(timePicker, "cf-time-picker-input-field");
  assertClasses(field, ["block-size-xl"], ["block-16", "block-size-sm"]);

  const notification = await renderComponent(
    "notification/InlineNotification",
    {
      title: "주문 저장 완료",
    },
  );
  const inline = byClass(notification, "cf-inline-notification");
  assertClasses(inline, ["min-block-size-lg"], ["min-block-09"]);

  const css = await buildCss([...field.classes, ...inline.classes]);
  assert.match(
    css,
    /\.block-size-xl\s*\{\s*block-size:\s*var\(--cds-size-xl\);/,
  );
  assert.match(
    css,
    /\.min-block-size-lg\s*\{\s*min-block-size:\s*var\(--cds-size-lg\);/,
  );
});

test("Popover의 상하 start/end 배치는 RTL에서 논리 방향으로 표면과 화살표를 맞춘다", async () => {
  const actual = {};
  const expected = {};
  for (const [direction, align, edge] of verticalAlignments) {
    const placement = `${direction}-${align}`;
    const html = await renderComponent("popover/Popover", {
      align: placement,
      dir: "rtl",
      open: true,
      caret: true,
    });
    actual[placement] = {
      surface: inlineEdgeClasses(byClass(html, "cf-popover")),
      caret: inlineEdgeClasses(byClass(html, "cf-popover-caret")),
    };
    expected[placement] = { surface: [edge], caret: [edge] };
  }
  assert.deepEqual(actual, expected);
});

test("Popover의 명시적인 left/right 배치는 RTL에서도 물리 방향을 유지한다", async () => {
  for (const [align, placement, caret] of [
    ["left", "right-full", "right-0"],
    ["right", "left-full", "left-0"],
    ["top-left", "left-0", "left-0"],
    ["top-right", "right-0", "right-0"],
    ["bottom-left", "left-0", "left-0"],
    ["bottom-right", "right-0", "right-0"],
  ]) {
    const html = await renderComponent("popover/Popover", {
      align,
      dir: "rtl",
      open: true,
      caret: true,
    });
    const popover = byClass(html, "cf-popover");
    assert.equal(popover.attrs["data-align"], align);
    assertClasses(
      popover,
      [placement],
      ["inset-s-0", "inset-e-0", "inset-s-full", "inset-e-full"],
    );
    assertClasses(
      byClass(html, "cf-popover-caret"),
      [caret],
      ["inset-s-0", "inset-e-0"],
    );
  }
});

test("인라인 TooltipDefinition은 상하 start/end에 논리 방향 위치를 사용한다", async () => {
  const actual = {};
  const expected = {};
  for (const [direction, align, edge] of verticalAlignments) {
    const html = await renderComponent("tooltip/TooltipDefinition", {
      direction,
      align,
      open: true,
      dir: "rtl",
      tooltipText: "배송 수량 설명",
    });
    const placement = `${direction}-${align}`;
    actual[placement] = inlineEdgeClasses(
      byClass(html, "cf-tooltip-definition__inline"),
    );
    expected[placement] = [edge];
  }
  assert.deepEqual(actual, expected);
});

test("포털 TooltipDefinition과 Toggletip은 상하 배치의 start/end를 보존한다", async () => {
  for (const direction of ["top", "bottom"]) {
    for (const [align, caretEdge] of [
      ["start", "inset-s-(--ccs-tooltip-caret-nudge)"],
      ["end", "inset-e-(--ccs-tooltip-caret-nudge)"],
    ]) {
      for (const name of ["TooltipDefinition", "Toggletip"]) {
        const html = await renderComponent(`tooltip/${name}`, {
          direction,
          align,
          open: true,
          portalTooltip: true,
          dir: "rtl",
        });
        const portal = element(
          html,
          ({ attrs }) => "data-floating-portal" in attrs,
          `${name} 포털`,
        );
        assert.equal(portal.attrs["data-floating-direction"], direction);
        assert.equal(portal.attrs["data-floating-intrinsic-align"], align);
        if (name === "TooltipDefinition") {
          const caret = byClass(html, "block-(--cds-popover-caret-height)");
          assertClasses(
            caret,
            [
              caretEdge,
              direction === "top" ? "inset-bs-full" : "inset-be-full",
            ],
            ["left-1/2"],
          );
        }
      }
    }
  }
});

test("인라인 Toggletip은 상하 start/end에 논리 방향 위치를 사용한다", async () => {
  const actual = {};
  const expected = {};
  for (const [direction, align, edge] of verticalAlignments) {
    const html = await renderComponent("tooltip/Toggletip", {
      direction,
      align,
      open: true,
      dir: "rtl",
    });
    const placement = `${direction}-${align}`;
    actual[placement] = inlineEdgeClasses(byClass(html, "cf-popover"));
    expected[placement] = [edge];
  }
  assert.deepEqual(actual, expected);
});

test("Toggletip의 명시적인 좌우 배치는 RTL에서도 물리 방향을 유지한다", async () => {
  for (const [direction, edge] of [
    ["left", "right-full"],
    ["right", "left-full"],
  ]) {
    for (const portalTooltip of [false, true]) {
      const html = await renderComponent("tooltip/Toggletip", {
        direction,
        align: "start",
        open: true,
        portalTooltip,
        dir: "rtl",
      });
      const popover = byClass(html, "cf-popover");
      assert.equal(popover.attrs["data-align"], `${direction}-top`);
      assertClasses(popover, [edge, "top-0"], ["inset-s-full", "inset-e-full"]);
    }
  }
});

test("SideNav의 닫힌 nav에만 inert가 적용된다", async () => {
  for (const isOpen of [false, true]) {
    const html = await renderComponent("ui-shell/SideNav", { isOpen });
    const { attrs } = element(html, ({ tag }) => tag === "nav", "사이드 탐색");
    assert.equal("inert" in attrs, !isOpen);
  }
});

test("SideNav는 서버에서 화면 밖으로 접히는 상태에 RTL 이동 클래스를 출력한다", async () => {
  const defaultClass = "rtl:translate-x-(--ui-shell-side-nav-width,16rem)";
  const resizableClass = "rtl:translate-x-full";
  for (const [props, expected] of [
    [{ isOpen: false }, defaultClass],
    [{ isOpen: false, fixed: true }, defaultClass],
    [
      { isOpen: false, resizable: true, expansionBreakpoint: 672 },
      resizableClass,
    ],
    [{ isOpen: false, rail: true }, undefined],
    [{ isOpen: true }, undefined],
  ]) {
    const html = await renderComponent("ui-shell/SideNav", {
      ...props,
      dir: "rtl",
    });
    const nav = element(html, ({ tag }) => tag === "nav", "사이드 탐색");
    assertClasses(
      nav,
      expected ? [expected] : [],
      [defaultClass, resizableClass].filter((name) => name !== expected),
    );
  }
});

test("앱에서 사용하는 UI Shell 공개 경로는 해당 패키지 부품으로 연결된다", () => {
  for (const [entry, file] of [
    ["Content.svelte", "Content.svelte"],
    ["HeaderBar.svelte", "HeaderSurface.svelte"],
    ["HeaderMenuButton.svelte", "HeaderMenuButton.svelte"],
    ["HeaderName.svelte", "HeaderNameSurface.svelte"],
    ["HeaderPanel.svelte", "HeaderPanelSurface.svelte"],
    ["SideNavItems.svelte", "SideNavItems.svelte"],
    ["SideNavLayout.svelte", "SideNavLayout.svelte"],
    ["SideNavMenuItem.svelte", "SideNavMenuItem.svelte"],
    ["ui-shell-motion.js", "ui-shell-motion.js"],
  ]) {
    assert.equal(
      import.meta.resolve(`graphite-ui/${entry}`),
      new URL(`../../dist/ui-shell/${file}`, import.meta.url).href,
    );
  }
});

test("HeaderBar와 HeaderName은 네이티브 속성과 콘텐츠를 공개 요소에 전달한다", async () => {
  const header = await renderShellComponent("HeaderBar", {
    "aria-label": "업무 메뉴 헤더",
    children: snippet("<span>업무 헤더 도구</span>"),
  });
  const banner = element(header, ({ tag }) => tag === "header", "헤더");
  assert.equal(banner.attrs["aria-label"], "업무 메뉴 헤더");
  assert.match(header, /<span>업무 헤더 도구<\/span>/);

  const name = await renderShellComponent("HeaderName", {
    href: "/orders",
    children: snippet("<span>CareFlow</span>"),
  });
  const link = element(name, ({ tag }) => tag === "a", "이름 링크");
  assert.equal(link.attrs.href, "/orders");
  assert.match(name, /<span>CareFlow<\/span>/);
});

test("HeaderMenuButton은 활성 상태의 ARIA와 시각 강조를 따로 제어한다", async () => {
  for (const props of [
    { isActive: false },
    { isActive: true },
    { isActive: true, highlightActive: false },
    { isActive: true, "aria-expanded": false },
  ]) {
    const label = props.isActive ? "메뉴 닫기" : "메뉴 열기";
    const html = await renderShellComponent("HeaderMenuButton", {
      ...props,
      label,
      "aria-controls": "work-navigation",
    });
    const { attrs } = element(html, ({ tag }) => tag === "button", "메뉴 버튼");
    assert.equal(attrs.type, "button");
    assert.equal(attrs["aria-label"], label);
    assert.equal(attrs["aria-controls"], "work-navigation");
    assert.equal(
      attrs["aria-expanded"],
      String(props["aria-expanded"] ?? props.isActive),
    );
    assert.equal(
      "data-active" in attrs,
      props.isActive && props.highlightActive !== false,
    );
  }
});

test("SideNavLayout과 Content는 초기 데스크탑 상시 표시와 펼침을 별도로 출력한다", async () => {
  for (const [expanded, persistent, inert] of [
    [false, false, true],
    [false, true, false],
    [true, false, false],
  ]) {
    const sideNav = { expanded, persistent };
    const navigation = await renderShellComponent("SideNavLayout", {
      ...sideNav,
      inert,
      id: "work-navigation",
      "aria-label": "업무 메뉴",
      style: "--side-nav-duration: 0ms",
    });
    const nav = element(navigation, ({ tag }) => tag === "nav", "사이드 탐색");
    assert.equal(nav.attrs.id, "work-navigation");
    assert.equal(nav.attrs["aria-label"], "업무 메뉴");
    assert.equal(nav.attrs.tabindex, "-1");
    assert.equal("inert" in nav.attrs, inert);
    assert.equal("data-expanded" in nav.attrs, expanded);
    assert.equal("data-persistent" in nav.attrs, persistent);
    assert.match(nav.attrs.style, /--side-nav-duration:\s*0ms$/);
    assertClasses(nav, [
      "data-expanded:inline-(--ui-shell-side-nav-width,16rem)",
      "lg:data-persistent:inline-(--ui-shell-side-nav-width,16rem)",
    ]);
    const overlay = byClass(navigation, "cf-ui-side-nav-overlay");
    assert.equal("data-expanded" in overlay.attrs, expanded);
    assertClasses(overlay, ["lg:hidden"]);

    const html = await renderShellComponent("Content", {
      tagName: "div",
      sideNav,
      style: "--side-nav-duration: 0ms",
    });
    const content = byClass(html, "cf-ui-shell-content");
    assert.equal(content.tag, "div");
    assert.equal(content.attrs.id, undefined);
    assert.equal("data-side-nav-expanded" in content.attrs, expanded);
    assert.equal("data-side-nav-persistent" in content.attrs, persistent);
    assert.match(content.attrs.style, /--side-nav-duration:\s*0ms$/);
    assertClasses(content, [
      "lg:data-side-nav-expanded:ms-(--content-side-nav-width)",
      "lg:data-side-nav-persistent:ms-(--content-side-nav-width)",
    ]);
  }

  const html = await renderShellComponent("Content");
  const main = element(html, ({ tag }) => tag === "main", "기본 본문");
  assert.equal(main.attrs.id, "main-content");
});

test("SideNavMenuItem은 큰 행과 현재 페이지를 독립적으로 표시한다", async () => {
  for (const large of [false, true]) {
    for (const isSelected of [false, true]) {
      const html = await renderShellComponent("SideNavMenuItem", {
        href: "/orders",
        text: "주문",
        large,
        isSelected,
      });
      const link = element(html, ({ tag }) => tag === "a", "하위 메뉴 링크");
      assert.equal(link.attrs.href, "/orders");
      assert.equal("data-large" in link.attrs, large);
      assert.equal(link.attrs["aria-current"], isSelected ? "page" : undefined);
      assertClasses(link, ["data-large:block-size-lg"]);
    }
  }
});

test("HeaderPanel의 animateWidth는 닫힌 패널에서도 콘텐츠 너비를 유지한다", async () => {
  const widthTransition =
    "[transition:width_var(--header-panel-duration)_var(--header-panel-easing)]";
  for (const animateWidth of [false, true]) {
    for (const expanded of [false, true]) {
      const html = await renderShellComponent("HeaderPanel", {
        id: "header-panel",
        expanded,
        animateWidth,
        "aria-hidden": !expanded,
        style: "--header-panel-width: 18rem",
        children: snippet("<span>알림 목록</span>"),
      });
      const panel = byClass(html, "cf-ui-header-panel");
      assert.equal(panel.attrs.id, "header-panel");
      assert.equal(panel.attrs["aria-hidden"], String(!expanded));
      assert.equal("data-expanded" in panel.attrs, expanded);
      assert.match(panel.attrs.style, /--header-panel-width:\s*18rem$/);
      const content = elements(html).find(({ classes }) =>
        classes.includes("cf-ui-header-panel__content"),
      );
      assert.equal(panel.classes.includes(widthTransition), animateWidth);
      if (animateWidth) {
        assert.match(panel.attrs.style, /--header-panel-duration:\s*\S+;/);
        assert.ok(content, "너비를 고정하는 패널 콘텐츠 요소가 있어야 한다");
        assertClasses(content, [
          "inline-[calc(var(--header-panel-width,16rem)-2px)]",
        ]);
      } else {
        assert.equal(content, undefined);
        assert.doesNotMatch(panel.attrs.style, /--header-panel-duration:/);
      }
      assert.match(html, /<span>알림 목록<\/span>/);
    }
  }
});

test("편집 가능한 선택 필드는 실제 컨트롤에 오류 상태와 메시지를 연결한다", async () => {
  for (const [component, filterable, tag, errorAttribute] of [
    ["combo-box/ComboBox", undefined, "input", "aria-errormessage"],
    ["multi-select/MultiSelect", true, "input", "aria-describedby"],
    ["multi-select/MultiSelect", false, "button", "aria-describedby"],
  ]) {
    for (const [disabled, readonly, invalidText, invalid] of [
      [false, false, "선택 오류", true],
      [false, false, "", true],
      [true, false, "선택 오류", true],
      [false, true, "선택 오류", true],
      [false, false, "선택 오류", false],
    ]) {
      const html = await renderComponent(component, {
        id: "field-validation",
        filterable,
        invalid,
        invalidText,
        disabled,
        readonly,
      });
      const { attrs } = element(
        html,
        (candidate) =>
          candidate.attrs.role === "combobox" && candidate.tag === tag,
        "선택 컨트롤",
      );
      const showInvalid = invalid && !disabled && !readonly;
      const hasError = showInvalid && !!invalidText;
      assert.equal(attrs["aria-invalid"], showInvalid ? "true" : undefined);
      assert.equal(
        attrs[errorAttribute]?.split(" ").includes("error-field-validation") ??
          false,
        hasError,
      );
      assert.equal(
        elements(html).some(
          ({ attrs }) => attrs.id === "error-field-validation",
        ),
        hasError,
      );
    }
  }
});

test("비활성 ContainedList 링크에는 링크 의미를 남기고 이동과 탭 정지를 차단한다", async () => {
  const props = { href: "#target", tabindex: 0, "aria-disabled": false };
  const html = await renderComponent("contained-list/ContainedListItem", {
    ...props,
    disabled: true,
  });
  const link = element(html, ({ tag }) => tag === "a", "비활성 링크");
  assert.equal(link.attrs.role, "link");
  assert.equal(link.attrs["aria-disabled"], "true");
  assert.equal(link.attrs.tabindex, undefined);
  assert.equal(link.attrs.href, undefined);

  const enabled = await renderComponent(
    "contained-list/ContainedListItem",
    props,
  );
  const activeLink = element(enabled, ({ tag }) => tag === "a", "활성 링크");
  assert.equal(activeLink.attrs.href, "#target");
  assert.equal(activeLink.attrs.tabindex, "0");
});

test("Toggle은 호출자의 설명 ID와 내부 상태 설명을 switch에 함께 연결한다", async () => {
  for (const [state, description] of [
    [{}, "hint extra-hint"],
    [{ warn: true, warnText: "주의" }, "warn-described-toggle hint extra-hint"],
    [
      { readonly: true, warn: true },
      "readonly-described-toggle hint extra-hint",
    ],
  ]) {
    const html = await renderComponent("toggle/Toggle", {
      id: "described-toggle",
      "aria-describedby": "hint extra-hint",
      ...state,
    });
    const { attrs } = element(
      html,
      ({ attrs }) => attrs.role === "switch",
      "토글",
    );
    assert.equal(attrs["aria-describedby"], description);
    assert.equal(
      elements(html).filter(({ attrs }) => "aria-describedby" in attrs).length,
      1,
    );
  }
});

test("Toggle은 aria-label을 switch에 연결하고 라벨 snippet이 있으면 기본 이름을 생략한다", async () => {
  const getSwitch = (html) =>
    element(
      html,
      ({ tag, attrs }) => tag === "input" && attrs.role === "switch",
      "스위치",
    );
  const labelled = await renderComponent("toggle/Toggle", {
    "aria-label": "알림 받기",
  });
  assert.equal(getSwitch(labelled).attrs["aria-label"], "알림 받기");
  const root = element(labelled, ({ tag }) => tag === "div", "토글 바깥 요소");
  assert.equal(root.attrs["aria-label"], undefined);

  const fallback = await renderComponent("toggle/Toggle");
  assert.equal(getSwitch(fallback).attrs["aria-label"], "Toggle");

  const withSnippet = await renderComponent("toggle/Toggle", {
    id: "snippet-toggle",
    labelChildren: snippet("<span>알림 설정</span>"),
  });
  assert.equal(getSwitch(withSnippet).attrs["aria-label"], undefined);
  assert.match(
    withSnippet,
    /<label\b[^>]*\sfor="snippet-toggle"[^>]*>[\s\S]*<span>알림 설정<\/span>[\s\S]*<\/label>/,
  );
  assert.doesNotMatch(withSnippet, /\saria-label="Toggle"/);
});

test("RadioTile의 미선택 아이콘 표시는 스타일 설정을 따르고 접근성 트리에서는 제외된다", async () => {
  for (const enabled of [false, true])
    for (const visible of [false, true]) {
      const html = await renderComponent("tile/RadioTile", {
        value: "basic",
        checked: false,
        featureFlags: { "enable-v12-tile-radio-icons": enabled },
        styleFlags: { "enable-v12-tile-radio-icons": visible },
      });
      const { attrs } = element(
        html,
        ({ tag }) => tag === "input",
        "라디오 입력",
      );
      assert.equal(attrs.type, "radio");
      assert.equal(attrs.checked, undefined);
      const icon = byClass(html, "cf-tile-checkmark");
      assert.equal(icon.attrs["aria-hidden"], "true");
      assertClasses(
        icon,
        [visible ? "opacity-100" : "opacity-0"],
        [visible ? "opacity-0" : "opacity-100"],
      );
    }
});

test("DataTable은 레이어에 맞는 셀 테두리를 사용하고 접힌 확장 행을 숨긴다", async () => {
  const html = await renderComponent("data-table/DataTable", {
    "data-layer": "2",
    headers: [{ key: "name", value: "이름" }],
    rows: [
      { id: "closed", name: "접힌 행" },
      { id: "open", name: "펼친 행" },
    ],
    expandable: true,
    expandedRowIds: ["open"],
    expandedRow: snippet("<span>주문 상세</span>"),
  });
  const tags = elements(html);
  for (const row of ["closed", "open"]) {
    const { attrs: trigger } = element(
      html,
      ({ tag, attrs }) =>
        tag === "button" &&
        attrs["aria-controls"]?.endsWith(`-expanded-${row}`),
      "행 펼침 버튼",
    );
    const { attrs } = element(
      html,
      ({ tag, attrs }) => tag === "tr" && attrs.id === trigger["aria-controls"],
      "확장 행",
    );
    assert.ok("data-child-row" in attrs);
    assert.equal("inert" in attrs, row === "closed");
    assert.equal(attrs["aria-hidden"], row === "closed" ? "true" : undefined);
  }
  const bodyCells = tags.filter(
    ({ tag, attrs }) => tag === "td" && "data-cell-index" in attrs,
  );
  assert.equal(bodyCells.length, 2);
  const detailCell = element(
    html,
    ({ tag, attrs }) =>
      tag === "td" && "colspan" in attrs && !attrs.class?.includes("border-0"),
    "펼친 행의 내용 셀",
  );
  for (const cell of bodyCells)
    assertClasses(
      cell,
      ["border-be-data-table-border"],
      ["border-be-border-subtle-01"],
    );
  assertClasses(
    detailCell,
    ["border-be-border-subtle"],
    ["border-be-data-table-border"],
  );
  assert.match(html, /<span>주문 상세<\/span>/);
});

test("Search 읽기 전용 입력과 검색 영역의 레이블 참조를 검증한다", async () => {
  for (const labelText of ["", "주문 검색"]) {
    const html = await renderComponent("search/Search", {
      id: "orders-query",
      readonly: true,
      light: true,
      labelText,
    });
    const input = byClass(html, "cf-search-input");
    assert.ok("readonly" in input.attrs);
    assertClasses(
      input,
      ["bg-transparent", "border-border-subtle"],
      ["bg-field", "bg-field-02", "border-border-strong"],
    );
    const { attrs } = element(
      html,
      ({ attrs }) => attrs.role === "search",
      "검색 영역",
    );
    assert.equal(
      attrs["aria-labelledby"],
      labelText ? "orders-query-search" : undefined,
    );
    if (labelText) {
      const label = element(html, ({ tag }) => tag === "label", "검색 레이블");
      assert.equal(label.attrs.id, attrs["aria-labelledby"]);
      assert.equal(label.attrs.for, input.attrs.id);
    }
  }
});

test("HeaderAction은 textChildren만으로도 가변 너비를 사용한다", async () => {
  const html = await renderComponent("ui-shell/HeaderAction", {
    textChildren: snippet("<span>계정 설정</span>"),
  });
  const button = byClass(html, "cf-header-action");
  assert.equal(button.tag, "button");
  assertClasses(button, ["inline-auto"], ["inline-size-lg"]);
  assert.match(html, /<span>계정 설정<\/span>/);
});

test("TextArea의 fluid 오류는 outline으로 표시되고 light가 필드 표면에 적용된다", async () => {
  for (const light of [false, true]) {
    const html = await renderComponent("text-area/TextArea", {
      id: "memo",
      labelText: "메모",
      fluid: true,
      invalid: true,
      invalidText: "메모를 확인하세요",
      light,
    });
    const wrapper = byClass(html, "cf-text-area-wrapper");
    const textarea = element(
      html,
      ({ tag }) => tag === "textarea",
      "메모 입력",
    );
    assert.equal(textarea.attrs["aria-invalid"], "true");
    const error = element(
      html,
      ({ attrs }) => attrs.id === "error-memo",
      "오류 메시지",
    );
    assertClasses(
      wrapper,
      ["outline-2", "outline-support-error"],
      ["border-2"],
    );
    for (const surface of [wrapper, textarea, error]) {
      assertClasses(
        surface,
        [light ? "bg-field-02" : "bg-field"],
        [light ? "bg-field" : "bg-field-02"],
      );
    }
  }
});

test("Button의 로딩 표시와 아이콘 전용 여백은 인라인 논리 속성을 사용한다", async () => {
  const loading = await renderComponent("button/Button", {
    loading: true,
    children: snippet("<span>저장</span>"),
  });
  assertClasses(byClass(loading, "cf-loading"), ["inset-e-05"], ["right-05"]);

  const { default: icon } = await server.ssrLoadModule(
    fileURLToPath(import.meta.resolve("carbon-icons-svelte/lib/Add.svelte")),
  );
  const iconOnly = await renderComponent("button/Button", {
    icon,
    iconDescription: "추가",
  });
  const svg = element(iconOnly, ({ tag }) => tag === "svg", "버튼 아이콘");
  assert.match(svg.attrs.style, /(?:^|;)\s*margin-inline-start:\s*0(?:;|$)/);
  assert.doesNotMatch(svg.attrs.style, /\bmargin-left:/);
});

test("IconButtonTooltip의 상하 중앙 정렬은 아이콘 변형에서도 RTL 위치를 반전한다", async () => {
  for (const variant of ["icon", "default"]) {
    for (const position of ["top", "bottom"]) {
      const html = await renderComponent("tooltip/IconButtonTooltip", {
        label: "자세히",
        position,
        variant,
        alignment: "center",
        defaultOpen: true,
        children: snippet('<button type="button">열기</button>'),
      });
      const content = element(
        html,
        ({ attrs }) => attrs.role === "tooltip",
        "도움말",
      );
      assertClasses(content, [
        "transform-[translateX(-50%)]",
        "rtl:transform-[translateX(50%)]",
      ]);
    }
  }
});

test("Pagination의 페이지 크기 영역은 인라인 끝 패딩을 사용한다", async () => {
  const html = await renderComponent("pagination/Pagination", {
    totalItems: 42,
    pageSize: 10,
  });
  assertClasses(byClass(html, "cf-pagination-left"), ["pe-05"], ["pr-05"]);
});
