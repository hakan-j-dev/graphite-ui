// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 공통 척도에 없는 숫자 입력·Fluid·폼 Skeleton 치수를 고정 SCSS에서 추출한다.

function block(source, selector) {
  const start = source.indexOf(`${selector} {`);
  if (start === -1)
    throw new Error(`NumberInput 원본 선택자가 없습니다: ${selector}`);
  const brace = source.indexOf("{", start + selector.length);
  let depth = 1;
  for (let index = brace + 1; index < source.length; index++) {
    if (source[index] === "{") depth++;
    if (source[index] === "}") depth--;
    if (depth === 0) return source.slice(brace + 1, index);
  }
  throw new Error(`NumberInput 원본 블록이 닫히지 않았습니다: ${selector}`);
}

function rem(source, pattern, name) {
  const match = source.match(pattern);
  if (!match)
    throw new Error(`NumberInput 원본 치수 형식이 바뀌었습니다: ${name}`);
  return `${Number(match[1]) / 16}rem`;
}

export function extractNumberInputRules({ number, fluid, form, fluidText }) {
  const field = block(number, ".#{$prefix}--number input[type='text']");
  const minimum = field.match(/min-inline-size:\s*([\d.]+rem);/)?.[1];
  if (!minimum)
    throw new Error("NumberInput 원본 최소 너비 형식이 바뀌었습니다.");
  const label = block(
    fluid,
    ".#{$prefix}--number-input--fluid .#{$prefix}--label",
  );
  const fluidField = block(
    fluid,
    ".#{$prefix}--number-input--fluid input[type='text']",
  );
  const controls = block(
    fluid,
    ".#{$prefix}--number-input--fluid .#{$prefix}--number__controls",
  );
  const status = block(
    fluid,
    ".#{$prefix}--number-input--fluid .#{$prefix}--number__invalid",
  );
  const divider = block(
    fluid,
    ".#{$prefix}--number__input-wrapper--warning\n    + .#{$prefix}--number-input__divider",
  );
  const skeletonLabel = block(form, ".#{$prefix}--label.#{$prefix}--skeleton");
  const fluidSkeletonLabel = block(
    fluidText,
    ".#{$prefix}--text-input--fluid__skeleton .#{$prefix}--label",
  );
  const top = /inset-block-start:\s*convert\.to-rem\(([\d.]+)px\);/;
  return {
    properties: {
      "--cds-number-input-min-width": minimum,
      "--cds-fluid-number-input-label-offset": rem(
        label,
        top,
        "Fluid 레이블 위치",
      ),
      "--cds-fluid-number-input-padding-block-end": rem(
        fluidField,
        /padding:\s*convert\.to-rem\([\d.]+px\)\s+convert\.to-rem\([\d.]+px\)\s+convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 입력 아래 여백",
      ),
      "--cds-fluid-number-input-stepper-offset": rem(
        controls,
        top,
        "Fluid 증감 버튼 위치",
      ),
      "--cds-fluid-number-input-status-offset": rem(
        status,
        top,
        "Fluid 상태 아이콘 위치",
      ),
      "--cds-fluid-number-input-divider-offset": rem(
        divider,
        top,
        "Fluid 구분선 위치",
      ),
      "--cds-form-skeleton-label-width": rem(
        skeletonLabel,
        /inline-size:\s*convert\.to-rem\(([\d.]+)px\);/,
        "폼 Skeleton 레이블 너비",
      ),
      "--cds-form-skeleton-label-height": rem(
        skeletonLabel,
        /block-size:\s*convert\.to-rem\(([\d.]+)px\);/,
        "폼 Skeleton 레이블 높이",
      ),
      "--cds-fluid-input-skeleton-label-offset": rem(
        fluidSkeletonLabel,
        top,
        "Fluid Skeleton 레이블 위치",
      ),
    },
  };
}
