import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  multiSelectAISemantic,
  multiSelectAIReferenceCases,
} from "../../references/carbon-reference/multi-select-ai-reference.mjs";
test("MultiSelect 두 경로의 공식 AI 최초 의미는 실제 고정 React78상태와 같다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/multi-select-ai-react-1.118.0-ssr.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  assert.equal(reference.version, "1.118.0");
  assert.equal(reference.gitHead, "44f90d8d6b24889af06cee1422ceb37f58e40bed");
  assert.deepEqual(
    reference.cases.map(({ component, mode, props }) => ({
      component,
      mode,
      props,
    })),
    multiSelectAIReferenceCases,
  );
  const root = fileURLToPath(new URL("../../", import.meta.url)),
    referenceRoot = process.env.CAREFLOW_REFERENCE_ROOT ?? root,
    temporary = await mkdtemp(join(tmpdir(), "careflow-multi-select-ai-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: temporary,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: {
      alias: {
        "#lib/components/ui/MultiSelect.svelte": join(
          root,
          "src/lib/multi-select/MultiSelect.svelte",
        ),
        "#lib": join(referenceRoot, "src/lib"),
      },
    },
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
    const { render } = await server.ssrLoadModule("svelte/server"),
      { default: Probe } = await server.ssrLoadModule(
        "/preview/MultiSelectAIContractProbe.svelte",
      );
    for (const item of reference.cases) {
      const html = render(Probe, {
        props: {
          component: item.component,
          mode: item.mode,
          controlProps: item.props,
        },
      }).body;
      assert.deepEqual(
        multiSelectAISemantic(html),
        item.semantic,
        JSON.stringify(item),
      );
      assert.equal(
        (html.match(/<(?:input|button)\b[^>]*role="combobox"/g) ?? []).length,
        1,
      );
    }
    for (const component of ["multi", "filterable"]) {
      const actual = multiSelectAISemantic(
        render(Probe, { props: { component, mode: "wrapped" } }).body,
      );
      assert.equal(reference.wrapped[component].size, "lg");
      assert.deepEqual(
        actual,
        { ...reference.wrapped[component], size: "mini" },
        "공유 InputDecorator의 snippet 문맥은 감싼 AI에도 적용되는 차이를 명시한다",
      );
    }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
