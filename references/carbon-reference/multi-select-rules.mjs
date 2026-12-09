// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 목록 안 체크박스와 Fluid 선택 수 태그의 고유 치수를 원본에서 읽는다.
const PIXELS_PER_REM = 16;
function required(source, pattern, label) {
  const value = source.match(pattern)?.[1];
  if (value === undefined)
    throw new Error(`MultiSelect 원본 ${label}을 찾지 못했습니다.`);
  return value;
}
const rem = (source, pattern, label) =>
  `${Number(required(source, pattern, label)) / PIXELS_PER_REM}rem`;
export function extractMultiSelectRules({ multiselect, fluid }) {
  return {
    "--cds-multi-select-checkbox-padding-inline-start": rem(
      multiselect,
      /padding-inline-start:\s*convert\.to-rem\(([\d.]+)px\)/,
      "체크박스 레이블 시작 여백",
    ),
    "--cds-multi-select-checkbox-check-block-offset": rem(
      multiselect,
      /^[ \t]*\.#[^\n]*--checkbox-label::after\s*\{\s*inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/m,
      "체크 표시의 세로 위치",
    ),
    "--cds-multi-select-checkbox-mixed-block-offset": rem(
      multiselect,
      /--checkbox:indeterminate\s*\+\s*\.#[^\n]*--checkbox-label::after\s*\{\s*inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
      "혼합 표시의 세로 위치",
    ),
    "--cds-multi-select-fluid-tag-margin-block-start": required(
      fluid,
      /--tag\.#[^\n]*--tag--filter\s*\{\s*margin-block-start:\s*([\d.]+rem)/,
      "Fluid 선택 수 태그의 세로 여백",
    ),
  };
}
