// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 실제 소비자의 배경과 시작 위치로 같은 AI 표면 mixin을 읽는다.
export function extractAIPopoverGradient(
  source,
  {
    type = "default",
    background = "ai-popover-background",
    offset = "0%",
  } = {},
) {
  const mixin = source.split("@mixin ai-popover-gradient")[1];
  const branch =
    type === "default"
      ? mixin?.split("} @else {")[1]
      : type === "hover"
        ? mixin?.split("@if $type == 'hover' {")[1]?.split("} @else if")[0]
        : type === "selected"
          ? mixin
              ?.split("@else if $type == 'selected' {")[1]
              ?.split("} @else {")[0]
          : undefined;
  const declaration = branch?.match(/background:\s*([\s\S]*?);/)?.[1];
  if (!declaration)
    throw new Error("AI 표면 원본의 기본 그라데이션이 없습니다.");
  return declaration
    .replaceAll(/\/\/[^\n]*/g, "")
    .replaceAll("$background", `var(--cds-${background})`)
    .replaceAll("$start", offset)
    .replaceAll("theme.$", "$")
    .replaceAll(/\$([\w-]+)/g, "var(--cds-$1)")
    .replaceAll(/\s+/g, " ")
    .trim();
}

// 입력 등의 기본 AI 그라데이션은 방향표와 실제 선언을 같은 mixin에서 읽는다.
export function extractAIGradient(
  source,
  { direction = "bottom", span = "50%" } = {},
) {
  const mixin = source
    .split("@mixin ai-gradient(")[1]
    ?.split("@mixin ai-table-gradient")[0];
  const directions = new Map(
    [
      ...(mixin ?? "").matchAll(
        /(?:@if|@else if) \$direction == '([a-z]+)'\s*\{\s*\$deg:\s*([^;]+);/g,
      ),
    ].map(([, name, value]) => [name, value.trim()]),
  );
  const declaration = mixin?.match(/background-image:\s*([\s\S]*?);/)?.[1];
  if (
    directions.size !== 4 ||
    !directions.has(direction) ||
    !declaration ||
    !/^\d+(?:\.\d+)?%$/.test(span)
  )
    throw new Error(
      "AI 기본 그라데이션의 방향·범위·선언을 확인할 수 없습니다.",
    );
  return declaration
    .replaceAll("$deg", directions.get(direction))
    .replaceAll("$span", span)
    .replaceAll("theme.$", "$")
    .replaceAll(/\$([\w-]+)/g, "var(--cds-$1)")
    .replaceAll(/\s+/g, " ")
    .trim();
}
