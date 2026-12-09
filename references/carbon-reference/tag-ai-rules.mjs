// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// AI 필터 Tag의 최소 설명 조작 너비를 고정 SCSS에서 추출한다.
export function extractTagAIRules(source) {
  const block = source
    .split("// AILabel styles")[1]
    ?.split("// Windows HCM fix")[0];
  const width = block?.match(
    /--tag--filter[\s\S]*?min-inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  const margin = block?.match(
    /margin-inline-start:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  if (!width || !margin || !block.includes("--tag__decorator > *"))
    throw new Error("Tag AI 필터의 원본 최소 너비 구성이 바뀌었습니다.");
  return {
    "--cds-tag-ai-filter-min-inline-size": `${Number(width) / 16}rem`,
    "--cds-tag-ai-inline-margin-start": `${Number(margin) / 16}rem`,
  };
}
