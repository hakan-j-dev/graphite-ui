import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const tileAIFlagCases = [
  { name: "default", featureFlags: {}, styleFlags: {} },
  {
    name: "radio-runtime",
    featureFlags: { "enable-v12-tile-radio-icons": true },
    styleFlags: {},
  },
  {
    name: "radio-style",
    featureFlags: {},
    styleFlags: { "enable-v12-tile-radio-icons": true },
  },
  {
    name: "radio-both",
    featureFlags: { "enable-v12-tile-radio-icons": true },
    styleFlags: { "enable-v12-tile-radio-icons": true },
  },
  {
    name: "contrast",
    featureFlags: {},
    styleFlags: { "enable-tile-contrast": true },
  },
  {
    name: "experimental-contrast",
    featureFlags: {},
    styleFlags: { "enable-experimental-tile-contrast": true },
  },
  {
    name: "all",
    featureFlags: {
      "enable-v12-tile-radio-icons": true,
      "enable-v12-tile-default-icons": true,
    },
    styleFlags: {
      "enable-v12-tile-radio-icons": true,
      "enable-tile-contrast": true,
      "enable-experimental-tile-contrast": true,
    },
  },
];

const components = ["tile", "clickable", "selectable", "radio", "expandable"];
export const tileAIReferenceCases = [
  ...components.flatMap((component) => {
    const modes =
      component === "clickable"
        ? [
            "none",
            "ai",
            "generic",
            "boolean",
            "scalar-text",
            "text-fragment",
            "empty-fragment",
            "slug-boolean",
            "both",
            "nested",
            "inline",
            "revert",
            "wrapper",
          ]
        : [
            "none",
            "ai",
            "generic",
            "slug-ai",
            "slug-generic",
            "both",
            "nested",
            "inline",
            "revert",
            "wrapper",
            ...(component === "tile" ? ["body", "generic-body-ai"] : []),
          ];
    return modes.map((mode) => ({
      name: `${component} ${mode}`,
      component,
      mode,
    }));
  }),
  ...components.flatMap((component) => [
    { name: `${component} rounded AI`, component, mode: "ai", rounded: true },
    {
      name: `${component} rounded generic`,
      component,
      mode: "generic",
      rounded: true,
    },
    {
      name: `${component} rounded without decoration`,
      component,
      mode: "none",
      rounded: true,
    },
    { name: `${component} light AI`, component, mode: "ai", light: true },
  ]),
  ...["clickable", "selectable", "radio"].map((component) => ({
    name: `${component} disabled AI`,
    component,
    mode: "ai",
    disabled: true,
  })),
  ...["selectable", "radio"].flatMap((component) => [
    { name: `${component} selected AI`, component, mode: "ai", selected: true },
    {
      name: `${component} disabled selected AI`,
      component,
      mode: "ai",
      selected: true,
      disabled: true,
    },
  ]),
  {
    name: "expandable expanded AI",
    component: "expandable",
    mode: "ai",
    expanded: true,
  },
  ...["clickable", "radio", "selectable", "expandable"].flatMap((component) =>
    tileAIFlagCases.map((flags) => ({
      name: `${component} flag ${flags.name}`,
      component,
      mode: "none",
      featureFlags: flags.featureFlags,
      styleFlags: flags.styleFlags,
    })),
  ),
  ...[false, true].flatMap((disabled) => [
    {
      name: `clickable custom ${disabled}`,
      component: "clickable",
      mode: "none",
      customIcon: true,
      disabled,
    },
    {
      name: `clickable default custom ${disabled}`,
      component: "clickable",
      mode: "none",
      customIcon: true,
      disabled,
      featureFlags: { "enable-v12-tile-default-icons": true },
    },
  ]),
];

