import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 원본의 공개 네이티브 속성·접근성 구조를 실제 고정 Svelte 패키지에 대조한다.
test("UI shell 탐색의 서버 계약은 고정 원본과 같다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-ui-shell-nav-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(root, "src/lib") } },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: {
      noExternal: [
        "svelte",
        "carbon-icons-svelte",
        "carbon-components-svelte",
        "@carbon/motion",
      ],
    },
  });
  const semantics = (html) => ({
    elements: [
      ...html.matchAll(
        /<(nav|ul|li|a|button|div)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g,
      ),
    ].map(([, tag, attributes]) => ({
      tag,
      ...Object.fromEntries(
        [...attributes.matchAll(/\s([\w-]+)(?:="([^"]*)")?/g)]
          .filter(
            ([, key]) =>
              !["class", "style"].includes(key) && !key.startsWith("data-"),
          )
          .map(([, key, value]) => [key, value ?? true]),
      ),
    })),
    text: html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<svg\b[\s\S]*?<\/svg>/g, "")
      .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  });
  const cases = [
    ...[{}, { title: "네이티브 nav", "aria-label": "영역", id: "nav-id" }].map(
      (props) => ({ name: "HeaderNav", props }),
    ),
    ...[
      {},
      { hasDivider: true, "aria-label": "헤더 영역", id: "header-side-id" },
    ].map((props) => ({ name: "HeaderSideNavItems", props })),
    ...[
      {},
      { href: "#item", text: "일반" },
      { href: "#selected", text: "현재", isSelected: true },
      { href: "https://example.com", text: "외부", target: "_blank" },
      { href: "#rel", target: "_blank", rel: "opener", text: "명시 rel" },
      {
        href: "#override",
        isSelected: true,
        "aria-current": false,
        tabindex: -1,
        title: "네이티브",
      },
      { text: "아이콘", icon: true },
    ].map((props) => ({ name: "HeaderNavItem", props })),
    ...[
      {},
      { expanded: true, href: "#menu", text: "펼친 묶음" },
      {
        expanded: false,
        text: "접힌 묶음",
        title: "네이티브",
        id: "header-menu-id",
      },
    ].map((props) => ({ name: "HeaderNavMenu", props })),
    ...[
      {},
      { expanded: true, large: true, text: "왼쪽 묶음" },
      { text: "아이콘 묶음", icon: true },
      { text: "비활성", disabled: true },
    ].map((props) => ({ name: "SideNavMenu", props })),
    ...[
      {},
      { href: "#plain", text: "일반" },
      { href: "#selected", isSelected: true, text: "현재" },
      { href: "#large", large: true, text: "큰 행" },
      { href: "https://example.com", target: "_blank", text: "외부" },
      { href: "#rel", target: "_blank", rel: "opener", text: "명시 rel" },
      { text: "아이콘", icon: true },
      { href: "#native", title: "원본", "aria-disabled": true, tabindex: -1 },
    ].map((props) => ({ name: "SideNavLink", props })),
    ...[
      {},
      { href: "#item", text: "하위", isSelected: true },
      { href: "https://example.com", target: "_blank", text: "외부 하위" },
      { text: "네이티브", id: "menu-item-id", title: "네이티브" },
    ].map((props) => ({ name: "SideNavMenuItem", props })),
  ];
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const fixtures = new Map();
    for (const name of [...new Set(cases.map((item) => item.name))]) {
      for (const source of [false, true]) {
        const base = source
          ? join(
              root,
              "references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell",
            )
          : join(root, "src/lib/ui-shell");
        const body = ["HeaderNav", "HeaderSideNavItems"].includes(name)
          ? `<Picker {...props}><Item href="#child" text="하위 항목"/></Picker>`
          : name === "HeaderNavMenu"
            ? `<Picker {...props}><Item href="#alpha" text="Alpha"/><Item href="#beta" text="Beta" isSelected/></Picker>`
            : name === "SideNavMenu"
              ? `<Picker {...props}><Item href="#child" text="하위"/></Picker>`
              : `<Picker {...props}/>`;
        const itemName = name.startsWith("SideNav")
          ? "SideNavMenuItem"
          : "HeaderNavItem";
        const path = join(
          cacheDir,
          `${name}${source ? "Source" : "Port"}.svelte`,
        );
        await writeFile(
          path,
          `<script>import Picker from ${JSON.stringify(join(base, name + ".svelte"))};import Item from ${JSON.stringify(join(base, itemName + ".svelte"))};import Icon from ${JSON.stringify(fileURLToPath(import.meta.resolve("carbon-icons-svelte/lib/Home.svelte")))};let {input}=$props();let props=$derived({...input,...(input.icon?{icon:Icon}:{})});</script>${body}`,
        );
        fixtures.set(
          `${name}:${source}`,
          (await server.ssrLoadModule(path)).default,
        );
      }
    }
    for (const { name, props } of cases) {
      assert.deepEqual(
        semantics(
          render(fixtures.get(`${name}:false`), { props: { input: props } })
            .body,
        ),
        semantics(
          render(fixtures.get(`${name}:true`), { props: { input: props } })
            .body,
        ),
        name + " " + JSON.stringify(props),
      );
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
