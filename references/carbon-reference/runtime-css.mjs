import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const kebab = (name) =>
  name.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
const header = (snapshot, packages, detail) => `/*
생성 파일. 직접 수정하지 않는다.
출처: ${packages.map((name) => `${name} ${snapshot.sources[name].version}`).join(", ")}.
${detail}
생성: npm --prefix references/carbon-reference run export:tokens
라이선스: references/carbon-reference/licenses/Apache-2.0.txt
*/\n\n`;

const entries = (value) =>
  Object.entries(value).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
const declarations = (values, indent = "  ") =>
  entries(values)
    .map(([name, value]) => `${indent}${name}: ${value};`)
    .join("\n");
const block = (selector, values) =>
  `${selector} {\n${declarations(values)}\n}\n`;
const orderedBreakpoints = (snapshot) =>
  Object.entries(snapshot.layout.breakpoints).sort(
    ([, left], [, right]) => parseFloat(left.width) - parseFloat(right.width),
  );

export function generateColors(snapshot) {
  const { values, layerSets } = snapshot.themes;
  const layer = (level) =>
    Object.fromEntries(
      entries({
        ...layerSets,
        // _data-table.scss의 본문 경계는 배경보다 한 단계 안쪽의 토큰을 쓴다.
        "data-table-border": [
          "border-subtle-01",
          "border-subtle-02",
          "border-subtle-03",
        ],
      }).map(([name, tokens]) => {
        const token = tokens[level - 1];
        for (const theme of Object.values(values)) {
          if (!Object.keys(theme.colors).some((name) => kebab(name) === token))
            throw new Error(`원본 층 색상 토큰이 없습니다: ${token}`);
        }
        return [`--cds-${name}`, `var(--cds-${token})`];
      }),
    );
  const theme = (name) => ({
    ...Object.fromEntries(
      entries({
        ...values[name].colors,
        ...values[name].buttons,
        ...values[name].components,
      }).map(([token, value]) => [`--cds-${kebab(token)}`, value]),
    ),
    "--cds-color-scheme": values[name].colorScheme,
    "color-scheme": values[name].colorScheme,
    ...layer(1),
  });
  const automaticDark = block(
    ':root:not([data-theme]), :root[data-theme="system"]',
    theme("g100"),
  )
    .split("\n")
    .map((line) => (line ? `  ${line}` : line))
    .join("\n");
  const themeSelectors = {
    white: '[data-theme="white"], [data-theme="light"]',
    g10: '[data-theme="g10"]',
    g90: '[data-theme="g90"]',
    g100: '[data-theme="g100"], [data-theme="dark"]',
  };
  const themeTokens = Object.keys({
    ...values.white.colors,
    ...values.white.buttons,
    ...values.white.components,
  }).map(kebab);
  const tailwind = Object.fromEntries(
    [
      ...new Set([
        ...themeTokens,
        ...Object.keys(layerSets),
        "data-table-border",
      ]),
    ]
      .sort()
      .map((name) => [`--color-${name}`, `var(--cds-${name})`]),
  );
  return (
    header(
      snapshot,
      ["@carbon/themes", "@carbon/styles", "carbon-components-svelte"],
      "4개 테마와 원본 Layer 집합. 기본 테마는 white이며 시스템 다크 모드는 g100을 사용한다.",
    ) +
    block(":root", theme("white")) +
    "\n" +
    `@media (prefers-color-scheme: dark) {\n${automaticDark}}\n\n` +
    Object.entries(themeSelectors)
      .map(([name, selector]) => block(selector, theme(name)))
      .join("\n") +
    "\n" +
    [1, 2, 3]
      .map((level) => block(`[data-layer="${level}"]`, layer(level)))
      .join("\n") +
    "\n" +
    block("@theme inline", tailwind)
  );
}

const typeProperty = (name) => kebab(name);

