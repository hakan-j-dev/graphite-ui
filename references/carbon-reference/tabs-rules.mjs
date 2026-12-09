// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Tabs의 세로 폭과 Skeleton 치수는 고정 Svelte CSS와 v11 원본에서 읽는다.
export function extractTabsRules(styles, svelteCss) {
  const vertical = svelteCss.match(
    /\.bx--tabs--vertical\{inline-size:(clamp\([^}]+?\));/u,
  )?.[1];
  const itemGap = svelteCss.match(
    /\.bx--tabs__nav-item\+\.bx--tabs__nav-item\{margin-left:([^;}]+);?\}/u,
  )?.[1];
  const skeleton = styles.match(/inline-size:\s*(10rem);/u)?.[1];
  const label = styles.match(/block-size:\s*convert\.to-rem\((14)px\);/u)?.[1];
  if (!vertical || !skeleton || !label || !itemGap)
    throw new Error(
      "Tabs 원본의 세로 폭 또는 Skeleton 치수 형식이 바뀌었습니다.",
    );
  return {
    "--cds-tabs-vertical-inline-size": vertical,
    "--cds-tabs-item-gap": itemGap,
    "--cds-tabs-skeleton-inline-size": skeleton,
    "--cds-tabs-skeleton-label-block-size": `${Number(label) / 16}rem`,
  };
}
