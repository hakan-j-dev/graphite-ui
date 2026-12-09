// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Svelte의 상호작용 Tooltip 구조에는 v11 Tooltip에 없는 치수가 남아 있다.
function declaration(source, selector, property) {
  const block = source
    .split("}")
    .find(
      (part) =>
        part.split("{")[0] === selector &&
        part
          .split("{")[1]
          ?.split(";")
          .some((item) => item.startsWith(`${property}:`)),
    )
    ?.split("{")[1];
  const value = block
    ?.split(";")
    .find((part) => part.startsWith(`${property}:`))
    ?.slice(property.length + 1);
  if (!value)
    throw new Error(
      `Tooltip Svelte 원본 규격이 없습니다: ${selector} ${property}`,
    );
  return value;
}

export function extractTooltipContentTypography(source, styles) {
  return {
    ...styles.label01,
    fontSize: declaration(
      source,
      ".bx--tooltip__trigger:not(.bx--btn--icon-only)",
      "font-size",
    ),
  };
}

export function extractTooltipContentRules(source, toggletip) {
  const value = (selector, property) => declaration(source, selector, property);
  const pair = (direction, align) =>
    `.bx--tooltip.bx--tooltip--${direction}.bx--tooltip--align-${align}`;
  const verticalPair = (align) =>
    `${pair("top", align)},${pair("bottom", align)}`;
  const number = (value) => {
    const match = value.match(/\b(\d+)px\b/);
    if (!match) throw new Error("Tooltip 원본 정렬 계산식이 바뀌었습니다.");
    return `${Number(match[1]) / 16}rem`;
  };
  const caret = value(
    ".bx--tooltip .bx--tooltip__caret",
    "border-bottom",
  ).split(" ")[0];
  const max = toggletip.match(/max-inline-size:\s*(18rem);/)?.[1];
  if (!max) throw new Error("Toggletip 원본 최대 너비가 없습니다.");
  if (!toggletip.includes("'button-focus-color'"))
    throw new Error("Toggletip 원본 Button 포커스 속성이 없습니다.");
  return {
    "--cds-button-focus-color": "initial",
    "--cds-tooltip-box-min-inline-size": value(".bx--tooltip", "min-width"),
    "--cds-tooltip-box-max-inline-size": value(".bx--tooltip", "max-width"),
    "--cds-tooltip-box-caret-size": caret,
    "--cds-tooltip-box-align-offset": number(
      value(verticalPair("start"), "transform"),
    ),
    "--cds-tooltip-box-caret-align-offset": number(
      value(
        `${pair("top", "start")} .bx--tooltip__caret,${pair("bottom", "start")} .bx--tooltip__caret`,
        "margin-left",
      ),
    ),
    "--cds-tooltip-box-left-start-offset": number(
      value(pair("left", "start"), "transform"),
    ),
    "--cds-tooltip-box-left-end-offset": number(
      value(pair("left", "end"), "transform"),
    ),
    "--cds-tooltip-box-right-start-offset": number(
      value(pair("right", "start"), "transform"),
    ),
    "--cds-tooltip-box-right-end-offset": number(
      value(pair("right", "end"), "transform"),
    ),
    "--cds-tooltip-box-left-caret-start": number(
      value(`${pair("left", "start")} .bx--tooltip__caret`, "top"),
    ),
    "--cds-tooltip-box-left-caret-end": number(
      value(`${pair("left", "end")} .bx--tooltip__caret`, "bottom"),
    ),
    "--cds-tooltip-box-right-caret-start": number(
      value(`${pair("right", "start")} .bx--tooltip__caret`, "top"),
    ),
    "--cds-tooltip-box-right-caret-end": number(
      value(`${pair("right", "end")} .bx--tooltip__caret`, "bottom"),
    ),
    "--cds-toggletip-max-inline-size": max,
  };
}
