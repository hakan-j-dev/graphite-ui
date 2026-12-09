import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { aiLabelSemantic } from "./ai-label-reference.mjs";

export const dropdownAIReferenceCases = ["dropdown", "combo"].flatMap(
  (component) => [
    ...[
      "none",
      "ai",
      "slug",
      "both",
      "generic",
      "generic-text",
      "generic-button",
      "slug-generic",
      "empty",
      "revert",
      "inline-ai",
    ].map((mode) => ({ component, mode, props: {} })),
    ...[
      { disabled: true },
      { readonly: true },
      { invalid: true, invalidText: "오류" },
      { warn: true, warnText: "경고" },
      { light: true },
      { fluid: true },
      { fluid: true, condensed: true },
      { fluid: true, invalid: true, invalidText: "오류" },
      { fluid: true, warn: true, warnText: "경고" },
      { fluid: true, readonly: true },
      { selected: true },
      { selected: true, invalid: true, invalidText: "오류" },
      { selected: true, warn: true, warnText: "경고" },
      { selected: true, fluid: true },
      { selected: true, fluid: true, invalid: true, invalidText: "오류" },
      { selected: true, fluid: true, warn: true, warnText: "경고" },
    ].map((props) => ({ component, mode: "ai", props })),
    ...[
      { selected: true },
      { invalid: true, invalidText: "오류" },
      { selected: true, invalid: true, invalidText: "오류" },
      { fluid: true },
      { selected: true, fluid: true },
      { selected: true, fluid: true, invalid: true, invalidText: "오류" },
    ].map((props) => ({ component, mode: "revert", props })),
    ...["xs", "sm", "xl"].map((size) => ({
      component,
      mode: "ai",
      props: { size },
    })),
    ...(component === "dropdown"
      ? [
          { component, mode: "ai", props: { type: "inline" } },
          {
            component,
            mode: "ai",
            props: { type: "inline", invalid: true, invalidText: "오류" },
          },
          { component, mode: "revert", props: { type: "inline" } },
        ]
      : []),
  ],
);

