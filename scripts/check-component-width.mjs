import { dirname, posix, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import postcss from "postcss";
import { parse } from "svelte/compiler";
import { readApplicationSources } from "./check-ui-foundations.mjs";

const controls = new Set(["Button", "ButtonGroup", "ContentSwitcher"]);
const layouts = new Set(["block", "inline"]);
const protectedSelector =
  /\.(?:cf-button(?:-group)?|cf-content-switcher(?:__tab)?)(?![\w-])/;
const widthProperty =
  /^(?:(?:min-|max-)?(?:width|inline-size)|flex(?:-basis|-grow|-shrink)?)$/;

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
    return node.expressions.length
      ? node.quasis.map((part) => part.value.cooked)
      : [node.quasis.map((part) => part.value.cooked).join("")];
  if (["TSAsExpression", "TSSatisfiesExpression"].includes(node.type))
    return values(node.expression, bindings, seen);
  if (node.type === "CallExpression" && node.callee.name === "$derived")
    return values(node.arguments[0], bindings, seen);
  return [];
}

function attributeValues(attribute, bindings) {
  if (!attribute) return [];
  if (attribute.value === true) return [true];
  return Array.isArray(attribute.value)
    ? attribute.value.flatMap((part) => values(part, bindings))
    : values(attribute.value ?? attribute.expression, bindings);
}

function parts(token) {
  let depth = 0,
    start = 0;
  const result = [];
  for (let index = 0; index < token.length; index++) {
    if ("[(".includes(token[index])) depth++;
    if ("])".includes(token[index])) depth--;
    if (token[index] === ":" && !depth) {
      result.push(token.slice(start, index));
      start = index + 1;
    }
  }
  return [...result, token.slice(start)];
}

