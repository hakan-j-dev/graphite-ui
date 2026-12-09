import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 외형 클래스와 Svelte의 hydration 표식을 제외한 의미 구조를 설치된 원본과 대조한다.
function semantic(html) {
  return {
    elements: [...html.matchAll(/<(div|span|ul|li|a|button)\b([^>]*)>/g)].map(
      ([, tag, attrs]) => ({
        tag,
        attrs: [
          ...attrs
            .replace(/(?:class|style)="[^"]*"/g, "")
            .matchAll(
              /\b(aria-labelledby|id|type|disabled|href|rel|target)(?:="([^"]*)")?(?=\s|$)/g,
            ),
        ]
          .map(([, key, value]) => [
            key,
            key === "disabled" ? true : (value ?? true),
          ])
          .sort(),
      }),
    ),
    text: html
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  };
}

test("ContainedList의 제목·행·슬롯과 네이티브 속성은 고정 Svelte 원본의 서버 HTML과 일치한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-contained-list-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "@carbon/motion"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    for (const [index, props] of [
      {},
      { labelText: "배송 목록" },
      { labelText: "숨긴 제목", hideLabel: true },
      { labelText: "행동과 숨긴 제목", hideLabel: true, action: true },
      { labelChildren: true },
      { labelChildren: true, action: true },
      { action: true },
      { kind: "disclosed", size: "sm", labelText: "공개 목록", inset: true },
    ].entries()) {
      const results = [];
      for (const original of [true, false]) {
        const path = original
          ? `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/ContainedList/`
          : `${root}src/lib/contained-list/`;
        const { action, labelChildren, ...listProps } = props;
        const fixture = join(temporary, `Fixture-${index}-${original}.svelte`);
        const label = labelChildren
          ? original
            ? '<span slot="labelChildren">슬롯 제목</span>'
            : "{#snippet labelChildren()}<span>슬롯 제목</span>{/snippet}"
          : "";
        const headerAction = action
          ? original
            ? '<button slot="action" type="button">제목 행동</button>'
            : '{#snippet action()}<button type="button">제목 행동</button>{/snippet}'
          : "";
        const itemAction = original
          ? '<button slot="action" type="button">행 행동</button>'
          : '{#snippet action()}<button type="button">행 행동</button>{/snippet}';
        await writeFile(
          fixture,
          `<script>import List from "${path}ContainedList.svelte";import Item from "${path}ContainedListItem.svelte";</script>
          <List {...${JSON.stringify({ ...listProps, id: "server-list" })}}>${label}${headerAction}
            <Item>읽기</Item><Item interactive disabled>비활성</Item><Item interactive>실행${itemAction}</Item>
            <Item href="#target" target="_blank">링크</Item><Item href="#custom" target="_blank" rel="custom">재정의</Item>
          </List>`,
        );
        const { default: Fixture } = await server.ssrLoadModule(fixture);
        results.push(semantic(render(Fixture).body));
      }
      assert.deepEqual(results[1], results[0], JSON.stringify(props));
    }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
