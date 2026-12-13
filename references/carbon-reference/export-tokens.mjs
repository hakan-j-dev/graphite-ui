import {
  extractHeaderNavRules,
  extractHeaderNavTypography,
  extractHeaderSearchRules,
  extractHeaderSearchTypography,
} from "./ui-shell-rules.mjs";
import { extractSideNavRules } from "./side-nav-rules.mjs";
import { extractAILabelRules } from "./ai-label-rules.mjs";
import { extractModalAIRules } from "./modal-ai-rules.mjs";
import { extractAIGradient } from "./ai-gradient-rules.mjs";
import { extractDataTableAIRules } from "./data-table-ai-rules.mjs";
import { extractTextInputAIRules } from "./text-input-ai-rules.mjs";
import { extractTileAIRules } from "./tile-ai-rules.mjs";
import { extractChoiceAIRules } from "./choice-ai-rules.mjs";
import { extractTagAIRules } from "./tag-ai-rules.mjs";
import { extractSelectAIRules } from "./select-ai-rules.mjs";
import { extractNumberInputAIRules } from "./number-input-ai-rules.mjs";
import { extractListBoxRules } from "./list-box-rules.mjs";
import { extractMultiSelectRules } from "./multi-select-rules.mjs";
import { extractPaginationRules } from "./pagination-rules.mjs";
import {
  extractLayoutPrimitiveRules,
  extractTextComponentTokens,
} from "./layout-primitives-rules.mjs";
import { extractBreadcrumbOverflowRules } from "./breadcrumb-overflow-rules.mjs";
import { extractDatePickerRules } from "./date-picker-rules.mjs";
import { extractButtonRules } from "./button-rules.mjs";
import { extractContainedListRules } from "./contained-list-rules.mjs";
import { extractMenuRules, extractOverflowMenuRules } from "./menu-rules.mjs";
import { extractChoiceRules } from "./choice-rules.mjs";
import { extractTextInputRules } from "./text-input-rules.mjs";
import { extractToggleRules } from "./toggle-rules.mjs";
import { extractCopyRules, extractCopyTypography } from "./copy-rules.mjs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { referenceRoot, verifyPackages } from "./verify.mjs";
import { generateRuntimeCss } from "./runtime-css.mjs";
import { extractNumberInputRules } from "./number-input-rules.mjs";
import { extractTextAreaRules } from "./text-area-rules.mjs";
import { extractSelectRules } from "./select-rules.mjs";
import {
  extractSliderRules,
  extractSliderTooltipRules,
} from "./slider-rules.mjs";
import { extractFormRules, extractFormTypography } from "./form-rules.mjs";
import { extractTabsRules } from "./tabs-rules.mjs";
import {
  extractFileUploaderRules,
  extractFileUploaderFilenameRules,
  extractFileUploaderFilenameVariants,
} from "./file-uploader-rules.mjs";
import {
  extractTooltipContentRules,
  extractTooltipContentTypography,
} from "./tooltip-content-rules.mjs";
import {
  extractPortalRules,
  extractTooltipIconTypography,
} from "./portal-rules.mjs";
import {
  extractProgressIndicatorRules,
  extractProgressIndicatorTypography,
} from "./progress-indicator-rules.mjs";
import {
  extractTreeTypography,
  extractLoadingRules,
  extractListBoxTypography,
  extractProgressBarRules,
  extractLinkProperties,
  extractBreadcrumbRules,
  extractSkeletonRules,
  extractStructuredListRules,
} from "./component-rules.mjs";

const require = createRequire(import.meta.url);
const defaultOutput = new URL("./carbon-tokens.json", import.meta.url);
const stylesOutput = new URL("../../src/styles/", import.meta.url);
const themeNames = ["white", "g10", "g90", "g100"];

// 고정 행간과 명시적 글꼴은 JS 표와 SCSS가 다를 수 있어 IBM의 빌드 결과에서 읽는다.
function browserTypography(type, css) {
  const values = new Map();
  for (const [, key, value] of css.matchAll(
    /--cds-([\w-]+-(?:line-height|font-family)):\s*([^;]+);/g,
  )) {
    if (!values.has(key)) values.set(key, new Set());
    values.get(key).add(value.trim());
  }
  const read = (key) => {
    const options = values.get(key);
    if (options?.size !== 1)
      throw new Error(`원본 글자 토큰 확인 필요: ${key}`);
    return options.values().next().value;
  };
  const fixed = {};
  const fluid = {};
  const families = {};
  for (const [name, original] of Object.entries(type.styles)) {
    if (!original.fontSize || !original.lineHeight)
      throw new Error(`원본 글자 스타일을 확인할 수 없습니다: ${name}`);
    const token = name.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
    const style = { ...original };
    if (!style.breakpoints) {
      style.lineHeight = Number(read(token + "-line-height"));
      if (!(style.lineHeight > 0 && Number.isFinite(style.lineHeight)))
        throw new Error(`원본 행간 확인 필요: ${name}`);
    }
    const family = ["mono", "serif"].find(
      (key) => style.fontFamily === type.fontFamilies[key],
    );
    if (family) {
      style.fontFamily = read(token + "-font-family");
      if (families[family] && families[family] !== style.fontFamily)
        throw new Error(`글꼴 역할 간 원본이 다릅니다: ${family}`);
      families[family] = style.fontFamily;
    }
    (style.breakpoints ? fluid : fixed)[name] = style;
  }
  // 앱의 글꼴과 행간을 보존하고 본문의 글자 렌더링 속성만 추출한다.
  const rendering = {};
  for (const [, body] of css.matchAll(/^body\s*\{([^{}]*)\}/gm)) {
    for (const [, property, value] of body.matchAll(
      /(-moz-osx-font-smoothing|-webkit-font-smoothing|text-rendering):\s*([^;]+);/g,
    )) {
      if (rendering[property] && rendering[property] !== value.trim())
        throw new Error(`원본 본문 렌더링 값이 다릅니다: ${property}`);
      rendering[property] = value.trim();
    }
  }
  if (Object.keys(rendering).length !== 3)
    throw new Error("원본 본문 렌더링 규칙 확인 필요");
  return {
    fixed,
    fluid,
    fontFamilies: { ...type.fontFamilies, ...families },
    rendering,
  };
}

