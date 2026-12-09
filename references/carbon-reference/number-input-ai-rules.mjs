// 고정 원본의 AI 전용 치수만 추출하며 숫자 입력의 값 정책은 다루지 않는다.
export function extractNumberInputAIRules(numberInput, fluidNumberInput) {
  const gap = numberInput.match(
    /\$-ai-label-gap:\s*clamp\(\s*convert\.to-rem\((\d+)px\),\s*layout\.size\('height'\) - \$spacing-06 \+ convert\.to-rem\(1px\),\s*convert\.to-rem\((\d+)px\)\s*\)/,
  );
  if (!gap) throw new Error("NumberInput AI gap 원본을 확인할 수 없습니다.");
  const match = (source, pattern, name) => {
    const value = source.match(pattern)?.[1];
    if (!value)
      throw new Error(`NumberInput ${name} 원본을 확인할 수 없습니다.`);
    return `${Number(value) / 16}rem`;
  };
  return {
    "--cds-number-input-ai-gap-min": `${Number(gap[1]) / 16}rem`,
    "--cds-number-input-ai-gap-max": `${Number(gap[2]) / 16}rem`,
    "--cds-fluid-number-input-ai-block-offset": match(
      fluidNumberInput,
      /\/\/ AILabel styles[^]*?inset-block-start:\s*convert\.to-rem\((\d+)px\)/,
      "Fluid AI 위 위치",
    ),
    "--cds-fluid-number-input-ai-status-inline-offset": match(
      fluidNumberInput,
      /inset-inline-end:\s*convert\.to-rem\((\d+)px\)/,
      "Fluid AI 상태 끝 위치",
    ),
    "--cds-fluid-number-input-ai-padding-inline-end": match(
      fluidNumberInput,
      /padding-inline-end:\s*convert\.to-rem\((120)px\)/,
      "Fluid AI 입력 여백",
    ),
  };
}
