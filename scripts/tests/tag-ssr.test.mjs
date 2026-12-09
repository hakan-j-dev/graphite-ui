import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 실제 고정 Svelte 원본의 최초 의미 속성을 새 본체와 직접 대조한다.
test("Tag 계열과 TooltipDefinition의 최초 의미 계약", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-tag-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte", "@carbon/motion"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const attrs = (body) =>
      Object.fromEntries(
        [
          ...body
            .match(/^\s*(?:<!--.*?-->\s*)*<(?:[^>"']|"[^"]*"|'[^']*')+>/s)[0]
            .matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g),
        ]
          .filter(([, name]) => !["class", "style"].includes(name))
          .map(([, name, value]) => [name.toLowerCase(), value ?? ""]),
      );
    for (const [name, path, cases] of [
      [
        "Tag",
        "Tag/Tag",
        [
          {},
          { type: "red" },
          { size: "sm" },
          { size: "lg" },
          { filter: true },
          { filter: true, disabled: true },
          { filter: true, title: "해제" },
          { href: "#target" },
          { href: "#target", target: "_blank" },
          { href: "#target", target: "_blank", rel: "external" },
          { href: "#target", disabled: true },
          { interactive: true },
          { interactive: true, disabled: true },
          { filter: true, href: "#target", interactive: true },
          { skeleton: true },
          { skeleton: true, size: "lg" },
          { maxWidth: "8rem" },
          { "data-example": "native", tabindex: 2, title: "설명" },
        ],
      ],
      [
        "SelectableTag",
        "Tag/SelectableTag",
        [
          {},
          { selected: true },
          { selected: true, disabled: true },
          { size: "sm", type: "blue" },
          { name: "category", value: "value", title: "선택", tabindex: 3 },
        ],
      ],
      [
        "TagSkeleton",
        "Tag/TagSkeleton",
        [
          {},
          { size: "sm" },
          { size: "lg" },
          { "data-example": "native", title: "로딩" },
        ],
      ],
      [
        "TooltipDefinition",
        "TooltipDefinition/TooltipDefinition",
        [
          {},
          { open: true },
          { portalTooltip: true },
          { portalTooltip: true, open: true },
          { align: "start", direction: "top", clickToOpen: true },
          { "data-example": "native", title: "설명" },
        ],
      ],
      [
        "TagSet",
        "TagSet/TagSet",
        [
          {},
          { maxVisible: 2, multiline: true },
          { align: "end", size: "lg", gap: "1rem" },
          { "data-example": "native", title: "그룹" },
        ],
      ],
    ]) {
      const { default: Original } = await server.ssrLoadModule(
        `/references/carbon-reference/node_modules/carbon-components-svelte/src/${path}.svelte`,
      );
      const { default: Ported } = await server.ssrLoadModule(
        `/src/lib/${name === "TooltipDefinition" ? "tooltip" : "tag"}/${name}.svelte`,
      );
      for (const options of cases) {
        const props = { id: "tag-server", ...options };
        const actual = render(Ported, { props }).body,
          expected = render(Original, { props }).body;
        assert.equal(
          actual.match(/<(\w+)/)[1],
          expected.match(/<(\w+)/)[1],
          `${name} 태그 ${JSON.stringify(options)}`,
        );
        const actualAttrs = attrs(actual),
          expectedAttrs = attrs(expected);
        if (name === "TooltipDefinition") delete actualAttrs.role;
        assert.deepEqual(
          actualAttrs,
          expectedAttrs,
          `${name} ${JSON.stringify(options)}`,
        );
        if (name === "Tag" && options.filter) {
          assert.match(actual, /aria-labelledby="tag-server"/);
          assert.equal(
            /<button\b[^>]*\sdisabled(?:\s|>|=)/.test(actual),
            !!options.disabled,
          );
        }
        if (name === "TooltipDefinition") {
          assert.equal(
            actual.includes('role="tooltip"'),
            expected.includes('role="tooltip"'),
          );
          assert.match(actual, /aria-describedby="tag-server"/);
        }
      }
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
