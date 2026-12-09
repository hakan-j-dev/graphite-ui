import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 최초 HTML에서 공개 상태·폼·검증·펼침 속성을 실제 고정 Svelte 원본과 대조한다.
test("Search 서버 입력 속성은 고정 원본의 모든 상태와 일치한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-search-ssr-"));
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
    const { default: Original } = await server.ssrLoadModule(
      "/references/carbon-reference/node_modules/carbon-components-svelte/src/Search/Search.svelte",
    );
    const { default: Ported } = await server.ssrLoadModule(
      "/src/lib/search/Search.svelte",
    );
    const attributes = (body) =>
      Object.fromEntries(
        [
          ...body
            .match(/<input\b[^>]*>/)[0]
            .matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g),
        ]
          .filter(([, name]) => !["class", "style"].includes(name))
          .map(([, name, value]) => [name.toLowerCase(), value ?? ""]),
      );
    const cases = [
      {},
      { value: null },
      { value: 123 },
      { value: "초기 검색", name: "query", required: true },
      { readonly: true },
      { disabled: true },
      { loading: true },
      { autofocus: true, autocomplete: "on" },
      { invalid: true, warn: true, invalidText: "오류", helperText: "도움말" },
      { warn: true, warnText: "경고", helperText: "도움말" },
      { disabled: true, invalid: true, warn: true, helperText: "도움말" },
      { readonly: true, invalid: true, warn: true, helperText: "도움말" },
      { helperText: "도움말" },
      { fluid: true, helperText: "도움말" },
      { fluid: true, invalid: true, invalidText: "오류" },
      { expandable: true },
      { expandable: true, expanded: true },
      { expandable: true, fluid: true },
      {
        "aria-describedby": "external",
        title: "native",
        form: "external-form",
        tabindex: 2,
      },
      { expandable: true, inert: false, tabindex: 2 },
      { size: "xs", placeholder: "예시", light: true, hideLabel: true },
    ];
    for (const options of cases) {
      const props = { id: "search-server", labelText: "검색", ...options };
      assert.deepEqual(
        attributes(render(Ported, { props }).body),
        attributes(render(Original, { props }).body),
        JSON.stringify(options),
      );
    }
    for (const size of ["xs", "sm", "lg", "xl"]) {
      const body = render(Ported, { props: { skeleton: true, size } }).body;
      assert.match(body, /cf-search-skeleton/);
      assert.doesNotMatch(body, /<input\b/);
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
