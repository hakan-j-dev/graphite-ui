// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Select 장식의 고유 위치와 구분선 계산을 고정 SCSS에서 읽는다.
export function extractSelectAIRules({ select, fluid }) {
  const source = select.split("// AILabel styles")[1];
  const fluidSource = fluid.split("// AILabel styles")[1];
  const divider = source?.match(/\$divider-width:\s*([\d.]+)px\s*;/)?.[1];
  const gap = source?.match(
    /inset-inline-end:\s*calc\(\$spacing-08\s*\+\s*([\d.]+)px\s*\+\s*\$divider-width\)/,
  )?.[1];
  const margin = source?.match(
    /margin-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  const revert = source?.match(
    /inset-inline-end:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  const fluidStart = fluidSource?.match(
    /inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  if (
    [divider, gap, margin, revert, fluidStart].some(
      (value) => value === undefined,
    ) ||
    !source.includes(
      "inset-inline-start: calc(-#{$spacing-03} - #{$divider-width})",
    ) ||
    !fluidSource.includes("inset-inline-end: $spacing-09")
  )
    throw new Error("Select AI 장식 원본의 위치 구성이 바뀌었습니다.");
  const rem = (value) => `${Number(value) / 16}rem`;
  return {
    properties: {
      "--cds-select-ai-divider-width": rem(divider),
      "--cds-select-ai-inline-end": `calc(var(--cds-spacing-08) + ${rem(Number(gap) + Number(divider))})`,
      "--cds-select-ai-margin-block-start": rem(margin),
      "--cds-select-ai-revert-inline-end": rem(revert),
      "--cds-select-ai-divider-inline-offset": `calc(-1 * var(--cds-spacing-03) - ${rem(divider)})`,
      "--cds-fluid-select-ai-block-start": rem(fluidStart),
    },
  };
}
