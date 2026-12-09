import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "svelte/compiler";
import { aiLabelSemantic } from "./ai-label-reference.mjs";

export const dataTableAIReferenceCases = [
  ...[false, true].flatMap((aiEnabled) =>
    ["none", "ai", "generic"].map((mode) => ({
      kind: "container",
      aiEnabled,
      mode,
    })),
  ),
  ...[false, true].flatMap((sortable) =>
    ["none", "ai", "generic", "slug", "both"].map((mode) => ({
      kind: "header",
      sortable,
      mode,
    })),
  ),
  ...[false, true].flatMap((selected) =>
    ["none", "ai", "generic", "slug"].map((mode) => ({
      kind: "row",
      selected,
      mode,
    })),
  ),
  ...[false, true].flatMap((expanded) =>
    [false, true].flatMap((selected) =>
      ["none", "ai", "generic", "slug"].map((mode) => ({
        kind: "expand",
        expanded,
        selected,
        mode,
      })),
    ),
  ),
  ...["row", "expand"].flatMap((kind) =>
    ["slug-text", "slug-generic", "slug-empty", "slug-mixed"].map((mode) => ({
      kind,
      mode,
      selected: false,
      expanded: kind === "expand",
    })),
  ),
  { kind: "cell", column: false, mode: "none" },
  { kind: "cell", column: true, mode: "none" },
  { kind: "cell", column: false, mode: "inline" },
];

const attribute = (node, name) => {
  const item = node.attributes?.find(
    (entry) => entry.name?.toLowerCase() === name.toLowerCase(),
  );
  if (!item) return undefined;
  return item.value === true
    ? ""
    : item.value.map((value) => value.data ?? "").join("");
};
const classes = (node) => (attribute(node, "class") ?? "").split(/\s+/);
const isAI = (node) =>
  classes(node).some((name) => ["cds--ai-label", "cf-ai-label"].includes(name));
