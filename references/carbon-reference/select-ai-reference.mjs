import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { aiLabelSemantic } from "./ai-label-reference.mjs";

export const selectAIReferenceCases = [
  ...[
    "none",
    "ai",
    "slug",
    "both",
    "generic",
    "generic-text",
    "slug-generic",
    "empty",
    "revert",
    "inline-ai",
  ].map((mode) => ({ mode, props: {} })),
  ...[
    { disabled: true },
    { readonly: true },
    { invalid: true, invalidText: "오류" },
    { warn: true, warnText: "경고" },
    { fluid: true },
    { fluid: true, invalid: true, invalidText: "오류" },
    { fluid: true, warn: true, warnText: "경고" },
    { fluid: true, readonly: true },
    { inline: true },
    { noLabel: true },
  ].map((props) => ({ mode: "ai", props })),
  ...[
    { invalid: true, invalidText: "오류" },
    { warn: true, warnText: "경고" },
    { fluid: true },
    { fluid: true, invalid: true, invalidText: "오류" },
    { fluid: true, warn: true, warnText: "경고" },
    { inline: true },
  ].map((props) => ({ mode: "revert", props })),
  ...["xs", "sm", "xl"].map((size) => ({ mode: "ai", props: { size } })),
];

export function selectAISemantic(html) {
  const hasAI = /class="[^"]*(?:cds--ai-label|cf-ai-label)(?:\s|")/.test(html);
  const semantic = aiLabelSemantic(html);
  const revert = /(?:cds--ai-label|cf-ai-label)--revert(?:\s|")/.test(html);
  const inline = /(?:cds--ai-label|cf-ai-label)__button--inline(?:\s|")/.test(
    html,
  );
  const size = html.match(
    /(?:cds--ai-label__button--|type-ai-label-)(mini|2xs|xs|sm|md|lg|xl)(?=\s|")/,
  )?.[1];
  return {
    hasAI,
    revert,
    size: hasAI ? (revert ? "revert" : inline ? "inline-small" : size) : null,
    wrappers: (
      html.match(
        /(?:class="[^"]*cds--select__inner-wrapper--decorator|\sdata-select-decorator(?:="[^"]*")?(?=\s|>))/g,
      ) ?? []
    ).length,
    generic: html.includes("일반 장식"),
    ...(hasAI
      ? { button: semantic.button, linkedContent: semantic.linkedContent }
      : {}),
    leaked: /<select\b[^>]*(?:decorator|slug)=/.test(html),
  };
}

export function createReactSelectAIProbe(React, components) {
  const h = React.createElement;
  const { Select, FluidSelect, SelectItem, AILabel, AILabelContent } =
    components;
  return function Probe({
    mode = "ai",
    controlProps,
    selectProps = controlProps ?? {},
    aiProps = {},
  }) {
    const props = { ...selectProps };
    const fluid = props.fluid;
    delete props.fluid;
    if ("readonly" in props) {
      props.readOnly = props.readonly;
      delete props.readonly;
    }
    if (props.size === "xl") props.size = "lg";
    const ai = h(
      AILabel,
      {
        size: "lg",
        kind: mode === "inline-ai" ? "inline" : "default",
        revertActive: mode === "revert",
        "aria-label": "선택 AI 설명",
        ...aiProps,
      },
      h(AILabelContent, null, "선택 설명"),
    );
    const previous = h(
      AILabel,
      { size: "xl", "aria-label": "이전 AI 설명" },
      h(AILabelContent, null, "이전 설명"),
    );
    const generic = h("span", { "data-select-generic": true }, "일반 장식");
    const decorator =
      mode === "none"
        ? undefined
        : mode === "generic" || mode === "slug-generic"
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
        : mode === "slug" || mode === "both"
          ? previous
          : undefined;
    const input = h(
      fluid ? FluidSelect : Select,
      {
        id: "select-ai-contract",
        labelText: "AI 선택",
        helperText: "선택 도움말",
        value: "original",
        onChange: () => {},
        ...props,
        decorator,
        slug,
      },
      h(SelectItem, { value: "original", text: "AI 제안" }),
      h(SelectItem, { value: "edited", text: "직접 선택" }),
    );
    return input;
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
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const components = {
    Select: require("@carbon/react/lib/components/Select/Select.js").default,
    SelectItem: require("@carbon/react/lib/components/SelectItem/SelectItem.js")
      .default,
    FluidSelect:
      require("@carbon/react/lib/components/FluidSelect/FluidSelect.js")
        .default,
    ...require("@carbon/react/lib/components/AILabel/index.js"),
  };
  const Probe = createReactSelectAIProbe(React, components);
  const cases = selectAIReferenceCases.map((item) => ({
    ...item,
    semantic: selectAISemantic(
      renderToStaticMarkup(
        React.createElement(Probe, {
          mode: item.mode,
          selectProps: item.props,
        }),
      ),
    ),
  }));
  await writeFile(
    new URL("./upstream/select-ai-react-1.118.0-ssr.json", import.meta.url),
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: pkg.gitHead,
        cases,
      },
      null,
      2,
    ) + "\n",
  );
  if (process.argv.includes("--browser-assets")) {
    const sass = require("sass"),
      esbuild = require("esbuild");
    const assets = new URL(
      "../../output/playwright/select-ai-reference/",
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
      import Select from "@carbon/react/es/components/Select/Select.js";
      import SelectItem from "@carbon/react/es/components/SelectItem/SelectItem.js";
      import FluidSelect from "@carbon/react/es/components/FluidSelect/FluidSelect.js";
      import {AILabel,AILabelContent} from "@carbon/react/es/components/AILabel/index.js";
      const createProbe=${createReactSelectAIProbe.toString()};
      const Probe=createProbe(React,{Select,FluidSelect,SelectItem,AILabel,AILabelContent});
      const root=createRoot(document.getElementById("root"));
      window.renderSelectAI=(props)=>flushSync(()=>root.render(React.createElement(Probe,{key:JSON.stringify(props),...props})));
      window.renderSelectAI({});`;
    const bundle = await esbuild.build({
      stdin: {
        contents: entry,
        resolveDir: resolve(runtimeRoot),
        sourcefile: "select-ai-reference.js",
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
