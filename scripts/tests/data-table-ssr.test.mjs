import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 데이터 가공과 네이티브 선택의 최초 서버 결과를 설치 원본과 직접 대조한다.
test("DataTable의 정렬·쪽·중첩 셀·선택 서버 계약은 고정 원본과 같다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-data-table-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(root, "src/lib") } },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: {
      noExternal: [
        "svelte",
        "carbon-icons-svelte",
        "carbon-components-svelte",
        "@carbon/motion",
      ],
    },
  });
  const plain = (html) =>
    html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const bodyRows = (html) =>
    [
      ...(html.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/)?.[1] ?? "").matchAll(
        /<tr\b(?:[^>"']|"[^"]*"|'[^']*')*>([\s\S]*?)<\/tr>/g,
      ),
    ].map((match) =>
      plain(
        match[1].replace(
          /<td\b((?:[^>"']|"[^"]*"|'[^']*')*)>[\s\S]*?<\/td>/g,
          (cell, attrs) =>
            /data-row-selection|bx--table-column-checkbox/.test(attrs)
              ? ""
              : cell,
        ),
      ),
    );
  const selected = (html) =>
    [...html.matchAll(/<input\b[^>]*>/g)].map(([tag]) => ({
      type: tag.match(/type="([^"]*)"/)?.[1],
      value: tag.match(/value="([^"]*)"/)?.[1],
      checked: /\schecked(?:\s|=|>)/.test(tag),
      disabled: /\sdisabled(?:\s|=|>)/.test(tag),
    }));
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: Port } = await server.ssrLoadModule(
      "/src/lib/data-table/DataTable.svelte",
    );
    const { default: Source } = await server.ssrLoadModule(
      "/references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/DataTable.svelte",
    );
    const { compareValues: ownCompare, resolvePath: ownPath } =
      await server.ssrLoadModule("/src/lib/data-table/data-table.ts");
    const { compareValues: sourceCompare, resolvePath: sourcePath } =
      await server.ssrLoadModule(
        "/references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/data-table-utils.js",
      );
    await writeFile(
      join(cacheDir, "Probe.svelte"),
      `<script>import {getContext} from "svelte"; const ctx=getContext("carbon:DataTable"); const size=ctx.tableSize; const selected=ctx.batchSelectedIds; const rows=ctx.tableRows;</script><p data-probe>{JSON.stringify({size:$size,selected:$selected,rows:$rows.map(row=>row.id)})}</p>`,
    );
    const fixture = (source) =>
      `<script>import DataTable from ${JSON.stringify(join(root, source))}; import Probe from "./Probe.svelte"; let {props}=$props();</script><DataTable {...props}><Probe/></DataTable>`;
    await writeFile(
      join(cacheDir, "Own.svelte"),
      fixture("src/lib/data-table/DataTable.svelte"),
    );
    await writeFile(
      join(cacheDir, "Original.svelte"),
      fixture(
        "references/carbon-reference/node_modules/carbon-components-svelte/src/DataTable/DataTable.svelte",
      ),
    );
    const { default: OwnContext } = await server.ssrLoadModule(
      join(cacheDir, "Own.svelte"),
    );
    const { default: OriginalContext } = await server.ssrLoadModule(
      join(cacheDir, "Original.svelte"),
    );
    const rows = [
      { id: "a", name: "항목 10", contact: { company: "A" }, count: 10 },
      { id: "b", name: "항목 2", contact: { company: "B" }, count: 2 },
      { id: "c", name: "항목 3", contact: { company: "C" }, count: 3 },
    ];
    const headers = [
      { key: "name", value: "이름" },
      { key: "contact.company", value: "회사" },
      { key: "count", value: "수량" },
    ];
    const boolRows = [
      { id: true, name: "참", contact: { company: "T" }, count: 1 },
      { id: false, name: "거짓", contact: { company: "F" }, count: 0 },
    ];
    const objectId = { value: "object" };
    const cases = [
      {},
      { rows: boolRows, batchSelection: true, selectedRowIds: [false] },
      { rows: boolRows, radio: true, selectedRowIds: [true] },
      {
        rows: [
          { id: objectId, name: "객체", contact: { company: "O" }, count: 1 },
        ],
        batchSelection: true,
        selectedRowIds: [objectId],
      },
      { sortable: true, sortKey: "count", sortDirection: "ascending" },
      { sortable: true, sortKey: "name", sortDirection: "descending" },
      { page: 2, pageSize: 2 },
      { rows: [] },
      { rows: [], batchSelection: true },
      { batchSelection: true, nonSelectableRowIds: ["a", "b", "c"] },
      {
        headers: headers.map((header) => ({
          ...header,
          columnHidden: header.key === "contact.company",
        })),
      },
      {
        headers: headers.map((header) =>
          header.key === "count"
            ? { ...header, display: (value) => `${value}개` }
            : header,
        ),
      },
      { batchSelection: true, selectedRowIds: ["b"] },
      {
        batchSelection: true,
        selectedRowIds: ["a", "b"],
        nonSelectableRowIds: ["b"],
      },
      { radio: true, selectedRowIds: ["a"] },
      { expandable: true, expandedRowIds: ["a"] },
      { batchExpansion: true, expandedRowIds: ["a", "b"] },
    ];
    for (const options of cases) {
      const props = {
        headers,
        rows,
        title: "제목",
        description: "설명",
        ...options,
      };
      const own = render(Port, { props }).body,
        source = render(Source, { props }).body;
      assert.deepEqual(
        bodyRows(own),
        bodyRows(source),
        `본문 ${JSON.stringify(options)}`,
      );
      assert.deepEqual(
        selected(own),
        selected(source),
        `선택 ${JSON.stringify(options)}`,
      );
      if (options.selectedRowIds) {
        assert.deepEqual(
          selected(own)
            .filter((input) => input.checked && input.value !== "all")
            .map((input) => input.value),
          options.selectedRowIds
            .filter((id) => !options.nonSelectableRowIds?.includes(id))
            .map(String),
          "실제 선택 ID를 checked 속성에서 읽는다",
        );
      }
      assert.match(own, /aria-labelledby="[^"]+-title"/);
      assert.match(own, /aria-describedby="[^"]+-description"/);
    }
    for (const size of [undefined, "short", "medium"]) {
      const props = { size, rows, headers, selectedRowIds: ["b"] };
      const probe = (html) =>
        html.match(/<p data-probe(?:="")?>(.*?)<\/p>/)?.[1];
      const ownProbe = probe(render(OwnContext, { props: { props } }).body);
      const sourceProbe = probe(
        render(OriginalContext, { props: { props } }).body,
      );
      assert.ok(ownProbe, "이식판 문맥 출력");
      assert.ok(sourceProbe, "원본 문맥 출력");
      assert.deepEqual(
        JSON.parse(ownProbe),
        {
          size: size ?? "md",
          selected: ["b"],
          rows: rows.map((row) => row.id),
        },
        `초기 문맥 ${size}`,
      );
    }
    for (const a of [
      undefined,
      null,
      0,
      2,
      10,
      "항목 2",
      "항목 10",
      "",
      "A",
      "a",
    ])
      for (const b of [
        undefined,
        null,
        0,
        2,
        10,
        "항목 2",
        "항목 10",
        "",
        "A",
        "a",
      ])
        for (const direction of [true, false])
          assert.equal(
            Math.sign(ownCompare(a, b, direction)),
            Math.sign(sourceCompare(a, b, direction)),
            `${a}/${b}/${direction}`,
          );
    for (const key of [
      "contact.company",
      "contact['company']",
      'contact["company"]',
      "missing.path",
      "id",
    ])
      assert.equal(ownPath(rows[0], key), sourcePath(rows[0], key), key);
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