// 같은 원본 구성을 SSR과 실제 React 브라우저 기준에서 함께 사용한다.
export function createTileAIReferenceElement(
  React,
  api,
  item,
  state = {},
  handlers = {},
) {
  const h = React.createElement;
  const hasDecorator = ![
    "none",
    "body",
    "slug-ai",
    "slug-generic",
    "slug-boolean",
  ].includes(item.mode);
  const hasSlug = ["slug-ai", "slug-generic", "slug-boolean", "both"].includes(
    item.mode,
  );
  const ai = (aiText = "AI", nested = false) =>
    h(
      api.AILabel,
      {
        size: "xl",
        aiText,
        slugLabel: "생성 정보",
        ...(item.mode === "inline"
          ? { kind: "inline", textLabel: "추가 표시" }
          : {}),
        ...(item.mode === "revert"
          ? {
              revertActive: !state.reverted,
              revertLabel: "AI 입력 복원",
              onRevertClick: handlers.revert,
            }
          : {}),
      },
      h(
        api.AILabelContent,
        null,
        h("p", null, "타일 AI 설명"),
        nested
          ? h(
              api.AILabel,
              { size: "lg", aiText: "N", slugLabel: "중첩 정보" },
              h(api.AILabelContent, null, "중첩 설명"),
            )
          : null,
        h(
          api.AILabelActions,
          null,
          h(
            "button",
            {
              type: "button",
              "data-ai-action": true,
              onClick: handlers.explanationAction,
            },
            "설명 행동",
          ),
        ),
      ),
    );
  const generic = () =>
    h(
      "button",
      { type: "button", "data-tile-generic": true, onClick: handlers.generic },
      "일반 장식",
    );
  const decorator = !hasDecorator
    ? undefined
    : item.mode === "scalar-text"
      ? "일반 텍스트 장식"
      : item.mode === "text-fragment"
        ? h(React.Fragment, null, "일반 텍스트 장식")
        : item.mode === "empty-fragment"
          ? h(React.Fragment)
          : item.mode === "boolean"
            ? true
            : ["generic", "generic-body-ai"].includes(item.mode)
              ? generic()
              : item.mode === "wrapper"
                ? h("span", { "data-tile-wrapper": true }, ai())
                : ai(
                    item.mode === "both" ? "DECORATOR" : "AI",
                    item.mode === "nested",
                  );
  const slug = !hasSlug
    ? undefined
    : item.component === "clickable"
      ? true
      : item.mode === "slug-generic"
        ? generic()
        : ai("SLUG");
  const body = h(
    "div",
    { "data-tile-body": true },
    h("div", null, "타일 본문"),
    h("div", null, "둘째 내용"),
    h("div", null, "셋째 내용"),
    ["body", "generic-body-ai"].includes(item.mode) ? ai("BODY") : null,
  );
  const props = {
    light: item.light,
    decorator,
    slug,
    hasRoundedCorners: item.rounded,
    "data-testid": "tile-ai-instance",
  };
  const customIcon = (attributes) =>
    h(
      "svg",
      {
        ...attributes,
        viewBox: "0 0 16 16",
        width: 16,
        height: 16,
        "data-tile-custom-icon": true,
      },
      h("circle", { cx: 8, cy: 8, r: 4 }),
    );
  let element;
  if (item.component === "tile") element = h(api.Tile, props, body);
  else if (item.component === "clickable")
    element = h(
      api.ClickableTile,
      {
        ...props,
        href: "#tile-ai-after",
        disabled: item.disabled,
        renderIcon: item.customIcon ? customIcon : undefined,
        onClick: handlers.click,
      },
      body,
    );
  else if (item.component === "selectable")
    element = h(
      api.SelectableTile,
      {
        ...props,
        id: "tile-ai-selectable",
        selected: state.selected ?? item.selected ?? false,
        disabled: item.disabled,
        onChange: handlers.select,
      },
      body,
    );
  else if (item.component === "radio")
    element = h(
      api.RadioTile,
      {
        ...props,
        id: "tile-ai-radio",
        name: "tile-ai-radio",
        value: "option",
        checked: state.checked ?? item.selected ?? false,
        disabled: item.disabled,
        onChange: handlers.radio,
      },
      body,
    );
  else
    element = h(
      api.ExpandableTile,
      {
        ...props,
        expanded: state.expanded ?? item.expanded ?? false,
        onClick: handlers.expand,
      },
      body,
      h(
        "div",
        null,
        h("div", null, "펼친 내용"),
        hasDecorator || hasSlug
          ? h(
              "button",
              {
                type: "button",
                "data-tile-native-action": true,
                onClick: handlers.inside,
              },
              "독립 행동",
            )
          : null,
      ),
    );
  return h(
    api.FeatureFlags,
    {
      enableV12TileRadioIcons:
        item.featureFlags?.["enable-v12-tile-radio-icons"] ?? false,
      enableV12TileDefaultIcons:
        item.featureFlags?.["enable-v12-tile-default-icons"] ?? false,
    },
    element,
  );
}

