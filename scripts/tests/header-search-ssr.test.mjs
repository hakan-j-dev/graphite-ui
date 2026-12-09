import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

function semantics(html) {
  const generated = html.match(/<input[^>]*\bid="([^"]*)-input"/)?.[1];
  if (generated) html = html.replaceAll(generated, "header-search-id");
  html = html.replace(/\s(?:class|style)="[^"]*"/g, "");
  return [...html.matchAll(/<(div|label|button|input|ul|li|a)\b([^>]*)>/g)].map(
    ([, tag, raw]) => ({
      tag,
      attrs: [...raw.matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g)]
        .filter(
          ([, name]) => !name.startsWith("data-") || name === "data-native",
        )
        .map(([, name, value]) => [name, value ?? ""])
        .sort(),
    }),
  );
}
test("HeaderSearch의 일반·rich 상태와 검색 항목은 고정 원본의 의미 속성을 따른다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-header-search-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte", "@carbon/motion"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const paths = {
      original: `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/`,
      ported: `${root}src/lib/`,
    };
    const { default: Original } = await server.ssrLoadModule(
      `${paths.original}UIShell/HeaderSearch.svelte`,
    );
    const { default: Ported } = await server.ssrLoadModule(
      `${paths.ported}ui-shell/HeaderSearch.svelte`,
    );
    const results = [
      { id: 0, href: "#a", text: "Alpha", description: "Description" },
      { id: "b", href: "https://example.test/b", text: "Beta" },
    ];
    const cases = [
      {},
      { active: true },
      { active: true, value: "Alpha", results },
      { active: true, results, selectedResultIndex: 1 },
      { active: true, results, selectedResultIndex: -1 },
      { results, value: "SSR query", name: "query", required: true },
      {
        active: true,
        type: "search",
        autocomplete: "on",
        "aria-label": "사용자 검색",
        title: "native",
        "data-native": "input",
        id: "ignored-input-id",
      },
      { disabled: true },
      { readonly: true },
      { size: "xl", debounce: 100, selectTextOnFocus: true },
    ];
    for (const props of cases)
      assert.deepEqual(
        semantics(render(Ported, { props }).body),
        semantics(render(Original, { props }).body),
        JSON.stringify(props),
      );
    for (const active of [false, true])
      for (const mode of [
        "plain",
        "filtered",
        "disabled",
        "persistent",
        "group",
        "divider",
        "loading",
        "snippet",
      ]) {
        const snapshots = [];
        for (const original of [true, false]) {
          const base = original ? paths.original : paths.ported;
          const imports = [
            `import HeaderSearch from '${base}${original ? "UIShell/" : "ui-shell/"}HeaderSearch.svelte';`,
            `import SearchMenuGroup from '${base}${original ? "SearchMenu/" : "search/"}SearchMenuGroup.svelte';`,
            `import SearchMenuItem from '${base}${original ? "SearchMenu/" : "search/"}SearchMenuItem.svelte';`,
          ].join("");
          let item = `<SearchMenuItem id="fixed-item" text="Alpha &amp; &lt;one&gt;" ${mode === "disabled" ? "disabled" : ""} ${mode === "persistent" ? "persistent" : ""}/>`;
          if (mode === "group" || mode === "divider")
            item = `<SearchMenuGroup label="분류" ${mode === "divider" ? "divider" : ""}>${item}</SearchMenuGroup>`;
          if (mode === "snippet")
            item = original
              ? '<SearchMenuItem id="fixed-snippet" text="Alpha">custom</SearchMenuItem>'
              : '<SearchMenuItem id="fixed-snippet" text="Alpha">custom</SearchMenuItem>';
          const slot = original
            ? `<svelte:fragment slot="menu">${item}</svelte:fragment>`
            : `{#snippet menu()}${item}{/snippet}`;
          const fixture = join(
            temporary,
            `${mode}-${active}-${original}.svelte`,
          );
          await writeFile(
            fixture,
            `<script>${imports}</script><HeaderSearch active={${active}} value="${mode === "filtered" ? "ZZZ" : "A"}" loading={${mode === "loading"}} skeletonCount={0}>${slot}</HeaderSearch>`,
          );
          const { default: Fixture } = await server.ssrLoadModule(fixture);
          snapshots.push(semantics(render(Fixture).body));
        }
        assert.deepEqual(snapshots[1], snapshots[0], `${mode}/${active}`);
      }
    for (const name of ["SearchMenuGroup", "SearchMenuItem"]) {
      const fixture = join(temporary, `absent-context-${name}.svelte`);
      await writeFile(
        fixture,
        `<script>import {setContext} from 'svelte';import Subject from '${paths.ported}search/${name}.svelte';setContext('carbon:SearchMenu',undefined);</script><Subject/>`,
      );
      const { default: Fixture } = await server.ssrLoadModule(fixture);
      assert.throws(
        () => render(Fixture).body,
        new RegExp(`${name} must be used within a SearchMenu`),
      );
    }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});

test("fuzzy 일치와 강조 구간은 고정 원본과 같다", async () => {
  const original =
    await import("../../references/carbon-reference/node_modules/carbon-components-svelte/src/utils/fuzzy-match.js");
  const ported = await import("graphite-ui/search-menu-fuzzy.js");
  for (const text of [
    "Alpha & <one>",
    "a_long-word.name",
    "가나다 검색",
    "",
    "aAaA",
  ])
    for (const query of ["", "alpha", "a", "ao", " name ", "검색", "찾지 못함"])
      for (const options of [
        {},
        { caseSensitive: true },
        { threshold: 0.75 },
      ]) {
        const expected = original.fuzzyMatch(text, query, options),
          actual = ported.fuzzyMatch(text, query, options);
        assert.deepEqual(actual, expected);
        assert.deepEqual(
          ported.highlightSegments(text, actual.indices),
          original.highlightSegments(text, expected.indices),
        );
      }
});
