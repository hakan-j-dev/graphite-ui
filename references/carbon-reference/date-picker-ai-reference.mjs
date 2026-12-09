import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "svelte/compiler";
import { inputAISemantic } from "./text-input-ai-reference.mjs";

export const datePickerAIReferenceCases = [
  ...["simple", "single", "range"].flatMap((type) =>
    [false, true].flatMap((fluid) =>
      ["none", "ai", "slug", "generic", "revert"].map((mode) => ({
        type,
        fluid,
        mode,
        props: {},
      })),
    ),
  ),
  ...[false, true].flatMap((fluid) =>
    [
      "both",
      "slug-revert",
      "generic-text",
      "slug-generic",
      "empty",
      "inline-ai",
    ].map((mode) => ({ type: "single", fluid, mode, props: {} })),
  ),
  ...[false, true].flatMap((fluid) =>
    ["ai", "revert"].flatMap((mode) =>
      [
        { disabled: true },
        { readonly: true },
        { invalid: true, invalidText: "오류" },
        { warn: true, warnText: "경고" },
      ].map((props) => ({ type: "single", fluid, mode, props })),
    ),
  ),
];

export function datePickerAISemantic(html) {
  const root = parse(html, { modern: true }).fragment;
  const elements = [];
  const visit = (node) => {
    if (!node || typeof node !== "object") return;
    if (node.type === "RegularElement") elements.push(node);
    for (const [key, value] of Object.entries(node)) {
      if (["attributes", "parent"].includes(key)) continue;
      if (Array.isArray(value)) value.forEach(visit);
      else if (value && typeof value === "object") visit(value);
    }
  };
  visit(root);
  const attr = (node, name) => {
    const value = node.attributes.find(
      (item) => item.name?.toLowerCase() === name.toLowerCase(),
    )?.value;
    return value === true
      ? ""
      : Array.isArray(value)
        ? value.map((item) => item.data ?? "").join("")
        : undefined;
  };
  return elements
    .filter((node) =>
      /(?:^|\s)(?:cds--date-picker-container|cf-date-picker-container)(?:\s|$)/.test(
        attr(node, "class") ?? "",
      ),
    )
    .map((container) => {
      const part = html.slice(container.start, container.end);
      const input = elements.find(
        (node) =>
          node.name === "input" &&
          node.start > container.start &&
          node.end < container.end,
      );
      const described = [
        attr(input, "aria-describedby"),
        attr(input, "aria-errormessage"),
      ]
        .filter(Boolean)
        .flatMap((value) => value.split(/\s+/))
        .map((id) => {
          const message = elements.find((node) => attr(node, "id") === id);
          return message
            ? html
                .slice(message.start, message.end)
                .replace(/<!--[^]*?-->|<[^>]*>/g, " ")
                .replace(/\s+/g, " ")
                .trim()
            : "$MISSING";
        });
      return {
        input: Object.fromEntries(
          [
            "id",
            "name",
            "type",
            "placeholder",
            "pattern",
            "disabled",
            "readonly",
            "aria-invalid",
            "data-native",
          ].flatMap((name) =>
            attr(input, name) === undefined ? [] : [[name, attr(input, name)]],
          ),
        ),
        described,
        ai: inputAISemantic(
          part.replaceAll(
            "cds--date-picker-input-inner-wrapper--decorator",
            "cds--text-input__field-inner-wrapper--decorator",
          ),
        ),
      };
    });
}

export function createReactDatePickerAIProbe(React, components) {
  const {
    DatePicker,
    FluidDatePicker,
    DatePickerInput,
    AILabel,
    AILabelContent,
  } = components;
  const h = React.createElement;
  return function Probe({
    type = "single",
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
        revertLabel: "AI 날짜 복원",
        ...aiProps,
      },
      h(AILabelContent, null, h("p", null, "AI 날짜 근거")),
    );
    const older = h(
      AILabel,
      {
        size: "lg",
        aiText: "이전 AI",
        slugLabel: "이전 설명",
        revertActive: mode === "slug-revert",
      },
      h(AILabelContent, null, "이전 날짜 근거"),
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
    const nativeProps = { ...props };
    if ("readonly" in nativeProps) {
      nativeProps.readOnly = nativeProps.readonly;
      delete nativeProps.readonly;
    }
    const fields = ["first", ...(type === "range" ? ["second"] : [])].map(
      (position) =>
        h(DatePickerInput, {
          key: position,
          id: `date-ai-${position}`,
          name: `date-${position}`,
          labelText: "AI 날짜",
          helperText: "날짜 도움말",
          placeholder: "mm/dd/yyyy",
          pattern: "[0-9]+(?:/[0-9]+)*",
          "data-native": "날짜",
          ...nativeProps,
          decorator: decoration,
          slug: previous,
        }),
    );
    return h(
      fluid ? FluidDatePicker : DatePicker,
      { datePickerType: type, readOnly: !!props.readonly },
      ...fields,
    );
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const runtimeRoot = process.argv[2];
  if (!runtimeRoot) throw new Error("고정 React 참고 환경 경로가 필요합니다.");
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
    { renderToStaticMarkup } = require("react-dom/server");
  const Probe = createReactDatePickerAIProbe(React, require("@carbon/react"));
  const render = (props) =>
    datePickerAISemantic(
      renderToStaticMarkup(React.createElement(Probe, props)),
    );
  await writeFile(
    new URL(
      "./upstream/date-picker-ai-react-1.118.0-ssr.json",
      import.meta.url,
    ),
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: pkg.gitHead,
        cases: datePickerAIReferenceCases.map((item) => ({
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
