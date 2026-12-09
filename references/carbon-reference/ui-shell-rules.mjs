// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Svelte 전용 헤더 검색과 패널 제목은 고정 CSS의 고유 계약을 추출한다.
function declaration(source, selector, property) {
  const rule = source
    .split("}")
    .find((part) => part.split("{")[0] === selector)
    ?.split("{")[1];
  const value = rule
    ?.split(";")
    .find((part) => part.startsWith(property + ":"))
    ?.slice(property.length + 1);
  if (!value)
    throw new Error(
      "UI shell Svelte 원본 규격이 없습니다: " + selector + " " + property,
    );
  return value;
}

function transition(source, selector) {
  const raw = declaration(source, selector, "transition");
  const entries = raw.split(/,(?![^()]*\))/).map((part) => part.trim());
  const motions = entries.map((part) => {
    const match = part.match(
      /^[a-z-]+\s+([\d.]+(?:ms|s))\s+(cubic-bezier\([^)]+\))$/,
    );
    if (!match)
      throw new Error("UI shell 원본 transition 형식이 바뀌었습니다.");
    const milliseconds =
      Number.parseFloat(match[1]) * (match[1].endsWith("ms") ? 1 : 1000);
    return { duration: milliseconds + "ms", easing: match[2] };
  });
  const first = motions[0];
  if (
    !first ||
    motions.some(
      (value) =>
        value.duration !== first.duration || value.easing !== first.easing,
    )
  )
    throw new Error("UI shell 원본 transition의 공통 모션이 달라졌습니다.");
  return first;
}

export function extractHeaderSearchRules(svelte) {
  const input = transition(svelte, ".bx--header__search");
  const result = transition(svelte, ".bx--header-search-menu-item");
  const padding = declaration(
    svelte,
    ".bx--header-search-menu-item",
    "padding",
  ).split(" ");
  if (padding.length !== 2)
    throw new Error("HeaderSearch 결과의 padding 형식이 바뀌었습니다.");
  return {
    "--cds-header-panel-link-padding-block": declaration(
      svelte,
      ".bx--switcher__item-link",
      "padding",
    ).split(" ")[0],
    "--cds-header-panel-divider-width": declaration(
      svelte,
      ".bx--switcher__item--divider",
      "width",
    ),
    "--cds-header-search-max-width": declaration(
      svelte,
      ".bx--header__search",
      "max-width",
    ),
    "--cds-header-search-duration": input.duration,
    "--cds-header-search-easing": input.easing,
    "--cds-header-search-menu-shadow": declaration(
      svelte,
      ".bx--header-search-menu",
      "box-shadow",
    ),
    "--cds-header-search-menu-max-height": declaration(
      svelte,
      ".bx--header__search-menu-rich",
      "max-height",
    ),
    "--cds-header-search-result-padding-block": padding[0],
    "--cds-header-search-result-duration": result.duration,
    "--cds-header-search-result-easing": result.easing,
  };
}

export function extractHeaderSearchTypography(svelte) {
  const type = (selector) => ({
    fontFamily: "inherit",
    fontSize: declaration(svelte, selector, "font-size"),
    fontWeight: declaration(svelte, selector, "font-weight"),
    lineHeight: declaration(svelte, selector, "line-height"),
    letterSpacing: declaration(svelte, selector, "letter-spacing"),
  });
  return {
    headerSearchResult: type(".bx--header-search-menu-item"),
    headerSearchDescription: type(".bx--header-search-menu-description"),
    searchMenuHighlight: {
      fontFamily: "inherit",
      fontSize: "inherit",
      fontWeight: declaration(
        svelte,
        ".bx--search-menu-item__highlight",
        "font-weight",
      ),
      lineHeight: "inherit",
      letterSpacing: "inherit",
    },
    headerPanelDivider: {
      fontFamily: "inherit",
      fontSize: declaration(svelte, ".bx--header-panel-divider", "font-size"),
      fontWeight: "inherit",
      lineHeight: declaration(
        svelte,
        ".bx--header-panel-divider",
        "line-height",
      ),
      letterSpacing: declaration(
        svelte,
        ".bx--header-panel-divider",
        "letter-spacing",
      ),
    },
  };
}

// 탐색 메뉴의 고유 치수와 글자 규격은 v11 SCSS에서 추출한다.
export function extractHeaderNavRules(header) {
  const value = (pattern, label) => {
    const found = header.match(pattern)?.[1];
    if (!found) throw new Error("HeaderNav 원본 규격이 없습니다: " + label);
    return found;
  };
  const menu = value(
    /\+ \.#\{\$prefix\}--header__menu\s*\{([\s\S]*?)\n\s*\}/,
    "펼친 메뉴",
  );
  const width = menu.match(/inline-size:\s*mini-units\(([\d.]+)\)/)?.[1];
  const shadow = menu.match(/box-shadow:\s*([^;]+);/)?.[1];
  const current = value(/block-size:\s*(3px);/, "현재 항목 표시");
  const focused = value(/inline-size:\s*(5px);/, "포커스 표시");
  if (!shadow || !width)
    throw new Error("HeaderNav 펼친 메뉴 규격이 없습니다.");
  return {
    "--cds-header-nav-menu-width": Number(width) / 2 + "rem",
    "--cds-header-nav-menu-shadow": shadow,
    "--cds-header-nav-current-indicator-size": current,
    "--cds-header-nav-focus-indicator-size": focused,
  };
}

export function extractHeaderNavTypography(header) {
  const rule = header.match(
    /a\.#\{\$prefix\}--header__menu-item\s*\{([\s\S]*?)\n\s*\}/,
  )?.[1];
  const value = (property) => {
    const found = rule?.match(new RegExp(property + ":\\s*([^;]+);"))?.[1];
    if (!found)
      throw new Error("HeaderNav 원본 글자 규격이 없습니다: " + property);
    return found.replace(
      /convert\.to-rem\((\d+)px\)/g,
      (_, pixels) => Number(pixels) / 16 + "rem",
    );
  };
  return {
    uiShellNavItem: {
      fontFamily: "inherit",
      fontSize: value("font-size"),
      fontWeight: value("font-weight"),
      lineHeight: value("line-height"),
      letterSpacing: value("letter-spacing"),
    },
  };
}
