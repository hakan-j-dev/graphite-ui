// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Data table의 AI 배경과 행 조합에 필요한 고유 치수만 고정 원본에서 읽는다.
const variables = (value) =>
  value
    .replaceAll(/\/\/[^\n]*/g, "")
    .replaceAll("theme.$", "$")
    .replaceAll("$span", "50%")
    .replaceAll(/\$([\w-]+)/g, "var(--cds-$1)")
    .replaceAll(/\s+/g, " ")
    .trim();

function required(source, pattern, name) {
  const match = source.match(pattern);
  if (!match) throw new Error(`Data table AI 원본 ${name}을 찾지 못했습니다.`);
  return match[1];
}

export function extractDataTableAIRules({
  table,
  sort,
  expandable,
  aiGradient,
}) {
  const mixin = required(
    aiGradient,
    /@mixin ai-table-gradient[^{]+\{([\s\S]*?)\n\}/,
    "그라데이션",
  );
  const branches = new Map(
    [
      ...mixin.matchAll(
        /(?:@if|@else if)\s+\$type == '([^']+)'\s*\{([\s\S]*?)\}/g,
      ),
    ].map((match) => [match[1], match[2]]),
  );
  const background = (branch) =>
    variables(required(branch ?? "", /background:\s*([\s\S]*?);/, "배경 선언"));
  const defaultBranch = required(mixin, /@else\s*\{([\s\S]*?)\}/, "기본 배경");
  const rem = (source, pattern, name) =>
    `${Number(required(source, pattern, name)) / 16}rem`;
  required(
    sort,
    /table-sort__header--decorator[\s\S]*?padding-inline-end:\s*(\$spacing-06)/,
    "정렬 장식 간격",
  );
  return {
    "--cds-data-table-ai-background": background(defaultBranch),
    "--cds-data-table-ai-hover-background": background(branches.get("hover")),
    "--cds-data-table-ai-selected-background": background(
      branches.get("selected"),
    ),
    "--cds-data-table-ai-full-background": background(
      branches.get("full-table"),
    ),
    "--cds-data-table-ai-border-background": variables(
      required(
        table,
        /data-table-container--ai-enabled::after\s*\{[\s\S]*?background-image:\s*([^;]+);/,
        "전체 표 테두리",
      ),
    ),
    "--cds-data-table-ai-border-size": required(
      table,
      /data-table-container--ai-enabled\s*\{[\s\S]*?padding:\s*([^;]+);/,
      "전체 표 테두리 두께",
    ),
    "--cds-data-table-ai-row-shadow": variables(
      required(
        table,
        /data-table--ai-label-row\s*\{\s*box-shadow:\s*([^;]+);/,
        "행 안쪽 테두리",
      ),
    ),
    "--cds-data-table-ai-header-shadow": variables(
      required(
        table,
        /th:has\(\.#\{\$prefix\}--table-header-label--ai-label\)\s*\{\s*box-shadow:\s*([^;]+);/,
        "머리글 안쪽 테두리",
      ),
    ),
    "--cds-data-table-ai-decorator-xl-offset": required(
      table,
      /table-column-decorator\s*\n\s*\.#\{\$prefix\}--decorator\s*\{\s*transform:\s*translateY\(([^)]+)\)/,
      "큰 행 장식 위치",
    ),
    "--cds-data-table-expanded-padding": required(
      expandable,
      /parent-row\.#\{\$prefix\}--expandable-row\s*\+ tr\[data-child-row\] td\s*\{[\s\S]*?padding-inline-start:\s*([^;]+);/,
      "확장 본문 간격",
    ),
    "--cds-data-table-expanded-control-padding": rem(
      expandable,
      /padding-inline-start:\s*convert\.to-rem\((88)px\)/,
      "장식 또는 선택이 있는 확장 본문 간격",
    ),
    "--cds-data-table-expanded-two-control-padding": rem(
      expandable,
      /padding-inline-start:\s*convert\.to-rem\((120)px\)/,
      "장식과 선택이 있는 확장 본문 간격",
    ),
    "--cds-data-table-cell-padding-block-start": rem(
      table,
      /data-table--md td,[\s\S]*?padding-block:\s*convert\.to-rem\((\d+)px\)/,
      "셀 위쪽 여백",
    ),
    "--cds-data-table-cell-padding-block-end": rem(
      table,
      /data-table--md td,[\s\S]*?padding-block:\s*convert\.to-rem\(\d+px\)\s*convert\.to-rem\((\d+)px\)/,
      "셀 아래쪽 여백",
    ),
    "--cds-data-table-header-label-padding-block": rem(
      table,
      /data-table--md \.#\{\$prefix\}--table-header-label,[\s\S]*?padding-block:\s*convert\.to-rem\((\d+)px\)/,
      "머리글 내용 여백",
    ),
    "--cds-data-table-expand-xl-padding-block-start": rem(
      table,
      /data-table--xl tbody td\.#\{\$prefix\}--table-expand\s*\{[\s\S]*?padding-block:\s*convert\.to-rem\((\d+)px\)/,
      "큰 행 확장 버튼 위쪽 여백",
    ),
    "--cds-data-table-expand-xl-padding-block-end": rem(
      table,
      /data-table--xl tbody td\.#\{\$prefix\}--table-expand\s*\{[\s\S]*?padding-block:\s*convert\.to-rem\(\d+px\)\s*convert\.to-rem\((\d+)px\)/,
      "큰 행 확장 버튼 아래쪽 여백",
    ),
    "--cds-data-table-selection-padding-block": rem(
      table,
      /data-table--md:not\([\s\S]*?th\.#\{\$prefix\}--table-column-checkbox\s*\{\s*padding-block:\s*convert\.to-rem\((\d+)px\)/,
      "선택 셀 위아래 여백",
    ),
    "--cds-data-table-selection-adjacent-padding": rem(
      expandable,
      /table-expand\s*\n\s*\+ \.#\{\$prefix\}--table-column-checkbox\s*\{\s*padding-inline:\s*convert\.to-rem\((\d+)px\)/,
      "확장 버튼 옆 선택 셀 간격",
    ),
    "--cds-data-table-selection-xl-padding-block-start": rem(
      table,
      /data-table--xl \.#\{\$prefix\}--table-column-checkbox\s*\{\s*padding-block-start:\s*convert\.to-rem\((\d+)px\)/,
      "큰 행 선택 셀 위쪽 여백",
    ),
  };
}