// 객체 키만 정렬하고 원본 값과 배열 순서는 유지한다.
export function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
        .map(([key, item]) => [key, sortKeys(item)]),
    );
  }
  return value;
}

const canonical = (value) => JSON.stringify(sortKeys(value));
const select = (value, pattern) =>
  Object.fromEntries(
    Object.entries(value).filter(([name]) => pattern.test(name)),
  );

export function extractLayerSets(source) {
  const map = source.match(/\$-default-layer-sets:\s*\(([\s\S]*?)\n\);/)?.[1];
  if (!map) throw new Error("원본 Layer 토큰 집합이 없습니다.");
  const pattern = /([a-z-]+):\s*\(\s*((?:theme\.\$[a-z0-9-]+,\s*)+)\),/g;
  const entries = [...map.matchAll(pattern)];
  if (entries.length === 0 || map.replace(pattern, "").trim()) {
    throw new Error("원본 Layer 토큰 집합 형식이 바뀌었습니다.");
  }
  return Object.fromEntries(
    entries.map(([, name, values]) => [
      name,
      [...values.matchAll(/theme\.\$([a-z0-9-]+)/g)].map((match) => match[1]),
    ]),
  );
}

function remFromScss(value, baseFontSize) {
  if (value === "0") return "0";
  const match = /^convert\.to-rem\((\d+(?:\.\d+)?)px\)$/.exec(value);
  if (!match) throw new Error(`해석할 수 없는 원본 Grid 단위: ${value}`);
  return `${Number(match[1]) / baseFontSize}rem`;
}

// Grid는 JavaScript API가 없으므로 고정 버전의 SCSS 기본 설정만 읽는다.
// 원본 형식이 바뀌면 추측해서 계속하지 않고 검사를 실패시킨다.
export function extractGrid(source, baseFontSize) {
  const variable = (name) => {
    const match = source.match(
      new RegExp(`\\$${name}:\\s*([^;]+?)\\s*!default;`),
    );
    if (!match) throw new Error(`원본 Grid 변수가 없습니다: ${name}`);
    return match[1].trim();
  };
  const map = source.match(
    /\$grid-breakpoints:\s*\(([\s\S]*?)\)\s*!default;/,
  )?.[1];
  if (!map) throw new Error("원본 Grid breakpoint 지도가 없습니다.");
  const entryPattern =
    /(sm|md|lg|xlg|max):\s*\(\s*columns:\s*(\d+),\s*margin:\s*(0|convert\.to-rem\(\d+px\)),\s*width:\s*(convert\.to-rem\(\d+px\)),\s*\),/g;
  const entries = [...map.matchAll(entryPattern)];
  if (entries.length !== 5 || map.replace(entryPattern, "").trim() !== "")
    throw new Error("원본 Grid breakpoint 형식이 바뀌었습니다.");
  const breakpoints = Object.fromEntries(
    entries.map(([, name, columns, margin, width]) => [
      name,
      {
        columns: Number(columns),
        margin: remFromScss(margin, baseFontSize),
        width: remFromScss(width, baseFontSize),
      },
    ]),
  );
  const columns = Number(variable("flex-grid-columns"));
  if (!Number.isInteger(columns) || columns <= 0)
    throw new Error("원본 Grid 열 수를 확인할 수 없습니다.");
  return {
    source: "@carbon/grid/scss/_config.scss",
    columns,
    gutter: remFromScss(variable("grid-gutter"), baseFontSize),
    gutterCondensed: remFromScss(
      variable("grid-gutter-condensed"),
      baseFontSize,
    ),
    breakpoints,
  };
}

// UI shell 원본은 공통 type-style 적용 뒤 행간과 자간을 컴포넌트 규격으로 보완한다.
export function extractUiShellTypography(headerSource, navSource) {
  const header = headerSource.match(
    /a\.#\{\$prefix\}--header__name\s*\{([\s\S]*?)\n {2}\}/,
  )?.[1];
  const label = navSource.match(
    /\.#\{\$prefix\}--side-nav__link > \.#\{\$prefix\}--side-nav__link-text,[\s\S]*?\.#\{\$prefix\}--text-truncate-end\s*\{([\s\S]*?)\n {2}\}/,
  )?.[1];
  const prefix = headerSource.match(
    /\.#\{\$prefix\}--header__name--prefix\s*\{([\s\S]*?)\n {2}\}/,
  )?.[1];
  const property = (source, name) => {
    const value = source?.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1];
    if (!value)
      throw new Error(`UI shell 원본 글자 속성을 읽을 수 없습니다: ${name}`);
    return value;
  };
  const pixels = property(label, "font-size").match(
    /^convert\.to-rem\((\d+(?:\.\d+)?)px\)$/,
  )?.[1];
  if (!pixels) throw new Error("UI shell 원본 글자 크기 형식이 바뀌었습니다.");
  const letterSpacing = property(header, "letter-spacing");
  const lineHeight = property(header, "line-height");
  if (
    letterSpacing !== property(label, "letter-spacing") ||
    lineHeight !== property(label, "line-height")
  )
    throw new Error(
      "UI shell 헤더와 링크의 글자 규격이 달라졌습니다. 역할을 다시 대조하세요.",
    );
  const weight = (source) => {
    const value = property(source, "font-weight");
    if (!/^\d+$/.test(value))
      throw new Error("UI shell 원본 글자 굵기 형식이 바뀌었습니다.");
    return Number(value);
  };
  const common = {
    fontSize: `${Number(pixels) / 16}rem`,
    letterSpacing,
    lineHeight,
  };
  return {
    sources: [
      "@carbon/styles/scss/components/ui-shell/header/_header.scss",
      "@carbon/styles/scss/components/ui-shell/side-nav/_side-nav.scss",
    ],
    values: {
      uiShellText: common,
      uiShellLabel: { ...common, fontWeight: weight(header) },
      uiShellLabelRegular: { ...common, fontWeight: weight(prefix) },
    },
  };
}