export function generateType(snapshot) {
  const type = require("@carbon/type");
  const styles = { ...snapshot.typography.fixed, ...snapshot.typography.fluid };
  const base = {};
  const media = new Map();
  const utilities = [];
  const tailwind = {};
  for (const [name, style] of entries(styles)) {
    const token = kebab(name);
    const ordered = style.breakpoints
      ? {
          ...style,
          breakpoints: Object.fromEntries(
            orderedBreakpoints(snapshot)
              .filter(([key]) => style.breakpoints[key])
              .map(([key]) => [key, style.breakpoints[key]]),
          ),
        }
      : style;
    // 원본 JavaScript 계산을 사용하므로 보간식과 전환점의 값을 직접 만들지 않는다.
    const runtime = style.breakpoints ? type.fluid(ordered) : ordered;
    const rootStyle = Object.fromEntries(
      Object.entries(runtime).filter(
        ([property]) => !property.startsWith("@media"),
      ),
    );
    const family =
      style.fontFamily === snapshot.typography.fontFamilies.mono
        ? "var(--font-mono)"
        : style.fontFamily === snapshot.typography.fontFamilies.serif
          ? "var(--font-serif)"
          : "var(--font-sans)";
    rootStyle.fontFamily = family;
    // 도움말은 웹 Type sets의 Regular를 적용해 부모 제목의 굵기를 상속하지 않는다.
    if (name === "helperText01" || name === "helperText02")
      rootStyle.fontWeight = snapshot.typography.fontWeights.regular;
    // Carbon 웹 Type sets의 고정 행간. 배포 CSS가 반올림한 배율 대신 원래 비율을 사용한다.
    if (name === "heading06" || name === "productiveHeading06")
      rootStyle.lineHeight = 50 / 42;
    if (name === "heading07" || name === "productiveHeading07")
      rootStyle.lineHeight = 64 / 54;
    const cssStyle = {};
    for (const [property, value] of entries(rootStyle)) {
      if (value === undefined || typeof value === "object")
        throw new Error(`지원하지 않는 원본 글자 속성: ${name}.${property}`);
      const cssProperty = typeProperty(property);
      const variable = `--cds-${token}-${cssProperty}`;
      base[variable] = value;
      cssStyle[cssProperty] = `var(${variable})`;
      if (property === "fontSize")
        tailwind[`--text-${token}`] = `var(${variable})`;
      else if (["lineHeight", "fontWeight", "letterSpacing"].includes(property))
        tailwind[`--text-${token}--${cssProperty}`] = `var(${variable})`;
    }
    for (const [query, overrides] of Object.entries(runtime)) {
      if (!query.startsWith("@media")) continue;
      if (!media.has(query)) media.set(query, {});
      for (const [property, value] of Object.entries(overrides))
        media.get(query)[`--cds-${token}-${typeProperty(property)}`] = value;
    }
    utilities.push(block(`@utility type-${token}`, cssStyle));
  }
  // 공통 Carbon 역할은 바꾸지 않고, 원본 컴포넌트 SCSS의 글자 규격을 별도 유틸리티로 제공한다.
  for (const [name, style] of entries(snapshot.typography.components.values)) {
    utilities.push(
      block(`@utility type-${kebab(name)}`, {
        ...(Object.hasOwn(style, "fontSize")
          ? { "font-family": "var(--font-sans)" }
          : {}),
        ...Object.fromEntries(
          entries(style).map(([property, value]) => [
            typeProperty(property),
            value,
          ]),
        ),
      }),
    );
  }
  for (const [weight, value] of entries(snapshot.typography.fontWeights)) {
    base[`--cds-font-weight-${kebab(weight)}`] = value;
    tailwind[`--font-weight-${kebab(weight)}`] =
      `var(--cds-font-weight-${kebab(weight)})`;
  }
  const fonts = {
    "--font-sans": `var(--font-family-sans, ${snapshot.typography.fontFamilies.sans})`,
    "--font-mono": snapshot.typography.fontFamilies.mono,
    "--font-serif": snapshot.typography.fontFamilies.serif,
  };
  const queries = [...media.entries()].sort(
    ([left], [right]) =>
      parseFloat(left.match(/[\d.]+rem/)[0]) -
      parseFloat(right.match(/[\d.]+rem/)[0]),
  );
  return (
    header(
      snapshot,
      [
        "@carbon/type",
        "@carbon/layout",
        "@carbon/styles",
        "carbon-components-svelte",
      ],
      "고정·유동 글자 전체와 컴포넌트 SCSS의 글자 규격을 생성한다. 기본 sans 서체는 IBM Plex Sans이며 앱의 --font-family-sans로 바꿀 수 있다. 명시한 컴포넌트 글꼴 계열은 원본을 유지한다. 도움말의 굵기와 큰 제목의 행간은 웹 Type sets를 따른다.",
    ) +
    `@layer base {\n  :where(body) {\n${declarations(snapshot.typography.rendering, "    ")}\n  }\n}\n\n` +
    block("@theme", fonts) +
    "\n" +
    block(":root", base) +
    "\n" +
    queries
      .map(
        ([query, values]) =>
          `${query} {\n${block(":root", values)
            .split("\n")
            .map((line) => (line ? `  ${line}` : line))
            .join("\n")}}\n`,
      )
      .join("\n") +
    "\n" +
    block("@theme inline", tailwind) +
    "\n" +
    utilities.join("\n")
  );
}

