import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 공개 헤더 행동과 패널 부품의 네이티브 의미 구조를 고정 Svelte 원본과 대조한다.
function semantic(html) {
  html = html
    .replace(/(?:class|style)="[^"]*"/g, "")
    .replace(/<svg\b[^]*?<\/svg>/g, "")
    .replace(/<span\b[^>]*aria-hidden="true"[^>]*>\s*<\/span>/g, "");
  const contentText = (value) =>
    value
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  return {
    // 공용 Button의 같은 이름을 가진 명시적 aria-label과 숨김 설명은 같은 접근 이름으로 대조한다.
    names: [...html.matchAll(/<(a|button)\b([^>]*)>([^]*?)<\/\1>/g)].map(
      ([, tag, attrs, content]) => ({
        tag,
        name:
          attrs.match(/(?:^|\s)aria-label="([^"]*)"/)?.[1] ??
          contentText(content),
      }),
    ),
    elements: [
      ...html.matchAll(/<(a|button|div|li|ul|hr|span)\b([^>]*)>/g),
    ].map(([, tag, attrs]) => ({
      tag,
      attrs: [
        ...attrs.matchAll(
          /(?:^|\s)(id|href|role|disabled|type|target|rel|title|aria-current|aria-pressed|aria-disabled|tabindex)(?:="([^"]*)")?(?=\s|\/|$)/g,
        ),
      ]
        .map(([, key, value]) => [
          key,
          key === "disabled" ? true : (value ?? true),
        ])
        .sort(),
    })),
    text: html
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  };
}
test("헤더 행동·패널 링크·그룹·구분자의 서버 계약은 고정 원본과 같다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-header-actions-"));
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
  let count = 0;
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    for (const [name, cases] of Object.entries({
      HeaderAction: [
        {},
        { id: "action", isOpen: true },
        { id: "action", text: "전체 도구" },
        { id: "action", iconDescription: "전체 도구" },
        { id: "action", text: "문자", iconDescription: "설명", isOpen: true },
        {
          id: "action",
          disabled: true,
          "aria-expanded": "false",
          type: "submit",
        },
      ],
      HeaderActionLink: [
        {},
        { href: "#target", linkIsActive: true },
        { href: "https://example.com", target: "_blank" },
        { href: "#custom", target: "_blank", rel: "custom" },
      ],
      HeaderPanelLink: [
        {},
        { href: "#target", isSelected: true },
        { href: "https://example.com", target: "_blank" },
        { href: "#custom", target: "_blank", rel: "custom" },
        { href: "#custom", "aria-current": "step", isSelected: true },
      ],
      HeaderGlobalAction: [
        {},
        { isActive: true },
        { disabled: true },
        { kind: "ghost", size: "sm" },
        { href: "#target", target: "_blank" },
        { iconDescription: "설명" },
        { skeleton: true },
      ],
      HeaderPanelDivider: [{}, { content: true }],
      HeaderPanelLinks: [{ content: true }],
      HeaderUtilities: [{}, { content: true }],
      SkipToContent: [
        {},
        { href: "#alternate", tabindex: -1 },
        { href: "mailto:example@example.com", tabindex: "0", content: true },
        {
          href: "#native",
          "aria-label": "native",
          title: "전달",
          content: true,
        },
      ],
    }))
      for (const props of cases) {
        const results = [];
        for (const original of [true, false]) {
          const path = original
            ? root +
              "references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/"
            : root + "src/lib/ui-shell/";
          const file = join(
            temporary,
            "case-" + count + "-" + original + ".svelte",
          );
          const { content, ...attributes } = props;
          if (name === "HeaderAction") attributes.id ??= "action";
          const child =
            name === "HeaderPanelDivider"
              ? content
                ? "영역 제목"
                : ""
              : name === "HeaderPanelLinks"
                ? "<li>그룹 내용</li>"
                : name === "HeaderPanelLink"
                  ? "패널 링크"
                  : name === "HeaderUtilities" && content
                    ? "<span>도구 내용</span>"
                    : name === "SkipToContent" && content
                      ? "본문 링크"
                      : "";
          const icon =
            name === "HeaderActionLink" || name === "HeaderGlobalAction"
              ? " icon={Information}"
              : "";
          await writeFile(
            file,
            '<script>import Item from "' +
              path +
              name +
              '.svelte";import Information from "' +
              fileURLToPath(
                import.meta
                  .resolve("carbon-icons-svelte/lib/Information.svelte"),
              ) +
              '";</script><Item {...' +
              JSON.stringify(attributes) +
              "}" +
              icon +
              ">" +
              child +
              "</Item>",
          );
          const { default: Fixture } = await server.ssrLoadModule(file);
          const html = render(Fixture).body;
          const actual = semantic(html);
          if (
            name === "HeaderGlobalAction" &&
            "iconDescription" in props &&
            !original
          ) {
            // v11 HeaderGlobalAction은 설명이 있는 IconButton이다. 기존 Svelte와 같은 버튼·읽기 이름을 유지하고, 독립 툴팁은 새 구조까지 확인한다.
            const tooltipId = html.match(/aria-labelledby="([^"]+)"/)?.[1];
            assert.ok(tooltipId);
            assert.ok(
              actual.elements.some(
                ({ tag, attrs }) =>
                  tag === "span" &&
                  attrs.some(([k, v]) => k === "role" && v === "tooltip") &&
                  attrs.some(([k, v]) => k === "id" && v === tooltipId),
              ),
            );
            assert.deepEqual(
              actual.elements.map((el) => el.tag),
              ["span", "span", "button", "span"],
            );
            assert.deepEqual(actual.elements[0].attrs, [
              ["role", "presentation"],
            ]);
            assert.deepEqual(actual.elements[1].attrs, []);
            assert.deepEqual(actual.elements[2], results[0].elements[0]);
            assert.deepEqual(actual.names, results[0].names);
            assert.equal(actual.text, results[0].text);
          }
          results.push(actual);
        }
        if (name !== "HeaderGlobalAction" || !("iconDescription" in props))
          assert.deepEqual(
            results[1],
            results[0],
            name + " " + JSON.stringify(props),
          );
        count++;
      }
    assert.equal(count, 31);
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
