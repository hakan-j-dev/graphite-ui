import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

function semantics(html) {
  html = html.replace(/\s(?:class|style)="[^"]*"/g, "");
  return [...html.matchAll(/<(nav|div|ul|li|a|hr)\b([^>]*)>/g)].map(
    ([, tag, raw]) => ({
      tag,
      attrs: [...raw.matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g)]
        .filter(
          ([, key]) =>
            !["style", "class"].includes(key) &&
            !key.startsWith("data-") &&
            !(tag === "div" && key === "tabindex"),
        )
        .map(([, key, value]) => [key, value ?? ""])
        .sort(),
    }),
  );
}

test("SideNav와 목록·구분자의 서버 의미 속성은 고정 Svelte 원본과 같다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-side-nav-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal: ["svelte", "@carbon/motion"] },
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  const cases = [
    {
      resizable: true,
      width: 310,
      style:
        "--caller-value:preserved;/* 여러 줄 주석\n ' */--other-value:1;visibility:visible!important;--ccs-side-nav-width:400px!important",
    },
    {
      resizable: true,
      width: 310,
      style:
        "--caller-value:preserved;visibility:visible;--ccs-side-nav-width:400px",
    },
    {},
    { isOpen: true },
    { fixed: true },
    { fixed: true, isOpen: true },
    { rail: true },
    { rail: true, isOpen: true },
    { rail: true, fixed: true },
    { border: true, theme: "classic", ariaLabel: "이동" },
    { resizable: true },
    { resizable: true, width: 100 },
    { resizable: true, width: 700, minWidth: 240, maxWidth: 400 },
    {
      resizable: true,
      width: 310.6,
      isOpen: true,
      resizeHandleLabel: "너비 변경",
    },
    { rail: true, resizable: true, isOpen: true },
    { "aria-hidden": false, "aria-label": "네이티브", id: "side", tabindex: 2 },
    {
      expansionBreakpoint: 672,
      activeItemScrollBlock: "center",
      style: "--caller-value:preserved",
      class: "caller-class",
    },
  ];
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    let number = 0;
    for (const props of cases) {
      const rendered = [];
      for (const original of [true, false]) {
        const path =
          root +
          (original
            ? "references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/"
            : "src/lib/ui-shell/");
        const file = join(temporary, `${number}-${original}.svelte`);
        await writeFile(
          file,
          `<script>import SideNav from "${path}SideNav.svelte";import SideNavItems from "${path}SideNavItems.svelte";import SideNavDivider from "${path}SideNavDivider.svelte";</script><SideNav {...${JSON.stringify(props)}}><SideNavItems><li><a href="#a">첫 링크</a></li><SideNavDivider id="separator" data-native="value" /></SideNavItems></SideNav>`,
        );
        const { default: Fixture } = await server.ssrLoadModule(file);
        rendered.push(render(Fixture).body);
      }
      const expected = semantics(rendered[0]);
      // 닫힌 탐색에는 원본 계약에 inert를 더한다.
      if (!("isOpen" in props && props.isOpen)) {
        const navigation = expected.find(({ tag }) => tag === "nav");
        navigation.attrs.push(["inert", ""]);
        navigation.attrs.sort();
      }
      assert.deepEqual(semantics(rendered[1]), expected, JSON.stringify(props));
      if (props.style) assert(rendered[1].includes("--caller-value:preserved"));
      if (props.style?.includes("visibility")) {
        const navStyles = rendered.map(
          (html) =>
            html
              .match(/<nav\b((?:[^>"']|"[^"]*"|'[^']*')*)>/)?.[1]
              .match(/style="([^"]*)"/)?.[1],
        );
        for (const value of navStyles) {
          assert(!value.includes("visibility:"));
          assert.match(value, /--ccs-side-nav-width:\s*310px/);
        }
      }
      if (props.class) assert(rendered[1].includes("caller-class"));
      // 원본 separator의 SSR 탭 정지는 실제 조절 수명을 연결하는 action 전까지 다르다.
      if (props.resizable && !props.rail) {
        assert.match(rendered[0], /role="separator"[^>]*tabindex="0"/);
        assert.doesNotMatch(rendered[1], /aria-valuemax="[^"]*"[^>]*tabindex=/);
      }
      number++;
    }
    assert.equal(number, 17);
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
