import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { createServer } from "vite";

test("크기별 아이콘은 IBM 도형과 기존 Svelte SVG 속성을 유지한다", async () => {
  const cacheDir = await mkdtemp(join(tmpdir(), "graphite-menu-icon-"));
  const server = await createServer({
    root: fileURLToPath(new URL("../../", import.meta.url)),
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: Icon } = await server.ssrLoadModule(
      "/src/lib/icons/Menu.svelte",
    );
    const { default: Base } = await server.ssrLoadModule(
      "carbon-icons-svelte/lib/Menu.svelte",
    );
    const svg = (component, props) =>
      render(component, { props })
        .body.replace(/<!--[^]*?-->/g, "")
        .replace(/>\s+</g, "><")
        .trim();
    for (const props of [
      {},
      { size: 16 },
      { size: 24, title: "메뉴" },
      { size: 32 },
      { size: 17 },
      { size: 20, viewBox: "0 0 32 32" },
    ])
      assert.equal(svg(Icon, props), svg(Base, props));
    // IBM @carbon/icons-react 11.91.0의 Menu 20px 경로를 순서대로 비교한다.
    const paths = [
      "M2 14.8H18V16H2z",
      "M2 11.2H18V12.399999999999999H2z",
      "M2 7.6H18V8.799999999999999H2z",
      "M2 4H18V5.2H2z",
    ];
    for (const overrides of [
      {},
      { title: "메뉴 열기" },
      { "aria-label": "메뉴" },
      { "aria-labelledby": "label", tabindex: 0 },
      {
        class: "custom",
        style: "color:red",
        fill: "blue",
        width: 40,
        height: 40,
        role: "presentation",
        "aria-hidden": false,
        focusable: false,
      },
    ]) {
      const props = { size: 20, ...overrides };
      const result = svg(Icon, props);
      assert.match(result, /viewBox="0 0 20 20"/);
      assert.deepEqual(
        [...result.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1]),
        paths,
      );
      const shell = (value) =>
        value.replace(/viewBox="[^"]+"/, "").replace(/<path\b[^]*?<\/svg>/, "");
      assert.equal(shell(result), shell(svg(Base, props)));
    }
    const variants = JSON.parse(
      await readFile(
        new URL(
          "../component-reference/foundations/icon-sizes.json",
          import.meta.url,
        ),
        "utf8",
      ),
    );
    assert.equal(Object.keys(variants).length, 44);
    for (const [name, sizes] of Object.entries(variants)) {
      const { default: Local } = await server.ssrLoadModule(
        "/src/lib/icons/" + name + ".svelte",
      );
      const { default: Original } = await server.ssrLoadModule(
        "carbon-icons-svelte/lib/" + name + ".svelte",
      );
      assert.equal(
        svg(Local, {}),
        svg(Local, { size: 16 }),
        name + " 기본 크기",
      );
      for (const size of [16, 17, 20, 24, 32]) {
        const props = {
          size,
          title: "아이콘",
          tabindex: 0,
          "aria-label": "이름",
          fill: "currentColor",
          class: "local-icon",
        };
        const actual = svg(Local, props);
        const base = svg(Original, props);
        if (!sizes.includes(size)) {
          assert.equal(actual, base, name + " " + size);
          continue;
        }
        const svgProps = (text) =>
          text
            .slice(0, text.indexOf("</title>"))
            .replace(/viewBox="[^"]+"/, "");
        assert.equal(
          svgProps(actual),
          svgProps(base),
          name + " " + size + " 속성",
        );
        assert.ok(actual.includes(`viewBox="0 0 ${size} ${size}"`));
        const custom = { ...props, viewBox: "0 0 32 32" };
        assert.equal(
          svg(Local, custom),
          svg(Original, custom),
          name + " 좌표계",
        );
      }
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
