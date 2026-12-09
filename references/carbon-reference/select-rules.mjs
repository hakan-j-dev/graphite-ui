// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Select의 일반·Fluid 고유 치수는 해당 원본 선택자에서 읽는다.
export function extractSelectRules({ select, fluid }) {
  const read = (source, pattern, name) => {
    const value = source.match(pattern)?.[1];
    if (!value)
      throw new Error(`Select 원본 치수 형식이 바뀌었습니다: ${name}`);
    return `${Number(value) / 16}rem`;
  };
  const top = (name) =>
    new RegExp(
      `${name}[^{}]*\\{[^{}]*inset-block-start:\\s*convert\\.to-rem\\(([\\d.]+)px\\)`,
    );
  return {
    "--cds-select-inline-invalid-padding-inline-end": read(
      select,
      /padding-inline-end:\s*convert\.to-rem\(([\d.]+)px\)/,
      "인라인 오류 여백",
    ),
    "--cds-fluid-select-label-offset": read(
      fluid,
      top("--label"),
      "Fluid 레이블 위치",
    ),
    "--cds-fluid-select-padding-block-end": read(
      fluid,
      /padding:\s*convert\.to-rem\([\d.]+px\)\s+convert\.to-rem\([\d.]+px\)\s+convert\.to-rem\(([\d.]+)px\)/,
      "Fluid 아래 여백",
    ),
    "--cds-fluid-select-arrow-offset": read(
      fluid,
      top("--select__arrow"),
      "Fluid 화살표 위치",
    ),
    "--cds-fluid-select-status-offset": read(
      fluid,
      top("--select__invalid-icon"),
      "Fluid 상태 위치",
    ),
    "--cds-fluid-select-skeleton-label-offset": read(
      fluid,
      /--select--fluid__skeleton\s+\.#[^\n]*--label\s*\{[^}]*inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
      "Fluid Skeleton 레이블 위치",
    ),
  };
}
