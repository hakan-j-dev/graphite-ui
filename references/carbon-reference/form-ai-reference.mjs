import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot =
  process.env.CAREFLOW_REPO_ROOT ??
  fileURLToPath(new URL("../../", import.meta.url));
const projectRequire = createRequire(resolve(projectRoot, "package.json"));
const { parse } = projectRequire("svelte/compiler");
const { inputAISemantic } = await import(
  pathToFileURL(
    resolve(
      projectRoot,
      "references/carbon-reference/text-input-ai-reference.mjs",
    ),
  ).href
);
const { dropdownAISemantic } = await import(
  pathToFileURL(
    resolve(
      projectRoot,
      "references/carbon-reference/dropdown-ai-reference.mjs",
    ),
  ).href
);
export const formAIFields = [
  "text",
  "area",
  "number",
  "date",
  "dropdown",
  "combo",
  "multi",
  "filterable",
  "select",
];
export const formAIReferenceCases = [
  ...[false, true].flatMap((fluid) => [
    { fluid, scope: "none", individual: "text" },
    { fluid, scope: "all", individual: "text" },
    ...formAIFields.map((individual) => ({ fluid, scope: "one", individual })),
    ...["all", "one"].flatMap((scope) => [
      { fluid, scope, individual: "text", disabled: true },
      { fluid, scope, individual: "text", readonly: true },
      { fluid, scope, individual: "text", invalid: true },
    ]),
    ...formAIFields.map((editedField) => ({
      fluid,
      scope: "all",
      individual: "text",
      editedField,
    })),
  ]),
];

