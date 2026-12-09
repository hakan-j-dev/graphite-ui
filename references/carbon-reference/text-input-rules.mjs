// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 공통 척도에 없는 한 줄 입력과 Fluid의 고유 치수를 고정 원본에서 읽는다.
export function extractTextInputRules({ text, fluid }) {
  const rem = (source, pattern, name) => {
    const match = source.match(pattern);
    if (!match)
      throw new Error(`TextInput 원본 치수 형식이 바뀌었습니다: ${name}`);
    return `${Number(match[1]) / 16}rem`;
  };
  return {
    properties: {
      "--cds-text-input-inline-label-max-width": rem(
        text,
        /--text-input__label-helper-wrapper\s*\{[\s\S]*?max-inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
        "인라인 레이블 최대 너비",
      ),
      "--cds-fluid-text-input-label-offset": rem(
        fluid,
        /--text-input--fluid\s+\.#[^\n]*--label\s*\{[\s\S]*?inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 레이블 위치",
      ),
      "--cds-fluid-text-input-padding-block-end": rem(
        fluid,
        /padding:\s*convert\.to-rem\([\d.]+px\)\s+\$spacing-05\s+convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 입력 아래 여백",
      ),
      "--cds-fluid-text-input-status-offset": rem(
        fluid,
        /--text-input__invalid-icon\s*\{[\s\S]*?inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 상태 아이콘 위치",
      ),
      "--cds-fluid-password-input-toggle-offset": rem(
        fluid,
        /--text-input--password__visibility__toggle\.#[^\n]*--tooltip__trigger\s*\{[\s\S]*?inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
        "Fluid 보기 버튼 위치",
      ),
    },
  };
}
