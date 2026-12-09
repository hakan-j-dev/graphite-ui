import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { extractPaginationRules } from "../pagination-rules.mjs";

async function sources() {
  const [pagination, paginationNav, skeletonSource, snapshot] =
    await Promise.all([
      readFile(
        new URL(
          "../node_modules/@carbon/styles/scss/components/pagination/_pagination.scss",
          import.meta.url,
        ),
        "utf8",
      ),
      readFile(
        new URL(
          "../node_modules/@carbon/styles/scss/components/pagination-nav/_pagination-nav.scss",
          import.meta.url,
        ),
        "utf8",
      ),
      readFile(
        new URL(
          "../node_modules/carbon-components-svelte/src/Pagination/PaginationSkeleton.svelte",
          import.meta.url,
        ),
        "utf8",
      ),
      readFile(new URL("../carbon-tokens.json", import.meta.url), "utf8"),
    ]);
  return {
    pagination,
    paginationNav,
    skeletonSource,
    bodyCompactTypography: JSON.parse(snapshot).typography.fixed.bodyCompact01,
  };
}
test("Pagination 고유 치수와 글자 역할을 실제 고정 원본에서 추출한다", async () => {
  const rules = extractPaginationRules(await sources());
  assert.deepEqual(rules.properties, {
    "--cds-pagination-inline-size-adjustment": "1px",
    "--cds-pagination-text-inline-offset": "0.0625rem",
    "--cds-pagination-select-padding-inline-end": "2.25rem",
    "--cds-pagination-nav-select-text-indent-offset": "4.5px",
    "--cds-pagination-nav-page-font-block-size": "0.875rem",
    "--cds-pagination-nav-disabled-color":
      "color-mix(in srgb, var(--cds-text-secondary) 50%, transparent)",
    "--cds-pagination-skeleton-label-inline-size": "70px",
    "--cds-pagination-skeleton-select-inline-size": "35px",
    "--cds-pagination-skeleton-range-inline-size": "105px",
  });
  assert.equal(
    rules.typography.paginationSelect.lineHeight,
    "var(--pagination-control-size)",
  );
  assert.equal(rules.typography.paginationNavRoot.lineHeight, "0");
  assert.equal(rules.typography.paginationNavPage.lineHeight, "1");
  assert.equal(rules.typography.paginationNavPageActive.fontWeight, 600);
});
test("원본 선택 규격이나 Skeleton 구성이 바뀌면 명시적으로 실패한다", async () => {
  const source = await sources();
  for (const mutation of [
    {
      pagination: source.pagination.replace(
        "margin-inline-end: convert.to-rem(1px);",
        "",
      ),
    },
    {
      pagination: source.pagination.replace(
        "padding-inline: $spacing-05 2.25rem;",
        "",
      ),
    },
    {
      paginationNav: source.paginationNav.replace(
        "text-indent: calc(50% - 4.5px);",
        "",
      ),
    },
    { paginationNav: source.paginationNav.replace("font-weight: 600;", "") },
    {
      skeletonSource: source.skeletonSource.replace(
        'width="105px"',
        'style=""',
      ),
    },
    {
      bodyCompactTypography: {
        ...source.bodyCompactTypography,
        fontSize: "1rem",
      },
    },
  ])
    assert.throws(() => extractPaginationRules({ ...source, ...mutation }));
});
