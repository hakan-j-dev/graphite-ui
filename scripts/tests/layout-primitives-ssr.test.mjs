import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

test("PageHeader 의존 부품은 고정 Svelte의 속성·문장 구조·슬롯 계약을 유지한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(path.join(tmpdir(), "careflow-layout-ssr-"));
  const warnings = [];
  const server = await createServer({
    root,
    configFile: false,
    publicDir: false,
    cacheDir,
    plugins: [
      svelte({
        configFile: false,
        preprocess: vitePreprocess(),
        onwarn(warning) {
          warnings.push(warning);
        },
      }),
    ],
    resolve: { alias: { "#lib": path.join(root, "src/lib") } },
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
    const { default: Box } = await server.ssrLoadModule(
      "/src/lib/layout/Box.svelte",
    );
    const { default: Original } = await server.ssrLoadModule(
      path.join(
        root,
        "references/carbon-reference/node_modules/carbon-components-svelte/src/Box/Box.svelte",
      ),
    );
    const attributes = (html) => {
      const match = html.match(/<([a-z][^\s>]*)\s*([^>]*?)>/);
      const entries = [...match[2].matchAll(/([^\s=]+)(?:="([^"]*)")?/g)]
        .filter((item) => item[1] !== "class")
        .map(([, key, value]) => [key, value ?? true]);
      return { tag: match[1], attributes: Object.fromEntries(entries) };
    };
    const cases = [
      {},
      {
        id: "box",
        "data-custom": "kept",
        role: "region",
        "aria-label": "Box",
        tabindex: 0,
      },
      { tag: "article", width: 320, maxWidth: "40ch", minWidth: 0 },
      { height: "viewport", minHeight: "viewport", maxHeight: 13 },
      {
        height: 0,
        minHeight: "3rem",
        maxHeight: "40vh",
        gap: "calc(1rem + 1px)",
      },
      {
        display: "grid",
        columns: 3,
        top: 3,
        bottom: 0,
        left: "2rem",
        right: 14,
      },
      {
        display: "flex",
        columns: "1fr 2fr",
        padding: "4rem",
        paddingX: 3,
        paddingTop: "1px",
      },
      {
        padding: 5,
        paddingX: 3,
        paddingLeft: 2,
        margin: "auto",
        marginY: "1rem",
        marginLeft: 0,
      },
      ...["all", "top", "right", "bottom", "left"].map((borderSide) => ({
        border: "subtle",
        borderSide,
        borderWidth: 2,
      })),
      {
        style:
          "width:19px;height:20px;padding:2px;margin-left:30px;gap:6px;grid-template-columns:1fr 2fr;--custom-box:4;opacity:.7",
      },
      {
        width: "30ch",
        border: "strong",
        borderWidth: "3px",
        style:
          "width:70px;min-width:3px;border-width:8px;padding:3px;opacity:.7",
      },
      ...Array.from({ length: 13 }, (_, index) => ({
        padding: index + 1,
        height: index + 1,
        top: index + 1,
        gap: index + 1,
      })),
    ];
    for (const props of cases) {
      const actual = attributes(render(Box, { props }).body);
      const expected = attributes(render(Original, { props }).body);
      assert.deepEqual(actual, expected, JSON.stringify(props));
    }
    const textCases = [
      {},
      {
        tag: "span",
        type: "inherit",
        color: "error",
        weight: "semibold",
        italic: true,
      },
      {
        tag: "div",
        type: "productive-heading-05",
        family: "serif",
        maxWidth: 320,
      },
      {
        lines: 1,
        clamp: "front",
        maxWidth: "20ch",
        style: "--test:3;color:inherit;max-width:60px",
      },
      {
        lines: 3,
        fullWidth: true,
        wrap: "break-word",
        balance: true,
        pretty: true,
      },
      { id: "text", role: "status", "data-custom": "kept", tabindex: 0 },
    ];
    const { default: Text } = await server.ssrLoadModule(
      "/src/lib/layout/Text.svelte",
    );
    const { default: SourceText } = await server.ssrLoadModule(
      path.join(
        root,
        "references/carbon-reference/node_modules/carbon-components-svelte/src/Text/Text.svelte",
      ),
    );
    for (const props of textCases) {
      const normalize = (html) =>
        attributes(
          html
            .replace(/--ccs-truncate-lines:[^;"<]*;?/g, "")
            .replace(/ style=""/g, ""),
        );
      assert.deepEqual(
        normalize(render(Text, { props }).body),
        normalize(render(SourceText, { props }).body),
        JSON.stringify(props),
      );
    }
    const { default: Stack } = await server.ssrLoadModule(
      "/src/lib/layout/Stack.svelte",
    );
    const { default: SourceStack } = await server.ssrLoadModule(
      path.join(
        root,
        "references/carbon-reference/node_modules/carbon-components-svelte/src/Stack/Stack.svelte",
      ),
    );
    const stackCases = [
      {},
      {
        tag: "nav",
        gap: 0,
        orientation: "horizontal",
        id: "stack",
        "aria-label": "스택",
      },
      {
        gap: "calc(1rem + 1px)",
        style: "color:inherit;opacity:.7",
        inline: true,
        align: "center",
        justify: "space-between",
        wrap: "wrap-reverse",
      },
    ];
    for (const props of stackCases) {
      assert.deepEqual(
        attributes(render(Stack, { props }).body),
        attributes(render(SourceStack, { props }).body),
        JSON.stringify(props),
      );
    }
    const { default: Header } = await server.ssrLoadModule(
      "/src/lib/page-header/PageHeader.svelte",
    );
    const { default: SourceHeader } = await server.ssrLoadModule(
      path.join(
        root,
        "references/carbon-reference/node_modules/carbon-components-svelte/src/PageHeader/PageHeader.svelte",
      ),
    );
    const headerCases = [
      {},
      {
        title: "현장 주문",
        eyebrow: "업무",
        subtitle: "현재 확인",
        size: "sm",
        grid: true,
        sticky: true,
        stickyOffset: 3,
        id: "header",
        "aria-label": "제목",
      },
      {
        title: "제목",
        grid: "full-width",
        fill: "layer-01",
        sticky: true,
        stickyOffset: "3rem",
        hideDivider: true,
        style: "--ccs-page-header-padding-block:2rem;opacity:.7",
      },
    ];
    const normalizeTree = (html) =>
      html
        .replace(/<!--[^]*?-->/g, "")
        .replace(/ class="[^"]*"/g, "")
        .replace(/<([a-z][\w-]*)([^<>]*?)>/gi, (_, tag, raw) => {
          const attributes = [...raw.matchAll(/([^\s=]+)(?:="([^"]*)")?/g)]
            .map(([, name, value]) => [name, value])
            .sort((a, b) => a[0].localeCompare(b[0]));
          return `<${tag}${attributes.map(([name, value]) => (value === undefined ? ` ${name}` : ` ${name}="${value}"`)).join("")}>`;
        })
        .replace(/>\s+</g, "><")
        .trim();
    for (const props of headerCases) {
      assert.deepEqual(
        normalizeTree(render(Header, { props }).body),
        normalizeTree(render(SourceHeader, { props }).body),
        JSON.stringify(props),
      );
    }
    const { default: LayoutProbe } = await server.ssrLoadModule(
      "/scripts/component-reference/LayoutPrimitivesContractProbe.svelte",
    );
    const compositeCases = [
      ...["box", "text", "stack"].map((mode) => ({
        mode,
        controlProps: { nativePreset: true },
      })),
      { mode: "header" },
      {
        mode: "header",
        controlProps: {
          size: "sm",
          grid: true,
          sticky: true,
          stickyOffset: "3rem",
          fill: "layer-02",
        },
      },
      ...[1, 2, 3, 4, 5, 6].map((level) => ({
        mode: "section",
        controlProps: { level, tag: "main", id: "ignored-source" },
      })),
      { mode: "stack" },
      {
        mode: "stack",
        controlProps: {
          as: true,
          href: "/stack",
          gap: "2rem",
          style: "opacity:.7",
          id: "as-link",
          orientation: "horizontal",
        },
      },
      {
        mode: "text",
        controlProps: {
          tag: "aside",
          id: "text-id",
          lines: 1,
          clamp: "front",
          maxWidth: "20ch",
        },
      },
      {
        mode: "box",
        controlProps: {
          tag: "aside",
          display: "grid",
          columns: "auto 1fr",
          paddingX: 3,
          paddingTop: 2,
          "data-native": "kept",
        },
      },
    ];
    for (const props of compositeCases) {
      const normalize = (html) =>
        normalizeTree(
          html
            .replace(/--ccs-truncate-lines:[^;"<]*;?/g, "")
            .replace(/ style=""/g, ""),
        );
      assert.deepEqual(
        normalize(render(LayoutProbe, { props }).body),
        normalize(
          render(LayoutProbe, { props: { ...props, original: true } }).body,
        ),
        JSON.stringify(props),
      );
    }
    assert.deepEqual(warnings, []);
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
