// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 공통 토큰으로 표현되지 않는 부품 고유 규격을 고정 SCSS에서 추출한다.

export function extractAccordionVariants(source) {
  const content = source
    .split(".#{$prefix}--accordion__content {")[1]
    ?.split("> p {")[0];
  const matches = [
    ...(content ?? "").matchAll(
      /@include breakpoint-up\((\d+)px\)\s*\{\s*padding-inline-end:\s*([^;]+);\s*\}/g,
    ),
  ];
  if (
    matches.length !== 2 ||
    matches[0][2] !== "$spacing-09" ||
    matches[1][2] !== "25%"
  ) {
    throw new Error("Accordion 원본 콘텐츠 전환점 형식이 바뀌었습니다.");
  }
  return Object.fromEntries(
    matches.map((match, index) => [
      `accordion-content-${index === 0 ? "medium" : "wide"}`,
      `(width >= ${match[1]}px)`,
    ]),
  );
}

export function extractTreeTypography(source, styles) {
  const block = source
    .split(".#{$prefix}--tree-node__label__text {")[1]
    ?.split("}")[0];
  const role = block?.match(/type-style\('([^']+)'\)/)?.[1];
  const lineHeight = block?.match(/line-height:\s*([\d.]+);/)?.[1];
  const style =
    styles[role?.replace(/-([a-z0-9])/g, (_, value) => value.toUpperCase())];
  if (!style || !lineHeight)
    throw new Error("TreeView 원본 글자 규격이 바뀌었습니다.");
  return { ...style, lineHeight };
}

export function extractListBoxTypography(source, styles) {
  const block = source
    .split("\n  .#{$prefix}--list-box__menu-item__option {")[1]
    ?.split("}")[0];
  const parent = source
    .split("\n  .#{$prefix}--list-box__menu-item {")[1]
    ?.split("}")[0];
  const role = parent?.match(/type-style\('([^']+)'\)/)?.[1];
  const lineHeight = block?.match(/line-height:\s*([^;]+);/)?.[1];
  const fontWeight = block?.match(/font-weight:\s*([^;]+);/)?.[1];
  const style =
    styles[role?.replace(/-([a-z0-9])/g, (_, value) => value.toUpperCase())];
  if (!style || !lineHeight || !fontWeight)
    throw new Error("ListBox 원본 글자 규격이 바뀌었습니다.");
  return { ...style, lineHeight, fontWeight };
}

export function extractLoadingRules(vars, animation, loading, motion) {
  const radius = vars.match(/\$radius:\s*(\d+);/)?.[1];
  const formula = vars.match(
    /\$circumference:\s*\$radius\s*\*\s*(\d+)\s*\*\s*([\d.]+);/,
  );
  const size = vars.match(/\$loading-size:\s*([\d.]+rem);/)?.[1];
  const spin = animation.match(/animation-duration:\s*(\d+ms);/)?.[1];
  const initial = animation.match(
    /svg circle\s*\{\s*animation-duration:\s*(\d+ms);/,
  )?.[1];
  const stop = animation.match(/--rotate-end-p1\s+(\d+ms)/)?.[1];
  const smallLineHeight = loading.match(/line-height:\s*([\d.]+rem);/)?.[1];
  const standard = motion.match(
    /\$standard-easing:\s*(cubic-bezier\([^;]+\));/,
  )?.[1];
  const easeOut = motion.match(/\$ease-out:\s*(cubic-bezier\([^;]+\));/)?.[1];
  if (
    !radius ||
    !formula ||
    !size ||
    !spin ||
    !initial ||
    !stop ||
    !smallLineHeight ||
    !standard ||
    !easeOut
  ) {
    throw new Error("Loading 원본 치수·모션 형식이 바뀌었습니다.");
  }
  const circumference =
    Number(radius) * Number(formula[1]) * Number(formula[2]);
  const progress = (percent) =>
    String(circumference - (circumference * percent) / 100);
  return {
    smallLineHeight,
    properties: {
      "--cds-loading-size": size,
      "--cds-loading-circumference": String(circumference),
      "--cds-loading-stroke-offset": progress(81),
      "--cds-loading-small-stroke-offset": progress(48),
      "--cds-loading-spin-duration": spin,
      "--cds-loading-initial-duration": initial,
      "--cds-loading-stop-duration": stop,
      "--cds-loading-stroke-easing": standard,
      "--cds-loading-stop-easing": easeOut,
    },
  };
}

export function extractProgressBarRules(source) {
  const duration = source.match(/animation-duration:\s*(\d+ms);/)?.[1];
  if (!duration) throw new Error("ProgressBar 원본 모션 형식이 바뀌었습니다.");
  return { "--cds-progress-bar-indeterminate-duration": duration };
}

export function extractLinkProperties(source) {
  const names = [
    ...source.matchAll(/custom-property\.get-var\(\s*'(link-[a-z-]+)'/g),
  ].map((match) => match[1]);
  if (names.length !== 4)
    throw new Error("Link 원본 사용자 지정 속성 구성이 바뀌었습니다.");
  // 선택적 속성을 초기값으로 선언하면 var()가 원본 테마 fallback을 계속 사용한다.
  return Object.fromEntries(names.map((name) => [`--cds-${name}`, "initial"]));
}

export function extractBreadcrumbRules(styles, svelteCss) {
  const width = styles.match(
    /\.#[^\n]*--breadcrumb\.#[^\n]*--skeleton\s+\.#[^\n]*--link\s*\{[^}]*inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  const icon = svelteCss.match(
    /\.bx--breadcrumb--sm \.bx--breadcrumb-item__icon svg\{width:([.\d]+rem);/,
  )?.[1];
  if (!width || !icon)
    throw new Error("Breadcrumb 원본 고유 치수 형식이 바뀌었습니다.");
  return {
    "--cds-breadcrumb-skeleton-width": `${Number(width) / 16}rem`,
    "--cds-breadcrumb-small-icon-size": icon,
  };
}

export function extractSkeletonRules(source) {
  const size = source.match(
    /--skeleton__placeholder\s*\{[^}]*block-size:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  if (!size)
    throw new Error("SkeletonPlaceholder 원본 크기 형식이 바뀌었습니다.");
  return { "--cds-skeleton-placeholder-size": `${Number(size) / 16}rem` };
}

export function extractStructuredListRules(source) {
  const block = source
    .split("\n  .#{$prefix}--structured-list-td {")[1]
    ?.split("}")[0];
  const width = block?.match(/max-inline-size:\s*([\d.]+rem);/)?.[1];
  if (!width)
    throw new Error("StructuredList 원본 셀 최대 너비 형식이 바뀌었습니다.");
  return { "--cds-structured-list-cell-max-inline-size": width };
}