export function extractComponentUtilities(visuallyHiddenSource, popoverSource) {
  const hidden = visuallyHiddenSource.match(
    /@mixin visually-hidden\s*\{([^}]+)\}/,
  )?.[1];
  const values = Object.fromEntries(
    [...(hidden ?? "").matchAll(/([\w-]+):\s*([^;]+);/g)].map(
      ([, name, value]) => [name, value.trim()],
    ),
  );
  const shadow = popoverSource.match(
    /\$popover-drop-shadow:[\s\S]*?drop-shadow\(([^;]+)\)\s*\);/,
  )?.[1];
  const geometry = {};
  for (const [name, pattern] of [
    [
      "definition-tooltip-offset",
      /popover--caret\s*\{[\s\S]*?'popover-offset',\s*convert\.to-rem\(([\d.]+)px\)/,
    ],
    [
      "popover-caret-width",
      /\$popover-caret-width:[\s\S]*?convert\.to-rem\(([\d.]+)px\)/,
    ],
    [
      "popover-caret-height",
      /\$popover-caret-height:[\s\S]*?convert\.to-rem\(([\d.]+)px\)/,
    ],
  ]) {
    const value = popoverSource.match(pattern)?.[1];
    if (!value)
      throw new Error(`Carbon Popover 원본 치수를 읽을 수 없습니다: ${name}`);
    geometry[`--cds-${name}`] = `${Number(value) / 16}rem`;
  }
  if (!values.clip || !values.margin || !shadow)
    throw new Error(
      "Carbon 보조 표시 또는 Popover 그림자 원본 형식이 바뀌었습니다.",
    );
  return {
    sources: [
      "@carbon/styles/scss/utilities/_visually-hidden.scss",
      "@carbon/styles/scss/components/popover/_popover.scss",
    ],
    properties: {
      ...geometry,
      "--cds-popover-caret-gap": geometry["--cds-definition-tooltip-offset"],
      "--cds-popover-drop-shadow": `drop-shadow(${shadow.trim().replaceAll(/\$spacing-(\d+)/g, "var(--cds-spacing-$1)")})`,
    },
    utilities: { "carbon-visually-hidden": values },
  };
}

export function extractToastShadow(source) {
  const shadow = source.match(/box-shadow:\s*([^;]+);/)?.[1];
  if (!shadow || !/^0 2px 6px 0 rgb\(0, 0, 0, 0\.2\)$/.test(shadow))
    throw new Error("Carbon Toast 그림자 원본 형식이 바뀌었습니다.");
  return shadow;
}

export function extractShapeIndicatorTypography(source, styles) {
  const values = {};
  for (const [size, suffix] of [
    [12, ""],
    [14, "--14"],
  ]) {
    const block = source
      .split(`.#{$prefix}--shape-indicator${suffix} {`)[1]
      ?.split("}")[0];
    const role = block?.match(/type-style\('([^']+)'\)/)?.[1];
    const lineHeight = block?.match(/line-height:\s*([^;]+);/)?.[1];
    const style =
      styles[
        role?.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase())
      ];
    if (!style || lineHeight !== "unset")
      throw new Error("Carbon ShapeIndicator 원본 글자 규격이 바뀌었습니다.");
    values[`shapeIndicator${size}`] = {
      ...select(style, /^(fontSize|fontWeight|letterSpacing)$/),
      lineHeight,
    };
  }
  return values;
}

export function extractStatusTokens(source, tokens) {
  const camel = (name) =>
    name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  const result = {};
  for (const [, name, block] of source.matchAll(
    /\$([\w-]+):\s*\(\s*fallback:([\s\S]*?)\) !default;/g,
  )) {
    const values = {};
    for (const [, theme, token, themeKey] of block.matchAll(
      /theme: themes\.\$(white|g10|g90|g100),\s*value: map\.get\(status\.\$([\w-]+),\s*([\w-]+)\)/g,
    )) {
      const value =
        tokens[camel(token)]?.[
          themeKey === "white-theme" ? "whiteTheme" : themeKey.replace("-", "")
        ];
      if (typeof value !== "string")
        throw new Error(
          `Carbon 상태 색상 원본을 읽을 수 없습니다: ${name}.${theme}`,
        );
      values[theme === "white" ? "whiteTheme" : theme] = value;
    }
    if (Object.keys(values).length !== 4)
      throw new Error(`Carbon 상태 색상의 테마 연결이 바뀌었습니다: ${name}`);
    result[camel(name)] = values;
  }
  if (Object.keys(result).length !== 9)
    throw new Error("Carbon 상태 색상 토큰의 원본 구성이 바뀌었습니다.");
  return result;
}

