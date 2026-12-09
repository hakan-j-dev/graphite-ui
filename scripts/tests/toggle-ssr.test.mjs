import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 브라우저가 실행되기 전에도 폼과 접근성 상태가 원본과 같은지 비교한다.
test("Toggle과 Skeleton의 서버 입력 계약은 고정 원본과 일치한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-toggle-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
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
  const attrs = (html) => {
    const input = html.match(/<input\b[^>]*>/)?.[0];
    assert.ok(input, html);
    return Object.fromEntries(
      [
        "type",
        "role",
        "id",
        "name",
        "value",
        "checked",
        "disabled",
        "aria-readonly",
        "aria-describedby",
      ].map((name) => {
        const match = input.match(
          new RegExp(`\\s${name}(?:="([^"]*)")?(?=\\s|/?>)`),
        );
        return [name, match ? (match[1] ?? true) : undefined];
      }),
    );
  };
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    for (const name of ["Toggle", "ToggleSkeleton"]) {
      const { default: Port } = await server.ssrLoadModule(
        `/src/lib/toggle/${name}.svelte`,
      );
      const { default: Source } = await server.ssrLoadModule(
        `/references/carbon-reference/node_modules/carbon-components-svelte/src/Toggle/${name}.svelte`,
      );
      for (const size of ["default", "sm"])
        for (let flags = 0; flags < (name === "Toggle" ? 16 : 1); flags++) {
          const props = {
            id: "server-toggle",
            size,
            labelText: "서버 설정",
            toggled: !!(flags & 1),
            disabled: !!(flags & 2),
            readonly: !!(flags & 4),
            warn: !!(flags & 8),
            warnText: "경고",
            name: "digest",
            value: "weekly",
          };
          const original = render(Source, { props }).body;
          const ported = render(Port, { props }).body;
          assert.deepEqual(
            attrs(ported),
            attrs(original),
            JSON.stringify({ name, size, flags }),
          );
          assert.match(ported, /for="server-toggle"/);
          assert.doesNotMatch(ported, /NaN|Infinity/);
        }
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
