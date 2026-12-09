import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  aiLabelSemantic,
  aiLabelReferenceCases,
} from "../../references/carbon-reference/ai-label-reference.mjs";

// React가 제공하는 이 계열은 고정 원본 런타임에서 생성한 의미 구조를 대조한다.
test("AI label의 최초 이름·상태·본문 계약은 고정 React 원본과 같다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/ai-label-react-1.118.0-ssr.json",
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
        Object.entries(item).filter(([key]) => key !== "semantic"),
      ),
    ),
    aiLabelReferenceCases,
  );
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-ai-label-ssr-"));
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
      "/preview/AILabelContractProbe.svelte",
    );
    for (const item of reference.cases) {
      const html = render(Probe, {
        props: { props: item.props, mode: item.mode },
      }).body;
      assert.deepEqual(aiLabelSemantic(html), item.semantic, item.name);
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
