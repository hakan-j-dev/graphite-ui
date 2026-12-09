import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

function semantics(html) {
  return [...html.matchAll(/<(ul|li|div|span)\b([^>]*)>/g)].map(
    ([, tag, attrs]) => ({
      tag,
      attrs: [
        ...attrs
          .replace(/(?:class|style)="[^"]*"/g, "")
          .matchAll(/\b(role|aria-[\w-]+|tabindex)(?:="([^"]*)")?(?=\s|$)/g),
      ]
        .map(([, name, value]) => [name, value])
        .sort(),
    }),
  );
}
test("ContextMenu의 메뉴·그룹·선택·하위 항목 의미 구조는 고정 원본과 일치한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-context-menu-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte", "@carbon/motion"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    for (const open of [false, true])
      for (const mode of [
        "plain",
        "selected",
        "disabled",
        "group",
        "radio",
        "nested",
      ]) {
        const snapshots = [];
        for (const original of [true, false]) {
          const path = original
            ? `${root}references/carbon-reference/node_modules/carbon-components-svelte/src/ContextMenu/`
            : `${root}src/lib/menu/`;
          const imports = [
            "ContextMenu",
            "ContextMenuOption",
            "ContextMenuGroup",
            "ContextMenuRadioGroup",
            "ContextMenuDivider",
          ]
            .map((name) => `import ${name} from "${path}${name}.svelte";`)
            .join("");
          let content =
            '<ContextMenuOption labelText="항목" shortcutText="Ctrl+A" ' +
            (mode === "selected"
              ? " selected"
              : mode === "disabled"
                ? " disabled"
                : "") +
            ">  </ContextMenuOption>";
          // 빈 기본 슬롯은 하위 메뉴를 뜻하므로 일반 항목은 자체 닫힘 태그를 쓴다.
          content = content.replace(">  </ContextMenuOption>", " />");
          if (mode === "group")
            content =
              '<ContextMenuGroup selectedIds={["a"]} labelText="표시"><ContextMenuOption id="a" labelText="표시 A"/><ContextMenuOption id="b" labelText="표시 B"/></ContextMenuGroup>';
          if (mode === "radio")
            content =
              '<ContextMenuRadioGroup selectedId="a" labelText="정렬"><ContextMenuOption id="a" labelText="정렬 A"/><ContextMenuOption id="b" labelText="정렬 B"/></ContextMenuRadioGroup>';
          if (mode === "nested")
            content =
              '<ContextMenuOption labelText="하위"><ContextMenuOption labelText="하위 항목"/></ContextMenuOption>';
          const fixture = join(temporary, `${mode}-${open}-${original}.svelte`);
          await writeFile(
            fixture,
            `<script>${imports}</script><ContextMenu open={${open}} x={80} y={120} labelText="작업">${content}<ContextMenuDivider/><ContextMenuOption kind="danger" labelText="삭제"/></ContextMenu>`,
          );
          const { default: Fixture } = await server.ssrLoadModule(fixture);
          snapshots.push(semantics(render(Fixture).body));
        }
        assert.deepEqual(snapshots[1], snapshots[0], `${mode}/${open}`);
      }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
