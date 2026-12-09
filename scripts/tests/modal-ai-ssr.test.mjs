import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  modalAISemantic,
  modalAIReferenceCases,
} from "../../references/carbon-reference/modal-ai-reference.mjs";

test("Modal AI 장식·이전 slug·설명·중첩의 서버 계약은 고정 React 원본을 따른다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/modal-ai-react-1.118.0-ssr.json",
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
    modalAIReferenceCases,
  );
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-modal-ai-ssr-"));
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
      "/preview/ModalAIContractProbe.svelte",
    );
    for (const item of reference.cases) {
      const actual = modalAISemantic(
        render(Probe, { props: { testCase: item } }).body,
      );
      const expected = structuredClone(item.semantic);
      // snippet의 첫 AI label 문맥은 React wrapper component의 정체성과 구분해 검증한다.
      if (item.mode === "wrapper") {
        assert.equal(expected.labels[0].size, "xl");
        expected.labels[0].size = "sm";
      }
      assert.deepEqual(actual, expected, item.name);
      if (item.mode === "nested")
        assert.deepEqual(
          actual.labels.map((label) => label.size),
          ["sm", "lg"],
        );
      if (item.mode === "body") assert.equal(actual.labels[0].size, "xl");
    }
    assert.equal(reference.cases.length, 25);
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
