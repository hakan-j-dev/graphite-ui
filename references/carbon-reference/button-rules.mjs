// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 버튼의 공통 척도 밖 치수만 고정 SCSS와 Svelte CSS에서 읽는다.
function requireMatch(source, expression, name) {
  const value = source.match(expression)?.[1];
  if (!value) throw new Error(`Button 원본 규격이 바뀌었습니다: ${name}`);
  return value;
}

export function extractButtonRules({ button, mixins, badge, svelte }) {
  const rem = (source, expression, name) =>
    `${Number(requireMatch(source, expression, name)) / 16}rem`;
  return {
    "--cds-button-max-inline-size": rem(
      mixins,
      /max-inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "최대 너비",
    ),
    "--cds-button-set-max-inline-size": rem(
      button.split("// button set styles")[1] ?? "",
      /max-inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "묶음 최대 너비",
    ),
    "--cds-button-skeleton-inline-size": rem(
      button.split("// Skeleton State")[1] ?? "",
      /inline-size:\s*convert\.to-rem\(([\d.]+)px\)/,
      "Skeleton 너비",
    ),
    "--cds-button-xs-padding-block-start": `${requireMatch(button, /padding-block-start:\s*([\d.]+)px;/, "XS 시작 여백")}px`,
    "--cds-button-expressive-icon-padding-inline": `${requireMatch(button, /padding:\s*12px\s+([\d.]+px);/, "표현형 아이콘 여백")}`,
    "--cds-badge-indicator-radius": `${requireMatch(badge, /border-radius:\s*([\d.]+px);/, "배지 반경")}`,
    "--cds-action-set-quarter-max-inline-size": requireMatch(
      svelte,
      /\.bx--action-set\.bx--btn-set\.bx--action-set--row-triple\.bx--action-set--lg[^{}]*\{[^{}]*max-width:([^;}]+)/,
      "행동 묶음 최대 너비",
    ),
  };
}
