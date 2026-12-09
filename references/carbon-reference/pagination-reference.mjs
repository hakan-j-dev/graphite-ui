// 고정 원본과 이식판의 의미 구조를 클래스 이름·hydration 표식과 분리해 읽는다.
function parse(html) {
  const root = { children: [], parent: null },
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
    const node = {
      tag,
      attrs,
      parent: stack.at(-1),
      children: [],
      classes: (attrs.class ?? "").split(/\s+/),
    };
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
function text(node) {
  if (node.tag === "svg") return "";
  return decode(node.text ?? node.children.map(text).join(" "))
    .replace(/\s+/g, " ")
    .trim();
}
function classIs(node, ...classes) {
  return classes.some((value) => node.classes.includes(value));
}
function inside(node, ancestor) {
  let parent = node.parent;
  while (parent) {
    if (parent === ancestor) return true;
    parent = parent.parent;
  }
  return false;
}
function canonicalId(id = "") {
  return id.replace(/^bx--pagination-select-/, "pagination-");
}

export function paginationSemantic(html, variables = {}) {
  const { nodes } = parse(html);
  const surface = nodes.find((node) =>
    classIs(
      node,
      "bx--pagination",
      "cf-pagination",
      "bx--pagination-nav",
      "cf-pagination-nav",
    ),
  );
  if (!surface) throw new Error("Pagination 서버 표면을 찾지 못했습니다.");
  const descendants = nodes.filter((node) => inside(node, surface));
  const accessibleName = (node) => {
    if (node.attrs["aria-label"]) return decode(node.attrs["aria-label"]);
    const labelled = node.attrs["aria-labelledby"]
      ?.split(/\s+/)
      .map((id) => nodes.find((item) => item.attrs.id === id))
      .filter(Boolean);
    if (labelled?.length) return labelled.map(text).join(" ");
    const label = nodes.find(
      (item) => item.tag === "label" && item.attrs.for === node.attrs.id,
    );
    return label ? text(label) : text(node);
  };
  const native = (node) =>
    Object.fromEntries(
      ["id", "title", "tabindex", "lang", "dir", "data-native", "aria-label"]
        .filter((key) => node.attrs[key] !== undefined)
        .map((key) => [
          key,
          key === "id" ? canonicalId(node.attrs[key]) : decode(node.attrs[key]),
        ]),
    );
  const selects = descendants
    .filter((node) => node.tag === "select")
    .map((node) => ({
      id: canonicalId(node.attrs.id),
      name: accessibleName(node),
      disabled: "disabled" in node.attrs,
      options: descendants
        .filter((item) => item.tag === "option" && inside(item, node))
        .map((item) => ({
          value: item.attrs.value ?? text(item),
          text: text(item),
          hidden: "hidden" in item.attrs,
          disabled: "disabled" in item.attrs,
          selected: "selected" in item.attrs,
          page: item.attrs["data-page"] ?? null,
        })),
    }));
  const buttons = descendants
    .filter((node) => node.tag === "button")
    .map((node) => ({
      name: accessibleName(node),
      type: node.attrs.type ?? null,
      disabled: "disabled" in node.attrs,
      current: node.attrs["aria-current"] ?? null,
      page: node.attrs["data-page"] ?? null,
    }));
  const labels = descendants
    .filter((node) =>
      classIs(
        node,
        "bx--pagination__text",
        "cf-pagination-text",
        "bx--pagination__items-count",
        "cf-pagination-items-count",
      ),
    )
    .map(text);
  const announcement = descendants.find(
    (node) => node.attrs["aria-live"] === "polite",
  );
  const skeletons = descendants
    .filter((node) => classIs(node, "bx--skeleton__text", "cf-skeleton-text"))
    .map((node) => {
      const width =
        node.attrs.style?.match(/(?:^|;)\s*width:\s*([^;]+)/)?.[1] ?? "";
      return width.replace(
        /var\((--[\w-]+)\)/g,
        (_, name) => variables[name] ?? "var(" + name + ")",
      );
    });
  const custom = descendants
    .filter((node) => node.tag === "input")
    .map((node) => ({
      type: node.attrs.type ?? "text",
      value: node.attrs.value ?? "",
      name: accessibleName(node),
      min: node.attrs.min ?? null,
      max: node.attrs.max ?? null,
      disabled: "disabled" in node.attrs,
    }));
  const binding = nodes.find(
    (node) => node.attrs["data-pagination-binding"] !== undefined,
  );
  return {
    root: { tag: surface.tag, attrs: native(surface) },
    selects,
    buttons,
    labels,
    announcement: announcement ? text(announcement) : null,
    skeletons,
    custom,
    binding: binding ? text(binding) : null,
  };
}

export const paginationSSRCases = [
  {},
  { totalItems: 1 },
  { totalItems: 102, pageSizes: [10, 15, 20] },
  ...["xs", "sm", "md", "lg"].map((size) => ({ size, totalItems: 102 })),
  { totalItems: 102, page: 11 },
  { totalItems: 102, page: 99 },
  { totalItems: 102, page: 0 },
  { totalItems: 102, page: -2 },
  { totalItems: 102, disabled: true },
  { totalItems: 102, pageInputDisabled: true },
  { totalItems: 102, pageSizeInputDisabled: true },
  { totalItems: 102, pageInputDisabled: true, pageSizeInputDisabled: true },
  { totalItems: 102, simple: true },
  { totalItems: 102, simple: true, page: 3 },
  { simple: true, pagesUnknown: true, page: 3 },
  { pagesUnknown: true, page: 5 },
  { pagesUnknown: true, page: 5, totalItems: 100 },
  { pagesUnknown: true, page: 5, forwardButtonDisabled: true },
  { disabled: true, backButtonDisabled: false, forwardButtonDisabled: false },
  { totalItems: 9, pageSizes: [5, 10, 15], dynamicPageSizes: true },
  { totalItems: 0, pageSizes: [5, 10, 15], dynamicPageSizes: true },
  { totalItems: 9, pageSizes: [10, 5, 15], dynamicPageSizes: true },
  { totalItems: 50, pageSizes: [5, 15], pageSize: 10 },
  { totalItems: 100000000, page: 25000, pageWindow: 5 },
  { totalItems: 100000000, page: 1, pageWindow: 5 },
  { totalItems: 100000000, page: 10000000, pageWindow: 5 },
  { totalItems: 100, pageWindow: 0 },
  { totalItems: 21, customSlot: true, page: 2 },
  { totalItems: 21, customSlot: true, disabled: true },
];
export const paginationNavSSRCases = [
  {},
  { total: 1 },
  { total: 2 },
  { total: 3 },
  ...[1, 4, 5, 10].flatMap((shown) =>
    [1, 2, 5, 9, 10].map((page) => ({ total: 10, shown, page })),
  ),
  { total: 100, shown: 5, page: 50 },
  { total: 3, shown: 10, page: 9 },
  { total: 10, loop: true },
  { total: 10, loop: true, page: 10 },
  ...["top", "right", "bottom", "left", "inside", "outside"].map(
    (tooltipPosition) => ({ total: 5, tooltipPosition }),
  ),
];
