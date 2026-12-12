import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 메뉴 항목의 역할·접근성·링크 속성을 고정 원본의 서버 HTML과 대조한다.
function semantic(html) {
  return {
    elements: [...html.matchAll(/<(li|button|a)\b([^>]*)>/g)].map(
      ([, tag, attributes]) => ({
        tag,
        attributes: [
          ...attributes
            .replace(/(?:class|style)="[^"]*"/g, "")
            .matchAll(
              /\b(id|role|tabindex|aria-disabled|aria-checked|aria-haspopup|aria-expanded|disabled|type|href|target|rel|title)(?:="([^"]*)")?(?=\s|$)/g,
            ),
        ]
          .map(([, key, value]) => [
            key,
            key === "disabled" ? true : (value ?? true),
          ])
          .sort(),
      }),
    ),
    text: html
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  };
}
test("메뉴의 접근성·링크 속성을 대조하고 비활성 더보기의 이동을 차단한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-menu-"));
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
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    for (const name of ["MenuItem", "OverflowMenuItem"]) {
      const cases =
        name === "MenuItem"
          ? [
              {},
              { labelText: "기본 항목" },
              { labelText: "선택", selectable: true },
              { labelText: "초기 선택", selected: true },
              { labelText: "비활성", disabled: true },
              { labelText: "위험", kind: "danger" },
              { labelText: "단축키", shortcutText: "⌘S" },
            ]
          : [
              {},
              { text: "기본 항목" },
              { text: "비활성", disabled: true },
              { text: "위험", danger: true, hasDivider: true },
              { text: "제목 생략", requireTitle: false },
              {
                text: "외부 이동",
                href: "https://example.com",
                target: "_blank",
              },
              {
                text: "재정의",
                href: "#custom",
                target: "_blank",
                rel: "custom",
              },
              { text: "비활성 링크", href: "#disabled", disabled: true },
            ];
      for (const [index, props] of cases.entries()) {
        const results = [];
        for (const original of [true, false]) {
          const path = original
            ? `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/${name === "MenuItem" ? "Menu" : "OverflowMenu"}/`
            : `${root}src/lib/menu/`;
          const fixture = join(
            temporary,
            `${name}-${index}-${original}.svelte`,
          );
          await writeFile(
            fixture,
            `<script>import {setContext} from "svelte";import {writable} from "svelte/store";import Item from "${path}${name}.svelte";setContext("carbon:Menu",{close(){},registerIndented(){},unregisterIndented(){},registerIcon(){},unregisterIcon(){},hasIndentedItems:writable(false),hasIconItems:writable(false),size:"sm"});setContext("carbon:OverflowMenu",{focusedId:writable(undefined),itemsById:writable({}),add(){},remove(){},update(){},size:undefined});</script><Item {...${JSON.stringify({ ...props, id: "menu-ssr-item" })}} />`,
          );
          const { default: Fixture } = await server.ssrLoadModule(fixture);
          results.push(semantic(render(Fixture).body));
        }
        if (name === "OverflowMenuItem" && props.disabled && props.href) {
          const link = results[0].elements.find((el) => el.tag === "a");
          assert.equal(Object.fromEntries(link.attributes).href, props.href);
          const disabled = results[1].elements.find((el) => el.tag === "a");
          assert.equal(
            Object.fromEntries(disabled.attributes)["aria-disabled"],
            "true",
          );
          assert.equal(Object.fromEntries(disabled.attributes).href, undefined);
          // 원본은 가운데 클릭으로 이동하므로 비활성인 경우에만 목적지를 제외한다.
          link.attributes = link.attributes.filter(([key]) => key !== "href");
        }
        assert.deepEqual(
          results[1],
          results[0],
          `${name} ${JSON.stringify(props)}`,
        );
      }
    }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
