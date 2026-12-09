// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 공통 척도에 없는 TextArea 고유 치수만 고정 원본에서 추출한다.
export function extractTextAreaRules({ text, fluid }) {
  const read = (source, pattern, name, convert = true) => {
    const value = source.match(pattern)?.[1];
    if (!value)
      throw new Error(`TextArea 원본 치수 형식이 바뀌었습니다: ${name}`);
    return convert ? `${Number(value) / 16}rem` : value;
  };
  return {
    properties: {
      "--cds-text-area-padding-block-start": read(
        text,
        /padding-block:\s*convert\.to-rem\(([\d.]+)px\)/,
        "입력 위 여백",
      ),
      "--cds-text-area-min-width": read(
        text,
        /min-inline-size:\s*([\d.]+rem);/,
        "최소 너비",
        false,
      ),
      "--cds-text-area-skeleton-height": read(
        text,
        /--text-area\.#[^\n]*--skeleton\s*\{[\s\S]*?block-size:\s*convert\.to-rem\(([\d.]+)px\)/,
        "Skeleton 높이",
      ),
      "--cds-fluid-text-area-label-offset": read(
        fluid,
        /inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 레이블 위치",
      ),
      "--cds-fluid-text-area-padding-block-end": read(
        fluid,
        /padding:\s*0\s+\$spacing-05\s+convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 아래 여백",
      ),
      "--cds-fluid-text-area-invalid-padding-inline": read(
        fluid,
        /padding:\s*0\s+convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 오류 좌우 여백",
      ),
      "--cds-fluid-text-area-invalid-margin-block-start": read(
        fluid,
        /margin-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 오류 위 여백",
      ),
    },
  };
}
