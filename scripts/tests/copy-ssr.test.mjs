import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

test("복사 공개 부품 6개의 서버 HTML이 이름·입력·코드·행 수 상태를 표현한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-copy-ssr-"));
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
    for (const [group, name] of [
      ["copy-button", "CopyButton"],
      ["code-snippet", "CodeSnippet"],
      ["code-snippet", "CodeSnippetSkeleton"],
      ["copy-input", "CopyInput"],
      ["copy-input", "CopyInputSkeleton"],
      ["copy-input", "FluidCopyInputSkeleton"],
    ]) {
      const { default: Component } = await server.ssrLoadModule(
        `/src/lib/${group}/${name}.svelte`,
      );
      for (const disabled of [false, true]) {
        const props =
          name === "CopyButton"
            ? { disabled, iconDescription: "서버 복사", text: "본문" }
            : name === "CopyInput"
              ? {
                  disabled,
                  id: "server-copy",
                  value: "본문",
                  labelText: "서버 입력",
                  helperText: "서버 설명",
                  type: "password",
                }
              : { disabled, code: "const value = 1;" };
        const { body } = render(Component, { props });
        assert.doesNotMatch(body, /NaN|Infinity/);
        if (name === "CopyButton") assert.match(body, /aria-label="서버 복사"/);
        if (name === "CopyInput") {
          assert.match(body, /type="password"/);
          assert.match(body, /value="본문"/);
          assert.match(body, /readonly/);
          assert.match(body, /서버 설명/);
        }
        if (name === "CodeSnippet") assert.match(body, /const value = 1;/);
      }
    }
    const { default: Component } = await server.ssrLoadModule(
      "/src/lib/code-snippet/CodeSnippet.svelte",
    );
    for (const expanded of [false, true])
      for (const maxExpandedNumberOfRows of [0, 8]) {
        const { body } = render(Component, {
          props: {
            type: "multi",
            code: "line1\nline2",
            id: "server-code",
            expanded,
            maxCollapsedNumberOfRows: 4,
            minCollapsedNumberOfRows: 2,
            minExpandedNumberOfRows: 6,
            maxExpandedNumberOfRows,
          },
        });
        assert.match(body, /aria-multiline="true"/);
        assert.match(body, new RegExp(`min-height: ${expanded ? 96 : 32}px`));
        assert.match(
          body,
          new RegExp(
            `max-height: ${expanded ? (maxExpandedNumberOfRows ? 128 + "px" : "none") : "64px"}`,
          ),
        );
      }
    const { default: OriginalInput } = await server.ssrLoadModule(
      "/references/carbon-reference/node_modules/carbon-components-svelte/src/CopyInput/CopyInput.svelte",
    );
    const originalHtml = render(OriginalInput, {
      props: { id: "inline-copy", inline: true, helperText: "설명" },
    }).body;
    assert.match(originalHtml, /aria-describedby="helper-inline-copy"/);
    assert.doesNotMatch(originalHtml, /id="helper-inline-copy"/);
    const { default: LocalInput } = await server.ssrLoadModule(
      "/src/lib/copy-input/CopyInput.svelte",
    );
    const localHtml = render(LocalInput, {
      props: { id: "inline-copy", inline: true, helperText: "설명" },
    }).body;
    assert.match(localHtml, /aria-describedby="helper-inline-copy"/);
    assert.match(localHtml, /id="helper-inline-copy"/);
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
