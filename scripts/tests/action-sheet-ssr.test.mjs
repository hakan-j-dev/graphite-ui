import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { createServer } from "vite";

function attributes(html, marker) {
  const tag = [...html.matchAll(/<([a-z][\w-]*)\b([^<>]*)>/g)].find(
    ([, , attrs]) => new RegExp(`\\s${marker}(?=[\\s=]|$)`).test(attrs),
  );
  assert.ok(tag, `${marker} 요소가 필요합니다.`);
  return {
    tag: tag[1],
    ...Object.fromEntries(
      [...tag[2].matchAll(/([^\s=]+)(?:="([^"]*)")?/g)].map(
        ([, key, value]) => [key, value ?? ""],
      ),
    ),
  };
}

test("ActionSheet 서버 렌더링의 표면, 접근성, 네이티브 속성 계약", async (t) => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "graphite-action-sheet-ssr-"));
  t.after(() => rm(temporary, { recursive: true, force: true }));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal: ["svelte", "@carbon/motion"] },
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  t.after(() => server.close());

  const directory = join(root, "src/lib/action-sheet");
  const { render } = await server.ssrLoadModule("svelte/server");
  const { default: ActionSheet } = await server.ssrLoadModule(
    join(directory, "ActionSheet.svelte"),
  );
  const fixturePath = join(temporary, "ActionSheetFixture.svelte");
  await writeFile(
    fixturePath,
    `
    <script>
      import ActionSheet from ${JSON.stringify(join(directory, "ActionSheet.svelte"))};
      import ActionSheetHeader from ${JSON.stringify(join(directory, "ActionSheetHeader.svelte"))};
      import ActionSheetItem from ${JSON.stringify(join(directory, "ActionSheetItem.svelte"))};
      let { withDescription = true, nativeSurface = false, explicitLabel, cancelText } = $props();
    </script>
    <ActionSheet open {nativeSurface} {cancelText} aria-label={explicitLabel} aria-describedby="hint"
      title="사용하지 않을 제목" description="사용하지 않을 설명" containerClass="custom-sheet">
      {#snippet header()}
        <ActionSheetHeader title="슬롯 제목" description={withDescription ? "슬롯 설명" : undefined}
          data-test-header titleClass="custom-title" descriptionClass="custom-description">
          <span>추가 내용</span>
        </ActionSheetHeader>
      {/snippet}
      <ActionSheetItem data-test-button name="delete" value="record" kind="danger">삭제</ActionSheetItem>
      <ActionSheetItem data-test-disabled disabled>비활성 버튼</ActionSheetItem>
      <ActionSheetItem data-test-link href="/details" target="_blank" download="report">다운로드</ActionSheetItem>
      <ActionSheetItem data-test-disabled-link href="/blocked" tabindex={0} disabled>비활성 링크</ActionSheetItem>
    </ActionSheet>
    <ActionSheet open title="다른 시트" hideCancelButton />
  `,
  );
  const { default: Fixture } = await server.ssrLoadModule(fixturePath);

  await t.test("닫힌 SSR, 간편 헤더와 기본 취소 행", () => {
    const closed = render(ActionSheet).body;
    assert.ok("hidden" in attributes(closed, "data-action-sheet-root"));
    assert.doesNotMatch(
      closed,
      /data-action-sheet-surface|data-action-sheet-cancel/,
    );

    const html = render(ActionSheet, {
      props: {
        open: true,
        id: "sheet",
        title: "간편 제목",
        description: "간편 설명",
        "data-consumer": "root",
        class: "custom-root",
      },
    }).body;
    const root = attributes(html, "data-action-sheet-root");
    assert.equal(root.id, "sheet");
    assert.equal(root["data-consumer"], "root");
    assert.match(root.class, /\bcustom-root\b/);

    const surface = attributes(html, "data-action-sheet-surface");
    assert.equal(surface.tag, "div");
    assert.equal(surface.role, "dialog");
    assert.equal(surface["aria-modal"], "true");
    assert.equal(surface["aria-labelledby"], "sheet-title");
    assert.equal(surface["aria-describedby"], "sheet-description");
    assert.match(html, /<h2 id="sheet-title"[^>]*>간편 제목<\/h2>/);
    assert.match(html, /<p id="sheet-description"[^>]*>간편 설명<\/p>/);
    assert.equal(attributes(html, "data-action-sheet-cancel").type, "button");
    assert.match(html, />Cancel<\/button>/);

    const bare = render(ActionSheet, {
      props: { open: true, "aria-label": "행동", hideCancelButton: true },
    }).body;
    assert.doesNotMatch(
      bare,
      /data-action-sheet-header|data-action-sheet-cancel|aria-describedby|aria-labelledby/,
    );
    assert.equal(
      attributes(bare, "data-action-sheet-surface")["aria-label"],
      "행동",
    );
  });

  await t.test("슬롯 헤더의 ID 연결, 이름 우선순위와 네이티브 표면", () => {
    const html = render(Fixture).body;
    const surface = attributes(html, "data-action-sheet-surface");
    const titles = [...html.matchAll(/<h2 id="([^"]+)"[^>]*>/g)].map(
      ([, id]) => id,
    );
    assert.equal(new Set(titles).size, 2);
    assert.equal(surface["aria-labelledby"], titles[0]);
    assert.equal(
      surface["aria-describedby"],
      `${titles[0].replace(/-title$/, "-description")} hint`,
    );
    assert.match(surface.class, /\bcustom-sheet\b/);
    assert.doesNotMatch(html, /사용하지 않을/);
    assert.match(html, /custom-title[^>]*>슬롯 제목/);
    assert.match(html, /custom-description[^>]*>슬롯 설명/);
    assert.match(html, /추가 내용/);
    assert.ok(attributes(html, "data-test-header"));

    const native = render(Fixture, {
      props: {
        nativeSurface: true,
        explicitLabel: "명시 이름",
        withDescription: false,
        cancelText: "",
      },
    }).body;
    const dialog = attributes(native, "data-action-sheet-surface");
    assert.equal(dialog.tag, "dialog");
    assert.ok(!("open" in dialog));
    assert.equal(dialog["aria-label"], "명시 이름");
    assert.ok(!("aria-labelledby" in dialog));
    assert.equal(dialog["aria-describedby"], "hint");
    assert.doesNotMatch(native, /data-action-sheet-cancel|custom-description/);
  });

  await t.test("액션 행의 버튼과 링크, 비활성 속성", () => {
    const html = render(Fixture).body;
    const button = attributes(html, "data-test-button");
    assert.equal(button.tag, "button");
    assert.equal(button.type, "button");
    assert.equal(button.name, "delete");
    assert.equal(button.value, "record");
    assert.match(button.class, /\btext-button-danger-secondary\b/);
    assert.ok("disabled" in attributes(html, "data-test-disabled"));

    const link = attributes(html, "data-test-link");
    assert.equal(link.tag, "a");
    assert.equal(link.href, "/details");
    assert.equal(link.download, "report");
    assert.equal(link.rel, "noopener noreferrer");

    const disabledLink = attributes(html, "data-test-disabled-link");
    assert.equal(disabledLink.tag, "a");
    assert.equal(disabledLink.role, "link");
    assert.equal(disabledLink["aria-disabled"], "true");
    assert.ok(!("href" in disabledLink));
    assert.ok(!("tabindex" in disabledLink));
  });
});
