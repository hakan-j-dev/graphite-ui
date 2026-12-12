import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 역할·닫기 이름·제목 구조와 네이티브 속성을 고정 Svelte 원본과 직접 대조한다.
test("Notification의 서버 의미 구조와 공개 상태는 원본과 일치한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-notification-ssr-"));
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
    const attrs = (tag) =>
      Object.fromEntries(
        [...tag.matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g)]
          .filter(
            ([, name]) =>
              !["class", "style"].includes(name) && !name.startsWith("data-"),
          )
          .map(([, name, value]) => [name.toLowerCase(), value ?? ""]),
      );
    const semantic = (body) => ({
      root: body.match(/<div\b[^>]*>/)?.[0]
        ? attrs(body.match(/<div\b[^>]*>/)[0])
        : undefined,
      buttons: [...body.matchAll(/<button\b[^>]*>/g)].map((m) => attrs(m[0])),
      heading: body.match(/<(h3|p)\b[^>]*>/)?.[1],
      texts: body
        .replace(/<!--[^]*?-->/g, "")
        .replace(/<[^>]*>/g, "")
        .replace(/\s+/g, " ")
        .trim(),
    });
    for (const name of ["InlineNotification", "ToastNotification"]) {
      const { default: Original } = await server.ssrLoadModule(
        `/references/carbon-reference/node_modules/carbon-components-svelte/src/Notification/${name}.svelte`,
      );
      const { default: Ported } = await server.ssrLoadModule(
        `/src/lib/notification/${name}.svelte`,
      );
      for (const kind of [
        "error",
        "info",
        "info-square",
        "success",
        "warning",
        "warning-alt",
      ])
        for (const lowContrast of [false, true])
          for (const hideCloseButton of [false, true])
            for (const open of [false, true]) {
              const props = {
                kind,
                lowContrast,
                hideCloseButton,
                open,
                title: "제목",
                subtitle: "설명",
                ...(name === "ToastNotification" ? { caption: "캡션" } : {}),
                id: "server-notification",
                "aria-label": "알림 이름",
              };
              assert.deepEqual(
                semantic(render(Ported, { props }).body),
                semantic(render(Original, { props }).body),
                JSON.stringify({ name, ...props }),
              );
            }
      for (const props of [
        {},
        {
          role: "status",
          closeButtonDescription: "닫기",
          ...(name === "ToastNotification" ? { fullWidth: true } : {}),
        },
        {
          role: "log",
          timeout: 1000,
          pauseOnHover: true,
          hideCloseButton: true,
        },
      ])
        assert.deepEqual(
          semantic(render(Ported, { props }).body),
          semantic(render(Original, { props }).body),
          JSON.stringify({ name, ...props }),
        );
    }
    for (const name of [
      "NotificationIcon",
      "NotificationButton",
      "NotificationActionButton",
    ]) {
      const { default: Original } = await server.ssrLoadModule(
        `/references/carbon-reference/node_modules/carbon-components-svelte/src/Notification/${name}.svelte`,
      );
      const { default: Ported } = await server.ssrLoadModule(
        `/src/lib/notification/${name}.svelte`,
      );
      const cases =
        name === "NotificationIcon"
          ? [
              {},
              ...[
                "error",
                "info",
                "info-square",
                "success",
                "warning",
                "warning-alt",
              ].map((kind) => ({ kind, notificationType: "inline" })),
            ]
          : name === "NotificationButton"
            ? [
                { icon: null },
                {},
                {
                  notificationType: "inline",
                  iconDescription: "닫기 이름",
                  title: "아이콘 제목",
                  disabled: true,
                  id: "close-id",
                },
                { "aria-label": "외부 이름", name: "close", value: "yes" },
              ]
            : [
                {},
                {
                  kind: "primary",
                  size: "field",
                  disabled: true,
                  name: "action",
                  value: "confirm",
                },
              ];
      for (const props of cases) {
        const collect = (body) =>
          [...body.matchAll(/<(button|svg)\b[^>]*>/g)].map((m) => ({
            tag: m[1],
            attrs: attrs(m[0]),
          }));
        const expected = collect(render(Original, { props }).body);
        // IBM v11에서는 이 세 아이콘에 32px 축소본과 다른 20px 전용 도형이 있다.
        if (
          name === "NotificationIcon" &&
          ["error", "success", "warning"].includes(props.kind ?? "error")
        ) {
          const icon = expected.find((n) => n.tag === "svg");
          assert.equal(icon.attrs.viewbox, "0 0 32 32");
          assert.equal(icon.attrs.width, "20");
          icon.attrs.viewbox = "0 0 20 20";
        }
        assert.deepEqual(
          collect(render(Ported, { props }).body),
          expected,
          JSON.stringify({ name, ...props }),
        );
      }
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
