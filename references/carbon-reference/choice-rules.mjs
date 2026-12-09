// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 선택 컨트롤의 고유 치수를 고정 v11 SCSS에서 추출한다.
function block(source, selector) {
  const start = source.indexOf(`${selector} {`);
  if (start === -1)
    throw new Error(`선택 컨트롤 원본 선택자가 없습니다: ${selector}`);
  const brace = source.indexOf("{", start + selector.length);
  let depth = 1;
  for (let index = brace + 1; index < source.length; index++) {
    if (source[index] === "{") depth++;
    if (source[index] === "}") depth--;
    if (depth === 0) return source.slice(brace + 1, index);
  }
  throw new Error(`선택 컨트롤 원본 블록이 닫히지 않았습니다: ${selector}`);
}
function read(source, pattern, name) {
  const value = source.match(pattern)?.[1];
  if (!value) throw new Error(`선택 컨트롤 원본 형식이 바뀌었습니다: ${name}`);
  return value;
}
function rem(source, pattern, name) {
  return `${Number(read(source, pattern, name)) / 16}rem`;
}
export function extractChoiceRules({ checkbox, radio }) {
  const input = block(radio, ".#{$prefix}--radio-button");
  const appearance = block(radio, ".#{$prefix}--radio-button__appearance");
  const skeleton = block(
    radio,
    ".#{$prefix}--radio-button__label.#{$prefix}--skeleton",
  );
  const checkboxSkeleton = block(
    checkbox,
    ".#{$prefix}--checkbox-label-text.#{$prefix}--skeleton",
  );
  const widthPattern = /inline-size:\s*convert\.to-rem\(([\d.]+)px\)/;
  const skeletonWidth = rem(skeleton, widthPattern, "Radio Skeleton 너비");
  if (
    skeletonWidth !==
    rem(checkboxSkeleton, widthPattern, "Checkbox Skeleton 너비")
  )
    throw new Error("Checkbox와 Radio Skeleton의 원본 너비가 달라졌습니다.");
  return {
    "--cds-radio-input-margin-block": read(
      input,
      /margin-block-start:\s*([\d.]+rem);/,
      "라디오 입력 세로 위치",
    ),
    "--cds-radio-input-margin-inline": read(
      input,
      /margin-inline-start:\s*([\d.]+rem);/,
      "라디오 입력 가로 위치",
    ),
    "--cds-radio-appearance-size": rem(
      appearance,
      /block-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "라디오 원형 크기",
    ),
    "--cds-radio-appearance-margin-block-start": rem(
      appearance,
      /margin-block:\s*convert\.to-rem\(([\d.]+)px\)/,
      "라디오 위 여백",
    ),
    "--cds-radio-appearance-margin-block-end": rem(
      appearance,
      /margin-block:\s*convert\.to-rem\([\d.]+px\)\s*convert\.to-rem\(([\d.]+)px\)/,
      "라디오 아래 여백",
    ),
    "--cds-radio-appearance-margin-inline-start": rem(
      appearance,
      /margin-inline:\s*convert\.to-rem\(([\d.]+)px\)/,
      "라디오 시작 여백",
    ),
    "--cds-radio-appearance-margin-inline-end": rem(
      appearance,
      /margin-inline:\s*convert\.to-rem\([\d.]+px\)\s*convert\.to-rem\(([\d.]+)px\)/,
      "라디오 끝 여백",
    ),
    "--cds-radio-focus-offset": read(
      radio,
      /outline-offset:\s*([\d.]+px);/,
      "라디오 포커스 간격",
    ),
    "--cds-radio-validation-gap": rem(
      radio,
      /margin-block-start:\s*convert\.to-rem\(([\d.]+)px\);/,
      "라디오 검증 메시지 간격",
    ),
    "--cds-choice-skeleton-label-width": skeletonWidth,
    "--cds-radio-skeleton-label-height": rem(
      skeleton,
      /block-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "라디오 Skeleton 높이",
    ),
  };
}