export function generateFoundations(snapshot) {
  const { layout, grid } = snapshot;
  for (const [name, value] of entries(snapshot.componentStyles.properties)) {
    if (!/^--cds-[\w-]+$/.test(name) || typeof value !== "string")
      throw new Error(
        `부품 고유 CSS 속성은 이름과 문자열 값이어야 합니다: ${name}`,
      );
  }
  const breakpoints = orderedBreakpoints(snapshot);
  const sizeNames = {
    XSmall: "xs",
    Small: "sm",
    Medium: "md",
    Large: "lg",
    XLarge: "xl",
    "2XLarge": "2xl",
  };
  const root = {
    ...snapshot.componentStyles.properties,
    // Carbon 웹 Popover > Specifications > Structure의 최대 너비.
    "--cds-popover-max-inline-size": "22rem",
    // Carbon 웹 Structured list > Specifications > Structure의 공통 최소 너비.
    "--cds-structured-list-min-inline-size": "31.25rem",
    "--cds-grid-gutter": grid.gutter,
    "--cds-grid-columns": breakpoints[0][1].columns,
    "--cds-grid-margin": breakpoints[0][1].margin,
    ...Object.fromEntries(
      entries(layout.spacing).map(([name, value]) => [
        `--cds-${kebab(name)}`,
        value,
      ]),
    ),
    ...Object.fromEntries(
      entries(layout.fluidSpacing).map(([name, value]) => [
        `--cds-${kebab(name)}`,
        value,
      ]),
    ),
    ...Object.fromEntries(
      entries(layout.sizes).map(([name, value]) => [
        `--cds-size-${sizeNames[name]}`,
        value,
      ]),
    ),
    ...Object.fromEntries(
      entries(layout.iconSize).map(([name, value]) => [
        `--cds-${kebab(name)}`,
        value,
      ]),
    ),
    ...Object.fromEntries(
      entries(layout.borderRadius).map(([name, value]) => [
        `--cds-${name}`,
        value,
      ]),
    ),
  };
  const theme = {
    "--breakpoint-*": "initial",
    ...Object.fromEntries(
      breakpoints.map(([name, value]) => [`--breakpoint-${name}`, value.width]),
    ),
    "--container-grid": breakpoints.at(-1)[1].width,
  };
  const inline = {
    ...Object.fromEntries(
      entries(layout.spacing).map(([name]) => [
        `--spacing-${name.slice("spacing".length)}`,
        `var(--cds-${kebab(name)})`,
      ]),
    ),
    ...Object.fromEntries(
      entries(layout.fluidSpacing).map(([name]) => [
        `--spacing-fluid-${name.slice("fluidSpacing".length)}`,
        `var(--cds-${kebab(name)})`,
      ]),
    ),
    ...Object.fromEntries(
      Object.values(sizeNames).map((name) => [
        `--spacing-size-${name}`,
        `var(--cds-size-${name})`,
      ]),
    ),
    ...Object.fromEntries(
      entries(layout.iconSize).map(([name]) => [
        `--spacing-icon-${name.slice("iconSize".length)}`,
        `var(--cds-${kebab(name)})`,
      ]),
    ),
    ...Object.fromEntries(
      entries(layout.borderRadius).map(([name]) => [
        `--radius-${name.slice("border-radius-".length)}`,
        `var(--cds-${name})`,
      ]),
    ),
  };
  return (
    header(
      snapshot,
      [
        "@carbon/layout",
        "@carbon/grid",
        "@carbon/styles",
        "carbon-components-svelte",
      ],
      "원본 간격·크기·breakpoint와 2x CSS Grid를 연결한다. Grid 열의 거터는 원본처럼 grid-2x-column에 적용한다.",
    ) +
    block(":root", root) +
    "\n" +
    entries(snapshot.componentStyles.variants ?? {})
      .map(
        ([name, query]) =>
          `@custom-variant ${name} (${query.startsWith("@container ") ? query : `@media ${query}`});`,
      )
      .join("\n") +
    "\n" +
    entries(snapshot.componentStyles.utilities)
      .map(([name, values]) => block(`@utility ${name}`, values))
      .join("\n") +
    "\n" +
    breakpoints
      .slice(1)
      .map(
        ([, point]) =>
          `@media (min-width: ${point.width}) {\n${block(":root", {
            "--cds-grid-columns": point.columns,
            "--cds-grid-margin": point.margin,
          })
            .split("\n")
            .map((line) => (line ? `  ${line}` : line))
            .join("\n")}}\n`,
      )
      .join("\n") +
    "\n" +
    block("@theme", theme) +
    "\n" +
    block("@theme inline", inline) +
    `
/* @carbon/grid/scss/_css-grid.scss의 기본 그리드와 열 거터를 같은 구조로 연결한다. */
@utility grid-2x {
  --cds-grid-gutter-start: calc(var(--cds-grid-gutter) / 2);
  --cds-grid-gutter-end: calc(var(--cds-grid-gutter) / 2);
  --cds-grid-column-hang: calc(var(--cds-grid-gutter) / 2);
  display: grid;
  box-sizing: border-box;
  grid-template-columns: repeat(var(--cds-grid-columns), minmax(0, 1fr));
  inline-size: 100%;
  margin-inline: auto;
  max-inline-size: ${breakpoints.at(-1)[1].width};
  padding-inline: var(--cds-grid-margin);
}

@utility grid-2x-column {
  --cds-grid-mode-start: var(--cds-grid-gutter-start);
  --cds-grid-mode-end: var(--cds-grid-gutter-end);
  margin-inline: var(--cds-grid-gutter-start) var(--cds-grid-gutter-end);

  [dir="rtl"] & {
    margin-inline: var(--cds-grid-gutter-end) var(--cds-grid-gutter-start);
  }
}

@utility grid-2x-narrow {
  --cds-grid-gutter-start: 0rem;
}

@utility grid-2x-condensed {
  --cds-grid-gutter: ${grid.gutterCondensed};
  --cds-grid-column-hang: calc(${grid.gutter} / 2 - ${grid.gutterCondensed} / 2);
}

@utility grid-2x-full {
  max-inline-size: 100%;
}

@utility grid-2x-start {
  margin-inline-start: 0;
}

@utility grid-2x-row-gap {
  row-gap: calc(var(--cds-grid-gutter-start) + var(--cds-grid-gutter-end));
}
`
  );
}

export function generateRuntimeCss(snapshot) {
  return {
    "colors.css": generateColors(snapshot),
    "type.css": generateType(snapshot),
    "foundations.css": generateFoundations(snapshot),
  };
}
