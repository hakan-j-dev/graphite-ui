// Copyright IBM Corp. 2023, 2026. Apache-2.0.
// AI label의 고유 글자·치수·그림자는 고정한 원본에서 읽는다.
import { extractAIPopoverGradient } from "./ai-gradient-rules.mjs";
export function extractAILabelRules(slug, gradient, toggletip, popover) {
  const required = (source, pattern, name) => {
    const value = source.match(pattern)?.[1];
    if (!value) throw new Error(`AI label 원본 규격이 바뀌었습니다: ${name}`);
    return value;
  };
  const rem = (value) => `${Number(value) / 16}rem`;
  const sizeMap = required(slug, /\$sizes:\s*\(([\s\S]*?)\n\);/, "크기 지도");
  const weight = required(slug, /font-weight:\s*(\d+);/, "글자 굵기");
  const properties = {};
  const typography = {};
  for (const [, size, block] of sizeMap.matchAll(
    /([\w]+):\s*\(([\s\S]*?)\n {2}\),/g,
  )) {
    const property = (name) =>
      required(
        block,
        new RegExp(`${name}:\\s*convert\\.to-rem\\(([\\d.]+)px\\)`),
        `${size} ${name}`,
      );
    properties[`--cds-ai-label-${size}-block-size`] = rem(property("height"));
    properties[`--cds-ai-label-${size}-inline-size`] = rem(property("width"));
    typography[`aiLabel${size[0].toUpperCase()}${size.slice(1)}`] = {
      fontSize: rem(property("font-size")),
      lineHeight: rem(property("line-height")),
      fontWeight: weight,
      letterSpacing: "normal",
    };
  }
  if (Object.keys(typography).length !== 7)
    throw new Error("AI label 원본의 일곱 크기를 확인할 수 없습니다.");
  const inline = slug
    .split("// Inline slug")[1]
    ?.split("// Slug callout styles")[0];
  if (!inline) throw new Error("AI label 원본의 inline 규격이 없습니다.");
  const inlineSmall = required(
    inline,
    /font-size:\s*convert\.to-rem\((12)px\)/,
    "작은 inline 글자",
  );
  const inlineMedium = required(
    inline,
    /font-size:\s*convert\.to-rem\((14)px\)/,
    "중간 inline 글자",
  );
  const inlineLarge = required(
    inline,
    /font-size:\s*convert\.to-rem\((16)px\)/,
    "큰 inline 글자",
  );
  for (const [name, value] of [
    ["Small", inlineSmall],
    ["Medium", inlineMedium],
    ["Large", inlineLarge],
  ]) {
    typography[`aiLabelInline${name}`] = {
      fontSize: rem(value),
      lineHeight: "normal",
      fontWeight: weight,
      letterSpacing: "normal",
    };
    typography[`aiLabelAdditional${name}`] = {
      fontSize: rem(value),
      lineHeight: "1.375",
      fontWeight: "400",
      letterSpacing: "0",
    };
  }
  const callout = slug
    .split("// Slug callout styles")[1]
    ?.split("// Slug callout caret styles")[0];
  const css = (value) =>
    value
      .replaceAll("theme.$", "$")
      .replaceAll(/convert\.to-rem\(([\d.]+)px\)/g, (_, px) => rem(px))
      .replaceAll(/\$([\w-]+)/g, "var(--cds-$1)")
      .replaceAll(/\s+/g, " ")
      .trim();
  properties["--cds-ai-label-shadow"] = css(
    required(callout ?? "", /box-shadow:\s*([^;]+);/, "그림자"),
  );
  properties["--cds-ai-label-min-inline-size"] = rem(
    required(
      callout ?? "",
      /min-inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "최소 너비",
    ),
  );
  properties["--cds-ai-label-radius"] = rem(
    required(
      callout ?? "",
      /border-radius:\s*convert\.to-rem\(([\d.]+)px\)/,
      "모서리",
    ),
  );
  properties["--cds-ai-label-inline-radius"] = rem(
    required(
      inline,
      /border-radius:\s*convert\.to-rem\(([\d.]+)px\)/,
      "inline 모서리",
    ),
  );
  properties["--cds-ai-label-caret-seam-size"] = rem(
    required(
      slug,
      /block-size:\s*convert\.to-rem\((14)px\)/,
      "화살표 이음 너비",
    ),
  );
  properties["--cds-ai-label-caret-seam-offset"] = rem(
    required(
      slug,
      /inset-block-end:\s*convert\.to-rem\((-2\.5)px\)/,
      "아래 화살표 이음 위치",
    ),
  );
  properties["--cds-ai-label-caret-side-offset"] = rem(
    required(
      slug,
      /inset-inline-start:\s*convert\.to-rem\((6)px\)/,
      "옆 화살표 이음 위치",
    ),
  );
  properties["--cds-ai-label-body-max-inline-size"] = rem(
    required(
      slug,
      /max-inline-size:\s*convert\.to-rem\((320)px\)/,
      "본문 최대 너비",
    ),
  );
  properties["--cds-ai-label-popover-offset"] = rem(
    required(toggletip, /convert\.to-rem\((13)px\)/, "Toggletip 간격"),
  );
  properties["--cds-ai-label-static-rounding-offset"] =
    `${required(popover, /popover-offset \+ (0\.1px)/, "반올림 보정")}`;
  const actions =
    slug
      .split(".#{$prefix}--ai-label .#{$prefix}--ai-label-actions,")[1]
      ?.split("// Revert styles")[0] ?? "";
  properties["--cds-ai-label-actions-backdrop-filter"] = required(
    actions,
    /backdrop-filter:\s*([^;]+);/,
    "작업 영역 흐림",
  );
  properties["--cds-ai-label-actions-background"] = required(
    actions,
    /background:\s*([^;]+);/,
    "작업 영역 배경",
  );
  properties["--cds-ai-label-action-radius"] = rem(
    required(
      actions,
      /border-end-end-radius:\s*convert\.to-rem\((7)px\)/,
      "주요 작업 모서리",
    ),
  );
  properties["--cds-ai-label-background"] = extractAIPopoverGradient(gradient);
  return { properties, typography };
}
