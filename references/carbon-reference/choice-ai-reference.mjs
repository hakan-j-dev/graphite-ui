import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { aiLabelSemantic } from "./ai-label-reference.mjs";

export const choiceAIReferenceCases = [
  "checkbox",
  "checkbox-group",
  "radio",
  "radio-group",
].flatMap((component) => [
  ...[
    "none",
    "ai",
    "inline-ai",
    "slug",
    "both",
    "generic",
    "generic-text",
    "slug-generic",
    "empty",
  ].map((mode) => ({ component, mode, props: {} })),
  ...[
    { disabled: true },
    { readonly: true },
    { hideLabel: true },
    { noLabel: true },
    { invalid: true, invalidText: "오류" },
    { orientation: "vertical" },
    { orientation: "horizontal" },
  ].map((props) => ({ component, mode: "ai", props })),
]);

export function choiceAISemantic(html) {
  const label = /class="[^"]*(?:cds--ai-label|cf-ai-label)(?:\s|")/.test(html);
  const semantic = aiLabelSemantic(html);
  const inline = /(?:cds--ai-label|cf-ai-label)__button--inline(?:\s|")/.test(
    html,
  );
  const size = html.match(
    /(?:cds--ai-label__button--|type-ai-label-)(mini|2xs|xs|sm|md|lg|xl)(?=\s|")/,
  )?.[1];
  const inside = [
    ...html.matchAll(/<(label|legend)\b[^>]*>([^]*?)<\/\1>/g),
  ].some((match) =>
    /class="[^"]*(?:cds--ai-label|cf-ai-label)(?:\s|")/.test(match[2]),
  );
  return {
    hasAI: label,
    size: label ? (inline ? "inline-medium" : size) : null,
    wrappers: (
      html.match(
        /(?:class="[^"]*--(?:checkbox|radio-button)(?:-group|-wrapper)-inner--decorator|\sdata-choice-decorator(?:="[^"]*")?(?=\s|>))/g,
      ) ?? []
    ).length,
    generic: html.includes("일반 장식"),
    ...(label
      ? {
          button: semantic.button,
          linkedContent: semantic.linkedContent,
          outsideLabel: !inside,
        }
      : {}),
    leaked: /<(?:input|fieldset)\b[^>]*(?:decorator|slug)=/.test(html),
  };
}

export function createReactChoiceAIProbe(React, components) {
  const h = React.createElement;
  const { Checkbox, RadioButton, AILabel, AILabelContent } = components;
  return function Probe({
    component = "checkbox",
    mode = "ai",
    choiceProps = {},
    aiProps = {},
  }) {
    const props = { ...choiceProps };
    const noLabel = props.noLabel;
    delete props.noLabel;
    if ("readonly" in props) {
      props.readOnly = props.readonly;
      delete props.readonly;
    }
    const group = component.endsWith("group");
    const Control =
      components[
        component === "checkbox"
          ? "Checkbox"
          : component === "radio"
            ? "RadioButton"
            : component === "checkbox-group"
              ? "CheckboxGroup"
              : "RadioButtonGroup"
      ];
    const ai = h(
      AILabel,
      {
        size: "xl",
        kind: mode === "inline-ai" ? "inline" : "default",
        textLabel: "생성",
        slugLabel: "설명",
        ...aiProps,
      },
      h(AILabelContent, null, h("p", null, "AI 선택 근거")),
    );
    const older = h(
      AILabel,
      { size: "lg", aiText: "이전 AI", slugLabel: "이전 설명" },
      h(AILabelContent, null, "이전 선택 근거"),
    );
    const generic = h("span", { "data-choice-generic": true }, "일반 장식");
    const decoration =
      mode === "none"
        ? undefined
        : mode === "generic"
          ? generic
          : mode === "generic-text"
            ? "일반 장식"
            : mode === "empty"
              ? h(React.Fragment)
              : ai;
    const previous =
      mode === "slug-generic"
        ? generic
        : ["slug", "both"].includes(mode)
          ? older
          : undefined;
    const itemProps = {
      id: "choice-ai-contract",
      name: "choice",
      ...(group
        ? { legendText: noLabel ? "" : "AI 선택 그룹" }
        : { labelText: noLabel ? "" : "AI 선택" }),
      ...props,
      decorator: decoration,
      slug: previous,
    };
    return group
      ? h(
          Control,
          itemProps,
          h(component === "checkbox-group" ? Checkbox : RadioButton, {
            id: "choice-one",
            labelText: "선택 하나",
            value: "one",
          }),
          h(component === "checkbox-group" ? Checkbox : RadioButton, {
            id: "choice-two",
            labelText: "선택 둘",
            value: "two",
          }),
        )
      : h(Control, itemProps);
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const runtimeRoot = process.argv[2];
  const require = createRequire(resolve(runtimeRoot, "package.json"));
  const pkg = JSON.parse(
    await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
  );
  if (
    pkg.version !== "1.118.0" ||
    pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
  )
    throw new Error("고정 React 원본이 필요합니다.");
  const React = require("react"),
    h = React.createElement;
  const { renderToStaticMarkup } = require("react-dom/server");
  const components = {
    ...Object.fromEntries(
      ["Checkbox", "CheckboxGroup", "RadioButton", "RadioButtonGroup"].map(
        (name) => [
          name,
          require(`@carbon/react/lib/components/${name}/${name}.js`).default,
        ],
      ),
    ),
    ...require("@carbon/react/lib/components/AILabel/index.js"),
  };
  const Probe = createReactChoiceAIProbe(React, components);
  const cases = choiceAIReferenceCases.map((item) => ({
    ...item,
    semantic: choiceAISemantic(
      renderToStaticMarkup(h(Probe, { ...item, choiceProps: item.props })),
    ),
  }));
  await writeFile(
    new URL("./upstream/choice-ai-react-1.118.0-ssr.json", import.meta.url),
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
      "../../output/playwright/choice-ai-reference/",
      import.meta.url,
    );
    await mkdir(assets, { recursive: true });
    const css = sass.compileString(
      `@use "@carbon/styles/scss/themes"; @use "@carbon/styles/scss/theme" with ($theme: themes.$white); @use "@carbon/styles"; :root { @include theme.theme(); } :root[data-theme="g100"] { @include theme.theme(themes.$g100); } body { margin: 0; padding: 32px; } #root { width: 280px; font-family: var(--font-family-sans, Arial, sans-serif); font-size: 14px; line-height: 1.42857; }`,
      {
        loadPaths: [fileURLToPath(new URL("./node_modules", import.meta.url))],
      },
    ).css;
    const entry = `import React from "react"; import {flushSync} from "react-dom"; import {createRoot} from "react-dom/client"; import Checkbox from "@carbon/react/es/components/Checkbox/Checkbox.js"; import CheckboxGroup from "@carbon/react/es/components/CheckboxGroup/CheckboxGroup.js"; import RadioButton from "@carbon/react/es/components/RadioButton/RadioButton.js"; import RadioButtonGroup from "@carbon/react/es/components/RadioButtonGroup/RadioButtonGroup.js"; import {AILabel,AILabelContent} from "@carbon/react/es/components/AILabel/index.js"; const createProbe=${createReactChoiceAIProbe.toString()}; const Probe=createProbe(React,{Checkbox,CheckboxGroup,RadioButton,RadioButtonGroup,AILabel,AILabelContent}); const root=createRoot(document.getElementById("root")); window.renderChoiceAI=(props)=>flushSync(()=>root.render(React.createElement(Probe,{key:JSON.stringify(props),...props}))); window.renderChoiceAI({});`;
    await esbuild.build({
      stdin: {
        contents: entry,
        resolveDir: resolve(runtimeRoot),
        sourcefile: "choice-ai-reference.js",
      },
      bundle: true,
      format: "iife",
      outfile: fileURLToPath(new URL("reference.js", assets)),
      define: { "process.env.NODE_ENV": '"production"' },
    });
    await writeFile(
      new URL("reference.css", assets),
      css.replaceAll(
        "~@ibm/plex/",
        "/references/carbon-reference/node_modules/@ibm/plex/",
      ),
    );
    const cacheKey = createHash("sha256")
      .update(await readFile(new URL("reference.js", assets)))
      .update(css)
      .digest("hex")
      .slice(0, 12);
    await writeFile(
      new URL("index.html", assets),
      `<!doctype html><html lang="ko"><meta charset="utf-8"><link rel="icon" href="data:,"><link rel="stylesheet" href="reference.css?${cacheKey}"><div id="root"></div><script src="reference.js?${cacheKey}"></script></html>`,
    );
  }
}
