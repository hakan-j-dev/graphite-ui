import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { aiLabelSemantic } from "./ai-label-reference.mjs";

export const inputAIReferenceCases = ["input", "area"].flatMap((component) => [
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
  ].map((mode) => ({
    component,
    mode,
    props: {},
  })),
  ...[
    { disabled: true },
    { readonly: true },
    { invalid: true, invalidText: "오류" },
    { warn: true, warnText: "경고" },
    { fluid: true },
    { fluid: true, invalid: true, invalidText: "오류" },
    { fluid: true, warn: true, warnText: "경고" },
    { fluid: true, readonly: true },
  ].map((props) => ({ component, mode: "ai", props })),
  ...[
    { invalid: true, invalidText: "오류" },
    { warn: true, warnText: "경고" },
    { fluid: true },
    { fluid: true, invalid: true, invalidText: "오류" },
    { fluid: true, warn: true, warnText: "경고" },
  ].map((props) => ({ component, mode: "revert", props })),
  ...(component === "input"
    ? ["xs", "sm", "xl"].map((size) => ({
        component,
        mode: "ai",
        props: { size },
      }))
    : []),
  ...(component === "input"
    ? [{ component, mode: "ai", props: { inline: true } }]
    : []),
]);

export function inputAISemantic(html) {
  const label = /class="[^"]*(?:cds--ai-label|cf-ai-label)(?:\s|")/.test(html);
  const semantic = aiLabelSemantic(html);
  const inline = /(?:cds--ai-label|cf-ai-label)__button--inline(?:\s|")/.test(
    html,
  );
  const size = html.match(
    /(?:cds--ai-label__button--|type-ai-label-)(mini|2xs|xs|sm|md|lg|xl)(?=\s|")/,
  )?.[1];
  return {
    hasAI: label,
    revert: /(?:cds--ai-label|cf-ai-label)--revert(?:\s|")/.test(html),
    size: label ? (inline ? "inline-small" : (size ?? "revert")) : null,
    wrappers: (
      html.match(
        /(?:class="[^"]*(?:cds--text-input__field-inner-wrapper--decorator|cds--text-area__inner-wrapper--decorator)|\sdata-input-decorator(?:="[^"]*")?(?=\s|>))/g,
      ) ?? []
    ).length,
    generic: html.includes("일반 장식"),
    ...(label
      ? { button: semantic.button, linkedContent: semantic.linkedContent }
      : {}),
    leaked: /<(?:input|textarea)\b[^>]*(?:decorator|slug)=/.test(html),
  };
}

// 실제 React 런타임의 같은 조합을 SSR과 브라우저에서 함께 사용한다.
export function createReactInputAIProbe(React, components) {
  const { TextInput, TextArea, FormContext, AILabel, AILabelContent } =
    components;
  const h = React.createElement;
  return function Probe({
    component = "input",
    mode = "ai",
    inputProps = {},
    aiProps = {},
  }) {
    const props = { ...inputProps };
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
        size: "xl",
        kind: mode === "inline-ai" ? "inline" : "default",
        textLabel: mode === "inline-ai" ? "생성" : undefined,
        slugLabel: "설명",
        revertActive: mode === "revert",
        revertLabel: "AI 입력 복원",
        ...aiProps,
      },
      h(AILabelContent, null, h("p", null, "AI 입력 근거")),
    );
    const older = h(
      AILabel,
      { size: "lg", aiText: "이전 AI", slugLabel: "이전 설명" },
      h(AILabelContent, null, "이전 입력 근거"),
    );
    const generic = h("span", { "data-input-generic": true }, "일반 장식");
    const decoration =
      mode === "none"
        ? undefined
        : mode === "generic"
          ? generic
          : mode === "generic-text"
            ? "일반 장식"
            : mode === "empty"
              ? h(React.Fragment)
              : mode === "wrapped"
                ? h("span", { "data-input-wrapped": true }, ai)
                : ai;
    const previous =
      mode === "slug-generic"
        ? generic
        : ["slug", "both"].includes(mode)
          ? older
          : undefined;
    const input = h(component === "area" ? TextArea : TextInput, {
      id: "input-ai-contract",
      labelText: "AI 입력",
      helperText: "입력 도움말",
      value: "AI 제안",
      onChange: () => {},
      ...(fluid
        ? {
            className:
              component === "area"
                ? "cds--text-area--fluid"
                : "cds--text-input--fluid",
          }
        : {}),
      ...(component === "area" ? { rows: 4 } : {}),
      ...props,
      decorator: decoration,
      slug: previous,
    });
    return fluid
      ? h(FormContext.Provider, { value: { isFluid: true } }, input)
      : input;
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
    TextInput: require("@carbon/react/lib/components/TextInput/TextInput.js")
      .default,
    TextArea: require("@carbon/react/lib/components/TextArea/TextArea.js")
      .default,
    FormContext:
      require("@carbon/react/lib/components/FluidForm/FormContext.js")
        .FormContext,
    ...require("@carbon/react/lib/components/AILabel/index.js"),
  };
  const Probe = createReactInputAIProbe(React, components);
  const cases = inputAIReferenceCases.map((item) => ({
    ...item,
    semantic: inputAISemantic(
      renderToStaticMarkup(h(Probe, { ...item, inputProps: item.props })),
    ),
  }));
  const wrapped = inputAISemantic(
    renderToStaticMarkup(h(Probe, { mode: "wrapped" })),
  );
  await writeFile(
    new URL("./upstream/text-input-ai-react-1.118.0-ssr.json", import.meta.url),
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
      "../../output/playwright/text-input-ai-reference/",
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
      import TextInput from "@carbon/react/es/components/TextInput/TextInput.js";
      import TextArea from "@carbon/react/es/components/TextArea/TextArea.js";
      import {FormContext} from "@carbon/react/es/components/FluidForm/FormContext.js";
      import {AILabel,AILabelContent} from "@carbon/react/es/components/AILabel/index.js";
      const createProbe=${createReactInputAIProbe.toString()};
      const Probe=createProbe(React,{TextInput,TextArea,FormContext,AILabel,AILabelContent});
      const root=createRoot(document.getElementById("root"));
      window.renderInputAI=(props)=>flushSync(()=>root.render(React.createElement(Probe,{key:JSON.stringify(props),...props})));
      window.renderInputAI({});`;
    await esbuild.build({
      stdin: {
        contents: entry,
        resolveDir: resolve(runtimeRoot),
        sourcefile: "text-input-ai-reference.js",
      },
      bundle: true,
      format: "iife",
      outfile: fileURLToPath(new URL("reference.js", assets)),
      define: { "process.env.NODE_ENV": '"production"' },
    });
    await writeFile(new URL("reference.css", assets), css);
    const assetVersion = createHash("sha256")
      .update(css)
      .update(await readFile(new URL("reference.js", assets)))
      .digest("hex")
      .slice(0, 12);
    await writeFile(
      new URL("index.html", assets),
      '<!doctype html><html lang="ko"><meta charset="utf-8"><link rel="icon" href="data:,"><link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="reference.css?v=' +
        assetVersion +
        '"><div id="root"></div><script src="reference.js?v=' +
        assetVersion +
        '"></script></html>',
    );
  }
}
