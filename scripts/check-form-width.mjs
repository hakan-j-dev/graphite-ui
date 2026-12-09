import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import postcss from "postcss";
import { parse } from "svelte/compiler";
import { readApplicationSources } from "./check-ui-foundations.mjs";

// 입력 칸(.cf-field)을 만드는 공통 컴포넌트입니다. 이 칸은 기본 최대 너비가 있어 폼 문맥이 풀어 주어야 합니다.
const fieldComponents = new Set([
  "TextField",
  "Quantity",
  "Money",
  "Dates",
  "Address",
  "Dropdown",
  "Time",
  "PasswordField",
  "PasswordInput",
]);
// 고정 길이는 화면 너비와 상관없이 열을 굳혀 그리드를 벗어난다. 비율(fr)·auto·var()·min-content는 허용한다.
const fixedLength = /^-?\d*\.?\d+(?:px|r?em|ch|vw|vh|vmin|vmax|cm|mm|in|pt|%)$/;

function walk(node, visit, ancestors = []) {
  if (!node || typeof node !== "object") return;
  if (typeof node.type === "string") visit(node, ancestors);
  for (const [key, child] of Object.entries(node)) {
    if (["parent", "metadata", "loc", "range"].includes(key)) continue;
    if (Array.isArray(child))
      child.forEach((item) => walk(item, visit, [...ancestors, node]));
    else if (child && typeof child === "object")
      walk(child, visit, [...ancestors, node]);
  }
}

// 정적으로 확인할 수 있는 문자열만 모읍니다. 계산된 값은 검사하지 않습니다.
function values(node, bindings, seen = new Set()) {
  if (!node) return [];
  if (node.type === "Text") return [node.data];
  if (node.type === "Literal") return [node.value];
  if (node.type === "ExpressionTag")
    return values(node.expression, bindings, seen);
  if (node.type === "Identifier" && !seen.has(node.name))
    return values(
      bindings.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  if (node.type === "ConditionalExpression")
    return [
      ...values(node.consequent, bindings, seen),
      ...values(node.alternate, bindings, seen),
    ];
  if (node.type === "LogicalExpression")
    return values(node.right, bindings, seen);
  if (node.type === "ArrayExpression")
    return node.elements.flatMap((item) => values(item, bindings, seen));
  if (node.type === "ObjectExpression")
    return node.properties.flatMap((item) =>
      item.type === "Property" && !item.computed
        ? [item.key.name ?? item.key.value]
        : [],
    );
  if (node.type === "TemplateLiteral")
    return node.quasis.map((part) => part.value.cooked);
  if (["TSAsExpression", "TSSatisfiesExpression"].includes(node.type))
    return values(node.expression, bindings, seen);
  if (node.type === "CallExpression" && node.callee.name === "$derived")
    return values(node.arguments[0], bindings, seen);
  return [];
}

function attributeStrings(attribute, bindings) {
  if (!attribute) return [];
  if (attribute.value === true) return [];
  return (
    Array.isArray(attribute.value)
      ? attribute.value.flatMap((part) => values(part, bindings))
      : values(attribute.value ?? attribute.expression, bindings)
  ).filter((value) => typeof value === "string");
}

// 변형 접두사(md:, [&_p]: 등)와 중요 표시를 떼고 유틸리티 본체만 남깁니다.
function base(token) {
  let depth = 0,
    start = 0;
  for (let index = 0; index < token.length; index++) {
    if ("[(".includes(token[index])) depth++;
    if ("])".includes(token[index])) depth--;
    if (token[index] === ":" && !depth) start = index + 1;
  }
  return token.slice(start).replace(/^!|!$/g, "");
}

// 열 템플릿 값에서 고정 길이를 찾습니다. var() 안의 이름은 길이가 아니므로 먼저 지웁니다.
export function fixedColumnLength(template) {
  const stripped = template.replace(/var\([^)]*\)/g, "");
  return stripped
    .split(/[\s_,()]+/)
    .filter(Boolean)
    .find((part) => fixedLength.test(part));
}

function utilityColumns(token) {
  const name = base(token);
  const direct = /^grid-cols-\[(.*)\]$/.exec(name);
  const property = /^\[grid-template-columns:(.*)\]$/.exec(name);
  return (direct ?? property)?.[1];
}

