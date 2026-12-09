import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  tagAISemantic,
  tagAIReferenceCases,
} from "../../references/carbon-reference/tag-ai-reference.mjs";

test("Tag AI의 작은 inline 정규화와 decorator·slug 선택은 고정 React와 같다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/tag-ai-react-1.118.0-ssr.json",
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
    tagAIReferenceCases,
  );
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-tag-ai-ssr-"));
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
      "/preview/TagAIContractProbe.svelte",
    );
    for (const item of reference.cases) {
      const html = render(Probe, {
        props: { mode: item.mode, tagProps: item.props },
      }).body;
      assert.deepEqual(
        tagAISemantic(html),
        item.semantic,
        JSON.stringify(item),
      );
    }
    for (const [className, visible] of [
      [false, true],
      [{ existing: true }, true],
      [["existing", { "cds--tag--filter": false }], true],
      [{ "cds--tag--selectable": true }, false],
      [["existing", ["cds--tag--operational"]], false],
    ]) {
      const html = render(Probe, {
        props: { tagProps: { class: className } },
      }).body;
      assert.equal(
        tagAISemantic(html).hasAI,
        visible,
        JSON.stringify(className),
      );
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
