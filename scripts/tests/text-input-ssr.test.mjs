import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 원본과 이식판의 최초 입력 속성을 비교해 바인딩 전의 폼·상태 계약을 확인한다.
test("TextInput과 PasswordInput의 서버 입력 속성은 고정 원본과 일치한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-text-input-ssr-"));
  for (const [name, source] of [
    [
      "Original",
      "references/carbon-reference/node_modules/carbon-components-svelte/src/TextInput",
    ],
    ["Ported", "src/lib/text-input"],
  ]) {
    await writeFile(
      join(cacheDir, `${name}.svelte`),
      `<script>
      import TextInput from ${JSON.stringify(join(root, source, "TextInput.svelte"))};
      import PasswordInput from ${JSON.stringify(join(root, source, "PasswordInput.svelte"))};
      let { password = false, inputProps = {} } = $props();
    </script>
    {#if password}<PasswordInput {...inputProps}/>{:else}<TextInput {...inputProps}/>{/if}`,
    );
  }
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(cacheDir, "vite"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(root, "src/lib") } },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: Original } = await server.ssrLoadModule(
      join(cacheDir, "Original.svelte"),
    );
    const { default: Ported } = await server.ssrLoadModule(
      join(cacheDir, "Ported.svelte"),
    );
    const attributes = (body) => {
      const input = body.match(/<input\b[^>]*>/)?.[0];
      assert.ok(input, "입력 요소를 서버에서 렌더링한다");
      return Object.fromEntries(
        [...input.matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g)]
          .filter(([, name]) => name !== "class" && name !== "style")
          .map(([, name, value]) => [name.toLowerCase(), value ?? ""]),
      );
    };
    const cases = [
      {},
      { value: null },
      { value: "초기 입력", required: true, readonly: true, name: "named" },
      { disabled: true, invalid: true, warn: true },
      { readonly: true, invalid: true, warn: true },
      { invalid: true, warn: true, invalidText: "오류", helperText: "도움말" },
      { warn: true, warnText: "경고", helperText: "도움말" },
      { helperText: "도움말", inline: true },
      { helperText: "도움말", fluid: true },
      { fluid: true, invalid: true, invalidText: "오류" },
      {
        "aria-describedby": "external",
        "data-testid": "native",
        form: "external-form",
        title: "Native",
      },
      { size: "xs", placeholder: "예시", light: true, hideLabel: true },
    ];
    for (const password of [false, true]) {
      const ownCases = password
        ? [{ type: "text", value: "secret", maxlength: 9 }]
        : [
            { type: "number", value: null },
            { type: "number", value: 12 },
            { maxCount: 2, value: "😀" },
          ];
      for (const options of [...cases, ...ownCases]) {
        const props = {
          password,
          inputProps: { id: "server-input", labelText: "레이블", ...options },
        };
        assert.deepEqual(
          attributes(render(Ported, { props }).body),
          attributes(render(Original, { props }).body),
          JSON.stringify(props),
        );
      }
    }
    for (const inputProps of [{ inline: true }, {}]) {
      const password = !inputProps.inline;
      const body = render(Ported, {
        props: {
          password,
          inputProps: {
            id: "helper-input",
            labelText: "레이블",
            helperText: "도움말",
            ...inputProps,
          },
        },
      }).body;
      assert.match(body, /aria-describedby="helper-helper-input"/);
      assert.match(
        body,
        /id="helper-helper-input"/,
        "원본에 누락된 도움말 ID를 실제 요소에 연결한다",
      );
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
