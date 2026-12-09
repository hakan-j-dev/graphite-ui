import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 열림과 포털 여부가 서버의 설명·참조·트리거 관계를 바꾸지 않는지 확인한다.
test("Tooltip과 Toggletip은 최초 서버 HTML에 공개 상태와 이름을 표현한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-tooltip-ssr-"));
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
    for (const name of ["Tooltip", "Toggletip"]) {
      const { default: Component } = await server.ssrLoadModule(
        `/src/lib/tooltip/${name}.svelte`,
      );
      for (const open of [false, true])
        for (const portalTooltip of [false, true]) {
          const props = {
            open,
            portalTooltip,
            triggerText: "서버 설명",
            labelText: "서버 설명",
            triggerId: "server-trigger",
            tooltipId: "server-tooltip",
            iconDescription: "설명 열기",
          };
          const { body } = render(Component, { props });
          assert.match(body, new RegExp(`aria-expanded="${open}"`), name);
          assert.match(body, /서버 설명/, name);
          assert.doesNotMatch(body, /NaN|Infinity/, name);
          assert.equal(
            body.includes("data-floating-portal"),
            open && portalTooltip,
            name,
          );
          if (name === "Tooltip" && open)
            assert.match(
              body,
              /role="dialog" aria-labelledby="server-trigger"/,
              "inline과 portal의 동일한 이름",
            );
          if (name === "Toggletip")
            assert.equal(
              body.includes("aria-describedby="),
              open,
              "열린 내용에만 설명 연결",
            );
        }
    }
    for (const name of ["TooltipFooter", "ToggletipFooter"]) {
      const { default: Component } = await server.ssrLoadModule(
        `/src/lib/tooltip/${name}.svelte`,
      );
      assert.match(
        render(Component).body,
        /<div\b/,
        "문맥 없는 Footer 서버 렌더링",
      );
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