// 폼의 생성 ID와 프레임워크 외형은 제외하고 입력별 native·ARIA·AI 전달을 읽는다.
export function formAISemantic(html, includeNative = false) {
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
  visit(parse(html.replaceAll("<!>", "   "), { modern: true }).fragment);
  const attribute = (node, name) => {
    const found = node?.attributes.find(
      (item) => item.name?.toLowerCase() === name.toLowerCase(),
    );
    if (!found) return undefined;
    if (found.value === true) return "";
    const raw = html.slice(found.start, found.end),
      value = raw.slice(raw.indexOf("=") + 1).trim();
    return value.startsWith('"') || value.startsWith("'")
      ? value.slice(1, -1)
      : value;
  };
  const isAssistive = (node) =>
    /(?:^|\s)(?:cds--visually-hidden|sr-only)(?:\s|$)/.test(
      attribute(node, "class") ?? "",
    );
  const text = (node, visible = false) => {
    if (!node) return "";
    let raw = html.slice(node.start, node.end);
    if (visible) {
      const hidden = elements.filter(
        (child) =>
          child.start > node.start &&
          child.end < node.end &&
          isAssistive(child),
      );
      for (const child of hidden
        .filter(
          (child) =>
            !hidden.some(
              (parent) => parent.start < child.start && parent.end > child.end,
            ),
        )
        .sort((a, b) => b.start - a.start))
        raw =
          raw.slice(0, child.start - node.start) +
          raw.slice(child.end - node.start);
    }
    return raw
      .replace(/<!--[^]*?-->|<svg\b[^]*?<\/svg>/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };
  const form = elements.find((node) => node.name === "form"),
    group = elements.find((node) => node.name === "fieldset");
  const groupTitle = elements.find(
    (node) => attribute(node, "id") === attribute(group, "aria-labelledby"),
  );
  const groupMessage = elements.find((node) =>
    /(?:^|\s)(?:cf-form-group-message|cds--form__requirements)(?:\s|$)/.test(
      attribute(node, "class") ?? "",
    ),
  );
  const controls = elements
    .filter((node) => attribute(node, "data-form-ai-field") !== undefined)
    .map((container) => {
      const field = attribute(container, "data-form-ai-field"),
        id = `form-ai-${field}`;
      const inside = elements.filter(
        (node) => node.start > container.start && node.end < container.end,
      );
      const choice = [
        "dropdown",
        "combo",
        "multi",
        "filterable",
        "select",
      ].includes(field);
      const control =
        inside.find(
          (node) =>
            ["input", "textarea", "select", "button"].includes(node.name) &&
            attribute(node, "id") === id,
        ) ?? inside.find((node) => attribute(node, "role") === "combobox");
      if (!control) throw new Error(`${field}의 실제 입력을 찾을 수 없습니다.`);
      const label = inside.find((node) => node.name === "label");
      const describedIds = [
        attribute(control, "aria-describedby"),
        attribute(control, "aria-errormessage"),
      ]
        .filter(Boolean)
        .flatMap((value) => value.split(/\s+/));
      const described = describedIds.map(
        (id) =>
          text(elements.find((node) => attribute(node, "id") === id)) ||
          "$MISSING",
      );
      const part = html
        .slice(container.start, container.end)
        .replaceAll(
          "cds--date-picker-input-inner-wrapper--decorator",
          "cds--text-input__field-inner-wrapper--decorator",
        )
        .replaceAll(
          "cds--number__input-inner-wrapper--decorator",
          "cds--text-input__field-inner-wrapper--decorator",
        )
        .replaceAll(
          "cds--select__inner-wrapper--decorator",
          "cds--text-input__field-inner-wrapper--decorator",
        )
        .replaceAll("data-select-decorator", "data-input-decorator");
      const ai = ["dropdown", "combo", "multi", "filterable"].includes(field)
        ? dropdownAISemantic(part)
        : inputAISemantic(part);
      if (choice) {
        const sourceReadonly =
          /(?:cds--dropdown|cds--multi-select)--readonly(?:\s|")/.test(part);
        const options = inside.filter((node) => node.name === "option");
        const selected =
          options.find((node) => attribute(node, "selected") !== undefined) ??
          options[0];
        const count = inside.find(
          (node) => node.name === "span" && /^\d+$/.test(text(node)),
        );
        return {
          field,
          // 목록의 기존 낭독·ARIA 방식은 부품별 원본 대조가 맡고, 폼에서는 표시 레이블·상태·메시지를 비교하며 실제 설명 연결은 별도로 확인한다.
          label: text(label, true),
          disabled:
            attribute(control, "disabled") !== undefined ||
            (attribute(control, "aria-disabled") === "true" && !sourceReadonly),
          readonly:
            attribute(control, "readonly") !== undefined ||
            attribute(control, "aria-readonly") === "true" ||
            sourceReadonly,
          invalid:
            attribute(control, "aria-invalid") === "true" ||
            inside.some(
              (node) => attribute(node, "data-invalid") !== undefined,
            ),
          messages: [
            ...new Set(
              inside
                .filter(
                  (node) =>
                    ["div", "span"].includes(node.name) &&
                    /(?:^|\s)(?:cds--form-requirement|cds--form__helper-text|type-helper-text-01)(?:\s|$)/.test(
                      attribute(node, "class") ?? "",
                    ),
                )
                .map((node) => text(node))
                .filter(Boolean),
            ),
          ],
          selection:
            field === "select"
              ? { value: attribute(selected, "value"), text: text(selected) }
              : ["multi", "filterable"].includes(field)
                ? {
                    count: Number(text(count) || 0),
                    query:
                      control.name === "input"
                        ? (attribute(control, "value") ?? "")
                        : "",
                  }
                : field === "combo"
                  ? { text: attribute(control, "value") ?? "" }
                  : { text: text(control) },
          ai,
        };
      }
      const native = Object.fromEntries(
        [
          "id",
          "name",
          "type",
          "required",
          "disabled",
          "readonly",
          "pattern",
          "min",
          "max",
          "step",
        ].flatMap((name) =>
          attribute(control, name) === undefined
            ? []
            : [[name, attribute(control, name)]],
        ),
      );
      if (control.name === "input" && !native.type) native.type = "text";
      const openEnd =
        html.indexOf(
          ">",
          Math.max(
            control.start,
            ...control.attributes.map((item) => item.end),
          ),
        ) + 1;
      return {
        field,
        label: text(label),
        native,
        value:
          control.name === "textarea"
            ? html
                .slice(openEnd, html.lastIndexOf("</textarea>", control.end))
                .replace(/<!--[^]*?-->/g, "")
            : (attribute(control, "value") ?? ""),
        checked: attribute(control, "checked") !== undefined,
        invalid: attribute(control, "aria-invalid") === "true",
        described,
        ai,
      };
    });
  const actionButtons = elements
    .filter(
      (node) =>
        node.name === "button" &&
        ["submit", "reset"].includes(attribute(node, "type")),
    )
    .map((node) => ({ type: attribute(node, "type"), text: text(node) }));
  return {
    forms: elements.filter((node) => node.name === "form").length,
    form: Object.fromEntries(
      ["id", "method", "action", "aria-label", "data-form-native"].map(
        (name) => [name, attribute(form, name)],
      ),
    ),
    group: {
      disabled: attribute(group, "disabled") !== undefined,
      invalid: attribute(group, "data-invalid") !== undefined,
      title: text(groupTitle),
      message: text(groupMessage),
    },
    controls,
    actionButtons,
    ...(includeNative
      ? {
          nativeControls: elements
            .filter(
              (node) =>
                ["input", "textarea", "select"].includes(node.name) &&
                attribute(node, "name") !== undefined,
            )
            .map((node) => ({
              tag: node.name,
              id: attribute(node, "id"),
              name: attribute(node, "name"),
              type:
                attribute(node, "type") ??
                (node.name === "input" ? "text" : undefined),
              value: attribute(node, "value"),
              disabled: attribute(node, "disabled") !== undefined,
            })),
          brokenReferences: elements.flatMap((node) =>
            [
              "aria-labelledby",
              "aria-describedby",
              "aria-errormessage",
            ].flatMap((name) =>
              (attribute(node, name) ?? "")
                .split(/\s+/)
                .filter(Boolean)
                .filter(
                  (id) =>
                    !elements.some(
                      (candidate) => attribute(candidate, "id") === id,
                    ),
                )
                .map(
                  (id) => `${attribute(node, "id") ?? node.name}:${name}:${id}`,
                ),
            ),
          ),
          duplicateIds: elements
            .filter(
              (node, index) =>
                attribute(node, "id") &&
                elements
                  .slice(0, index)
                  .some(
                    (candidate) =>
                      attribute(candidate, "id") === attribute(node, "id"),
                  ),
            )
            .map((node) => attribute(node, "id")),
        }
      : {}),
    leaked:
      /<(?:form|fieldset)\b[^>]*\s(?:decorator|slug|revertActive|aiLabel)=/.test(
        html,
      ),
  };
}

export function createReactFormAIProbe(React, components) {
  const {
    Form,
    FluidForm,
    FormGroup,
    TextInput,
    FluidTextInput,
    TextArea,
    FluidTextArea,
    NumberInput,
    FluidNumberInput,
    DatePicker,
    FluidDatePicker,
    DatePickerInput,
    Dropdown,
    FluidDropdown,
    ComboBox,
    FluidComboBox,
    MultiSelect,
    FilterableMultiSelect,
    FluidMultiSelect,
    Select,
    FluidSelect,
    SelectItem,
    Checkbox,
    AILabel,
    AILabelContent,
    AILabelActions,
    Button,
  } = components;
  const h = React.createElement;
  const keys = formAIFields,
    labels = {
      text: "텍스트 값",
      area: "여러 줄 값",
      number: "숫자 값",
      date: "날짜 값",
      dropdown: "드롭다운 값",
      combo: "콤보박스 값",
      multi: "다중 선택 값",
      filterable: "검색 다중 선택 값",
      select: "셀렉트 값",
    };
  const items = [
    { id: "original", text: "AI 제안" },
    { id: "edited", text: "직접 선택" },
    { id: "extra", text: "추가 선택" },
  ];
  return function Probe({
    fluid = false,
    scope = "all",
    individual = "text",
    disabled = false,
    readonly = false,
    invalid = false,
    editedField,
  }) {
    const hasAI = (field) =>
      scope === "all" || (scope === "one" && individual === field);
    const decoration = (field) =>
      hasAI(field)
        ? h(
            AILabel,
            {
              size: "xl",
              autoAlign: true,
              slugLabel: `${labels[field]} 설명`,
              revertLabel: `${labels[field]} AI 복원`,
              revertActive: editedField === field,
            },
            h(
              AILabelContent,
              null,
              h("p", null, `${labels[field]}의 예시 제안입니다.`),
              h(
                AILabelActions,
                null,
                h(Button, { type: "button", kind: "ghost" }, "제안 근거 확인"),
              ),
            ),
          )
        : undefined;
    const shared = (field) => ({
      id: `form-ai-${field}`,
      name: field,
      helperText: fluid ? "" : "기본 도움말",
      disabled,
      readOnly: readonly,
      invalid,
      invalidText: "입력값을 확인하세요.",
      decorator: decoration(field),
    });
    const inputs = [
      h(fluid ? FluidTextInput : TextInput, {
        ...shared("text"),
        labelText: "텍스트 값 (필수)",
        required: true,
        value: "AI 텍스트",
        onChange: () => {},
      }),
      h(fluid ? FluidTextArea : TextArea, {
        ...shared("area"),
        labelText: "여러 줄 값",
        rows: 4,
        value: "AI 여러 줄 값\n두 번째 줄",
        onChange: () => {},
      }),
      h(fluid ? FluidNumberInput : NumberInput, {
        ...shared("number"),
        label: "숫자 값",
        min: 0,
        max: 10000,
        allowEmpty: true,
        pattern: "[0-9]*",
        value: 7,
        onChange: () => {},
      }),
      h(
        fluid ? FluidDatePicker : DatePicker,
        { datePickerType: "simple", dateFormat: "Y-m-d", readOnly: readonly },
        h(DatePickerInput, {
          ...shared("date"),
          labelText: "날짜 값",
          pattern: "[0-9]{4}-[0-9]{2}-[0-9]{2}",
        }),
      ),
      h(fluid ? FluidDropdown : Dropdown, {
        ...shared("dropdown"),
        titleText: labels.dropdown,
        label: "선택",
        items,
        itemToString: (item) => item?.text ?? "",
        selectedItem: items[0],
        onChange: () => {},
      }),
      h(fluid ? FluidComboBox : ComboBox, {
        ...shared("combo"),
        titleText: labels.combo,
        placeholder: "검색",
        items,
        itemToString: (item) => item?.text ?? "",
        selectedItem: items[0],
        onChange: () => {},
      }),
      h(fluid ? FluidMultiSelect : MultiSelect, {
        ...shared("multi"),
        titleText: labels.multi,
        label: "선택",
        items,
        itemToString: (item) => item?.text ?? "",
        selectedItems: [items[0]],
        onChange: () => {},
      }),
      h(fluid ? FluidMultiSelect : FilterableMultiSelect, {
        ...shared("filterable"),
        titleText: labels.filterable,
        label: "선택",
        placeholder: "검색",
        items,
        itemToString: (item) => item?.text ?? "",
        selectedItems: [items[0]],
        ...(fluid ? { isFilterable: true } : {}),
        onChange: () => {},
      }),
      h(
        fluid ? FluidSelect : Select,
        {
          ...shared("select"),
          labelText: labels.select,
          defaultValue: "original",
          onChange: () => {},
        },
        ...items.map((item) =>
          h(SelectItem, { key: item.id, value: item.id, text: item.text }),
        ),
      ),
    ];
    return h(
      React.Fragment,
      null,
      h(
        fluid ? FluidForm : Form,
        {
          id: "form-ai-root",
          "data-form-native": "전달",
          "aria-label": fluid ? "Fluid AI 폼" : "기본 AI 폼",
          method: "post",
          action: "/form-ai-local",
        },
        h(
          FormGroup,
          {
            disabled,
            invalid,
            message: true,
            messageText: invalid
              ? "입력값을 확인하세요."
              : "텍스트 값은 필수입니다.",
            legendText: "입력 값",
            "aria-labelledby": "form-ai-fields-title",
          },
          ...inputs.map((input, index) =>
            h(
              "div",
              { key: keys[index], "data-form-ai-field": keys[index] },
              input,
            ),
          ),
          h(
            "div",
            { "data-form-ai-field": "manual" },
            h(Checkbox, {
              id: "form-ai-manual",
              name: "manual",
              value: "manual",
              labelText: "일반 체크 항목",
              disabled,
              defaultChecked: false,
            }),
          ),
          h(Button, { type: "submit" }, "폼 제출"),
          h(Button, { type: "reset" }, "폼 초기화"),
        ),
      ),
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
  const Probe = createReactFormAIProbe(React, require("@carbon/react"));
  const cases = formAIReferenceCases.map((item) => ({
    ...item,
    semantic: formAISemantic(
      renderToStaticMarkup(React.createElement(Probe, item)),
    ),
  }));
  await writeFile(
    new URL("./upstream/form-ai-react-1.118.0-ssr.json", import.meta.url),
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: pkg.gitHead,
        scope:
          "고정 Form story에서 공통 decorator를 받는 아홉 입력과 명시적으로 AI를 적용하지 않는 Checkbox 조합",
        cases,
      },
      null,
      2,
    ) + "\n",
  );
}
