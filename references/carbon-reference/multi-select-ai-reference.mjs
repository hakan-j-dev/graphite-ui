import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { dropdownAISemantic } from "./dropdown-ai-reference.mjs";
export { dropdownAISemantic as multiSelectAISemantic };
export const multiSelectAIReferenceCases = ["multi", "filterable"].flatMap(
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
    { component, mode: "ai", props: { type: "inline" } },
    {
      component,
      mode: "ai",
      props: { type: "inline", invalid: true, invalidText: "오류" },
    },
    { component, mode: "revert", props: { type: "inline" } },
  ],
);
export function createReactMultiSelectAIProbe(React, components) {
  const h = React.createElement;
  const {
    MultiSelect,
    FilterableMultiSelect,
    FluidMultiSelect,
    AILabel,
    AILabelContent,
  } = components;
  return function Probe({
    component = "multi",
    mode = "ai",
    controlProps = {},
    aiProps = {},
  }) {
    const props = { ...controlProps },
      fluid = props.fluid,
      selected = props.selected,
      condensed = props.condensed;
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
    const older = h(
      AILabel,
      { size: "xl", "aria-label": "이전 AI 설명" },
      h(AILabelContent, null, "이전 설명"),
    );
    const generic = h(
      mode === "generic-button" ? "button" : "span",
      {
        "data-multi-select-generic": true,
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
          ? older
          : undefined;
    const Control = fluid
      ? FluidMultiSelect
      : component === "filterable"
        ? FilterableMultiSelect
        : MultiSelect;
    return h(Control, {
      id: "multi-select-ai-contract",
      titleText: "AI 목록 선택",
      label: "선택",
      placeholder: "선택",
      helperText: "선택 도움말",
      items,
      itemToString: (item) => item?.text ?? "",
      selectedItems: selected ? [items[0]] : [],
      onChange: () => {},
      ...(fluid
        ? { isFilterable: component === "filterable", isCondensed: !!condensed }
        : {}),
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
  const runtime = process.argv[2];
  if (!runtime) throw new Error("고정 React 참고 환경 경로를 전달해 주세요.");
  const require = createRequire(resolve(runtime, "package.json")),
    pkg = JSON.parse(
      await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
    );
  if (
    pkg.version !== "1.118.0" ||
    pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
  )
    throw new Error("고정 @carbon/react 버전이 다릅니다.");
  const React = require("react"),
    { renderToStaticMarkup } = require("react-dom/server");
  const components = {
    MultiSelect:
      require("@carbon/react/lib/components/MultiSelect/MultiSelect.js")
        .MultiSelect,
    FilterableMultiSelect:
      require("@carbon/react/lib/components/MultiSelect/FilterableMultiSelect.js")
        .FilterableMultiSelect,
    FluidMultiSelect:
      require("@carbon/react/lib/components/FluidMultiSelect/FluidMultiSelect.js")
        .default,
    ...require("@carbon/react/lib/components/AILabel/index.js"),
  };
  const Probe = createReactMultiSelectAIProbe(React, components);
  const semantic = (item) =>
    dropdownAISemantic(
      renderToStaticMarkup(
        React.createElement(Probe, {
          component: item.component,
          mode: item.mode,
          controlProps: item.props,
        }),
      ),
    );
  const cases = multiSelectAIReferenceCases.map((item) => ({
    ...item,
    semantic: semantic(item),
  }));
  const wrapped = Object.fromEntries(
    ["multi", "filterable"].map((component) => [
      component,
      semantic({ component, mode: "wrapped", props: {} }),
    ]),
  );
  await writeFile(
    new URL(
      "./upstream/multi-select-ai-react-1.118.0-ssr.json",
      import.meta.url,
    ),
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
  console.log(`${cases.length} MultiSelect AI source states`);
  if (process.argv.includes("--browser-assets")) {
    const sass = require("sass"),
      esbuild = require("esbuild");
    const assets = new URL(
      "../../output/playwright/multi-select-ai-reference/",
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
      body { @include type.type-style('body-01'); margin:0; padding:32px; font-family:var(--font-family-sans); }
      #root { width:280px; }
    `,
      { loadPaths: [resolve(runtime, "node_modules")] },
    ).css;
    const entry = `import React from "react";
      import {flushSync} from "react-dom";
      import {createRoot} from "react-dom/client";
      import {MultiSelect} from "@carbon/react/es/components/MultiSelect/MultiSelect.js";
      import {FilterableMultiSelect} from "@carbon/react/es/components/MultiSelect/FilterableMultiSelect.js";
      import FluidMultiSelect from "@carbon/react/es/components/FluidMultiSelect/FluidMultiSelect.js";
      import {AILabel,AILabelContent} from "@carbon/react/es/components/AILabel/index.js";
      const createProbe=${createReactMultiSelectAIProbe.toString()};
      const Probe=createProbe(React,{MultiSelect,FilterableMultiSelect,FluidMultiSelect,AILabel,AILabelContent});
      const root=createRoot(document.getElementById("root"));
      window.renderMultiSelectAI=(props)=>flushSync(()=>root.render(React.createElement(Probe,{key:JSON.stringify(props),...props})));
      window.renderMultiSelectAI({});`;
    const bundle = await esbuild.build({
      stdin: {
        contents: entry,
        resolveDir: resolve(runtime),
        sourcefile: "multi-select-ai-reference.js",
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
