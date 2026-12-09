// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Slider의 공통 척도 밖 치수는 고정 v11 SCSS와 Svelte 전용 세로 규칙에서 읽는다.
function block(source, selector) {
  const start = source.indexOf(`${selector} {`);
  if (start === -1)
    throw new Error(`Slider 원본 선택자가 없습니다: ${selector}`);
  const brace = source.indexOf("{", start + selector.length);
  let depth = 1;
  for (let index = brace + 1; index < source.length; index++) {
    if (source[index] === "{") depth++;
    if (source[index] === "}") depth--;
    if (depth === 0) return source.slice(brace + 1, index);
  }
  throw new Error(`Slider 원본 블록이 닫히지 않았습니다: ${selector}`);
}

function rem(source, pattern, name) {
  const match = source.match(pattern);
  if (!match) throw new Error(`Slider 원본 치수 형식이 바뀌었습니다: ${name}`);
  return `${Number(match[1]) / 16}rem`;
}

export function extractSliderRules(styles, svelteCss) {
  const slider = block(styles, ".#{$prefix}--slider");
  const thumb = block(styles, ".#{$prefix}--slider__thumb-wrapper");
  const midpoint = block(styles, ".#{$prefix}--slider__track:before");
  const rangeThumb = block(
    styles,
    ".#{$prefix}--slider__thumb--lower,\n  .#{$prefix}--slider__thumb--upper",
  );
  const skeletonLabel = block(
    styles,
    ".#{$prefix}--slider-container.#{$prefix}--skeleton\n    .#{$prefix}--slider__range-label",
  );
  const vertical = svelteCss.match(/\.bx--slider--vertical\{([^{}]+)\}/)?.[1];
  if (!vertical || !/height:12\.5rem(?:;|$)/.test(vertical))
    throw new Error("Slider 원본 세로 트랙 높이 형식이 바뀌었습니다.");
  return {
    "--cds-slider-min-inline-size": rem(
      slider,
      /min-inline-size:\s*convert\.to-rem\(([\d.]+)px\);/,
      "최소 트랙 너비",
    ),
    "--cds-slider-max-inline-size": rem(
      slider,
      /max-inline-size:\s*convert\.to-rem\(([\d.]+)px\);/,
      "최대 트랙 너비",
    ),
    "--cds-slider-thumb-size": rem(
      thumb,
      /inline-size:\s*convert\.to-rem\(([\d.]+)px\);/,
      "단일 핸들 크기",
    ),
    "--cds-slider-midpoint-offset": rem(
      midpoint,
      /inset-block-start:\s*convert\.to-rem\((-?[\d.]+)px\);/,
      "중앙 눈금 위치",
    ),
    "--cds-slider-thumb-track-cover-size": rem(
      rangeThumb,
      /inline-size:\s*convert\.to-rem\(([\d.]+)px\);/,
      "범위 핸들 아래 트랙 가림 너비",
    ),
    "--cds-slider-skeleton-range-label-size": rem(
      skeletonLabel,
      /inline-size:\s*convert\.to-rem\(([\d.]+)px\);/,
      "Skeleton 범위 레이블 너비",
    ),
    "--cds-slider-vertical-block-size": vertical.match(/height:([\d.]+rem)/)[1],
  };
}

// 숨긴 숫자 입력의 값 Tooltip은 고정 React가 사용하는 Slider·icon Tooltip 규격을 따른다.
export function extractSliderTooltipRules(styles, tooltip) {
  const thumb = block(styles, ".#{$prefix}--slider__thumb-wrapper");
  const range = block(
    styles,
    ".#{$prefix}--slider__thumb-wrapper--lower,\n  .#{$prefix}--slider__thumb-wrapper--upper",
  );
  const icon = block(tooltip, ".#{$prefix}--icon-tooltip");
  if (
    !thumb.includes("'tooltip-padding-inline', $spacing-03") ||
    !thumb.includes("'popover-offset', $spacing-03") ||
    !range.includes(
      "custom-property.get-var('popover-caret-height', $spacing-03)",
    )
  )
    throw new Error("Slider 값 Tooltip의 원본 간격 연결이 바뀌었습니다.");
  return {
    "--cds-slider-tooltip-padding-inline": "var(--cds-spacing-03)",
    "--cds-slider-tooltip-single-gap": "var(--cds-spacing-03)",
    "--cds-slider-tooltip-range-gap": rem(
      icon,
      /'popover-caret-height',\s*convert\.to-rem\(([\d.]+)px\)/,
      "값 Tooltip 범위 간격",
    ),
    "--cds-slider-tooltip-range-wrapper-inline-size": rem(
      range,
      /inline-size:\s*([\d.]+)px/,
      "값 Tooltip 범위 너비",
    ),
    "--cds-slider-tooltip-range-wrapper-block-size": rem(
      range,
      /block-size:\s*([\d.]+)px/,
      "값 Tooltip 범위 높이",
    ),
  };
}
