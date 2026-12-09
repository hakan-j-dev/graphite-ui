// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// PageHeader와 공개 레이아웃 부품의 고유 규격만 고정 Svelte CSS에서 읽는다.
function readDeclaration(source, selector, property) {
  const values = [];
  for (const [, prelude, body] of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (
      !prelude
        .trim()
        .split(",")
        .map((value) => value.trim())
        .includes(selector)
    )
      continue;
    for (const declaration of body.split(";")) {
      const split = declaration.indexOf(":");
      if (declaration.slice(0, split).trim() === property)
        values.push(declaration.slice(split + 1).trim());
    }
  }
  if (values.length !== 1)
    throw new Error(
      `레이아웃 부품 원본이 바뀌었습니다: ${selector}/${property}`,
    );
  return values[0];
}

// 고정 Text의 성공 색은 v11 support-success와 다르므로 해당 부품의 실제 값을 보존한다.
export function extractTextComponentTokens(sources) {
  const values = {};
  for (const name of ["white", "g10", "g90", "g100"]) {
    if (typeof sources[name] !== "string")
      throw new Error(`Text 성공 색의 원본 테마가 없습니다: ${name}`);
    const color = readDeclaration(
      sources[name],
      ".bx--type-text-success",
      "color",
    );
    if (!/^#[\da-f]{3,8}$/i.test(color))
      throw new Error(`Text 성공 색의 원본 구성이 바뀌었습니다: ${name}`);
    values[name === "white" ? "whiteTheme" : name] = color;
  }
  return { textSuccess: values };
}

export function extractLayoutPrimitiveRules(source) {
  const declaration = (selector, property) =>
    readDeclaration(source, selector, property);
  const variants = {};
  for (const [, comparison, width, direction, breakpoint] of source.matchAll(
    /@media\s*\((min|max)-width:\s*([\d.]+rem)\)\s*\{\s*\.bx--box-hide-(below|above)-(sm|md|lg|xlg|max)\s*\{\s*display:\s*none;?\s*\}\s*\}/g,
  )) {
    const name = `box-hide-${direction}-${breakpoint}`;
    if (Object.hasOwn(variants, name))
      throw new Error(`Box 표시 경계가 중복됐습니다: ${name}`);
    variants[name] = `(width ${comparison === "min" ? ">=" : "<="} ${width})`;
  }
  if (
    Object.keys(variants).length !== 8 ||
    (source.match(/\.bx--box-hide-(?:below|above)-[\w-]+/g) ?? []).length !== 8
  )
    throw new Error("Box의 여덟 표시 경계를 확인할 수 없습니다.");
  const gridQueries = [];
  const gridSelectors = new Set([
    ".bx--page-header--grid>.bx--page-header__content",
    ".bx--page-header--grid+.bx--page-header__body",
  ]);
  for (const [, width, prelude, body] of source.matchAll(
    /@media\s*\(min-width:\s*([\d.]+rem)\)\s*\{\s*([^{}]+)\{([^{}]*)\}\s*\}/g,
  )) {
    const selectors = prelude
      .trim()
      .split(",")
      .map((value) => value.trim());
    if (
      selectors.length === gridSelectors.size &&
      selectors.every((selector) => gridSelectors.has(selector)) &&
      /padding-left:/.test(body) &&
      /padding-right:/.test(body)
    )
      gridQueries.push(width);
  }
  if (gridQueries.length !== 2)
    throw new Error("PageHeader Grid의 두 전환 경계를 확인할 수 없습니다.");
  const gridMax = gridQueries
    .sort((a, b) => Number.parseFloat(a) - Number.parseFloat(b))
    .at(-1);
  variants["page-header-grid-max"] = `(width >= ${gridMax})`;
  const typography = {};
  for (const name of ["light", "regular", "semibold"])
    typography[`textWeight${name[0].toUpperCase()}${name.slice(1)}`] = {
      fontWeight: declaration(`.bx--type-${name}`, "font-weight"),
    };
  typography.textItalic = {
    fontStyle: declaration(".bx--type-italic", "font-style"),
  };
  for (const family of [
    "mono",
    "sans",
    "serif",
    "sans-condensed",
    "sans-hebrew",
  ]) {
    const fontFamily = declaration(`.bx--type-${family}`, "font-family");
    typography[
      `textFamily${family
        .split("-")
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join("")}`
    ] = {
      fontFamily,
    };
  }
  const defaultPadding = declaration(
    ".bx--page-header",
    "--ccs-page-header-padding-block",
  );
  const smallPadding = declaration(
    ".bx--page-header--sm",
    "--ccs-page-header-padding-block",
  );
  if (
    defaultPadding !==
      declaration(".bx--page-header", "--ccs-page-header-row-gap") ||
    smallPadding !==
      declaration(".bx--page-header--sm", "--ccs-page-header-row-gap")
  )
    throw new Error("PageHeader의 본문 간격과 외곽 여백 관계가 바뀌었습니다.");
  return {
    properties: {
      "--cds-box-shadow": declaration(".bx--box-shadow", "box-shadow"),
      "--cds-page-header-padding-block": defaultPadding,
      "--cds-page-header-small-padding-block": smallPadding,
      "--cds-page-header-eyebrow-gap": declaration(
        ".bx--page-header__eyebrow",
        "gap",
      ),
      "--cds-page-header-description-max-inline-size": declaration(
        ".bx--page-header__description",
        "max-width",
      ),
    },
    typography,
    variants,
  };
}