const children = (node) => node.fragment?.nodes ?? [];
function normalizedChildren(node) {
  const nodes = children(node);
  const mode = attribute(node, "data-table-decorator-mode");
  if (mode === "ai") return nodes.filter(isAI);
  if (mode === "element")
    return nodes.some((item) => item.type === "RegularElement") ? nodes : [];
  return nodes;
}
function walk(node, visit) {
  if (node.type === "RegularElement") {
    if (visit(node) === false) return;
    normalizedChildren(node).forEach((child) => walk(child, visit));
  }
}
function plain(node) {
  if (node.type === "Text") return node.data;
  if (
    node.type !== "RegularElement" ||
    isAI(node) ||
    ["svg", "script", "style"].includes(node.name)
  )
    return "";
  if (
    classes(node).some(
      (name) => name === "sr-only" || name === "cds--table-sort__description",
    )
  )
    return "";
  return normalizedChildren(node).map(plain).join(" ");
}
const text = (node) => plain(node).replace(/\s+/g, " ").trim();
export function dataTableAISemantic(html) {
  const ast = parse(html.replace(/<!--[\s\S]*?-->/g, ""), { modern: true });
  const roots = ast.fragment.nodes;
  const ai = [],
    rows = [],
    expandedButtons = [];
  let fullAI = false;
  for (const root of roots)
    walk(root, (node) => {
      if (
        classes(node).includes("cds--data-table-container--ai-enabled") ||
        attribute(node, "data-table-ai") !== undefined
      )
        fullAI = true;
      if (isAI(node)) {
        const markup = html
          .replace(/<!--[\s\S]*?-->/g, "")
          .slice(node.start, node.end);
        const semantic = aiLabelSemantic(markup);
        let size;
        walk(node, (child) => {
          if (child.name === "button") {
            size ??=
              attribute(child, "data-ai-label-size") ??
              classes(child)
                .map(
                  (name) =>
                    /^cds--ai-label__button--(mini|2xs|xs|sm|md|lg|xl)$/.exec(
                      name,
                    )?.[1],
                )
                .find(Boolean);
          }
        });
        ai.push({
          size,
          button: semantic.button,
          toggletip: semantic.toggletip,
          linkedContent: semantic.linkedContent,
        });
        return false;
      }
      if (node.name === "tr") {
        const cells = [];
        function collect(item) {
          if (item.type !== "RegularElement") return;
          if (["td", "th"].includes(item.name)) {
            cells.push({
              tag: item.name,
              colspan: attribute(item, "colspan"),
              headers: attribute(item, "headers"),
              columnAI:
                classes(item).includes("cds--table-cell--column-slug") ||
                attribute(item, "data-table-ai-column") !== undefined,
              text: text(item),
            });
            return;
          }
          normalizedChildren(item).forEach(collect);
        }
        normalizedChildren(node).forEach(collect);
        rows.push({
          selected:
            classes(node).includes("cds--data-table--selected") ||
            attribute(node, "data-table-selected") !== undefined,
          cells,
        });
      }
      if (
        node.name === "button" &&
        attribute(node, "aria-expanded") !== undefined
      )
        expandedButtons.push({
          label: attribute(node, "aria-label"),
          expanded: attribute(node, "aria-expanded"),
          controls: attribute(node, "aria-controls"),
        });
    });
  // 보관 JSON과 브라우저 의미에서 없는 네이티브 속성은 같은 부재로 다룬다.
  return JSON.parse(JSON.stringify({ fullAI, rows, expandedButtons, ai }));
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const require = createRequire(resolve(process.argv[2], "package.json"));
  const pkg = JSON.parse(
    await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
  );
  if (pkg.version !== "1.118.0")
    throw new Error("고정 @carbon/react 1.118.0 원본이 필요합니다.");
  const React = require("react"),
    h = React.createElement;
  const { renderToStaticMarkup } = require("react-dom/server");
  const {
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableHeader,
    TableRow,
    TableCell,
    TableDecoratorRow,
    TableSlugRow,
    TableExpandRow,
    TableExpandedRow,
    AILabel,
    AILabelContent,
  } = require("@carbon/react");
  const label = (name = "AI", inline = false) =>
    h(
      AILabel,
      {
        size: inline ? "md" : "lg",
        kind: inline ? "inline" : "default",
        aiText: name,
        slugLabel: "생성 근거",
      },
      h(AILabelContent, null, h("p", null, "AI 근거")),
    );
  const candidate = (item) =>
    item.mode === "generic" ? h("span", null, "일반 장식") : label();
  const older = (item) =>
    item.mode === "slug-text"
      ? "길이가 긴 장식 텍스트를 행의 너비에 반영하지 않는다"
      : item.mode === "slug-generic"
        ? h("span", null, "일반 장식")
        : item.mode === "slug-mixed"
          ? h(React.Fragment, null, "앞", h("span", null, "중간"), "뒤")
          : item.mode === "slug-empty"
            ? h(React.Fragment)
            : label("이전 AI");
  const decoratorCell = (item) =>
    [
      "slug",
      "both",
      "slug-text",
      "slug-generic",
      "slug-empty",
      "slug-mixed",
    ].includes(item.mode)
      ? h(TableSlugRow, { slug: older(item) })
      : h(TableDecoratorRow, {
          decorator: item.mode === "none" ? undefined : candidate(item),
        });
  const cases = dataTableAIReferenceCases.map((item) => {
    let body;
    if (item.kind === "container")
      body = h(
        TableContainer,
        {
          title: "표",
          description: "설명",
          aiEnabled: item.aiEnabled,
          decorator: item.mode === "none" ? undefined : candidate(item),
        },
        h(
          Table,
          null,
          h(TableBody, null, h(TableRow, null, h(TableCell, null, "값"))),
        ),
      );
    if (item.kind === "header")
      body = h(
        Table,
        null,
        h(
          TableHead,
          null,
          h(
            TableRow,
            null,
            h(
              TableHeader,
              {
                id: "head",
                isSortable: item.sortable,
                sortDirection: "NONE",
                decorator: item.mode === "none" ? undefined : candidate(item),
                slug: ["slug", "both"].includes(item.mode)
                  ? label("이전 AI")
                  : undefined,
              },
              "열",
            ),
          ),
        ),
      );
    if (item.kind === "row")
      body = h(
        Table,
        null,
        h(
          TableBody,
          null,
          h(
            TableRow,
            { isSelected: item.selected },
            decoratorCell(item),
            h(TableCell, null, "값"),
          ),
        ),
      );
    if (item.kind === "expand")
      body = h(
        Table,
        null,
        h(
          TableBody,
          null,
          h(
            TableExpandRow,
            {
              isExpanded: item.expanded,
              isSelected: item.selected,
              "aria-label": "행 펼침",
              "aria-controls": "expanded",
              expandHeader: "expand",
              onExpand: () => {},
            },
            decoratorCell(item),
            h(TableCell, null, "값"),
          ),
          h(
            TableExpandedRow,
            { id: "expanded", colSpan: 3 },
            h("p", null, "상세"),
          ),
        ),
      );
    if (item.kind === "cell")
      body = h(
        Table,
        null,
        h(
          TableBody,
          null,
          h(
            TableRow,
            null,
            h(
              TableCell,
              { hasAILabelHeader: item.column },
              item.mode === "inline" ? label("AI", true) : null,
              "값",
            ),
          ),
        ),
      );
    return {
      ...item,
      semantic: dataTableAISemantic(renderToStaticMarkup(body)),
    };
  });
  await writeFile(
    new URL("./upstream/data-table-ai-react-1.118.0-ssr.json", import.meta.url),
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
        cases,
      },
      null,
      2,
    ) + "\n",
  );
}
