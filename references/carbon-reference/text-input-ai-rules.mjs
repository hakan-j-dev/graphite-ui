// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 입력 장식에만 있는 Fluid 위치를 고정 SCSS에서 읽는다.
export function extractTextInputAIRules({
  text,
  fluid,
  textArea,
  fluidTextArea,
}) {
  const section = fluid.split("// AILabel styles")[1];
  const offset = section?.match(
    /inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  if (
    !offset ||
    !text.includes("// Styles for AILabel rendered inside TextInput") ||
    !textArea.includes("// Styles for `AILabel` rendered inside `TextArea`") ||
    !fluidTextArea.includes("// AILabel styles")
  )
    throw new Error("TextInput·TextArea AI 장식 원본 구성이 바뀌었습니다.");
  return {
    properties: {
      "--cds-fluid-text-input-ai-label-block-offset": `${Number(offset) / 16}rem`,
    },
  };
}