// 렌더러별 ID·class 이름과 기존 native 선택 표면의 차이를 분리해 장식의 계약을 읽는다.
export function tileAISemantic(html, component) {
  const root = { children: [], parent: null };
  const stack = [root],
    elements = [];
  const voids = new Set([
    "input",
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
  ]);
  for (const token of html.matchAll(
    /<!--[\s\S]*?-->|<\/?([a-z][\w:-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g,
  )) {
    const [raw, tag, attributes, text] = token;
    if (raw.startsWith("<!--")) continue;
    if (text) {
      stack.at(-1).children.push({ text });
      continue;
    }
    if (raw.startsWith("</")) {
      while (stack.length > 1) if (stack.pop().tag === tag) break;
      continue;
    }
    const attrs = Object.fromEntries(
      [...attributes.matchAll(/\s*([^\s=/>]+)(?:="([^"]*)"|'([^']*)')?/g)].map(
        ([, name, double, single]) => [name, double ?? single ?? ""],
      ),
    );
    const node = {
      tag,
      attrs,
      classes: (attrs.class ?? "").split(/\s+/),
      parent: stack.at(-1),
      children: [],
    };
    stack.at(-1).children.push(node);
    elements.push(node);
    if (!voids.has(tag) && !raw.endsWith("/>")) stack.push(node);
  }
  const classIs = (node, ...classes) =>
    classes.some((name) => node.classes?.includes(name));
  const ancestor = (node, predicate) => {
    let current = node.parent;
    while (current && current !== root) {
      if (predicate(current)) return current;
      current = current.parent;
    }
  };
  const text = (node) =>
    node.tag === "svg" ? "" : (node.text ?? node.children.map(text).join(" "));
  const name = (node) => {
    const labelled = node.attrs["aria-labelledby"]
      ?.split(/\s+/)
      .map((id) => elements.find((item) => item.attrs.id === id))
      .filter(Boolean);
    return (
      labelled?.length
        ? labelled.map(text).join(" ")
        : node.attrs["aria-label"] || text(node)
    )
      .replace(/\s+/g, " ")
      .trim();
  };
  const surface = elements.find((node) =>
    classIs(node, "cds--tile", "cf-tile"),
  );
  const isLabel = (node) => classIs(node, "cds--ai-label", "cf-ai-label");
  const labels = elements.filter(isLabel).map((node) => {
    const button = elements.find(
      (item) => item.tag === "button" && ancestor(item, isLabel) === node,
    );
    const revert = classIs(
      node,
      "cds--ai-label--revert",
      "cf-ai-label--revert",
    );
    const inline = button.classes.some((value) =>
      ["cds--ai-label__button--inline", "cf-ai-label__button--inline"].includes(
        value,
      ),
    );
    const size = revert
      ? "revert"
      : (button.attrs["data-ai-label-size"] ??
        button.classes
          .join(" ")
          .match(
            /(?:cds--ai-label__button--|type-ai-label-)(mini|2xs|xs|sm|md|lg|xl)(?=\s|$)/,
          )?.[1]);
    return {
      size,
      inline,
      name: name(button),
      expanded: button.attrs["aria-expanded"] ?? null,
      linkedContent:
        !!button.attrs["aria-controls"] &&
        elements.some(
          (item) => item.attrs.id === button.attrs["aria-controls"],
        ),
      position: ancestor(node, (item) => "data-tile-body" in item.attrs)
        ? "body"
        : ancestor(node, (item) => item === surface)
          ? "surface"
          : "sibling",
    };
  });
  const checkmark = elements.find((node) =>
    classIs(node, "cds--tile__checkmark", "cf-tile-checkmark"),
  );
  const glyphPaths = checkmark
    ? elements
        .filter(
          (node) =>
            node.tag === "path" && ancestor(node, (item) => item === checkmark),
        )
        .map((node) => node.attrs.d)
    : [];
  const glyph = glyphPaths[0]?.startsWith("M26,4H6")
    ? glyphPaths.length > 1
      ? "checkbox-checked"
      : "checkbox"
    : glyphPaths[0]?.includes("Zm0,26A12,12")
      ? glyphPaths.length > 1
        ? "radio-checked"
        : "radio"
      : checkmark
        ? "checkmark"
        : null;
  const actionIcon = elements.find((node) =>
    classIs(
      node,
      "cds--tile--icon",
      "cds--tile--disabled-icon",
      "cf-tile-action-icon",
    ),
  );
  const chevron = elements.find(
    (node) =>
      classIs(node, "cds--tile__chevron--interactive", "cf-tile-chevron") &&
      node.tag === "button",
  );
  return {
    clickableWrapper: elements.some((node) =>
      classIs(
        node,
        "cds--clickable-tile__wrapper",
        "cf-clickable-tile-wrapper",
      ),
    ),
    fragmentText: text(root).includes("일반 텍스트 장식"),
    decorator:
      classIs(surface, "cds--tile--decorator") ||
      "data-tile-decorator" in surface.attrs,
    slug:
      classIs(surface, "cds--tile--slug") || "data-tile-slug" in surface.attrs,
    rounded: surface.classes.some((value) =>
      [
        "cds--tile--slug-rounded",
        "cds--tile--decorator-rounded",
        "rounded-08",
      ].includes(value),
    ),
    decorators: elements.filter((node) =>
      classIs(node, "cds--tile--inner-decorator", "cf-tile-inner-decorator"),
    ).length,
    labels,
    generic: elements
      .filter((node) => "data-tile-generic" in node.attrs)
      .map(name),
    aiIcons: elements
      .filter((node) =>
        classIs(node, "cds--tile--ai-label-icon", "cf-tile-ai-label-icon"),
      )
      .map((node) => ({
        hidden: node.attrs["aria-hidden"],
        width: node.attrs.width,
        paths: elements
          .filter(
            (item) =>
              item.tag === "path" &&
              ancestor(item, (candidate) => candidate === node),
          )
          .map((item) => item.attrs.d),
      })),
    selectionGlyph: glyph,
    selectionGlyphPaths: glyph === "checkmark" ? null : glyphPaths,
    actionIcon: actionIcon
      ? {
          custom: "data-tile-custom-icon" in actionIcon.attrs,
          hidden: actionIcon.attrs["aria-hidden"],
        }
      : null,
    expanded:
      component === "expandable"
        ? (chevron?.attrs["aria-expanded"] ?? surface.attrs["aria-expanded"])
        : null,
    decoratedExpandable:
      component === "expandable" && labels.length > 0 ? surface.tag : null,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const runtime = process.argv[2];
  if (!runtime)
    throw new Error("고정 React 독립 참고 환경의 경로를 전달해 주세요.");
  const require = createRequire(resolve(runtime, "package.json"));
  const pkg = JSON.parse(
    await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
  );
  if (
    pkg.version !== "1.118.0" ||
    pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
  )
    throw new Error("고정 Tile AI 원본의 버전·commit이 다릅니다.");
  const React = require("react"),
    api = require("@carbon/react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const cases = tileAIReferenceCases.map((item) => ({
    ...item,
    semantic: tileAISemantic(
      renderToStaticMarkup(createTileAIReferenceElement(React, api, item)),
      item.component,
    ),
  }));
  const output = new URL(
    "./upstream/tile-ai-react-1.118.0-ssr.json",
    import.meta.url,
  );
  await writeFile(
    output,
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: pkg.gitHead,
        reactVersion: React.version,
        cases,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(fileURLToPath(output));
}