function widthUtility(token) {
  const base = parts(token).at(-1).replace(/^!|!$/g, "");
  if (
    ["inline-block", "inline-flex", "inline-grid", "inline-table"].includes(
      base,
    )
  )
    return false;
  const arbitrary = /^\[([^:]+):/.exec(base);
  return (
    (arbitrary && widthProperty.test(arbitrary[1])) ||
    /^(?:(?:min-|max-)?(?:w|inline)-|size-|basis-|(?:grow|shrink)(?:-|$)|flex-(?:1|auto|initial|none|\[))/.test(
      base,
    )
  );
}

function selectorTargets(selector) {
  return postcss.list.comma(selector).map((part) => {
    let depth = 0,
      start = 0;
    for (let index = 0; index < part.length; index++) {
      if ("([".includes(part[index])) depth++;
      if (")]".includes(part[index])) depth--;
      if (!depth && /[\s>+~]/.test(part[index])) start = index + 1;
    }
    return part.slice(start);
  });
}

function componentName(path, file) {
  for (const name of controls)
    if (path === `graphite-ui/${name}.svelte`) return name;
  const normalized = path.replace(/^[#$]lib\//, "src/lib/");
  const target = normalized.startsWith(".")
    ? posix.normalize(posix.join(dirname(file), normalized))
    : normalized;
  for (const name of controls) {
    const group = name === "ContentSwitcher" ? "content-switcher" : "button";
    if (
      target === `src/lib/${group}/${name}.svelte` ||
      path === `graphite-ui/${group}/${name}.svelte` ||
      target === `src/lib/components/ui/${name}.svelte`
    )
      return name;
  }
  return undefined;
}

export function checkComponentWidthSources(sources) {
  const errors = [];
  const cssClasses = new Map();
  const parsed = new Map();
  const report = (file, line, rule, message) => {
    if (
      !errors.some(
        (error) =>
          error.file === file && error.line === line && error.rule === rule,
      )
    )
      errors.push({ file, line, rule, message });
  };

  function inspectCss(css, file, offset = 0) {
    const root = postcss.parse(css, { from: file });
    root.walkRules((rule) => {
      const targets = selectorTargets(rule.selector);
      const declarations = rule.nodes.filter(
        (node) =>
          (node.type === "decl" && widthProperty.test(node.prop)) ||
          (node.type === "atrule" &&
            node.name === "apply" &&
            node.params.split(/\s+/).some(widthUtility)),
      );
      if (!declarations.length) return;
      for (const target of targets) {
        if (/::(?:before|after|marker|first-letter|first-line)\b/.test(target))
          continue;
        const scope =
          file.endsWith(".svelte") && !rule.selector.includes(":global(")
            ? file
            : "global";
        if (!cssClasses.has(scope)) cssClasses.set(scope, new Set());
        for (const [, name] of target.matchAll(/\.([\w-]+)/g))
          cssClasses.get(scope).add(name);
        if (protectedSelector.test(target))
          for (const declaration of declarations)
            report(
              file,
              offset + declaration.source.start.line,
              "width-override",
              "공통 조작의 너비를 선택자로 덮어쓰지 말고 배치 문맥을 사용하세요.",
            );
      }
    });
  }

  for (const [file, source] of sources) {
    if (/\/(?:foundations|colors|type)\.css$/.test(file)) continue;
    if (file.endsWith(".css")) inspectCss(source, file);
    if (!file.endsWith(".svelte")) continue;
    const ast = parse(source, { modern: true });
    parsed.set(file, ast);
    if (ast.css)
      inspectCss(
        ast.css.content.styles,
        file,
        source.slice(0, ast.css.content.start).split("\n").length - 1,
      );
  }

  for (const [file, ast] of parsed) {
    const source = sources.get(file);
    const bindings = new Map();
    const imports = new Map();
    const at = (node) => source.slice(0, node.start).split("\n").length;
    walk(ast, (node) => {
      if (node.type === "VariableDeclarator" && node.id.type === "Identifier")
        bindings.set(node.id.name, node.init);
      if (node.type === "ImportDeclaration") {
        const name = componentName(node.source.value, file);
        for (const specifier of node.specifiers) {
          if (name && specifier.type === "ImportDefaultSpecifier")
            imports.set(specifier.local.name, name);
          if (
            node.source.value === "graphite-ui" &&
            specifier.type === "ImportSpecifier" &&
            controls.has(specifier.imported.name)
          )
            imports.set(specifier.local.name, specifier.imported.name);
        }
      }
    });

    function checkClass(token, node, isControl) {
      const segments = parts(token);
      if (
        segments
          .slice(0, -1)
          .some(
            (variant) =>
              /^(?:before|after|marker|first-letter|first-line)$/.test(
                variant,
              ) ||
              /::(?:before|after|marker|first-letter|first-line)\b/.test(
                variant,
              ),
          )
      )
        return;
      const base = segments.at(-1).replace(/^!|!$/g, "");
      const targetsControl = segments
        .slice(0, -1)
        .some((variant) =>
          selectorTargets(
            (variant.startsWith("[")
              ? variant.slice(1, -1)
              : variant
            ).replaceAll("_", " "),
          ).some((target) => protectedSelector.test(target)),
        );
      // 내부 아이콘 등 자식의 크기는 조작 루트의 너비와 구분한다.
      const targetsChild = segments
        .slice(0, -1)
        .some((variant) => /^\[.*&.*(?:_|>|\+|~)/.test(variant));
      if (
        (targetsControl || (isControl && !targetsChild)) &&
        (widthUtility(token) ||
          cssClasses.get("global")?.has(base) ||
          cssClasses.get(file)?.has(base))
      )
        report(
          file,
          at(node),
          "width-override",
          `${token}: 공통 컴포넌트의 너비는 layout과 ButtonGroup으로 지정하세요.`,
        );
    }

    walk(ast.fragment, (node, ancestors) => {
      if (!["Component", "RegularElement", "SvelteElement"].includes(node.type))
        return;
      const name = imports.get(node.name);
      const attributes = node.attributes ?? [];
      const attribute = (key) =>
        attributes.find(
          (item) => item.type === "Attribute" && item.name === key,
        );
      const group = [...ancestors]
        .reverse()
        .find(
          (parent) =>
            parent.type === "Component" &&
            imports.get(parent.name) === "ButtonGroup",
        );
      const content =
        node.fragment?.nodes.filter(
          (child) =>
            child.type !== "Comment" &&
            !(child.type === "Text" && !child.data.trim()),
        ) ?? [];
      const iconOnly =
        name === "Button" &&
        (attributeValues(attribute("hasIconOnly"), bindings).includes(true) ||
          (!content.length && !!attribute("icon") && !attribute("children")));
      const layout = attribute("layout");

      if (name) {
        if (attribute("fullWidth"))
          report(
            file,
            at(node),
            "control-layout",
            'fullWidth 대신 전용 행은 layout="block", 인라인 조작은 layout="inline"을 명시하세요.',
          );
        if (name === "Button" && group) {
          if (layout)
            report(
              file,
              at(layout),
              "group-width",
              "ButtonGroup 안에서는 개별 버튼의 layout을 지정하지 않습니다.",
            );
          if (iconOnly)
            report(
              file,
              at(node),
              "group-width",
              "아이콘 전용 버튼은 균등 텍스트 버튼 묶음 밖에서 고유 크기를 유지하세요.",
            );
          if (
            ancestors
              .slice(ancestors.indexOf(group) + 1)
              .some((parent) => parent.type === "RegularElement")
          )
            report(
              file,
              at(node),
              "group-width",
              "ButtonGroup의 버튼은 별도 요소로 감싸지 말고 같은 그리드의 직접 자식으로 두세요.",
            );
        } else if (!iconOnly && !layout) {
          report(
            file,
            at(node),
            "control-layout",
            '전용 행은 layout="block", 제목·입력 옆과 툴바는 layout="inline"을 명시하세요.',
          );
        }
        if (layout) {
          const choices = attributeValues(layout, bindings);
          if (!choices.length || choices.some((value) => !layouts.has(value)))
            report(
              file,
              at(layout),
              "control-layout",
              "배치 문맥은 정적으로 확인 가능한 block 또는 inline으로 지정하세요.",
            );
          if (iconOnly && choices.includes("block"))
            report(
              file,
              at(layout),
              "control-layout",
              "아이콘 전용 버튼은 전용 행 너비로 늘릴 수 없습니다.",
            );
        }
      }

      for (const item of attributes) {
        if (item.type === "Attribute" && item.name === "class")
          for (const value of attributeValues(item, bindings))
            if (typeof value === "string")
              value
                .split(/\s+/)
                .filter(Boolean)
                .forEach((token) => checkClass(token, item, !!name));
        if (item.type === "ClassDirective") checkClass(item.name, item, !!name);
        if (!name) continue;
        if (item.type === "StyleDirective" && widthProperty.test(item.name))
          report(
            file,
            at(item),
            "width-override",
            "공통 조작의 너비를 style 지시자로 덮어쓸 수 없습니다.",
          );
        if (item.type === "Attribute" && item.name === "style")
          for (const value of attributeValues(item, bindings))
            if (
              typeof value === "string" &&
              /(?:^|;)\s*(?:(?:min-|max-)?(?:width|inline-size)|flex(?:-basis|-grow|-shrink)?)\s*:/.test(
                value,
              )
            )
              report(
                file,
                at(item),
                "width-override",
                "공통 조작의 너비를 인라인 style로 덮어쓸 수 없습니다.",
              );
      }
    });
  }
  return errors;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const errors = checkComponentWidthSources(readApplicationSources());
  if (errors.length) {
    for (const error of errors)
      console.error(
        `${error.file}:${error.line} [${error.rule}] ${error.message}`,
      );
    console.error(`\n컴포넌트 너비 위반 ${errors.length}건`);
    process.exitCode = 1;
  } else console.log("컴포넌트 너비 확인 완료");
}