// 목록 필드·해제 버튼과 AI 버튼은 서로 다른 동작이므로 장식 이후부터 판별한다.
export function dropdownAISemantic(html) {
  const root =
    /<(?:div|span)\b[^>]*class="[^"]*(?:cds--ai-label|cf-ai-label)(?=\s|")/.exec(
      html,
    );
  const hasAI = !!root;
  const aiHTML = root ? html.slice(root.index) : "";
  const semantic = aiLabelSemantic(aiHTML);
  const revert = /(?:cds--ai-label|cf-ai-label)--revert(?:\s|")/.test(aiHTML);
  const inline = /(?:cds--ai-label|cf-ai-label)__button--inline(?:\s|")/.test(
    aiHTML,
  );
  const size = aiHTML.match(
    /(?:cds--ai-label__button--|type-ai-label-)(mini|2xs|xs|sm|md|lg|xl)(?=\s|")/,
  )?.[1];
  return {
    hasAI,
    revert,
    size: hasAI ? (revert ? "revert" : inline ? "inline-small" : size) : null,
    wrappers: (
      html.match(
        /(?:class="[^"]*cds--list-box__inner-wrapper--decorator|\sdata-(?:input|list-box)-decorator(?:="[^"]*")?(?=\s|>))/g,
      ) ?? []
    ).length,
    generic: html.includes("일반 장식"),
    ...(hasAI
      ? { button: semantic.button, linkedContent: semantic.linkedContent }
      : {}),
    leaked: /<(?:input|button)\b[^>]*(?:decorator|slug)=/.test(html),
  };
}

export function createReactDropdownAIProbe(React, components) {
  const h = React.createElement;
  const {
    Dropdown,
    ComboBox,
    FluidDropdown,
    FluidComboBox,
    AILabel,
    AILabelContent,
  } = components;
  return function Probe({
    component = "dropdown",
    mode = "ai",
    controlProps = {},
    aiProps = {},
  }) {
    const props = { ...controlProps };
    const fluid = props.fluid;
    const selected = props.selected;
    const condensed = props.condensed;
    delete props.fluid;
    delete props.selected;
    delete props.condensed;
    if ("readonly" in props) {
      props.readOnly = props.readonly;
      delete props.readonly;
    }
    if (props.size === "xl") props.size = "lg";
    const items = [
      { id: "original", text: "AI 제안" },
      { id: "edited", text: "직접 선택" },
    ];
    const ai = h(
      AILabel,
      {
        size: "lg",
        kind: mode === "inline-ai" ? "inline" : "default",
        revertActive: mode === "revert",
        "aria-label": "목록 AI 설명",
        ...aiProps,
      },
      h(AILabelContent, null, "목록 선택 설명"),
    );
    const previous = h(
      AILabel,
      { size: "xl", "aria-label": "이전 AI 설명" },
      h(AILabelContent, null, "이전 설명"),
    );
    const generic = h(
      mode === "generic-button" ? "button" : "span",
      {
        "data-dropdown-generic": true,
        ...(mode === "generic-button"
          ? {
              type: "button",
              style: {
                font: "inherit",
                letterSpacing: "inherit",
                padding: 0,
                border: 0,
                background: "transparent",
              },
            }
          : {}),
      },
      "일반 장식",
    );
    const decorator =
      mode === "none"
        ? undefined
        : ["generic", "generic-button", "slug-generic"].includes(mode)
          ? generic
          : mode === "generic-text"
            ? "일반 장식"
            : mode === "empty"
              ? h(React.Fragment)
              : mode === "wrapped"
                ? h("span", null, ai)
                : ai;
    const slug =
      mode === "slug-generic"
        ? generic
        : ["slug", "both"].includes(mode)
          ? previous
          : undefined;
    const Control =
      component === "combo"
        ? fluid
          ? FluidComboBox
          : ComboBox
        : fluid
          ? FluidDropdown
          : Dropdown;
    return h(Control, {
      id: "dropdown-ai-contract",
      titleText: "AI 목록 선택",
      label: "선택",
      placeholder: "선택",
      helperText: "선택 도움말",
      items,
      itemToString: (item) => item?.text ?? "",
      selectedItem: selected ? items[0] : null,
      onChange: () => {},
      ...(fluid ? { isCondensed: !!condensed } : {}),
      ...props,
      decorator,
      slug,
    });
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const runtimeRoot = process.argv[2];
  if (!runtimeRoot)
    throw new Error("고정 React 참고 환경 경로를 전달해 주세요.");
  const require = createRequire(resolve(runtimeRoot, "package.json"));
  const pkg = JSON.parse(
    await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
  );
  if (
    pkg.version !== "1.118.0" ||
    pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
  )
    throw new Error("고정 @carbon/react 1.118.0 commit 원본이 필요합니다.");
  const React = require("react"),
    h = React.createElement;
  const { renderToStaticMarkup } = require("react-dom/server");
  const components = {
    Dropdown: require("@carbon/react/lib/components/Dropdown/Dropdown.js")
      .default,
    ComboBox: require("@carbon/react/lib/components/ComboBox/ComboBox.js")
      .default,
    FluidDropdown:
      require("@carbon/react/lib/components/FluidDropdown/FluidDropdown.js")
        .default,
    FluidComboBox:
      require("@carbon/react/lib/components/FluidComboBox/FluidComboBox.js")
        .default,
    ...require("@carbon/react/lib/components/AILabel/index.js"),
  };
  const Probe = createReactDropdownAIProbe(React, components);
  const cases = dropdownAIReferenceCases.map((item) => ({
    ...item,
    semantic: dropdownAISemantic(
      renderToStaticMarkup(
        h(Probe, {
          component: item.component,
          mode: item.mode,
          controlProps: item.props,
        }),
      ),
    ),
  }));
  const wrapped = Object.fromEntries(
    ["dropdown", "combo"].map((component) => [
      component,
      dropdownAISemantic(
        renderToStaticMarkup(h(Probe, { component, mode: "wrapped" })),
      ),
    ]),
  );
  await writeFile(
    new URL("./upstream/dropdown-ai-react-1.118.0-ssr.json", import.meta.url),
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: pkg.gitHead,
        cases,
        wrapped,
      },
      null,
      2,
    ) + "\n",
  );
  if (process.argv.includes("--browser-assets")) {
    const sass = require("sass"),
      esbuild = require("esbuild");
    const assets = new URL(
      "../../output/playwright/dropdown-ai-reference/",
      import.meta.url,
    );
    await mkdir(assets, { recursive: true });
    const css = sass.compileString(
      `
      @use "@carbon/styles/scss/themes";
      @use "@carbon/styles/scss/theme" with ($theme: themes.$white);
      @use "@carbon/styles/scss/type";
      @use "@carbon/styles";
      :root { @include theme.theme(); }
      :root[data-theme="g100"] { @include theme.theme(themes.$g100); }
      body { @include type.type-style('body-01'); margin: 0; padding: 32px; font-family: var(--font-family-sans); }
      #root { width: 280px; }
    `,
      {
        loadPaths: [fileURLToPath(new URL("./node_modules", import.meta.url))],
      },
    ).css;
    const entry = `import React from "react";
      import {flushSync} from "react-dom";
      import {createRoot} from "react-dom/client";
      import Dropdown from "@carbon/react/es/components/Dropdown/Dropdown.js";
      import ComboBox from "@carbon/react/es/components/ComboBox/ComboBox.js";
      import FluidDropdown from "@carbon/react/es/components/FluidDropdown/FluidDropdown.js";
      import FluidComboBox from "@carbon/react/es/components/FluidComboBox/FluidComboBox.js";
      import {AILabel,AILabelContent} from "@carbon/react/es/components/AILabel/index.js";
      const createProbe=${createReactDropdownAIProbe.toString()};
      const Probe=createProbe(React,{Dropdown,ComboBox,FluidDropdown,FluidComboBox,AILabel,AILabelContent});
      const root=createRoot(document.getElementById("root"));
      window.renderDropdownAI=(props)=>flushSync(()=>root.render(React.createElement(Probe,{key:JSON.stringify(props),...props})));
      window.renderDropdownAI({});`;
    const bundle = await esbuild.build({
      stdin: {
        contents: entry,
        resolveDir: resolve(runtimeRoot),
        sourcefile: "dropdown-ai-reference.js",
      },
      bundle: true,
      format: "iife",
      write: false,
      define: { "process.env.NODE_ENV": '"production"' },
    });
    const javascript = bundle.outputFiles[0].contents;
    const version = createHash("sha256")
      .update(css)
      .update(javascript)
      .digest("hex")
      .slice(0, 12);
    await writeFile(new URL(`reference-${version}.css`, assets), css);
    await writeFile(new URL(`reference-${version}.js`, assets), javascript);
    await writeFile(
      new URL("index.html", assets),
      `<!doctype html><html lang="ko"><meta charset="utf-8"><link rel="icon" href="data:,"><link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="reference-${version}.css"><div id="root"></div><script src="reference-${version}.js"></script></html>`,
    );
  }
}
