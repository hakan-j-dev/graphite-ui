import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  inputAISemantic,
  inputAIReferenceCases,
} from "../../references/carbon-reference/text-input-ai-reference.mjs";

test("TextInput·TextArea AI 장식의 최초 의미 구조는 고정 React와 같다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/text-input-ai-react-1.118.0-ssr.json",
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
    inputAIReferenceCases,
  );
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-input-ai-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(root, "src/lib") } },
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
      "/preview/TextInputAIContractProbe.svelte",
    );
    for (const item of reference.cases) {
      const html = render(Probe, {
        props: {
          component: item.component,
          mode: item.mode,
          inputProps: item.props,
        },
      }).body;
      assert.deepEqual(
        inputAISemantic(html),
        item.semantic,
        JSON.stringify(item),
      );
      assert.equal((html.match(/<(?:input|textarea)\b/g) ?? []).length, 1);
    }
    const adapted = inputAISemantic(
      render(Probe, { props: { mode: "wrapped" } }).body,
    );
    assert.equal(reference.wrapped.size, "xl");
    assert.equal(
      adapted.size,
      "mini",
      "snippet 문맥은 감싼 AILabel에도 적용되는 차이를 명시한다",
    );
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
