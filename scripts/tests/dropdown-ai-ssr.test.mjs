import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  dropdownAISemantic,
  dropdownAIReferenceCases,
} from "../../references/carbon-reference/dropdown-ai-reference.mjs";

test("Dropdown·ComboBox AI의 최초 의미 구조는 실제 고정 React 75개 상태와 같다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/dropdown-ai-react-1.118.0-ssr.json",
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
    dropdownAIReferenceCases,
  );
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-dropdown-ai-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: temporary,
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
      "/preview/DropdownAIContractProbe.svelte",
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
        dropdownAISemantic(html),
        item.semantic,
        JSON.stringify(item),
      );
      const fieldTag = item.component === "combo" ? "input" : "button";
      assert.equal(
        (
          html.match(new RegExp(`<${fieldTag}\\b[^>]*role="combobox"`, "g")) ??
          []
        ).length,
        1,
      );
    }
    for (const component of ["dropdown", "combo"]) {
      const adapted = dropdownAISemantic(
        render(Probe, { props: { component, mode: "wrapped" } }).body,
      );
      assert.equal(reference.wrapped[component].size, "lg");
      assert.deepEqual(
        adapted,
        { ...reference.wrapped[component], size: "mini" },
        "snippet 문맥은 감싼 AILabel에도 적용되는 차이를 명시한다",
      );
    }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
