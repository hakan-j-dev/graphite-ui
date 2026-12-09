// 고정 Svelte의 네이티브 의미를 hydration 표식·구현 클래스와 분리해서 대조한다.
function tree(html) {
  const root = { tag: "root", attrs: {}, children: [], parent: null },
    nodes = [],
    stack = [root];
  const voids = new Set([
    "input",
    "hr",
    "img",
    "br",
    "meta",
    "link",
    "area",
    "base",
    "col",
    "embed",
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
    const node = { tag, attrs, children: [], parent: stack.at(-1) };
    stack.at(-1).children.push(node);
    nodes.push(node);
    if (!voids.has(tag) && !raw.endsWith("/>")) stack.push(node);
  }
  return { root, nodes };
}
const decode = (text) =>
  text
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
const text = (node) =>
  node.tag === "svg"
    ? ""
    : decode(node.text ?? node.children.map(text).join(" "))
        .replace(/\s+/g, " ")
        .trim();
const inside = (node, parent) => {
  for (let next = node.parent; next; next = next.parent)
    if (next === parent) return true;
  return false;
};
function attrs(node, keys) {
  return Object.fromEntries(
    keys
      .filter((key) => node.attrs[key] !== undefined)
      .map((key) => [
        key,
        ["disabled", "hidden", "required", "readonly", "checked"].includes(key)
          ? ""
          : decode(node.attrs[key]),
      ]),
  );
}
const nativeKeys = [
  "id",
  "name",
  "value",
  "title",
  "tabindex",
  "type",
  "role",
  "disabled",
  "required",
  "readonly",
  "autocomplete",
  "inputmode",
  "placeholder",
  "form",
  "data-native",
  "aria-label",
  "aria-labelledby",
  "aria-describedby",
  "aria-controls",
  "aria-expanded",
  "aria-activedescendant",
  "aria-autocomplete",
  "aria-haspopup",
  "aria-readonly",
  "aria-disabled",
  "aria-invalid",
  "aria-errormessage",
];
export function multiSelectSemantic(html) {
  const { root, nodes } = tree(html);
  const field = nodes.find(
    (node) =>
      ["input", "button"].includes(node.tag) && node.attrs.role === "combobox",
  );
  const menu = nodes.find((node) => node.attrs.role === "listbox");
  const labels = nodes
    .filter(
      (node) => node.tag === "label" && node.attrs.for === field?.attrs.id,
    )
    .map(text);
  const form = nodes
    .filter((node) => node.tag === "input" && node.attrs.type === "hidden")
    .map((node) => attrs(node, ["type", "name", "value", "disabled"]));
  const options = nodes
    .filter((node) => node.attrs.role === "option")
    .map((node) => {
      const checkbox = nodes.find(
        (item) =>
          inside(item, node) &&
          item.tag === "input" &&
          item.attrs.type === "checkbox",
      );
      const label = nodes.find(
        (item) => item.tag === "label" && item.attrs.for === checkbox?.attrs.id,
      );
      return {
        attrs: attrs(node, [
          "id",
          "role",
          "tabindex",
          "aria-labelledby",
          "aria-describedby",
          "aria-selected",
          "aria-checked",
          "aria-disabled",
          "aria-setsize",
          "aria-posinset",
        ]),
        checkbox: checkbox
          ? attrs(checkbox, [
              "id",
              "type",
              "name",
              "value",
              "tabindex",
              "disabled",
              "required",
              "checked",
              "aria-readonly",
              "aria-invalid",
              "aria-describedby",
            ])
          : null,
        label: label ? text(label) : null,
        title: label?.attrs.title ?? checkbox?.attrs.title ?? null,
      };
    });
  const clear = nodes
    .filter((node) => node.attrs.role === "button" && node.tag !== "button")
    .map((node) =>
      attrs(node, [
        "role",
        "tabindex",
        "disabled",
        "aria-disabled",
        "aria-label",
        "aria-hidden",
        "title",
      ]),
    );
  const groups = nodes
    .filter((node) => node.attrs.role === "group")
    .map((node) => attrs(node, ["role", "aria-labelledby"]));
  const descriptions = nodes
    .filter((node) =>
      /^(?:helper-|error-|warn-|readonly-|selection-|max-selected-|group-)/.test(
        node.attrs.id ?? "",
      ),
    )
    .map((node) => ({
      attrs: attrs(node, ["id", "hidden", "role", "aria-live"]),
      text: text(node),
    }));
  const live = nodes
    .filter((node) => node.attrs.role === "status")
    .map((node) => ({
      attrs: attrs(node, ["role", "aria-live"]),
      text: text(node),
    }));
  const state = nodes.find(
    (node) => node.attrs["data-multiselect-binding"] !== undefined,
  );
  return {
    field: field
      ? {
          tag: field.tag,
          ...attrs(field, nativeKeys),
          ...(field.tag === "input"
            ? {
                type: field.attrs.type ?? "text",
                value: field.attrs.value ?? "",
              }
            : {}),
        }
      : null,
    labels,
    form,
    menu: menu
      ? attrs(menu, [
          "id",
          "role",
          "aria-label",
          "aria-multiselectable",
          "aria-readonly",
        ])
      : null,
    options,
    clear,
    groups,
    descriptions,
    live,
    hrs: nodes.filter((node) => node.tag === "hr").length,
    binding: state ? text(state) : null,
    text: text(root).replace(/\s*\{\s*"selectedIds"[\s\S]*$/, ""),
  };
}
const ordinary = [
  { id: "c", text: "Charlie" },
  { id: "a", text: "Alpha" },
  { id: "b", text: "Bravo", disabled: true },
];
const all = [{ id: "all", text: "Everything", isSelectAll: true }, ...ordinary];
const groups = [
  { id: "z", text: "Zulu" },
  { id: "one-c", text: "Charlie", group: "One" },
  { id: "two-b", text: "Bravo", group: "Two" },
  { id: "one-a", text: "Alpha", group: "One" },
  { id: "two-a", text: "Able", group: "Two", disabled: true },
];
export const multiSelectSSRCases = [
  {},
  { items: [] },
  { items: ordinary },
  { items: ordinary, open: true },
  ...[undefined, "xs", "sm", "lg", "xl"].flatMap((size) =>
    [false, true].map((open) => ({
      size,
      open,
      items: ordinary,
      labelText: "Roles",
      label: "Choose roles",
    })),
  ),
  ...["default", "inline"].flatMap((type) =>
    [false, true].flatMap((filterable) =>
      [false, true].map((open) => ({
        items: ordinary,
        type,
        filterable,
        open,
        labelText: "Roles",
        label: "Choose roles",
        placeholder: "Filter roles",
      })),
    ),
  ),
  ...["top", "fixed", "top-after-reopen"].flatMap((selectionFeedback) =>
    [false, true].flatMap((open) =>
      [[], ["a"], ["c", "a"], ["unknown"], ["a", "a"], ["b"]].map(
        (selectedIds) => ({
          items: ordinary,
          selectionFeedback,
          open,
          selectedIds,
        }),
      ),
    ),
  ),
  ...[false, true].flatMap((open) =>
    [false, true].flatMap((filterable) =>
      [[], ["a"], ["c", "a"], ["c", "a", "b"], ["all"]].map((selectedIds) => ({
        items: all,
        open,
        filterable,
        value: filterable ? "a" : "",
        selectedIds,
      })),
    ),
  ),
  ...[undefined, 0, -1, 1, 2, 5].map((maxSelectedItems) => ({
    items: all,
    open: true,
    selectedIds: ["a"],
    maxSelectedItems,
  })),
  ...[false, true].flatMap((filterable) =>
    [false, true].flatMap((open) =>
      [
        {},
        { disabled: true },
        { readonly: true },
        { invalid: true, invalidText: "Invalid" },
        { warn: true, warnText: "Warning" },
        { invalid: true, warn: true, invalidText: "", warnText: "Suppressed" },
        { disabled: true, invalid: true, invalidText: "Suppressed" },
        { readonly: true, warn: true, warnText: "Suppressed" },
      ].map((state) => ({
        items: ordinary,
        filterable,
        open,
        selectedIds: ["a"],
        helperText: "Help",
        ...state,
      })),
    ),
  ),
  ...[false, true].flatMap((filterable) =>
    [false, true].flatMap((condensed) =>
      [
        {},
        { invalid: true, invalidText: "Fluid error" },
        { warn: true, warnText: "Fluid warning" },
        { readonly: true },
        { disabled: true },
      ].map((state) => ({
        items: ordinary,
        filterable,
        condensed,
        fluid: true,
        open: true,
        selectedIds: ["a"],
        ...state,
      })),
    ),
  ),
  ...[false, true].flatMap((filterable) =>
    ["top", "fixed", "top-after-reopen"].map((selectionFeedback) => ({
      items: groups,
      open: true,
      selectedIds: ["one-a"],
      filterable,
      selectionFeedback,
      sortItem: false,
    })),
  ),
  { items: groups, open: true, custom: true, selectedIds: ["one-a"] },
  {
    items: groups,
    open: true,
    sortItem: (a, b) => b.text.localeCompare(a.text),
  },
  { items: ordinary, open: true, filterable: true, value: "missing" },
  { items: all, open: true, filterable: true, value: "missing" },
  { items: ordinary, open: true, filterable: true, value: "ALPHA" },
  { items: ordinary, filterable: true, value: "keep while closed" },
  {
    items: ordinary,
    open: true,
    filterable: true,
    value: "xx",
    filterItem: (item) => item.id === "c",
  },
  {
    items: ordinary,
    open: true,
    useTitleInItem: true,
    itemToString: (item) => `Format ${item.text}`,
  },
  { items: ordinary, selectedIds: ["c", "a", "b"], name: "roles" },
  { items: all, selectedIds: ["all", "a", "b"], name: "roles", disabled: true },
  {
    items: ordinary,
    open: true,
    selectedIds: ["a"],
    name: "roles",
    itemToInput: (item) => ({
      name: `item-${item.id}`,
      value: `value-${item.id}`,
      title: `title-${item.id}`,
      labelText: "Ignored by slot",
    }),
  },
  {
    items: ordinary,
    open: true,
    filterable: true,
    value: "x",
    selectedIds: ["a"],
    translateWithId: (id) => `Menu ${id}`,
    translateWithIdSelection: (id) => `Clear ${id}`,
  },
  ...[false, true].map((filterable) => ({
    items: ordinary,
    filterable,
    open: true,
    selectedIds: ["a"],
    "aria-label": "Custom name",
    "aria-describedby": "ignored",
    title: "Native title",
    required: true,
    "data-native": "field",
    class: "native-class",
    style: "text-decoration:underline",
  })),
  {
    items: ordinary,
    open: true,
    light: true,
    direction: "top",
    wrapOptions: true,
  },
  ...[false, true].map((filterable) => ({
    items: Array.from({ length: 240 }, (_, index) => ({
      id: `item-${index}`,
      text: `Item ${index}`,
      group: index < 120 ? "First" : "Second",
    })),
    selectedIds: ["item-200"],
    open: true,
    filterable,
    virtualize: {
      threshold: 1,
      containerHeight: 120,
      itemHeight: 40,
      overscan: 1,
      maxItems: 5,
    },
  })),
  { items: ordinary, open: true, portalMenu: true, filterable: false },
  { items: ordinary, open: true, portalMenu: true, filterable: true },
];
