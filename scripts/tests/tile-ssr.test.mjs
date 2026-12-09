import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 타일의 의미 구조와 네이티브 폼 속성을 고정 Svelte 원본과 대조한다.
function semantic(html, originalRadio = false) {
  // 라디오 이름에 선택 아이콘 설명이 섞이지 않도록 원본에 숨김 속성을 더한다.
  const expected = originalRadio
    ? html.replaceAll(
        '<span class="bx--tile__checkmark">',
        '<span class="bx--tile__checkmark" aria-hidden="true">',
      )
    : html;
  const output = expected
    .replace(/(?:class|style)="[^"]*"/g, "")
    .replace(/<svg\b[^]*?<\/svg>/g, "");
  return {
    callerStyles: [...html.matchAll(/--tile-caller-value:\s*([^;"}]+)/g)].map(
      ([, value]) => value.trim(),
    ),
    elements: [
      ...output.matchAll(
        /<(div|button|a|input|label|fieldset|legend|span)\b([^>]*)>/g,
      ),
    ].map(([, tag, attrs]) => ({
      tag,
      attributes: [
        ...attrs
          .replace(/(?:class|style)="[^"]*"/g, "")
          .matchAll(
            /(?:^|\s)(id|for|type|role|name|value|checked|disabled|required|tabindex|title|href|target|rel|aria-disabled|aria-expanded|aria-label|aria-labelledby|aria-describedby|aria-controls|aria-hidden)(?:="([^"]*)")?(?=\s|\/|$)/g,
          ),
      ]
        .map(([, key, value]) => [
          key,
          ["checked", "disabled", "required"].includes(key)
            ? true
            : (value ?? true),
        ])
        .sort(),
    })),
    text: output
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  };
}

test("기본·클릭·선택·펼침 타일과 두 그룹의 서버 계약은 고정 원본과 일치한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-tile-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "@carbon/motion"] },
  });
  let count = 0;
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const cases = {
      Tile: [{}, { light: true, fullHeight: true, noPadding: true }],
      ClickableTile: [
        {},
        { href: "#target", target: "_blank" },
        { href: "#target", target: "_blank", rel: "custom" },
        { disabled: true, href: "#disabled" },
        { clicked: true, light: true, noPadding: true, fullHeight: true },
      ],
      SelectableTile: [
        {},
        { selected: true },
        { disabled: true, selected: true },
        { title: "설명", name: "selectable", value: "b", tabindex: -1 },
        {
          light: true,
          fullHeight: true,
          "aria-describedby": "label-description",
        },
      ],
      RadioTile: [
        {},
        { checked: true },
        { disabled: true, required: true },
        {
          name: "radio",
          value: "b",
          tabindex: -1,
          "aria-describedby": "radio-description",
          "aria-labelledby": "radio-label",
        },
      ],
      ExpandableTile: [
        {},
        { expanded: true },
        { hasInteractiveContent: true },
        {
          hasInteractiveContent: true,
          expanded: true,
          tileExpandedLabel: "접기",
          tileCollapsedLabel: "펼치기",
        },
        { light: true, tileMaxHeight: 80, tilePadding: 16, tabindex: -1 },
      ],
    };
    for (const [name, propsCases] of Object.entries(cases)) {
      for (const props of propsCases) {
        const results = [];
        for (const original of [true, false]) {
          const path = original
            ? `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/Tile/`
            : `${root}src/lib/tile/`;
          const fixture = join(temporary, `item-${count}-${original}.svelte`);
          const slots =
            name === "ExpandableTile"
              ? original
                ? '<span slot="above">접힌 내용</span><span slot="below">펼친 내용</span>'
                : "{#snippet above()}<span>접힌 내용</span>{/snippet}{#snippet below()}<span>펼친 내용</span>{/snippet}"
              : "<span>타일 내용</span>";
          await writeFile(
            fixture,
            `<script>import Item from "${path}${name}.svelte";</script><Item {...${JSON.stringify({ id: "ssr-tile", style: "--tile-caller-value: preserved", ...props })}}>${slots}</Item>`,
          );
          const { default: Fixture } = await server.ssrLoadModule(fixture);
          results.push(
            semantic(render(Fixture).body, original && name === "RadioTile"),
          );
        }
        assert.deepEqual(
          results[1],
          results[0],
          `${name} ${JSON.stringify(props)}`,
        );
        count++;
      }
    }
    for (const group of ["TileGroup", "SelectableTileGroup"]) {
      for (const props of [
        {},
        {
          selected: group === "TileGroup" ? "b" : ["b"],
          disabled: true,
          legendText: "선택 그룹",
        },
        { legendText: "숨김 그룹", hideLegend: true },
      ]) {
        const results = [];
        for (const original of [true, false]) {
          const path = original
            ? `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/Tile/`
            : `${root}src/lib/tile/`;
          const item = group === "TileGroup" ? "RadioTile" : "SelectableTile";
          const fixture = join(temporary, `group-${count}-${original}.svelte`);
          await writeFile(
            fixture,
            `<script>import Group from "${path}${group}.svelte";import Item from "${path}${item}.svelte";</script><Group name="fixed-group" {...${JSON.stringify(props)}}><Item id="group-a" value="a">첫째</Item><Item id="group-b" value="b">둘째</Item></Group>`,
          );
          const { default: Fixture } = await server.ssrLoadModule(fixture);
          results.push(
            semantic(render(Fixture).body, original && group === "TileGroup"),
          );
        }
        assert.deepEqual(
          results[1],
          results[0],
          `${group} ${JSON.stringify(props)}`,
        );
        count++;
      }
    }
    assert.equal(count, 27);
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