export function checkFormWidthSources(sources) {
  const errors = [];
  const report = (file, line, rule, message) => {
    if (
      !errors.some(
        (error) =>
          error.file === file && error.line === line && error.rule === rule,
      )
    )
      errors.push({ file, line, rule, message });
  };

  function inspectDeclarations(css, file, offset) {
    postcss
      .parse(css, { from: file })
      .walkDecls("grid-template-columns", (decl) => {
        const length = fixedColumnLength(decl.value);
        if (length)
          report(
            file,
            offset + decl.source.start.line,
            "arbitrary-grid-width",
            `grid-template-columns의 고정 길이 ${length}: 2x 그리드 열(--cds-grid-columns)이나 fr·auto 비율을 사용하세요.`,
          );
      });
  }

  for (const [file, source] of sources) {
    if (!file.endsWith(".svelte")) continue;
    const ast = parse(source, { modern: true });
    const at = (node) => source.slice(0, node.start).split("\n").length;
    const bindings = new Map();
    const fields = new Set();
    walk(ast, (node) => {
      if (node.type === "VariableDeclarator" && node.id.type === "Identifier")
        bindings.set(node.id.name, node.init);
      if (node.type === "ImportDeclaration")
        for (const specifier of node.specifiers) {
          const name = /(?:\/ui\/|^graphite-ui\/)(\w+)\.svelte$/.exec(
            node.source.value,
          )?.[1];
          if (
            specifier.type === "ImportDefaultSpecifier" &&
            name &&
            fieldComponents.has(name)
          )
            fields.add(specifier.local.name);
          if (
            node.source.value === "graphite-ui" &&
            specifier.type === "ImportSpecifier" &&
            fieldComponents.has(specifier.imported.name)
          )
            fields.add(specifier.local.name);
        }
    });
    if (ast.css)
      inspectDeclarations(
        ast.css.content.styles,
        file,
        source.slice(0, ast.css.content.start).split("\n").length - 1,
      );

    const hasClass = (node, name) =>
      (node.attributes ?? []).some(
        (item) =>
          (item.type === "Attribute" &&
            item.name === "class" &&
            attributeStrings(item, bindings).some((value) =>
              value.split(/\s+/).includes(name),
            )) ||
          (item.type === "ClassDirective" && item.name === name),
      );

    walk(ast.fragment, (node, ancestors) => {
      if (!["Component", "RegularElement", "SvelteElement"].includes(node.type))
        return;
      for (const item of node.attributes ?? []) {
        if (item.type === "Attribute" && item.name === "class")
          for (const value of attributeStrings(item, bindings))
            for (const token of value.split(/\s+/).filter(Boolean)) {
              const length = fixedColumnLength(utilityColumns(token) ?? "");
              if (length)
                report(
                  file,
                  at(item),
                  "arbitrary-grid-width",
                  `${token}: 열에 고정 길이 ${length}를 쓰지 말고 2x 그리드 열(col-span)이나 fr·auto 비율을 사용하세요.`,
                );
            }
        if (item.type === "Attribute" && item.name === "style")
          for (const value of attributeStrings(item, bindings)) {
            const match = /grid-template-columns\s*:([^;]*)/.exec(value);
            const length = match && fixedColumnLength(match[1]);
            if (length)
              report(
                file,
                at(item),
                "arbitrary-grid-width",
                `grid-template-columns의 고정 길이 ${length}를 인라인 style로 지정하지 마세요.`,
              );
          }
      }

      // 한 열 폼은 입력 칸의 기본 최대 너비를 cf-form이 풀어 모든 입력이 같은 너비를 쓰게 한다.
      const spacing = (node.attributes ?? []).find(
        (item) =>
          item.type === "Attribute" && item.name === "data-form-spacing",
      );
      if (
        !spacing ||
        !attributeStrings(spacing, bindings).includes("standalone")
      )
        return;
      let containsField = false;
      walk(node.fragment, (child) => {
        if (child.type === "Component" && fields.has(child.name))
          containsField = true;
      });
      if (
        containsField &&
        ![...ancestors, node].some((parent) => hasClass(parent, "cf-form"))
      )
        report(
          file,
          at(node),
          "form-field-width",
          'data-form-spacing="standalone" 폼의 입력은 기본 최대 너비(32rem)에 막혀 선택 타일과 너비가 달라집니다. 이 폼이나 조상에 cf-form 클래스를 지정하세요.',
        );
    });
  }
  return errors;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const errors = checkFormWidthSources(readApplicationSources());
  if (errors.length) {
    for (const error of errors)
      console.error(
        `${error.file}:${error.line} [${error.rule}] ${error.message}`,
      );
    console.error(`\n폼 너비 위반 ${errors.length}건`);
    process.exitCode = 1;
  } else console.log("폼 입력 너비와 그리드 열 확인 완료");
}
