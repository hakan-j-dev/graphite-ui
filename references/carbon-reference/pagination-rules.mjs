// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Pagination 조합의 고유 치수와 원본 글자 규격을 고정 원본에서 읽는다.
function required(source, pattern, label) {
  const value = source.match(pattern)?.[1];
  if (value === undefined)
    throw new Error("Pagination 원본 " + label + "을 찾지 못했습니다.");
  return value.trim();
}
export function extractPaginationRules({
  pagination,
  paginationNav,
  skeletonSource,
  bodyCompactTypography,
}) {
  if (!bodyCompactTypography || bodyCompactTypography.fontSize === undefined)
    throw new Error("Pagination의 body-compact-01 원본 글자 규격이 없습니다.");
  required(
    pagination,
    /line-height:\s*(layout\.size\('height'\));/,
    "Select 줄 높이",
  );
  const navRoot = paginationNav.slice(
    paginationNav.indexOf(".#{$prefix}--pagination-nav {"),
    paginationNav.indexOf(".#{$prefix}--pagination-nav__list {"),
  );
  const navPage = paginationNav.slice(
    paginationNav.indexOf(".#{$prefix}--pagination-nav__page {"),
    paginationNav.indexOf(".#{$prefix}--pagination-nav__page--direction {"),
  );
  const pageFontBlockSize = required(
    navPage,
    /padding:\s*calc\(\(layout\.size\('height'\)\s*-\s*([\d.]+rem)\)\s*\/\s*2\)/,
    "쪽 버튼의 글자 기준 높이",
  );
  if (pageFontBlockSize !== bodyCompactTypography.fontSize)
    throw new Error("Pagination Nav의 버튼 여백과 원본 글자 크기가 다릅니다.");
  const rootLineHeight = required(
    navRoot,
    /line-height:\s*([^;]+);/,
    "Nav 루트 줄 높이",
  );
  const pageLineHeight = required(
    navPage,
    /line-height:\s*([^;]+);/,
    "Nav 쪽 버튼 줄 높이",
  );
  const activeWeight = required(
    navPage,
    /pagination-nav__page--active\s*\{[^}]*font-weight:\s*(\d+);/,
    "선택 쪽의 글자 굵기",
  );
  const disabled = navPage.match(/color:\s*rgba\(\$([\w-]+),\s*([\d.]+)\)/);
  if (!disabled)
    throw new Error("Pagination Nav의 비활성 글자색이 바뀌었습니다.");
  const widths = [
    ...skeletonSource.matchAll(/<SkeletonText\s+width="([^"]+)"/g),
  ].map((item) => item[1]);
  if (widths.length !== 4 || widths[0] !== widths[3])
    throw new Error("Pagination Skeleton의 텍스트 구성이 바뀌었습니다.");
  return {
    properties: {
      "--cds-pagination-inline-size-adjustment": required(
        pagination,
        /inline-size:\s*calc\(100%\s*-\s*([^)]+)\);/,
        "전체 너비 보정",
      ),
      "--cds-pagination-text-inline-offset": `${Number(required(pagination, /margin-inline-end:\s*convert\.to-rem\(([\d.]+)px\);/, "문구의 인라인 여백")) / 16}rem`,
      "--cds-pagination-select-padding-inline-end": required(
        pagination,
        /padding-inline:\s*\$spacing-05\s+([^;]+);/,
        "Select 끝 여백",
      ),
      "--cds-pagination-nav-select-text-indent-offset": required(
        paginationNav,
        /text-indent:\s*calc\(50%\s*-\s*([^)]+)\);/,
        "생략 선택의 글자 위치",
      ),
      "--cds-pagination-nav-page-font-block-size": pageFontBlockSize,
      "--cds-pagination-nav-disabled-color":
        "color-mix(in srgb, var(--cds-" +
        disabled[1] +
        ") " +
        Number(disabled[2]) * 100 +
        "%, transparent)",
      "--cds-pagination-skeleton-label-inline-size": widths[0],
      "--cds-pagination-skeleton-select-inline-size": widths[1],
      "--cds-pagination-skeleton-range-inline-size": widths[2],
    },
    typography: {
      paginationSelect: {
        ...bodyCompactTypography,
        lineHeight: "var(--pagination-control-size)",
      },
      paginationNavRoot: {
        ...bodyCompactTypography,
        lineHeight: rootLineHeight,
      },
      paginationNavPage: {
        ...bodyCompactTypography,
        lineHeight: pageLineHeight,
      },
      paginationNavPageActive: {
        ...bodyCompactTypography,
        fontWeight: Number(activeWeight),
        lineHeight: pageLineHeight,
      },
    },
  };
}
