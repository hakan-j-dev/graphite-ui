// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 위치 계산과 묶인 Svelte 전용 caret·콘텐츠 치수는 고정 패키지 CSS에서 읽는다.
function declarations(source, selector) {
  const result = {};
  for (const [, selectors, body] of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (
      !selectors
        .split(",")
        .map((value) => value.trim())
        .includes(selector)
    )
      continue;
    for (const declaration of body.split(";")) {
      const index = declaration.indexOf(":");
      if (index > 0)
        result[declaration.slice(0, index)] = declaration.slice(index + 1);
    }
  }
  return result;
}
function required(rule, property, selector) {
  const value = rule[property];
  if (!value)
    throw new Error(`Portal 원본 형식이 바뀌었습니다: ${selector} ${property}`);
  return value;
}
export function extractPortalRules(svelteCss, popoverStyles) {
  const read = (selector, property) =>
    required(declarations(svelteCss, selector), property, selector);
  const contentSelector =
    ".bx--tooltip-portal[data-tooltip-type=icon] .bx--tooltip-portal__content";
  const content = declarations(svelteCss, contentSelector);
  const caret = declarations(
    svelteCss,
    ".bx--tooltip__trigger.bx--tooltip--top",
  );
  const portalCaret = declarations(svelteCss, ".bx--tooltip-portal__caret");
  const width = read(".bx--popover-contents", "max-width");
  const v11Width = popoverStyles.match(
    /max-inline-size:\s*convert\.to-rem\(([\d.]+)px\);/,
  )?.[1];
  if (!v11Width || width !== `${Number(v11Width) / 16}rem`)
    throw new Error("Popover Svelte·v11 최대 너비 대응이 바뀌었습니다.");
  const borderWidths = required(
    caret,
    "--cds-tooltip-caret-bw",
    "Tooltip caret",
  ).split(" ");
  return {
    "--cds-popover-svelte-max-width": width,
    "--cds-popover-svelte-caret-size": read(
      ".bx--popover--caret .bx--popover-contents:before",
      "width",
    ),
    "--cds-popover-svelte-caret-gap": read(
      ".bx--popover--caret",
      "--cds-popover-offset",
    ),
    "--cds-popover-svelte-shadow": read(".bx--popover-contents", "box-shadow"),
    "--cds-popover-svelte-caret-shadow": read(
      ".bx--popover--caret .bx--popover-contents:before",
      "box-shadow",
    ),
    "--cds-tooltip-icon-padding-block": required(
      content,
      "padding",
      contentSelector,
    ).split(" ")[0],
    "--cds-tooltip-icon-max-width": required(
      content,
      "max-width",
      contentSelector,
    ),
    "--cds-tooltip-icon-min-width": required(
      content,
      "min-width",
      contentSelector,
    ),
    "--cds-tooltip-icon-shadow": required(
      content,
      "box-shadow",
      contentSelector,
    ),
    "--cds-tooltip-icon-hidden-margin": read(
      ".bx--tooltip__trigger.bx--tooltip--a11y.bx--tooltip--hidden .bx--assistive-text",
      "margin",
    ),
    "--cds-tooltip-icon-caret-width": borderWidths[1],
    "--cds-tooltip-icon-caret-height": borderWidths[0],
    "--cds-tooltip-icon-caret-gap": required(
      caret,
      "--cds-tooltip-caret-top",
      "Tooltip caret",
    ).replace(/^-/, ""),
    "--cds-tooltip-icon-body-gap": required(
      caret,
      "--cds-tooltip-body-top",
      "Tooltip body",
    ).replace(/^-/, ""),
    "--cds-tooltip-portal-caret-space": required(
      portalCaret,
      "height",
      "PortalTooltip caret",
    ),
    "--cds-tooltip-portal-caret-border": required(
      portalCaret,
      portalCaret.border ? "border" : "border-right",
      "PortalTooltip caret",
    ).split(" ")[0],
    "--cds-tooltip-definition-portal-shadow": read(
      ".bx--tooltip-portal[data-tooltip-type=definition]",
      "filter",
    ),
  };
}

export function extractTooltipIconTypography(svelteCss, resetStyle) {
  const selector = ".bx--tooltip__trigger:not(.bx--btn--icon-only)";
  return {
    ...resetStyle,
    fontSize: required(
      declarations(svelteCss, selector),
      "font-size",
      selector,
    ),
  };
}
