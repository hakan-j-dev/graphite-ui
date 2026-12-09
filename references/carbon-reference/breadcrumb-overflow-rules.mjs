// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 경로 넘침 조작·밑줄·caret의 고유 치수를 고정 Breadcrumb SCSS에서 읽는다.
export function extractBreadcrumbOverflowRules(source) {
  const section = source
    .split("// Overflow Menu overrides")[1]
    ?.split("// Skeleton State")[0];
  const height = section?.match(
    /block-size:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  const underline = section?.match(
    /inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  const smallIcon = section?.match(
    /transform:\s*translateY\(([\d.]+)px\);\s*\}\s*\}/,
  )?.[1];
  const caret = section?.match(
    /\$caret-size:\s*convert\.to-rem\(([\d.]+)px\)/,
  )?.[1];
  if (!height || !underline || !smallIcon || !caret)
    throw new Error("Breadcrumb 넘침 메뉴 원본 치수 구성이 바뀌었습니다.");
  return Object.fromEntries(
    Object.entries({
      height,
      "underline-width": underline,
      "small-icon-offset": smallIcon,
      "caret-size": caret,
    }).map(([name, value]) => [
      `--cds-breadcrumb-overflow-${name}`,
      `${Number(value) / 16}rem`,
    ]),
  );
}
