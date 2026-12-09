// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 목록 필드와 AI 장식에 있는 고유 치수를 고정 SCSS에서 읽는다.
const PIXELS_PER_REM = 16;
function required(source, pattern, label) {
  const match = source.match(pattern);
  if (!match) throw new Error(`ListBox 원본 ${label}을 찾지 못했습니다.`);
  return match[1];
}
const rem = (source, pattern, label) =>
  `${Number(required(source, pattern, label)) / PIXELS_PER_REM}rem`;
const css = (value) =>
  value
    .replace(/\$([\w-]+)/g, "var(--cds-$1)")
    .replace(
      /([\d.]+)px/g,
      (_, value) => `${Number(value) / PIXELS_PER_REM}rem`,
    );
export function extractListBoxRules({ listBox, fluid }) {
  const ai = listBox.split("// AILabel styles")[1];
  const fluidAI = fluid.split("// AILabel styles")[1];
  if (!ai || !fluidAI) throw new Error("ListBox AI 원본 구성이 바뀌었습니다.");
  return {
    "--cds-list-box-filled-padding": rem(
      listBox,
      /padding-inline-end:\s*convert\.to-rem\((70)px\)/,
      "선택된 입력 여백",
    ),
    "--cds-list-box-filled-status-padding": rem(
      listBox,
      /padding-inline-end:\s*convert\.to-rem\((105)px\)/,
      "선택된 오류 입력 여백",
    ),
    "--cds-list-box-filled-status-offset": rem(
      listBox,
      /inset-inline-end:\s*convert\.to-rem\((82)px\)/,
      "선택된 상태 아이콘 위치",
    ),
    "--cds-list-box-selection-inline-offset": rem(
      listBox,
      /inset-inline-end:\s*convert\.to-rem\((45)px\)/,
      "선택 해제 위치",
    ),
    "--cds-list-box-selection-divider-margin": rem(
      listBox,
      /margin-inline-start:\s*convert\.to-rem\((33)px\)/,
      "선택 해제 구분선 위치",
    ),
    "--cds-list-box-ai-inline-offset": css(
      required(
        ai,
        /inset-inline-end:\s*(calc\(\$spacing-08\s*\+\s*[\d.]+px\))/,
        "AI 위치",
      ),
    ),
    "--cds-list-box-ai-selected-inline-offset": css(
      required(
        ai,
        /inset-inline-end:\s*(calc\(\$spacing-10\s*\+\s*[\d.]+px\))/,
        "선택 해제가 있는 AI 위치",
      ),
    ),
    "--cds-list-box-ai-block-margin": rem(
      ai,
      /margin-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
      "AI 보정",
    ),
    "--cds-list-box-ai-divider-offset": rem(
      ai,
      /inset-inline-end:\s*convert\.to-rem\(-([\d.]+)px\)/,
      "AI 구분선 위치",
    ),
    "--cds-list-box-ai-status-offset": rem(
      ai,
      /inset-inline-end:\s*convert\.to-rem\((81)px\)/,
      "AI 상태 아이콘 위치",
    ),
    "--cds-list-box-ai-selected-status-offset": rem(
      ai,
      /inset-inline-end:\s*convert\.to-rem\((114)px\)/,
      "선택 해제가 있는 AI 상태 위치",
    ),
    "--cds-list-box-ai-filled-status-padding": rem(
      ai,
      /padding-inline-end:\s*convert\.to-rem\((137)px\)/,
      "AI 선택된 오류 입력 여백",
    ),
    "--cds-fluid-list-box-ai-block-offset": rem(
      fluidAI,
      /inset-block-start:\s*convert\.to-rem\(([\d.]+)px\)/,
      "Fluid AI 위치",
    ),
    "--cds-fluid-list-box-ai-filled-status-padding": rem(
      fluidAI,
      /padding-inline-end:\s*convert\.to-rem\((88)px\)/,
      "Fluid AI 선택된 오류 입력 여백",
    ),
    "--cds-fluid-list-box-selection-inline-offset": rem(
      fluidAI,
      /inset-inline-end:\s*convert\.to-rem\((41)px\)/,
      "Fluid 선택 해제 위치",
    ),
  };
}
