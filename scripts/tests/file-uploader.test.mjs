import assert from "node:assert/strict";
import { File } from "node:buffer";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { filterIncomingFiles as originalFilter } from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/utils/filter-incoming-files.js";
import { formatFileSize as originalFormat } from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/utils/format-file-size.js";

// 브라우저 전용 DataTransfer 없이도 파일 목록과 모든 상태를 서버 HTML로 출력한다.
test("FileUploader는 고정 원본의 검증·단위를 보존하고 여섯 공개 부품을 서버 렌더링한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-file-uploader-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(root, "src/lib") } },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { filterIncomingFiles, formatFileSize } = await server.ssrLoadModule(
      "/src/lib/file-uploader/file-uploader.ts",
    );
    const first = new File(["abcd"], "a.txt", { lastModified: 1 });
    const equal = new File(["abcd"], "a.txt", { lastModified: 1 });
    const larger = new File(["abcde"], "a.txt", { lastModified: 1 });
    const renamed = new File(["abcd"], "b.txt", { lastModified: 1 });
    for (const [incoming, options] of [
      [[first, equal, larger, renamed], {}],
      [[first, equal, larger, renamed], { maxFileSize: 4 }],
      [[equal, renamed], { existingFiles: [first], preventDuplicate: true }],
      [
        [first, equal],
        {
          existingFiles: [first],
          preventDuplicate: true,
          carryRefs: new Set([first]),
        },
      ],
      [[first, equal], { preventDuplicate: true }],
      [
        [first, larger],
        { maxFileSize: 3, preventDuplicate: true, existingFiles: [first] },
      ],
    ])
      assert.deepEqual(
        filterIncomingFiles(incoming, options),
        originalFilter(incoming, options),
      );
    assert.equal(
      filterIncomingFiles([first, equal], { preventDuplicate: true }).accepted
        .length,
      2,
      "고정판 중복 판정은 기존 목록을 기준으로 한다",
    );
    for (const value of [
      -1,
      NaN,
      Infinity,
      0,
      0.14,
      999.96,
      1000,
      1024,
      1024 ** 2,
      1000 ** 5,
    ])
      for (const options of [
        {},
        { units: "binary" },
        { locale: "de-DE" },
        { units: "binary", locale: "ko-KR" },
      ])
        assert.equal(
          formatFileSize(value, options),
          originalFormat(value, options),
        );
    const load = async (name) =>
      (await server.ssrLoadModule(`/src/lib/file-uploader/${name}.svelte`))
        .default;
    const Uploader = await load("FileUploader");
    const full = render(Uploader, {
      props: {
        files: [first, equal],
        multiple: true,
        accept: [".txt"],
        name: "attachments",
        status: "edit",
        labelTitle: "문서",
        labelDescription: "설명",
        buttonLabel: "선택",
        fileSize: true,
      },
    }).body;
    assert.equal(
      [...full.matchAll(/cf-file-selected\s/g)].length,
      2,
      "동일 메타데이터의 서로 다른 파일 행 유지",
    );
    assert.match(full, /name="attachments"/);
    assert.match(full, /accept=".txt"/);
    assert.match(full, /4 B/);
    assert.doesNotMatch(full, /files="/);
    const Filename = await load("Filename");
    for (const [status, label] of [
      ["uploading", "uploading"],
      ["edit", "Remove file"],
      ["complete", "Upload complete"],
    ])
      assert.match(
        render(Filename, { props: { status, iconDescription: "  " } }).body,
        new RegExp(label),
      );
    const item = render(await load("FileUploaderItem"), {
      props: {
        status: "edit",
        invalid: true,
        name: "error.txt",
        errorSubject: "오류",
        errorBody: "설명",
        fileSize: 1024,
        size: "small",
      },
    }).body;
    assert.match(item, /aria-label="Remove file error.txt"/);
    assert.match(item, /오류/);
    assert.match(item, /1 kB/);
    assert.match(item, /min-block-size-sm/);
    const OriginalItem = (
      await server.ssrLoadModule(
        "/references/carbon-reference/node_modules/carbon-components-svelte/src/FileUploader/FileUploaderItem.svelte",
      )
    ).default;
    const CurrentItem = await load("FileUploaderItem");
    const paragraphs = (html) =>
      [...html.matchAll(/<p\b[^>]*>([^]*?)<\/p>/g)].map(([, text]) =>
        text.replace(/<!--[^]*?-->/g, "").trim(),
      );
    for (const status of ["uploading", "complete", "edit"])
      for (const size of ["default", "field", "small"])
        for (const invalid of [false, true]) {
          const props = {
            id: "server-file",
            name: "서버에서는 측정하지 않고 그대로 표시하는 아주 긴 파일명.csv",
            fileSize: 1234,
            status,
            size,
            invalid,
            errorSubject: "파일 오류",
            errorBody: "확인해 주세요.",
          };
          const before = render(OriginalItem, { props }).body,
            after = render(CurrentItem, { props }).body;
          assert.deepEqual(
            paragraphs(after),
            paragraphs(before),
            "상태·크기·오류 18개 서버 파일명·크기·오류 표시 보존",
          );
          assert.doesNotMatch(
            after,
            /cf-file-filename-button|role="tooltip"/,
            "넘침 측정 전 서버는 기존 p를 사용",
          );
        }
    const uploadButton = render(await load("FileUploaderButton"), {
      props: {
        labelText: "파일",
        disabled: true,
        name: "document",
        accept: ".txt",
        files: [first],
      },
    }).body;
    assert.match(uploadButton, /<button\b[^>]*type="button"/);
    assert.match(uploadButton, /<input\b[^>]*type="file"/);
    assert.match(uploadButton, /name="document"/);
    const drop = render(await load("FileUploaderDropContainer"), {
      props: {
        disabled: true,
        labelText: "끌기",
        name: "drop",
        accept: ".txt",
        files: [first],
      },
    }).body;
    assert.match(drop, /aria-disabled="true"/);
    assert.match(drop, /tabindex="-1"/);
    assert.match(drop, /name="drop"/);
    assert.match(drop, /<input\b[^>]*\bmultiple\b/);
    const skeleton = render(await load("FileUploaderSkeleton"), {
      props: { hideLabelTitle: true, hideLabelDescription: true },
    }).body;
    assert.doesNotMatch(skeleton, /<p\b/);
    assert.match(skeleton, /cf-file-button-skeleton/);
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
