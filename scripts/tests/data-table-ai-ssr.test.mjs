import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  dataTableAISemantic,
  dataTableAIReferenceCases,
} from "../../references/carbon-reference/data-table-ai-reference.mjs";

test("Table AI의 범위·mini 정규화·slug·확장 셀 순서는 고정 React 의미 구조와 같다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/data-table-ai-react-1.118.0-ssr.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  assert.equal(reference.version, "1.118.0");
  assert.equal(reference.gitHead, "44f90d8d6b24889af06cee1422ceb37f58e40bed");
  assert.deepEqual(
    reference.cases.map(({ semantic, ...item }) => {
      assert.ok(semantic && typeof semantic === "object");
      return item;
    }),
    dataTableAIReferenceCases,
  );
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-data-table-ai-ssr-"));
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
        "@carbon/motion",
        "@floating-ui/dom",
      ],
    },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: Probe } = await server.ssrLoadModule(
      "/preview/DataTableAIContractProbe.svelte",
    );
    for (const { semantic, ...item } of reference.cases)
      assert.deepEqual(
        dataTableAISemantic(render(Probe, { props: { item } }).body),
        semantic,
        JSON.stringify(item),
      );
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