export async function createSnapshot() {
  const sources = await verifyPackages();
  const themes = require("@carbon/themes");
  const { black, white } = require("@carbon/colors");
  const type = require("@carbon/type");
  const layout = require("@carbon/layout");
  const statusTokens = extractStatusTokens(
    await readFile(
      new URL(
        "node_modules/@carbon/styles/scss/components/icon-indicator/_tokens.scss",
        referenceRoot,
      ),
      "utf8",
    ),
    themes.statusTokens,
  );
  const components = extractUiShellTypography(
    await readFile(
      new URL(
        "node_modules/@carbon/styles/scss/components/ui-shell/header/_header.scss",
        referenceRoot,
      ),
      "utf8",
    ),
    await readFile(
      new URL(
        "node_modules/@carbon/styles/scss/components/ui-shell/side-nav/_side-nav.scss",
        referenceRoot,
      ),
      "utf8",
    ),
  );
  const resetSource = await readFile(
    new URL(
      "node_modules/@carbon/styles/scss/utilities/_component-reset.scss",
      referenceRoot,
    ),
    "utf8",
  );
  const fontSize = resetSource.match(/font-size:\s*([^;]+);/)?.[1];
  if (!fontSize)
    throw new Error("Carbon 컴포넌트 기본 글자 크기를 읽을 수 없습니다.");
  const compact = type.styles.bodyCompact01;
  components.sources.push(
    "@carbon/styles/scss/utilities/_component-reset.scss",
    "@carbon/styles/scss/components/button/_mixins.scss",
  );
  components.values.uiShellAction = {
    fontSize,
    fontWeight: 400,
    lineHeight: compact.lineHeight,
    letterSpacing: compact.letterSpacing,
  };
  // Tailwind가 상속하도록 바꾼 네이티브 메뉴 버튼의 기본 행간과 자간을 원래 HTML 기본값으로 되돌린다.
  components.values.uiShellMenu = {
    fontSize,
    fontWeight: 400,
    lineHeight: "normal",
    letterSpacing: "normal",
  };
  const shapeSource =
    "@carbon/styles/scss/components/shape-indicator/_shape-indicator.scss";
  components.sources.push(shapeSource);
  Object.assign(
    components.values,
    extractShapeIndicatorTypography(
      await readFile(
        new URL(`node_modules/${shapeSource}`, referenceRoot),
        "utf8",
      ),
      type.styles,
    ),
  );
  // DefinitionTooltip의 button-reset과 네이티브 버튼 기본 글자를 보존한다.
  components.sources.push(
    "@carbon/styles/scss/components/tooltip/_tooltip.scss",
  );
  components.values.definitionTerm = {
    fontFamily: "inherit",
    fontSize,
    fontWeight: 400,
    lineHeight: "normal",
    letterSpacing: "normal",
  };
  const componentStyles = extractComponentUtilities(
    await readFile(
      new URL(
        "node_modules/@carbon/styles/scss/utilities/_visually-hidden.scss",
        referenceRoot,
      ),
      "utf8",
    ),
    await readFile(
      new URL(
        "node_modules/@carbon/styles/scss/components/popover/_popover.scss",
        referenceRoot,
      ),
      "utf8",
    ),
  );
  const componentSource = async (path) => {
    componentStyles.sources.push(path);
    return readFile(new URL(`node_modules/${path}`, referenceRoot), "utf8");
  };
  const aiLabelPath = "@carbon/styles/scss/components/slug/_slug.scss";
  const aiLabel = extractAILabelRules(
    await componentSource(aiLabelPath),
    await componentSource("@carbon/styles/scss/utilities/_ai-gradient.scss"),
    await componentSource(
      "@carbon/styles/scss/components/toggletip/_toggletip.scss",
    ),
    await componentSource(
      "@carbon/styles/scss/components/popover/_popover.scss",
    ),
  );
  Object.assign(componentStyles.properties, aiLabel.properties);
  componentStyles.properties["--cds-ai-input-gradient"] = extractAIGradient(
    await componentSource("@carbon/styles/scss/utilities/_ai-gradient.scss"),
  );
  Object.assign(
    componentStyles.properties,
    extractDataTableAIRules({
      table: await componentSource(
        "@carbon/styles/scss/components/data-table/_data-table.scss",
      ),
      sort: await componentSource(
        "@carbon/styles/scss/components/data-table/sort/_data-table-sort.scss",
      ),
      expandable: await componentSource(
        "@carbon/styles/scss/components/data-table/expandable/_data-table-expandable.scss",
      ),
      aiGradient: await componentSource(
        "@carbon/styles/scss/utilities/_ai-gradient.scss",
      ),
    }),
  );
  Object.assign(
    componentStyles.properties,
    extractTextInputAIRules({
      text: await componentSource(
        "@carbon/styles/scss/components/text-input/_text-input.scss",
      ),
      fluid: await componentSource(
        "@carbon/styles/scss/components/fluid-text-input/_fluid-text-input.scss",
      ),
      textArea: await componentSource(
        "@carbon/styles/scss/components/text-area/_text-area.scss",
      ),
      fluidTextArea: await componentSource(
        "@carbon/styles/scss/components/fluid-text-area/_fluid-text-area.scss",
      ),
    }).properties,
  );
  Object.assign(
    componentStyles.properties,
    extractTileAIRules(
      await componentSource("@carbon/styles/scss/components/tile/_tile.scss"),
      await componentSource("@carbon/styles/scss/utilities/_ai-gradient.scss"),
    ),
  );
  components.sources.push(aiLabelPath);
  Object.assign(components.values, aiLabel.typography);
  const choiceAI = extractChoiceAIRules(
    await componentSource(
      "@carbon/styles/scss/components/checkbox/_checkbox.scss",
    ),
    await componentSource(
      "@carbon/styles/scss/components/radio-button/_radio-button.scss",
    ),
    aiLabel.typography.aiLabelInlineMedium,
  );
  Object.assign(componentStyles.properties, choiceAI.properties);
  Object.assign(components.values, choiceAI.typography);
  const layoutPrimitivePath = "carbon-components-svelte/css/all.css";
  const layoutPrimitives = extractLayoutPrimitiveRules(
    await componentSource(layoutPrimitivePath),
  );
  Object.assign(componentStyles.properties, layoutPrimitives.properties);
  components.sources.push(layoutPrimitivePath);
  Object.assign(components.values, layoutPrimitives.typography);
  Object.assign(
    componentStyles.properties,
    extractSelectAIRules({
      select: await componentSource(
        "@carbon/styles/scss/components/select/_select.scss",
      ),
      fluid: await componentSource(
        "@carbon/styles/scss/components/fluid-select/_fluid-select.scss",
      ),
    }).properties,
    extractListBoxRules({
      listBox: await componentSource(
        "@carbon/styles/scss/components/list-box/_list-box.scss",
      ),
      fluid: await componentSource(
        "@carbon/styles/scss/components/fluid-list-box/_fluid-list-box.scss",
      ),
    }),
  );
  Object.assign(
    componentStyles.properties,
    extractMultiSelectRules({
      multiselect: await componentSource(
        "@carbon/styles/scss/components/multiselect/_multiselect.scss",
      ),
      fluid: await componentSource(
        "@carbon/styles/scss/components/fluid-multiselect/_fluid-multiselect.scss",
      ),
    }),
  );
  const pagination = extractPaginationRules({
    pagination: await componentSource(
      "@carbon/styles/scss/components/pagination/_pagination.scss",
    ),
    paginationNav: await componentSource(
      "@carbon/styles/scss/components/pagination-nav/_pagination-nav.scss",
    ),
    skeletonSource: await componentSource(
      "carbon-components-svelte/src/Pagination/PaginationSkeleton.svelte",
    ),
    bodyCompactTypography: compact,
  });
  Object.assign(componentStyles.properties, pagination.properties);
  Object.assign(components.values, pagination.typography);
  Object.assign(
    componentStyles.properties,
    extractNumberInputAIRules(
      await componentSource(
        "@carbon/styles/scss/components/number-input/_number-input.scss",
      ),
      await componentSource(
        "@carbon/styles/scss/components/fluid-number-input/_fluid-number-input.scss",
      ),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractModalAIRules(
      await componentSource("@carbon/styles/scss/components/modal/_modal.scss"),
      await componentSource("@carbon/styles/scss/utilities/_ai-gradient.scss"),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractDatePickerRules({
      datePicker: await componentSource(
        "@carbon/styles/scss/components/date-picker/_date-picker.scss",
      ),
      flatpickr: await componentSource(
        "@carbon/styles/scss/components/date-picker/_flatpickr.scss",
      ),
      fluidDatePicker: await componentSource(
        "@carbon/styles/scss/components/fluid-date-picker/_fluid-date-picker.scss",
      ),
      timePicker: await componentSource(
        "@carbon/styles/scss/components/time-picker/_time-picker.scss",
      ),
      svelte: await componentSource("carbon-components-svelte/css/white.css"),
    }),
  );
  const headerSearchSvelteSource = "carbon-components-svelte/css/white.css";
  const headerSearchSvelte = await componentSource(headerSearchSvelteSource);
  Object.assign(
    componentStyles.properties,
    extractHeaderSearchRules(headerSearchSvelte),
  );
  components.sources.push(headerSearchSvelteSource);
  Object.assign(
    components.values,
    extractHeaderSearchTypography(headerSearchSvelte),
  );
  Object.assign(
    componentStyles.properties,
    extractSideNavRules(headerSearchSvelte),
  );
  const headerNavSource =
    "@carbon/styles/scss/components/ui-shell/header/_header.scss";
  const headerNav = await componentSource(headerNavSource);
  Object.assign(componentStyles.properties, extractHeaderNavRules(headerNav));
  components.sources.push(headerNavSource);
  Object.assign(components.values, extractHeaderNavTypography(headerNav));
  const tableMixins = await componentSource(
    "@carbon/styles/scss/components/data-table/_mixins.scss",
  );
  const stickyTableHeight = tableMixins.match(
    /\$max-height:\s*convert\.to-rem\((\d+)px\)/,
  )?.[1];
  if (!stickyTableHeight)
    throw new Error("DataTable 원본 sticky header 높이를 찾지 못했습니다.");
  componentStyles.properties["--cds-data-table-sticky-max-height"] =
    `${Number(stickyTableHeight) / 16}rem`;
  const tableSortSource =
    "@carbon/styles/scss/components/data-table/sort/_data-table-sort.scss";
  const tableSort = await componentSource(tableSortSource);
  const sortButton = tableSort
    .split(".#{$prefix}--table-sort {")[1]
    ?.split("}")[0];
  const sortLineHeight = sortButton?.match(/line-height:\s*([^;]+);/)?.[1];
  if (!sortLineHeight || !/font:\s*inherit;/.test(sortButton))
    throw new Error("DataTable 정렬 버튼의 원본 글자 규격을 찾지 못했습니다.");
  components.sources.push(tableSortSource);
  components.values.dataTableSort = {
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    letterSpacing: "inherit",
    lineHeight: sortLineHeight,
  };
  const tableMotion = await componentSource("@carbon/styles/scss/_motion.scss");
  const sortDuration = tableMotion.match(/\$transition-base:\s*([^;]+);/)?.[1];
  const sortEasing = tableMotion.match(/\$standard-easing:\s*([^;]+);/)?.[1];
  if (!sortDuration || !sortEasing)
    throw new Error("DataTable 정렬의 원본 모션을 찾지 못했습니다.");
  componentStyles.properties["--cds-data-table-sort-duration"] = sortDuration;
  componentStyles.properties["--cds-data-table-sort-easing"] = sortEasing;
  Object.assign(
    componentStyles.properties,
    extractOverflowMenuRules(
      await componentSource(
        "@carbon/styles/scss/components/overflow-menu/_overflow-menu.scss",
      ),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractMenuRules({
      menu: await componentSource(
        "@carbon/styles/scss/components/menu/_menu.scss",
      ),
      shadow: await componentSource(
        "@carbon/styles/scss/utilities/_box-shadow.scss",
      ),
      menuButton: await componentSource(
        "@carbon/styles/scss/components/menu-button/_menu-button.scss",
      ),
      comboButton: await componentSource(
        "@carbon/styles/scss/components/combo-button/_combo-button.scss",
      ),
    }),
  );
  Object.assign(
    componentStyles.properties,
    extractContainedListRules(
      await componentSource(
        "@carbon/styles/scss/components/contained-list/_contained-list.scss",
      ),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractButtonRules({
      button: await componentSource(
        "@carbon/styles/scss/components/button/_button.scss",
      ),
      mixins: await componentSource(
        "@carbon/styles/scss/components/button/_mixins.scss",
      ),
      badge: await componentSource(
        "@carbon/styles/scss/components/badge-indicator/_badge-indicator.scss",
      ),
      svelte: await componentSource("carbon-components-svelte/css/white.css"),
    }),
  );
  // 공식 Accordion 규격은 배치된 컨테이너의 너비를 사용한다.
  // https://www.carbondesignsystem.com/building-blocks/core/components/accordion/specifications
  componentStyles.variants = {
    "accordion-content-medium": "@container accordion (width >= 420px)",
    "accordion-content-wide": "@container accordion (width >= 640px)",
  };
  Object.assign(componentStyles.variants, layoutPrimitives.variants);
  Object.assign(
    componentStyles.properties,
    extractToggleRules(
      await componentSource(
        "@carbon/styles/scss/components/toggle/_toggle.scss",
      ),
      await componentSource("carbon-components-svelte/css/white.css"),
    ),
    extractCopyRules(
      await componentSource(
        "@carbon/styles/scss/components/code-snippet/_code-snippet.scss",
      ),
      await componentSource(
        "@carbon/styles/scss/components/code-snippet/_mixins.scss",
      ),
    ),
  );
  components.values.copyButton = extractCopyTypography(
    await componentSource(
      "@carbon/styles/scss/components/copy-button/_copy-button.scss",
    ),
    components.values.definitionTerm,
  );
  Object.assign(
    componentStyles.properties,
    extractChoiceRules({
      checkbox: await componentSource(
        "@carbon/styles/scss/components/checkbox/_checkbox.scss",
      ),
      radio: await componentSource(
        "@carbon/styles/scss/components/radio-button/_radio-button.scss",
      ),
    }),
    extractTextInputRules({
      text: await componentSource(
        "@carbon/styles/scss/components/text-input/_text-input.scss",
      ),
      fluid: await componentSource(
        "@carbon/styles/scss/components/fluid-text-input/_fluid-text-input.scss",
      ),
    }).properties,
  );
  const treePath = "@carbon/styles/scss/components/treeview/_treeview.scss";
  const portalSveltePath = "carbon-components-svelte/css/all.css";
  const portalSvelte = await componentSource(portalSveltePath);
  components.sources.push(portalSveltePath);
  components.values.tooltipIconTrigger = extractTooltipIconTypography(
    portalSvelte,
    components.values.definitionTerm,
  );
  Object.assign(
    componentStyles.properties,
    extractPortalRules(
      portalSvelte,
      await componentSource(
        "@carbon/styles/scss/components/popover/_popover.scss",
      ),
    ),
    {
      "--cds-popover-offset": "initial",
      "--cds-popover-caret-offset": "initial",
    },
  );
  const tooltipSveltePath = "carbon-components-svelte/css/white.css";
  const tooltipSvelte = await componentSource(tooltipSveltePath);
  components.sources.push(tooltipSveltePath);
  components.values.tooltipContentTrigger = extractTooltipContentTypography(
    tooltipSvelte,
    type.styles,
  );
  Object.assign(
    componentStyles.properties,
    extractTooltipContentRules(
      tooltipSvelte,
      await componentSource(
        "@carbon/styles/scss/components/toggletip/_toggletip.scss",
      ),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractTabsRules(
      await componentSource("@carbon/styles/scss/components/tabs/_tabs.scss"),
      await componentSource("carbon-components-svelte/css/white.css"),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractFileUploaderRules({
      fileUploader: await componentSource(
        "@carbon/styles/scss/components/file-uploader/_file-uploader.scss",
      ),
      button: await componentSource(
        "@carbon/styles/scss/components/button/_button.scss",
      ),
      skeleton: await componentSource(
        "carbon-components-svelte/src/FileUploader/FileUploaderSkeleton.svelte",
      ),
      svelteCss: await componentSource("carbon-components-svelte/css/all.css"),
    }),
  );
  const formPath = "@carbon/styles/scss/components/form/_form.scss";
  const filenameSource = await componentSource(
    "@carbon/styles/scss/components/file-uploader/_file-uploader.scss",
  );
  Object.assign(
    componentStyles.properties,
    extractFileUploaderFilenameRules({
      fileUploader: filenameSource,
      tooltip: await componentSource(
        "@carbon/styles/scss/components/tooltip/_tooltip.scss",
      ),
      popover: await componentSource(
        "@carbon/styles/scss/components/popover/_popover.scss",
      ),
    }),
  );
  Object.assign(
    componentStyles.variants,
    extractFileUploaderFilenameVariants(filenameSource),
  );
  components.sources.push(formPath);
  components.values.formLabel = extractFormTypography(
    await componentSource(formPath),
    type.styles,
  );
  Object.assign(
    componentStyles.properties,
    extractFormRules(
      await componentSource("carbon-components-svelte/css/white.css"),
    ),
  );
  components.sources.push(treePath);
  components.values.treeNodeLabel = extractTreeTypography(
    await componentSource(treePath),
    type.styles,
  );
  const listBoxPath = "@carbon/styles/scss/components/list-box/_list-box.scss";
  components.sources.push(listBoxPath);
  components.values.listBoxOption = extractListBoxTypography(
    await componentSource(listBoxPath),
    type.styles,
  );
  const progressIndicatorPath =
    "@carbon/styles/scss/components/progress-indicator/_progress-indicator.scss";
  const progressIndicatorSource = await componentSource(progressIndicatorPath);
  components.sources.push(progressIndicatorPath);
  components.values.progressIndicatorLabel = extractProgressIndicatorTypography(
    progressIndicatorSource,
    type.styles,
  );
  Object.assign(
    componentStyles.properties,
    extractProgressIndicatorRules(progressIndicatorSource),
  );
  Object.assign(
    componentStyles.properties,
    extractStructuredListRules(
      await componentSource(
        "@carbon/styles/scss/components/structured-list/_structured-list.scss",
      ),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractSliderRules(
      await componentSource(
        "@carbon/styles/scss/components/slider/_slider.scss",
      ),
      await componentSource("carbon-components-svelte/css/all.css"),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractSliderTooltipRules(
      await componentSource(
        "@carbon/styles/scss/components/slider/_slider.scss",
      ),
      await componentSource(
        "@carbon/styles/scss/components/tooltip/_tooltip.scss",
      ),
    ),
  );
  const loading = extractLoadingRules(
    await componentSource("@carbon/styles/scss/components/loading/_vars.scss"),
    await componentSource(
      "@carbon/styles/scss/components/loading/_animation.scss",
    ),
    await componentSource(
      "@carbon/styles/scss/components/loading/_loading.scss",
    ),
    await componentSource("@carbon/styles/scss/_motion.scss"),
  );
  Object.assign(componentStyles.properties, loading.properties);
  Object.assign(
    componentStyles.properties,
    extractSkeletonRules(
      await componentSource(
        "@carbon/styles/scss/components/skeleton-styles/_skeleton-styles.scss",
      ),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractSelectRules({
      select: await componentSource(
        "@carbon/styles/scss/components/select/_select.scss",
      ),
      fluid: await componentSource(
        "@carbon/styles/scss/components/fluid-select/_fluid-select.scss",
      ),
    }),
  );
  Object.assign(
    componentStyles.properties,
    extractBreadcrumbRules(
      await componentSource(
        "@carbon/styles/scss/components/breadcrumb/_breadcrumb.scss",
      ),
      await componentSource("carbon-components-svelte/css/white.css"),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractLinkProperties(
      await componentSource("@carbon/styles/scss/components/link/_link.scss"),
    ),
  );
  Object.assign(
    componentStyles.properties,
    extractProgressBarRules(
      await componentSource(
        "@carbon/styles/scss/components/progress-bar/_progress-bar.scss",
      ),
    ),
  );
  const numberInput = extractNumberInputRules({
    number: await componentSource(
      "@carbon/styles/scss/components/number-input/_number-input.scss",
    ),
    fluid: await componentSource(
      "@carbon/styles/scss/components/fluid-number-input/_fluid-number-input.scss",
    ),
    form: await componentSource(
      "@carbon/styles/scss/components/form/_form.scss",
    ),
    fluidText: await componentSource(
      "@carbon/styles/scss/components/fluid-text-input/_fluid-text-input.scss",
    ),
  });
  const textArea = extractTextAreaRules({
    text: await componentSource(
      "@carbon/styles/scss/components/text-area/_text-area.scss",
    ),
    fluid: await componentSource(
      "@carbon/styles/scss/components/fluid-text-area/_fluid-text-area.scss",
    ),
  });
  Object.assign(
    componentStyles.properties,
    numberInput.properties,
    textArea.properties,
  );
  components.sources.push(
    "@carbon/styles/scss/components/loading/_loading.scss",
  );
  components.values.loadingSmall = {
    fontSize,
    fontWeight: 400,
    lineHeight: loading.smallLineHeight,
    letterSpacing: "inherit",
  };
  const toastSource =
    "@carbon/styles/scss/components/notification/_toast-notification.scss";
  componentStyles.sources.push(toastSource);
  componentStyles.properties["--cds-toast-notification-shadow"] =
    extractToastShadow(
      await readFile(
        new URL(`node_modules/${toastSource}`, referenceRoot),
        "utf8",
      ),
    );
  // 원본 알림의 경고 아이콘은 모든 테마에서 검정 세부 도형을 사용한다.
  componentStyles.sources.push("@carbon/colors");
  componentStyles.properties["--cds-warning-icon-detail"] = black;
  componentStyles.properties["--cds-shape-indicator-background"] = white;
  const tagSource = "@carbon/styles/scss/components/tag/_tag.scss";
  Object.assign(
    componentStyles.properties,
    extractBreadcrumbOverflowRules(
      await componentSource(
        "@carbon/styles/scss/components/breadcrumb/_breadcrumb.scss",
      ),
    ),
  );
  const tagScss = await readFile(
    new URL(`node_modules/${tagSource}`, referenceRoot),
    "utf8",
  );
  componentStyles.sources.push(tagSource);
  Object.assign(componentStyles.properties, extractTagAIRules(tagScss));
  const tagMixinSource = "@carbon/styles/scss/components/tag/_mixins.scss";
  const tagMixin = await readFile(
    new URL(`node_modules/${tagMixinSource}`, referenceRoot),
    "utf8",
  );
  const outlinePadding = tagMixin.match(/padding:\s*(\d+px);/)?.[1];
  if (!outlinePadding) throw new Error("원본 Tag 외곽선 안쪽 간격이 없습니다.");
  componentStyles.sources.push(tagMixinSource);
  componentStyles.properties["--cds-tag-close-outline-padding"] =
    outlinePadding;
  // 공통 척도에 없는 Tag의 고유 치수는 설치 원본에서 읽는다.
  for (const [name, pattern] of Object.entries({
    "skeleton-width":
      /tag\.#[^\n]*--skeleton[\s\S]*?inline-size:\s*(convert\.to-rem\([\d.]+px\))/,
    "size-sm": /sm:\s*(convert\.to-rem\([\d.]+px\))/,
    "max-width": /max-inline-size:\s*(convert\.to-rem\([\d.]+px\))/,
    "close-spacing-sm":
      /tag--sm .*?tag__close-icon\s*\{\s*margin-inline-start:\s*(convert\.to-rem\([\d.]+px\))/s,
  })) {
    const value = tagScss.match(pattern)?.[1];
    if (!value) throw new Error(`원본 Tag 치수가 없습니다: ${name}`);
    componentStyles.properties[`--cds-tag-${name}`] = remFromScss(
      value,
      layout.baseFontSize,
    );
  }
  const layerSets = extractLayerSets(
    await readFile(
      new URL(
        "node_modules/@carbon/styles/scss/layer/_layer-sets.scss",
        referenceRoot,
      ),
      "utf8",
    ),
  );
  const grid = extractGrid(
    await readFile(
      new URL("node_modules/@carbon/grid/scss/_config.scss", referenceRoot),
      "utf8",
    ),
    layout.baseFontSize,
  );
  if (canonical(grid.breakpoints) !== canonical(layout.breakpoints)) {
    throw new Error(
      "@carbon/grid와 @carbon/layout의 breakpoint 값이 다릅니다.",
    );
  }
  const textComponentTokens = extractTextComponentTokens(
    Object.fromEntries(
      await Promise.all(
        themeNames.map(async (name) => [
          name,
          await componentSource(`carbon-components-svelte/css/${name}.css`),
        ]),
      ),
    ),
  );
  const themeValues = Object.fromEntries(
    themeNames.map((name) => {
      const { colorScheme, ...colors } = themes[name];
      for (const [token, value] of Object.entries(colors)) {
        if (
          typeof value !== "string" ||
          !/^(#|rgba?\(|transparent$)/.test(value)
        ) {
          throw new Error(
            `원본 색상 토큰 형식이 바뀌었습니다: ${name}.${token}`,
          );
        }
      }
      const buttons = Object.fromEntries(
        Object.entries(themes.buttonTokens).map(([token, values]) => {
          const value = values[name === "white" ? "whiteTheme" : name];
          if (typeof value !== "string")
            throw new Error(`버튼 토큰이 없습니다: ${name}.${token}`);
          return [token, value];
        }),
      );
      // 이식한 부품에 필요한 원본 component token만 테마별로 연결한다.
      const componentTokens = {
        ...textComponentTokens,
        ...select(
          themes.notificationTokens,
          /^notification(?:Background|ActionTertiaryInverse)/,
        ),
        // notification/_tokens.scss의 어두운 테마는 별도 component 색 대신 layer-hover를 사용한다.
        notificationActionHover: {
          ...themes.notificationTokens.notificationActionHover,
          g90: "initial",
          g100: "initial",
        },
        ...statusTokens,
        ...themes.contentSwitcherTokens,
        ...themes.tagTokens,
      };
      const components = Object.fromEntries(
        Object.entries(componentTokens).map(([token, values]) => {
          const value = values[name === "white" ? "whiteTheme" : name];
          if (typeof value !== "string")
            throw new Error(`컴포넌트 색상 토큰이 없습니다: ${name}.${token}`);
          return [token, value];
        }),
      );
      return [name, { colorScheme, colors, buttons, components }];
    }),
  );
  const browserSource = "@carbon/styles/css/styles.css";
  const browserCss = await readFile(
    new URL(`node_modules/${browserSource}`, referenceRoot),
    "utf8",
  );
  const typography = browserTypography(type, browserCss);
  // 패널의 일반 본문만 IBM 본문 초기 행간을 적용한다. 앱 본문 행간은 유지한다.
  const panelLineHeight = browserCss.match(
    /^body\s*\{[^{}]*?line-height:\s*([^;]+);/m,
  )?.[1];
  if (!panelLineHeight)
    throw new Error("원본 패널 본문의 기본 행간을 확인할 수 없습니다.");
  components.sources.push(browserSource);
  components.values.uiShellPanel = {
    fontFamily: "var(--font-sans)",
    lineHeight: panelLineHeight,
  };
  const motionSource = await readFile(
    new URL("node_modules/@carbon/styles/scss/_motion.scss", referenceRoot),
    "utf8",
  );
  const compatibilityMotion = {
    durations: [
      ...motionSource.matchAll(
        /\$transition-[\w-]+:\s*(\d+(?:\.\d+)?)(ms|s);/g,
      ),
    ].map(([, value, unit]) => Number(value) * (unit === "s" ? 1000 : 1)),
    curves: [
      ...motionSource.matchAll(/\$[\w-]+:\s*(cubic-bezier\([^;]+\));/g),
    ].map(([, value]) => value.replaceAll(/\s/g, "")),
  };
  return sortKeys({
    compatibilityMotion,
    schemaVersion: 2,
    status: "Carbon v11 원본 토큰과 런타임 CSS 생성 기준",
    generation: {
      command: "npm --prefix references/carbon-reference run export:tokens",
      lockfileSha256: createHash("sha256")
        .update(await readFile(new URL("package-lock.json", referenceRoot)))
        .digest("hex"),
      runtimeStylesheets: [
        "src/styles/colors.css",
        "src/styles/type.css",
        "src/styles/foundations.css",
      ],
      purpose:
        "고정한 Carbon v11 원본에서 앱에 연결할 색상, 글자, 간격, 크기와 Grid CSS를 생성합니다. 화면별 역할 선택과 기존 컴포넌트 연결은 앱에서 관리합니다.",
    },
    sources,
    themes: {
      source: "@carbon/themes",
      values: themeValues,
      layerSets,
      layerSetsSource: "@carbon/styles/scss/layer/_layer-sets.scss",
    },
    typography: {
      source: "@carbon/type",
      classification:
        "원본 styles 전체를 breakpoints 유무로 분리합니다. 이전 명칭도 포함하며 유동 글자를 현장용 큰 글씨 규격으로 선택한 것은 아닙니다.",
      browserSource,
      ...typography,
      components,
      fontWeights: type.fontWeights,
    },
    layout: {
      source: "@carbon/layout",
      baseFontSize: layout.baseFontSize,
      miniUnit: layout.miniUnit,
      spacing: select(layout, /^spacing\d+$/),
      fluidSpacing: select(layout, /^fluidSpacing\d+$/),
      sizes: layout.sizes,
      borderRadius: layout.borderRadius,
      container: select(layout, /^container\d+$/),
      iconSize: select(layout, /^iconSize\d+$/),
      breakpoints: layout.breakpoints,
    },
    grid,
    componentStyles,
  });
}

export async function checkGeneratedCss(output, expected) {
  let existing;
  try {
    existing = await readFile(output, "utf8");
  } catch (error) {
    if (error.code === "ENOENT")
      throw new Error(
        `생성 CSS가 없습니다: ${output}. export:tokens를 실행하세요.`,
        { cause: error },
      );
    throw error;
  }
  if (existing !== expected)
    throw new Error(
      `생성 CSS가 원본과 다릅니다: ${output}. export:tokens를 실행하세요.`,
    );
}

export async function checkSnapshot(output, snapshot) {
  let existing;
  try {
    existing = JSON.parse(await readFile(output, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT")
      throw new Error(
        "Carbon 기준값 파일이 없습니다. export:tokens를 실행하세요.",
        { cause: error },
      );
    throw error;
  }
  // 저장소 포맷터가 줄바꿈을 바꿔도 값이 같으면 통과한다.
  if (canonical(existing) !== canonical(snapshot)) {
    throw new Error(
      "Carbon 기준값이 설치 원본과 다릅니다. 변경 이유를 확인한 뒤 export:tokens를 실행하세요.",
    );
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    if (process.argv.slice(2).some((argument) => argument !== "--check"))
      throw new Error("지원하는 옵션은 --check뿐입니다.");
    const snapshot = await createSnapshot();
    const stylesheets = {
      ...generateRuntimeCss(snapshot),
      "motion.json": `${JSON.stringify(snapshot.compatibilityMotion, null, 2)}\n`,
    };
    if (process.argv.includes("--check")) {
      await checkSnapshot(defaultOutput, snapshot);
      for (const [name, css] of Object.entries(stylesheets))
        await checkGeneratedCss(new URL(name, stylesOutput), css);
      console.log("Carbon 원본 토큰과 런타임 CSS가 설치 패키지와 일치합니다.");
    } else {
      await mkdir(new URL("./", defaultOutput), { recursive: true });
      await mkdir(stylesOutput, { recursive: true });
      await writeFile(defaultOutput, `${JSON.stringify(snapshot, null, 2)}\n`);
      for (const [name, css] of Object.entries(stylesheets))
        await writeFile(new URL(name, stylesOutput), css);
      console.log(
        "references/carbon-reference/에 토큰 JSON을, src/styles/에 Carbon CSS를 생성했습니다.",
      );
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
