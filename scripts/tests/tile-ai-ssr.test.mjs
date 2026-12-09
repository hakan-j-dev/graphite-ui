import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  tileAISemantic,
  tileAIReferenceCases,
} from "../../references/carbon-reference/tile-ai-reference.mjs";

test("Tile AI 5부품의 장식·아이콘·선택·flag 서버 계약을 실제 고정 React와 대조한다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/tile-ai-react-1.118.0-ssr.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  assert.equal(reference.version, "1.118.0");
  assert.equal(reference.gitHead, "44f90d8d6b24889af06cee1422ceb37f58e40bed");
  assert.deepEqual(
    reference.cases.map((item) =>
      Object.fromEntries(
        Object.entries(item).filter(([name]) => name !== "semantic"),
      ),
    ),
    tileAIReferenceCases,
  );
  const temporary = await mkdtemp(join(tmpdir(), "careflow-tile-ai-ssr-"));
  const server = await createServer({
    root: fileURLToPath(new URL("../../", import.meta.url)),
    configFile: false,
    cacheDir: temporary,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: {
      noExternal: [
        "svelte",
        "carbon-icons-svelte",
        "@carbon/motion",
        "@floating-ui/dom",
      ],
    },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: Probe } = await server.ssrLoadModule(
      "/preview/TileAIContractProbe.svelte",
    );
    for (const item of reference.cases) {
      const actual = tileAISemantic(
        render(Probe, {
          props: {
            testCase: item,
            selected: item.selected,
            checked: item.selected,
            expanded: item.expanded,
            selectionIcon: "checkbox",
          },
        }).body,
        item.component,
      );
      const expected = structuredClone(item.semantic);
      // snippet은 React wrapper element의 정체성을 제공하지 않아 장식 문맥을 소비한다.
      if (
        item.mode === "wrapper" &&
        ["selectable", "radio", "expandable"].includes(item.component)
      ) {
        assert.equal(expected.labels[0].size, "xl");
        expected.labels[0].size = "xs";
      }
      assert.deepEqual(actual, expected, item.name);
    }
    const { default: Selectable } = await server.ssrLoadModule(
      "/src/lib/tile/SelectableTile.svelte",
    );
    for (const [props, expected] of [
      [{}, "checkmark"],
      [{ selectionIcon: "checkbox" }, "checkbox"],
      [{ selectionIcon: "checkbox", selected: true }, "checkbox-checked"],
    ]) {
      assert.equal(
        tileAISemantic(render(Selectable, { props }).body, "selectable")
          .selectionGlyph,
        expected,
      );
    }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
