// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// ProgressIndicator의 공통 척도 밖 치수와 라벨 행간을 고정 SCSS에서 추출한다.

function block(source, selector) {
  const content = source.split(`${selector} {`)[1]?.split("}")[0];
  if (!content)
    throw new Error(
      `ProgressIndicator 원본 선택자가 바뀌었습니다: ${selector}`,
    );
  return content;
}

function length(source, property) {
  const value = source.match(
    new RegExp(
      `(?:^|\\n)\\s*${property}:\\s*(?:convert\\.to-rem\\(([\\d.]+)px\\)|([\\d.]+rem));`,
    ),
  );
  if (!value)
    throw new Error(
      `ProgressIndicator 원본 치수 형식이 바뀌었습니다: ${property}`,
    );
  return value[2] ?? `${Number(value[1]) / 16}rem`;
}

export function extractProgressIndicatorRules(source) {
  const step = block(source, ".#{$prefix}--progress-step");
  const icon = block(source, ".#{$prefix}--progress-step svg");
  const label = block(source, ".#{$prefix}--progress-label");
  const optional = block(source, ".#{$prefix}--progress-optional");
  const vertical = block(
    source,
    ".#{$prefix}--progress--vertical .#{$prefix}--progress-step,\n  .#{$prefix}--progress--vertical .#{$prefix}--progress-step-button",
  );
  const skeleton = block(
    source,
    ".#{$prefix}--progress.#{$prefix}--skeleton .#{$prefix}--progress-label",
  );
  const verticalSkeleton = block(
    source,
    ".#{$prefix}--progress.#{$prefix}--progress--vertical.#{$prefix}--skeleton\n    .#{$prefix}--progress-label",
  );
  const verticalIcon = block(
    source,
    ".#{$prefix}--progress--vertical .#{$prefix}--progress-step svg,\n  .#{$prefix}--progress--vertical .#{$prefix}--progress-step-button svg",
  );
  const iconOffset = verticalIcon.match(
    /margin:\s*convert\.to-rem\(([\d.]+)px\)\s*\$spacing-03\s*0;/,
  )?.[1];
  const verticalOffset = length(verticalSkeleton, "margin-block-start");
  if (!iconOffset || `${Number(iconOffset) / 16}rem` !== verticalOffset)
    throw new Error(
      "ProgressIndicator 세로 아이콘·Skeleton 시작 간격이 바뀌었습니다.",
    );
  return {
    "--cds-progress-indicator-step-width": length(step, "inline-size"),
    "--cds-progress-indicator-step-min-width": length(step, "min-inline-size"),
    "--cds-progress-indicator-icon-margin-top": length(
      icon,
      "margin-block-start",
    ),
    "--cds-progress-indicator-label-max-width": length(
      label,
      "max-inline-size",
    ),
    "--cds-progress-indicator-optional-margin-top": length(
      optional,
      "margin-block-start",
    ),
    "--cds-progress-indicator-vertical-step-min-height": length(
      vertical,
      "min-block-size",
    ),
    "--cds-progress-indicator-skeleton-label-height": length(
      skeleton,
      "block-size",
    ),
    "--cds-progress-indicator-vertical-top-offset": verticalOffset,
  };
}

export function extractProgressIndicatorTypography(source, styles) {
  const label = block(source, ".#{$prefix}--progress-label");
  const role = label.match(/type-style\('([^']+)'\)/)?.[1];
  const lineHeight = label.match(/line-height:\s*([\d.]+);/)?.[1];
  const style =
    styles[role?.replace(/-([a-z0-9])/g, (_, value) => value.toUpperCase())];
  if (!style || !lineHeight)
    throw new Error("ProgressIndicator 원본 글자 규격이 바뀌었습니다.");
  return { ...style, lineHeight };
}
