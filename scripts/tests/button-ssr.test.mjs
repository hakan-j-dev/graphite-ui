import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 클래스 이름은 달라도 서버에서 전달하는 네이티브·접근성 계약은 원본과 같아야 한다.
test("Button·Skeleton·BadgeIndicator의 서버 계약은 고정 원본과 일치한다", async () => {
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-button-ssr-"));
  const server = await createServer({
    root: fileURLToPath(new URL("../../", import.meta.url)),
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
  const control = (html) => {
    const found = html.match(/<(button|a|div)\b[^>]*>/);
    assert.ok(found, html);
    return {
      tag: found[1],
      ...Object.fromEntries(
        [
          "type",
          "id",
          "tabindex",
          "disabled",
          "href",
          "rel",
          "target",
          "role",
          "aria-pressed",
          "aria-disabled",
          "aria-busy",
          "form",
          "name",
          "value",
        ].map((name) => {
          const value = found[0].match(
            new RegExp(`\\s${name}(?:="([^"]*)")?(?=\\s|/?>)`),
          );
          return [name, value ? (value[1] ?? true) : undefined];
        }),
      ),
    };
  };
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: icon } = await server.ssrLoadModule(
      fileURLToPath(import.meta.resolve("carbon-icons-svelte/lib/Add.svelte")),
    );
    for (const name of ["Button", "ButtonSkeleton"]) {
      const { default: Port } = await server.ssrLoadModule(
        `/src/lib/button/${name}.svelte`,
      );
      const { default: Source } = await server.ssrLoadModule(
        `/references/carbon-reference/node_modules/carbon-components-svelte/src/Button/${name}.svelte`,
      );
      for (const href of [undefined, "#destination"])
        for (let flags = 0; flags < 8; flags++) {
          const props = {
            id: "server-button",
            name: "intent",
            value: "save",
            form: "editor",
            href,
            target: "_blank",
            tabindex: "-1",
            kind: "ghost",
            fullWidth: true,
            icon,
            iconDescription: "추가",
            isSelected: !!(flags & 1),
            disabled: !!(flags & 2),
            loading: !!(flags & 4),
            loadingDescription: "진행 중",
          };
          assert.deepEqual(
            control(render(Port, { props }).body),
            control(render(Source, { props }).body),
            JSON.stringify({ name, href, flags }),
          );
        }
    }
    const { default: Badge } = await server.ssrLoadModule(
      "/src/lib/button/BadgeIndicator.svelte",
    );
    const { default: SourceBadge } = await server.ssrLoadModule(
      "/references/carbon-reference/node_modules/carbon-components-svelte/src/BadgeIndicator/BadgeIndicator.svelte",
    );
    const text = (html) => html.replace(/<[^>]*>/g, "").trim();
    for (const count of [undefined, -1, 0, 1, 999, 1000, "", "새 소식"]) {
      assert.equal(
        text(render(Badge, { props: { count } }).body),
        text(render(SourceBadge, { props: { count } }).body),
        String(count),
      );
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
