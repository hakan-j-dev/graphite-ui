// Copyright IBM Corp. 2020, 2026. Apache-2.0.
// 메뉴의 고유 너비와 공통 그림자를 고정 Carbon 원본에서 추출한다.
export function extractMenuRules({ menu, shadow, menuButton, comboButton }) {
  const root = menu.match(/\.#{\$prefix}--menu\s*\{([\s\S]*?)\n\s*\}/)?.[1];
  const dimension = (name) => {
    const value = root?.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1];
    if (!value) throw new Error(`Menu 원본 ${name} 규격을 찾지 못했습니다.`);
    return value;
  };
  const boxShadow = shadow.match(
    /@mixin box-shadow\s*\{\s*box-shadow:\s*([^;]+);/,
  )?.[1];
  if (!boxShadow) throw new Error("Menu 원본 그림자를 찾지 못했습니다.");
  const withIcons = menu.match(
    /--menu--with-icons\s*\{\s*min-inline-size:\s*([^;]+);/,
  )?.[1];
  const buttonMin = menuButton?.match(/min-inline-size:\s*([^;]+);/)?.[1];
  const comboGap = comboButton?.match(
    /column-gap:\s*convert.to-rem\(([^)]+)\);/,
  )?.[1];
  if (!withIcons || !buttonMin || !comboGap)
    throw new Error("Menu 버튼 원본 규격을 찾지 못했습니다.");
  return {
    "--cds-menu-icons-min-inline-size": withIcons,
    "--cds-menu-button-min-inline-size": buttonMin,
    "--cds-combo-button-gap": comboGap,
    "--cds-menu-min-inline-size": dimension("min-inline-size"),
    "--cds-menu-max-inline-size": dimension("max-inline-size"),
    "--cds-menu-shadow": boxShadow.replace(
      "theme.$shadow",
      "var(--cds-shadow)",
    ),
  };
}

export function extractOverflowMenuRules(overflow) {
  const bottom = overflow.match(
    /data-floating-menu-direction='bottom'[\s\S]*?::after\s*\{([\s\S]*?)\}/,
  )?.[1];
  const connector = bottom?.match(
    /block-size:\s*convert.to-rem\(([^)]+)\)/,
  )?.[1];
  const action = overflow.match(
    /--overflow-menu-options__btn\s*\{([\s\S]*?)\n\s*\}/,
  )?.[1];
  const maxAction = action?.match(/max-inline-size:\s*([^;]+);/)?.[1];
  if (!connector || !maxAction)
    throw new Error("OverflowMenu 원본 연결부 규격을 찾지 못했습니다.");
  return {
    "--cds-overflow-menu-connector-size": connector,
    "--cds-overflow-menu-action-max-inline-size": maxAction,
  };
}
