import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

function semanticNodes(html) {
  html = html.replace(/\s(?:class|style)="[^"]*"/g, "");
  return [
    ...html.matchAll(/<(div|label|button|input|span|hr|svg|title)\b([^>]*)>/g),
  ].flatMap(([, tag, raw]) => {
    const attributes = [...raw.matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g)]
      .filter(
        ([, name]) =>
          ![
            "class",
            "style",
            "width",
            "height",
            "viewBox",
            "xmlns",
            "fill",
            "focusable",
          ].includes(name) &&
          (!name.startsWith("data-") ||
            ["data-native", "data-invalid"].includes(name)),
      )
      .map(([, name, value]) => [
        name,
        ["disabled", "hidden", "required", "readonly", "open"].includes(name)
          ? ""
          : (value ?? ""),
      ])
      .sort();
    if (
      !["label", "input", "button", "hr", "svg"].includes(tag) &&
      attributes.length === 0
    )
      return [];
    if (
      tag === "span" &&
      attributes.length === 1 &&
      attributes[0][0] === "aria-hidden"
    )
      return [];
    return [{ tag, attributes }];
  });
}
function text(html) {
  return html
    .replace(/\s(?:class|style)="[^"]*"/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
async function environment(run) {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-list-box-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: {
      noExternal: [
        "svelte",
        "carbon-icons-svelte",
        "@carbon/motion",
        "@floating-ui/dom",
      ],
    },
    resolve: { alias: { "#lib": `${root}src/lib` } },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    await run({ root, temporary, server, render });
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
}

test("ListBox 공개 여섯 부품의 native·ARIA·번역·메시지는 고정 Svelte 원본과 같다", async () =>
  environment(async ({ root, temporary, server, render }) => {
    const cases = {
      ListBox: [
        {},
        { size: "xs" },
        { size: "sm" },
        { size: "lg" },
        { size: "xl" },
        { type: "inline", open: true, light: true },
        { disabled: true },
        { invalid: true, invalidText: "오류", invalidId: "invalid" },
        { warn: true, warnText: "경고", warnId: "warning" },
        { invalid: true, invalidText: "", warn: true, warnText: "가려진 경고" },
        {
          id: "native-root",
          role: "group",
          tabindex: 3,
          "aria-label": "호출자 이름",
          "data-native": "root",
        },
      ],
      ListBoxField: [
        { id: "field" },
        { id: "field", disabled: true, tabindex: "3" },
        { id: "field", readonly: true },
        { id: "field", "aria-expanded": true },
        { id: "field", "aria-expanded": false },
        { id: "field", "aria-expanded": "false" },
        {
          id: "field",
          role: "listbox",
          type: "submit",
          "aria-controls": "caller-menu",
          title: "속성",
          "data-native": "field",
        },
      ],
      ListBoxMenu: [
        { id: "list" },
        { id: "list", open: true },
        { id: "list", align: "end", direction: "top", wrapOptions: true },
        { id: "list", portal: true, open: false },
        {
          id: "list",
          portal: true,
          open: true,
          portalHostClass: "host",
          style: "max-height:100px",
        },
        {
          id: "list",
          role: "group",
          tabindex: 2,
          "data-native": "menu",
          "aria-label": "메뉴",
        },
      ],
      ListBoxMenuIcon: [
        {},
        { open: true },
        { translateWithId: (id) => `번역 ${id}` },
        { open: true, translateWithId: () => undefined },
        { role: "button", tabindex: 2, title: "native", "data-native": "icon" },
      ],
      ListBoxMenuItem: [
        { id: "item" },
        { id: "item", active: true },
        { id: "item", highlighted: true },
        { id: "item", disabled: true, active: true },
        { id: "item", hasLeftIcon: true },
        { id: "item", hidden: true },
        { id: "item", hidden: false },
        {
          id: "item",
          role: "treeitem",
          "aria-selected": false,
          "aria-disabled": false,
          "data-native": "option",
          title: "호출자",
        },
      ],
      ListBoxSelection: [
        {},
        { disabled: true },
        { readonly: true },
        { selectionCount: 0 },
        { selectionCount: 1 },
        { selectionCount: 3 },
        { selectionCount: 3, disabled: true },
        { selectionCount: 0, readonly: true },
        { translateWithId: (id) => `번역 ${id}` },
        { selectionCount: 3, translateWithId: (id) => `번역 ${id}` },
        { selectionCount: 1, translateWithId: () => undefined },
        {
          "data-native": "clear",
          title: "caller-title",
          "aria-label": "caller-name",
        },
        {
          selectionCount: 2,
          "data-native": "count-rest-ignored",
          title: "rest-ignored",
        },
      ],
    };
    let checked = 0;
    for (const [name, states] of Object.entries(cases)) {
      const originalPath = `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/ListBox/${name}.svelte`;
      const portedPath = `${root}src/lib/list-box/${name}.svelte`;
      const { default: Original } = await server.ssrLoadModule(originalPath);
      const { default: Ported } = await server.ssrLoadModule(portedPath);
      for (const props of states) {
        const expected = render(Original, { props }).body;
        const actual = render(Ported, { props }).body;
        assert.deepEqual(
          semanticNodes(actual),
          semanticNodes(expected),
          `${name}/${JSON.stringify(props)}`,
        );
        assert.equal(
          text(actual),
          text(expected),
          `${name} text/${JSON.stringify(props)}`,
        );
        checked++;
      }
    }
    for (const original of [true, false]) {
      const base = original
        ? `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/ListBox/`
        : `${root}src/lib/list-box/`;
      const fixture = join(temporary, `composed-${original}.svelte`);
      await writeFile(
        fixture,
        `<script>import ListBox from '${base}ListBox.svelte';import Field from '${base}ListBoxField.svelte';import Menu from '${base}ListBoxMenu.svelte';import Item from '${base}ListBoxMenuItem.svelte';import Icon from '${base}ListBoxMenuIcon.svelte';import Selection from '${base}ListBoxSelection.svelte';</script><ListBox open invalid invalidText="오류" invalidId="error"><Field id="composed" aria-expanded={true}><span>선택</span><Selection/><Icon open/></Field><Menu id="composed"><Item id="alpha" active>Alpha</Item><Item id="disabled" disabled>Beta</Item></Menu></ListBox>`,
      );
      const { default: Fixture } = await server.ssrLoadModule(fixture);
      const result = render(Fixture).body;
      if (original) server.__listBoxExpected = result;
      else {
        assert.deepEqual(
          semanticNodes(result),
          semanticNodes(server.__listBoxExpected),
        );
        assert.equal(text(result), text(server.__listBoxExpected));
      }
    }
    assert.equal(checked, 50);
  }));

const comboItems = [
  { id: "alpha", text: "Alpha" },
  { id: "beta", text: "Beta", disabled: true },
  { id: "gamma", text: "Gamma" },
];
test("ComboBox SSR은 고정 원본의 의미 속성을 유지하고 입력의 오류 상태를 보강한다", async () =>
  environment(async ({ root, temporary, server, render }) => {
    const originalPath = `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/ComboBox/ComboBox.svelte`;
    const portedPath = `${root}src/lib/combo-box/ComboBox.svelte`;
    const { default: Original } = await server.ssrLoadModule(originalPath);
    const { default: Ported } = await server.ssrLoadModule(portedPath);
    const states = [
      {},
      { open: true },
      { value: "Alpha" },
      { value: "Alpha", open: true },
      { selectedId: "alpha" },
      { selectedId: "alpha", open: true },
      { selectedId: "beta", value: "Beta", open: true },
      { selectedId: "unknown", value: "Unknown" },
      { disabled: true },
      { readonly: true },
      { size: "xs" },
      { size: "sm" },
      { size: "lg" },
      { size: "xl" },
      { direction: "top", open: true },
      { light: true },
      { hideLabel: true },
      { helperText: "도움말" },
      { invalid: true },
      { invalid: true, invalidText: "오류" },
      { warn: true, warnText: "경고" },
      { invalid: true, invalidText: "오류", warn: true, warnText: "가려짐" },
      {
        disabled: true,
        invalid: true,
        invalidText: "가려짐",
        helperText: "비활성 도움말",
      },
      { readonly: true, warn: true, warnText: "가려짐" },
      { fluid: true },
      { fluid: true, open: true, condensed: true },
      { fluid: true, invalid: true, invalidText: "Fluid 오류" },
      { fluid: true, warn: true, warnText: "Fluid 경고" },
      { typeahead: true, value: "Al", open: true },
      { autoHighlight: "first-match", value: "Al", open: true },
      {
        filterMode: "hide",
        value: "A",
        open: true,
        shouldFilterItem: (item, value) => item.text.startsWith(value),
      },
      {
        filterMode: "remove",
        value: "G",
        open: true,
        shouldFilterItem: (item, value) => item.text.startsWith(value),
      },
      {
        clearFilterOnOpen: true,
        selectTextOnFocus: true,
        allowCustomValue: true,
        openOnClear: true,
      },
      { portalMenu: true, open: false },
      { portalMenu: true, open: true },
      {
        open: true,
        virtualize: {
          threshold: 1,
          containerHeight: 80,
          itemHeight: 40,
          maxItems: 2,
          overscan: 0,
        },
      },
      { open: true, wrapOptions: true, virtualize: false },
      {
        form: "external-form",
        required: true,
        maxlength: 9,
        autocomplete: "on",
        "aria-label": "호출자 이름",
        "aria-describedby": "caller-description",
        title: "native-input",
        "data-native": "input",
      },
    ];
    for (const state of states) {
      const props = {
        id: "combo-fixed",
        labelText: "Combo label",
        name: "choiceText",
        items: comboItems,
        ...state,
      };
      const expected = render(Original, { props }).body,
        actual = render(Ported, { props }).body;
      const originalNodes = semanticNodes(expected);
      if (props.invalid && !props.disabled && !props.readonly) {
        const field = originalNodes.find(
          ({ tag, attributes }) =>
            tag === "input" &&
            attributes.some(
              ([name, value]) => name === "role" && value === "combobox",
            ),
        );
        assert.ok(field);
        assert.equal(
          field.attributes.some(([name]) => name === "aria-invalid"),
          false,
        );
        field.attributes.push(["aria-invalid", "true"]);
        field.attributes.sort();
      }
      assert.deepEqual(
        semanticNodes(actual),
        originalNodes,
        JSON.stringify(state),
      );
      assert.equal(text(actual), text(expected), JSON.stringify(state));
    }
    for (const original of [true, false]) {
      const file = join(temporary, `combo-slots-${original}.svelte`);
      const path = original ? originalPath : portedPath;
      const slots = original
        ? `<svelte:fragment slot="labelChildren">사용자 레이블</svelte:fragment><svelte:fragment let:item let:index let:selected let:highlighted><span data-native="item">{item.text}/{index}/{selected}/{highlighted}</span></svelte:fragment><svelte:fragment slot="icon" let:item><span data-native="left">{item.id}</span></svelte:fragment><svelte:fragment slot="iconRight" let:selected><span data-native="right">{selected}</span></svelte:fragment>`
        : `{#snippet labelChildren()}사용자 레이블{/snippet}{#snippet children({item,index,selected,highlighted})}<span data-native="item">{item.text}/{index}/{selected}/{highlighted}</span>{/snippet}{#snippet icon({item})}<span data-native="left">{item.id}</span>{/snippet}{#snippet iconRight({selected})}<span data-native="right">{selected}</span>{/snippet}`;
      await writeFile(
        file,
        `<script>import Subject from '${path}';</script><Subject id="slotted" items={${JSON.stringify(comboItems)}} value="Alpha" selectedId="alpha" open>${slots}</Subject>`,
      );
      const { default: Fixture } = await server.ssrLoadModule(file);
      const result = render(Fixture).body;
      if (original) server.__comboExpected = result;
      else {
        assert.deepEqual(
          semanticNodes(result),
          semanticNodes(server.__comboExpected),
        );
        assert.equal(text(result), text(server.__comboExpected));
      }
    }
    for (const name of ["ComboBoxSkeleton", "FluidComboBoxSkeleton"]) {
      const { default: Expected } = await server.ssrLoadModule(
        `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/ComboBox/${name}.svelte`,
      );
      const { default: Actual } = await server.ssrLoadModule(
        `${root}src/lib/combo-box/${name}.svelte`,
      );
      const props = {
        id: "skeleton",
        "data-native": "skeleton",
        title: "native-skeleton",
      };
      assert.deepEqual(
        semanticNodes(render(Actual, { props }).body),
        semanticNodes(render(Expected, { props }).body),
      );
    }
  }));

test("목록 창·누적 실측·근접 끝 계산은 고정 원본과 같다", async () =>
  environment(async ({ root, server }) => {
    const original =
      await import("../../references/carbon-reference/node_modules/carbon-components-svelte/src/utils/virtualize.js");
    const ported = await import("graphite-ui/list-box-virtual.js");
    const originalWindow =
      await import("../../references/carbon-reference/node_modules/carbon-components-svelte/src/ListBox/menu-window.js");
    const portedWindow = await server.ssrLoadModule(
      `${root}src/lib/list-box/list-box-window.js`,
    );
    for (const count of [0, 5, 125, 1000])
      for (const itemHeight of [0, -1, 24, 40])
        for (const scrollTop of [-100, 0, 200, 100000])
          for (const measured of [false, true]) {
            const items = Array.from({ length: count }, (_, id) => ({ id }));
            const heights = measured
              ? Array.from({ length: count }, (_, index) =>
                  index % 3 === 0 ? 0 : index % 3 === 1 ? 35 : undefined,
                )
              : undefined;
            const options = {
              items,
              itemHeight,
              containerHeight: 180,
              scrollTop,
              overscan: 2,
              maxItems: 15,
              threshold: 100,
              measured,
              heights,
            };
            assert.deepEqual(
              ported.virtualize(options),
              original.virtualize(options),
            );
            assert.deepEqual(
              ported.getVisibleRange({ ...options, itemCount: count }),
              original.getVisibleRange({ ...options, itemCount: count }),
            );
          }
    for (const wrapOptions of [false, true])
      for (const size of ["xs", "sm", "md", "lg", "xl"]) {
        const items = Array.from({ length: 125 }, (_, id) => ({ id }));
        const options = {
          items,
          getKey: (item) => item.id,
          shouldVirtualize: true,
          virtualize: { containerHeight: 150, overscan: 1, threshold: 20 },
          wrapOptions,
          size,
          fluid: false,
          scrollTop: 500,
        };
        const configuration = {
          getContainer: () => null,
          onScrollTop: () => {},
        };
        const expected = originalWindow.createMenuWindow(configuration),
          actual = portedWindow.createMenuWindow(configuration);
        assert.deepEqual(actual.update(options), expected.update(options));
        options.items.reverse();
        assert.deepEqual(actual.update(options), expected.update(options));
        actual.reset();
        expected.reset();
        options.items.splice(5);
        assert.deepEqual(actual.update(options), expected.update(options));
        actual.destroy();
        expected.destroy();
      }
    const before =
        await import("../../references/carbon-reference/node_modules/carbon-components-svelte/src/utils/is-scroll-near-end.js"),
      after = await import("graphite-ui/list-box-scroll-end.js");
    const sourceTracker = before.createScrollEndTracker(),
      targetTracker = after.createScrollEndTracker();
    for (const metrics of [
      { scrollTop: 0, scrollHeight: 100, clientHeight: 100, itemCount: 3 },
      { scrollTop: 200, scrollHeight: 400, clientHeight: 180, itemCount: 10 },
      { scrollTop: 210, scrollHeight: 400, clientHeight: 180, itemCount: 10 },
      { scrollTop: 0, scrollHeight: 400, clientHeight: 180, itemCount: 10 },
      { scrollTop: 210, scrollHeight: 400, clientHeight: 180, itemCount: 10 },
      { scrollTop: 210, scrollHeight: 400, clientHeight: 180, itemCount: 11 },
    ])
      assert.deepEqual(
        targetTracker.observe(metrics),
        sourceTracker.observe(metrics),
      );
  }));

test("강조 cursor는 현재 항목과 선택 행만 직접 갱신하고 원본 등록 해제 순서를 따른다", async () =>
  environment(async ({ root, server }) => {
    const original =
      await import("../../references/carbon-reference/node_modules/carbon-components-svelte/src/ListBox/highlight-cursor.js");
    const ported = await server.ssrLoadModule(
      `${root}src/lib/list-box/list-box-highlight.ts`,
    );
    function node() {
      let highlighted = false;
      return {
        classList: { toggle: (_name, state) => (highlighted = state) },
        toggleAttribute: (_name, state) => (highlighted = state),
        get highlighted() {
          return highlighted;
        },
      };
    }
    const source = original.createHighlightCursor(),
      target = ported.createHighlightCursor();
    const sourceNodes = [node(), node(), node()],
      targetNodes = [node(), node(), node()];
    const sourceStops = [
      source.register("alpha", sourceNodes[0], true),
      source.register("beta", sourceNodes[1]),
    ];
    const targetStops = [
      target.register("alpha", targetNodes[0], true),
      target.register("beta", targetNodes[1]),
    ];
    const match = () =>
      assert.deepEqual(
        targetNodes.map((item) => item.highlighted),
        sourceNodes.map((item) => item.highlighted),
      );
    match();
    for (const id of ["beta", null, "absent", "alpha"]) {
      source.set(id, { scroll: false });
      target.set(id, { scroll: false });
      match();
    }
    sourceStops.push(source.register("beta", sourceNodes[2], true));
    targetStops.push(target.register("beta", targetNodes[2], true));
    sourceStops[1]();
    targetStops[1]();
    for (const id of ["beta", "alpha", null]) {
      source.set(id, { scroll: false });
      target.set(id, { scroll: false });
      match();
    }
    sourceStops.forEach((stop) => stop());
    targetStops.forEach((stop) => stop());
  }));
