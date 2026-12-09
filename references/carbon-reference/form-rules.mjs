// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Form의 label 행간과 Svelte 전용 FormGroup 치수를 고정 원본에서 추출한다.
export function extractFormTypography(source, typeStyles) {
  const label = source.match(
    /\n {2}\.#\{\$prefix\}--label \{([\s\S]*?)\n {2}\}/,
  )?.[1];
  const style = label?.match(/@include type-style\('([^']+)'\)/)?.[1];
  const lineHeight = label?.match(/line-height:\s*([^;]+);/)?.[1];
  if (style !== "label-01" || !lineHeight)
    throw new Error("Form label 원본 글자 형식이 바뀌었습니다.");
  return { ...typeStyles.label01, lineHeight };
}

export function extractFormRules(source) {
  const read = (selector, property) => {
    const rule = source
      .split("}")
      .find((part) => part.split("{")[0] === selector)
      ?.split("{")[1];
    const value = rule
      ?.split(";")
      .find((declaration) => declaration.startsWith(`${property}:`))
      ?.slice(property.length + 1);
    if (!value)
      throw new Error(
        `Form Svelte 원본 치수가 없습니다: ${selector} ${property}`,
      );
    return value;
  };
  const iconMargin = read(".bx--form__requirement-icon", "margin").split(" ");
  if (iconMargin.length !== 4)
    throw new Error("FormGroup 아이콘 여백 형식이 바뀌었습니다.");
  return {
    "--cds-form-group-icon-margin-top": iconMargin[0],
    "--cds-form-group-icon-margin-left": iconMargin[3],
    "--cds-fluid-form-label-offset": read(".bx--form--fluid .bx--label", "top"),
  };
}
