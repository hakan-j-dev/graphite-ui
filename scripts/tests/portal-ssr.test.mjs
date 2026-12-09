import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

test("포털의 최초 서버 HTML은 브라우저 API 없이 공개 상태를 표현한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-portal-ssr-"));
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
    for (const [name, props, match, absent] of [
      [
        "Portal",
        { tag: "section", "data-testid": "ssr-portal" },
        /<section[^>]*data-portal/,
        /undefined/,
      ],
      [
        "FloatingPortal",
        { anchor: null, open: false },
        /^<!--[\s\S]*$/,
        /data-floating-portal/,
      ],
      [
        "FloatingPortal",
        { anchor: null, open: true, direction: "left" },
        /data-floating-direction="left"/,
        /NaN|Infinity/,
      ],
      ["Popover", { open: false }, /hidden/, /NaN|Infinity/],
      [
        "Popover",
        { open: true, align: "right-top", caret: true },
        /data-align="right-top"/,
        / hidden(?:\s|>)/,
      ],
      [
        "TooltipIcon",
        { tooltipText: "서버 설명", id: "ssr-tooltip", open: true },
        /aria-describedby="ssr-tooltip"/,
        /NaN|Infinity/,
      ],
      [
        "TooltipIcon",
        {
          tooltipText: "서버 포털",
          id: "ssr-portal-tooltip",
          open: true,
          portalTooltip: true,
        },
        /서버 포털/,
        /NaN|Infinity/,
      ],
    ]) {
      const group = {
        Portal: "portal",
        FloatingPortal: "portal",
        Popover: "popover",
        TooltipIcon: "tooltip",
      }[name];
      const { default: Component } = await server.ssrLoadModule(
        `/src/lib/${group}/${name}.svelte`,
      );
      const { body } = render(Component, { props });
      assert.match(body, match, name);
      assert.doesNotMatch(body, absent, name);
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
