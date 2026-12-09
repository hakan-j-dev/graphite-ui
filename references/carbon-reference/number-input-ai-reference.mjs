import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { datePickerAISemantic } from "./date-picker-ai-reference.mjs";

export const numberInputAIReferenceCases = [
  ...[false, true].flatMap((fluid) =>
    [
      "none",
      "ai",
      "slug",
      "slug-revert",
      "both",
      "generic",
      "generic-text",
      "slug-generic",
      "empty",
      "revert",
      "inline-ai",
    ].map((mode) => ({ fluid, mode, props: {} })),
  ),
  ...[false, true].flatMap((fluid) =>
    ["ai", "revert"].flatMap((mode) =>
      [
        { disabled: true },
        { readonly: true },
        { invalid: true, invalidText: "오류" },
        { warn: true, warnText: "경고" },
        { hideSteppers: true },
      ].map((props) => ({ fluid, mode, props })),
    ),
  ),
  ...["sm", "xl"].map((size) => ({
    fluid: false,
    mode: "ai",
    props: { size },
  })),
  { fluid: false, mode: "ai", props: { value: 0 } },
];

export function numberInputAISemantic(html) {
  const fields = datePickerAISemantic(
    html
      .replaceAll(
        "cds--number__input-inner-wrapper--decorator",
        "cds--text-input__field-inner-wrapper--decorator",
      )
      .replace(/\bcds--number(?=\s|")/g, "cds--date-picker-container")
      .replace(/\bcf-number-input(?=\s|")/g, "cf-date-picker-container"),
  );
  const input = html.match(/<input\b[^>]*\bid="number-ai-first"[^>]*>/)?.[0];
  for (const field of fields) {
    if (field.input["aria-invalid"] === "false")
      delete field.input["aria-invalid"];
    for (const name of ["value", "min", "max", "step", "form"]) {
      const value = input?.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
      if (value !== undefined) field.input[name] = value;
    }
  }
  return fields;
}

export function createReactNumberInputAIProbe(React, components) {
  const { NumberInput, FluidNumberInput, Layout, AILabel, AILabelContent } =
    components;
  const h = React.createElement;
  return function Probe({
    fluid = false,
    mode = "ai",
    props = {},
    aiProps = {},
  }) {
    const ai = h(
      AILabel,
      {
        size: "xl",
        kind: mode === "inline-ai" ? "inline" : "default",
        textLabel: mode === "inline-ai" ? "생성" : undefined,
        slugLabel: "설명",
        revertActive: mode === "revert",
        revertLabel: "AI 숫자 복원",
        ...aiProps,
      },
      h(AILabelContent, null, h("p", null, "AI 숫자 근거")),
    );
    const older = h(
      AILabel,
      {
        size: "lg",
        aiText: "이전 AI",
        slugLabel: "이전 설명",
        revertActive: mode === "slug-revert",
      },
      h(AILabelContent, null, "이전 숫자 근거"),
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
                ? h("span", null, ai)
                : ai;
    const previous =
      mode === "slug-generic"
        ? generic
        : ["slug", "both", "slug-revert"].includes(mode)
          ? older
          : undefined;
    const native = { ...props };
    if ("readonly" in native) {
      native.readOnly = native.readonly;
      delete native.readonly;
    }
    if (native.size === "xl") native.size = "lg";
    const input = h(fluid ? FluidNumberInput : NumberInput, {
      id: "number-ai-first",
      name: "number-first",
      label: "AI 숫자",
      helperText: fluid ? "" : "숫자 도움말",
      value: 7,
      onChange: () => {},
      pattern: "[0-9]+",
      "data-native": "숫자",
      ...native,
      decorator: decoration,
      slug: previous,
    });
    return !fluid && native.size
      ? h(Layout, { size: native.size }, input)
      : input;
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const require = createRequire(resolve(process.argv[2], "package.json"));
  const pkg = JSON.parse(
    await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
  );
  if (
    pkg.version !== "1.118.0" ||
    pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
  )
    throw new Error("고정 React 원본이 필요합니다.");
  const React = require("react"),
    { renderToStaticMarkup } = require("react-dom/server");
  const Probe = createReactNumberInputAIProbe(React, {
    ...require("@carbon/react"),
    Layout: require("@carbon/react/lib/components/Layout/index.js").Layout,
  });
  const render = (props) =>
    numberInputAISemantic(
      renderToStaticMarkup(React.createElement(Probe, props)),
    );
  await writeFile(
    new URL(
      "./upstream/number-input-ai-react-1.118.0-ssr.json",
      import.meta.url,
    ),
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: pkg.gitHead,
        cases: numberInputAIReferenceCases.map((item) => ({
          ...item,
          semantic: render(item),
        })),
        wrapped: render({ mode: "wrapped" }),
      },
      null,
      2,
    ) + "\n",
  );
}
