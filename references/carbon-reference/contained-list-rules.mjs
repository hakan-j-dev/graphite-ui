// Copyright IBM Corp. 2022, 2026. Apache-2.0.
// 인접 행이 공유하는 구분선의 겹침만 원본 SCSS에서 추출한다.
export function extractContainedListRules(source) {
  const overlap = source.match(
    /contained-list-item:not\(:first-of-type\)[^{}]*\{\s*margin-block-start:\s*([^;]+);/,
  )?.[1];
  if (!overlap)
    throw new Error("ContainedList 원본 행 겹침 규격을 찾지 못했습니다.");
  return { "--cds-contained-list-item-overlap": overlap };
}
