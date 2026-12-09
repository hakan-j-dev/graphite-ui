// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 선택 컨트롤의 inline AI 표시 보정을 고정 SCSS에서 읽는다.
export function extractChoiceAIRules(checkbox, radio, inlineTypography) {
  const read = (source) => {
    const match = source.match(
      /line-height:\s*(inherit);\s*margin-block-start:\s*convert\.to-rem\((-[\d.]+)px\)/,
    );
    if (!match) throw new Error("선택 컨트롤의 inline AI 규격이 바뀌었습니다.");
    return { lineHeight: match[1], offset: `${Number(match[2]) / 16}rem` };
  };
  const check = read(checkbox),
    other = read(radio);
  if (check.lineHeight !== other.lineHeight || check.offset !== other.offset)
    throw new Error("Checkbox와 RadioButton의 inline AI 규격이 다릅니다.");
  return {
    properties: { "--cds-choice-ai-inline-block-offset": check.offset },
    typography: {
      choiceAILabelInline: {
        ...inlineTypography,
        lineHeight: check.lineHeight,
      },
    },
  };
}
