import assert from "node:assert/strict";
import { readFile, mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import {
  paginationSemantic,
  paginationSSRCases,
  paginationNavSSRCases,
} from "../../references/carbon-reference/pagination-reference.mjs";
import { extractPaginationRules } from "../../references/carbon-reference/pagination-rules.mjs";

// 같은 실제 Svelte 렌더러에서 고정 원본의 공개 의미와 부모 바인딩을 대조한다.
test("Pagination 세 부품의 고정 Svelte 공개 계약과 슬롯을 서버에서 대조한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const dependencyRoot = process.env.CAREFLOW_REFERENCE_ROOT ?? root;
  const temporary = await mkdtemp(join(tmpdir(), "careflow-pagination-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(dependencyRoot, "src/lib") } },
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
    const cases = [
      ...paginationSSRCases.map((props) => ({
        component: "Pagination",
        props,
      })),
      ...paginationNavSSRCases.map((props) => ({
        component: "PaginationNav",
        props,
      })),
      ...["xs", "sm", "md", "lg"].map((size) => ({
        component: "PaginationSkeleton",
        props: { size },
      })),
    ];
    for (const [index, item] of cases.entries()) {
      const { customSlot, ...controlProps } = item.props;
      const actual = [];
      for (const original of [true, false]) {
        const sourcePath = original
          ? join(
              dependencyRoot,
              "references/carbon-reference/node_modules/carbon-components-svelte/src",
              item.component === "PaginationNav"
                ? "PaginationNav"
                : "Pagination",
              item.component + ".svelte",
            )
          : join(root, "src/lib/pagination", item.component + ".svelte");
        const fixture = join(
          temporary,
          "Fixture-" + index + "-" + original + ".svelte",
        );
        const script =
          "<script>import Control from " +
          JSON.stringify(sourcePath) +
          ";export let controlProps={};let page=controlProps.page??1;let pageSize=controlProps.pageSize??10;</script>";
        const binding =
          item.component === "Pagination"
            ? "bind:page bind:pageSize"
            : item.component === "PaginationNav"
              ? "bind:page"
              : "";
        const sourceSlot =
          '<svelte:fragment slot="pageSelect" let:currentPage let:totalPages let:currentPageSize let:selectLabelText><label for="custom-page">{selectLabelText}</label><input id="custom-page" type="number" value={currentPage} min="1" max={totalPages} data-page-size={currentPageSize}/></svelte:fragment>';
        const ownSlot =
          '{#snippet pageSelect({currentPage,totalPages,currentPageSize,selectLabelText})}<label for="custom-page">{selectLabelText}</label><input id="custom-page" type="number" value={currentPage} min="1" max={totalPages} data-page-size={currentPageSize}/>{/snippet}';
        const output =
          item.component === "PaginationSkeleton"
            ? ""
            : "<output data-pagination-binding>{page},{pageSize}</output>";
        await writeFile(
          fixture,
          script +
            "<Control {...controlProps} " +
            binding +
            ">" +
            (customSlot ? (original ? sourceSlot : ownSlot) : "") +
            "</Control>" +
            output,
        );
        const { default: Fixture } = await server.ssrLoadModule(fixture);
        const props = {
          ...controlProps,
          id: "server-pagination",
          title: "Pagination 원본",
          "data-native": "pagination",
        };
        const html = render(Fixture, { props: { controlProps: props } }).body;
        const widths = {
          "--cds-pagination-skeleton-label-inline-size": "70px",
          "--cds-pagination-skeleton-select-inline-size": "35px",
          "--cds-pagination-skeleton-range-inline-size": "105px",
        };
        actual.push(paginationSemantic(html, widths));
      }
      assert.deepEqual(
        actual[1],
        actual[0],
        item.component + " " + JSON.stringify(item.props),
      );
    }
    // 각 번역 함수도 기본 문구와 같은 선택·이름 위치에 연결되어야 한다.
    for (const original of [true, false]) {
      const path = original
        ? join(
            dependencyRoot,
            "references/carbon-reference/node_modules/carbon-components-svelte/src/Pagination/Pagination.svelte",
          )
        : join(root, "src/lib/pagination/Pagination.svelte");
      const { default: Component } = await server.ssrLoadModule(path);
      const result = paginationSemantic(
        render(Component, {
          props: {
            totalItems: 32,
            page: 2,
            itemRangeText: (min, max, total) =>
              min + "부터 " + max + " / " + total,
            pageRangeText: (_current, total) => "전체 " + total + "쪽",
            pageSelectLabelText: (total) => "전체 " + total + "쪽에서 선택",
            itemsPerPageText: "한 쪽 수량",
            forwardText: "다음 쪽",
            backwardText: "이전 쪽",
          },
        }).body,
      );
      assert(result.labels.includes("11부터 20 / 32"));
      assert(result.labels.includes("전체 4쪽"));
      assert.equal(result.selects[1].name, "전체 4쪽에서 선택");
      assert.deepEqual(
        result.buttons.map((item) => item.name),
        ["이전 쪽", "다음 쪽"],
      );
    }
    const { default: Nav } = await server.ssrLoadModule(
      join(root, "src/lib/pagination/PaginationNav.svelte"),
    );
    assert.match(render(Nav).body, /data-pagination-nav-size="md"/);
    for (const size of ["sm", "md", "lg"]) {
      const result = paginationSemantic(
        render(Nav, { props: { size, total: 5, page: 3 } }).body,
      );
      assert.equal(
        result.buttons.find((item) => item.current === "page").name,
        "Active, Page 3",
      );
      assert.equal(result.announcement, "Page 3 of 5");
    }
    // 실제 원본의 Skeleton 폭과 참고 추출기의 값이 별도로 일치해야 한다.
    const reference = join(dependencyRoot, "references/carbon-reference/");
    const [pagination, paginationNav, skeletonSource, snapshot] =
      await Promise.all([
        readFile(
          join(
            reference,
            "node_modules/@carbon/styles/scss/components/pagination/_pagination.scss",
          ),
          "utf8",
        ),
        readFile(
          join(
            reference,
            "node_modules/@carbon/styles/scss/components/pagination-nav/_pagination-nav.scss",
          ),
          "utf8",
        ),
        readFile(
          join(
            reference,
            "node_modules/carbon-components-svelte/src/Pagination/PaginationSkeleton.svelte",
          ),
          "utf8",
        ),
        readFile(join(reference, "carbon-tokens.json"), "utf8"),
      ]);
    assert.equal(
      extractPaginationRules({
        pagination,
        paginationNav,
        skeletonSource,
        bodyCompactTypography:
          JSON.parse(snapshot).typography.fixed.bodyCompact01,
      }).properties["--cds-pagination-skeleton-label-inline-size"],
      "70px",
    );
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
