import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { sourcePath } from "./source-path.mjs";
import { fileURLToPath, pathToFileURL } from "node:url";
import postcss from "postcss";
import { parse as parseSvelte } from "svelte/compiler";
import { parse as parseScript } from "@typescript-eslint/parser";
import * as carbonMotion from "@carbon/motion";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
// 설치 원본에서 생성한 계약만 읽어 소비자에게 참고 환경 설치를 요구하지 않는다.
const stylesRoot = existsSync(resolve(root, "src/styles"))
  ? "src/styles"
  : "dist/styles";
const { durations: compatibilityDurations, curves: compatibilityCurves } =
  JSON.parse(readFileSync(resolve(root, stylesRoot, "motion.json"), "utf8"));

// CSS에서 생략 가능한 소수의 앞자리 0은 같은 모션 값으로 대조한다.
function normalizeMotionCurve(value) {
  const compact = value.replaceAll(/\s/g, "");
  const bezier =
    /^cubic-bezier\(([-+.\d]+),([-+.\d]+),([-+.\d]+),([-+.\d]+)\)$/.exec(
      compact,
    );
  return bezier
    ? `cubic-bezier(${bezier.slice(1).map(Number).join(",")})`
    : compact;
}
const generated = new Set([
  "src/styles/colors.css",
  "src/styles/type.css",
  "src/styles/foundations.css",
]);
const colorProperty =
  /^(?:color|background(?:-color)?|border(?:-.+)?-color|outline-color|fill|stroke|accent-color|caret-color|text-decoration-color)$/;
const spacingProperty =
  /^(?:(?:scroll-)?(?:padding|margin)(?:-.+)?|(?:row-|column-)?gap)$/;
const reservedProperty =
  /^(?:--cds-|--(?:breakpoint|spacing|radius|text|leading|tracking|container-grid)(?:-|$))/;
// CSS Color 4의 시스템 색상은 고대비 모드에서 운영체제의 색상 선택을 따릅니다.
// https://www.w3.org/TR/css-color-4/#css-system-colors
const systemColors = new Set(
  [
    "AccentColor",
    "AccentColorText",
    "ActiveText",
    "ButtonBorder",
    "ButtonFace",
    "ButtonText",
    "Canvas",
    "CanvasText",
    "Field",
    "FieldText",
    "GrayText",
    "Highlight",
    "HighlightText",
    "LinkText",
    "Mark",
    "MarkText",
    "SelectedItem",
    "SelectedItemText",
    "VisitedText",
  ].map((color) => color.toLowerCase()),
);

function isForcedColorsQuery(query) {
  return /^\(\s*forced-colors\s*:\s*active\s*\)$/i.test(query.trim());
}

function hasForcedColorsScope(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (parent.type !== "atrule") continue;
    if (parent.name === "media" && isForcedColorsQuery(parent.params))
      return true;
    if (parent.name === "variant" && parent.params.trim() === "forced-colors")
      return true;
  }
  return false;
}

export function isCalculatedGeometry(value) {
  return (
    /\b(?:calc|min|max|clamp)\(/.test(value) &&
    /var\(|%|[\d.](?:vw|vh|dvh|svh|lvh|vmin|vmax|ch|ex|cap|ic|r?lh)\b/.test(
      value,
    )
  );
}

function walk(node, visit) {
  if (!node || typeof node !== "object") return;
  if (typeof node.type === "string") visit(node);
  for (const [key, child] of Object.entries(node)) {
    if (
      ["parent", "loc", "range", "metadata", "tokens", "comments"].includes(key)
    )
      continue;
    if (Array.isArray(child)) child.forEach((item) => walk(item, visit));
    else if (child && typeof child === "object") walk(child, visit);
  }
}

function propertyName(node) {
  return node?.name ?? node?.value;
}

function unwrap(node) {
  while (
    node &&
    [
      "TSAsExpression",
      "TSNonNullExpression",
      "TSSatisfiesExpression",
      "ChainExpression",
    ].includes(node.type)
  )
    node = node.expression;
  return node;
}

function memberName(node) {
  node = unwrap(node);
  if (node?.type === "Identifier") return node.name;
  if (node?.type === "MemberExpression")
    return `${memberName(node.object)}.${propertyName(node.property)}`;
  return "";
}

// 임의 변형 안의 콜론은 클래스 변형의 구분자가 아니다.
function classParts(token) {
  const parts = [];
  let depth = 0,
    start = 0;
  for (let index = 0; index < token.length; index++) {
    if (token[index] === "\\") {
      index++;
      continue;
    }
    if ("[(".includes(token[index])) depth++;
    else if ("])".includes(token[index])) depth--;
    else if (token[index] === ":" && depth === 0) {
      parts.push(token.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(token.slice(start));
  return parts;
}

// 좌표 계산은 허용하되 화면·요소 너비를 다른 이름으로 옮긴 분기도 추적한다.
function widthSource(node, bindings, seen = new Set()) {
  node = unwrap(node);
  if (!node) return null;
  if (
    node.type === "Identifier" &&
    bindings.values.has(node.name) &&
    !seen.has(node.name)
  )
    return widthSource(
      bindings.values.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  if (node.type === "MemberExpression") {
    const name = propertyName(node.property);
    let object = unwrap(node.object);
    if (
      object?.type === "Identifier" &&
      bindings.values.has(object.name) &&
      !seen.has(object.name)
    ) {
      const value = unwrap(bindings.values.get(object.name));
      if (value?.type === "ObjectExpression") {
        const property = value.properties.find(
          (property) =>
            property.type === "Property" && propertyName(property.key) === name,
        );
        if (property)
          return widthSource(
            property.value,
            bindings,
            new Set([...seen, object.name]),
          );
      }
    }
    if (name === "innerWidth") return "viewport";
    if (
      ["clientWidth", "offsetWidth", "outerWidth", "scrollWidth"].includes(name)
    )
      return "element";
    if (name === "width") {
      const objectName = memberName(node.object);
      if (/(?:visualViewport|screen|contentRect)$/.test(objectName))
        return "element";
      if (object?.type === "Identifier")
        object = unwrap(bindings.values.get(object.name));
      if (
        object?.type === "CallExpression" &&
        /\.getBoundingClientRect$/.test(memberName(object.callee))
      )
        return "element";
    }
    if (
      name === "inlineSize" &&
      /(?:contentBoxSize|borderBoxSize)/.test(memberName(node.object))
    )
      return "element";
  }
  if (
    node.type === "BinaryExpression" &&
    (widthSource(node.left, bindings, seen) ||
      widthSource(node.right, bindings, seen))
  )
    return "computed";
  return null;
}

function referenceName(node, bindings, seen = new Set()) {
  node = unwrap(node);
  if (node?.type === "Identifier") {
    if (bindings.values.has(node.name) && !seen.has(node.name))
      return (
        referenceName(
          bindings.values.get(node.name),
          bindings,
          new Set([...seen, node.name]),
        ) || node.name
      );
    return node.name;
  }
  if (
    node?.type === "MemberExpression" &&
    (!node.computed || node.property.type === "Literal")
  ) {
    const object = referenceName(node.object, bindings, seen);
    return object ? `${object}.${propertyName(node.property)}` : "";
  }
  return "";
}

function contentWidthMeasurement(node, bindings, seen = new Set()) {
  node = unwrap(node);
  if (
    node?.type === "Identifier" &&
    bindings.values.has(node.name) &&
    !seen.has(node.name)
  )
    return contentWidthMeasurement(
      bindings.values.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  if (
    node?.type !== "MemberExpression" ||
    (node.computed && node.property.type !== "Literal")
  )
    return null;
  const property = propertyName(node.property);
  if (
    !["clientWidth", "offsetWidth", "scrollWidth", "scrollLeft"].includes(
      property,
    )
  )
    return null;
  const element = referenceName(node.object, bindings);
  return element ? { element, property } : null;
}

function isContentOverflowComparison(node, bindings) {
  const left = contentWidthMeasurement(node.left, bindings);
  const right = contentWidthMeasurement(node.right, bindings);
  // 같은 요소의 표시 너비와 콘텐츠 너비를 직접 비교하는 것은 화면 전환점이 아니다.
  const direct =
    left &&
    right &&
    left.element === right.element &&
    ![left.property, right.property].includes("scrollLeft") &&
    (left.property === "scrollWidth") !== (right.property === "scrollWidth");
  if (direct) return true;
  const content =
    left?.property === "scrollWidth"
      ? left
      : right?.property === "scrollWidth"
        ? right
        : null;
  if (!content) return false;
  const measured = scrollEndMeasurement(
    left === content ? node.right : node.left,
    bindings,
  );
  return (
    measured &&
    measured.element === content.element &&
    measured.visible === 1 &&
    measured.offset === 1
  );
}

function resolvedExpression(node, bindings, seen = new Set()) {
  node = unwrap(node);
  if (
    node?.type === "Identifier" &&
    bindings.values.has(node.name) &&
    !seen.has(node.name)
  )
    return resolvedExpression(
      bindings.values.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  return node;
}

// 같은 요소의 두 축이 모두 0인지 확인하는 식은 너비 전환점이 아닌 표시 여부 검사다.
function visibilityComparisons(tree, bindings) {
  const comparisons = new Set();
  const terms = (node, seen = new Set()) => {
    node = resolvedExpression(node, bindings);
    if (seen.has(node)) return [node];
    const nextSeen = new Set([...seen, node]);
    return node?.type === "LogicalExpression" && node.operator === "&&"
      ? [...terms(node.left, nextSeen), ...terms(node.right, nextSeen)]
      : [node];
  };
  const measurement = (node) => {
    node = resolvedExpression(node, bindings);
    if (
      node?.type !== "BinaryExpression" ||
      !["===", "=="].includes(node.operator)
    )
      return null;
    const member = resolvedExpression(
      literal(node.left, bindings) === 0 ? node.right : node.left,
      bindings,
    );
    const zero = literal(
      member === resolvedExpression(node.left, bindings)
        ? node.right
        : node.left,
      bindings,
    );
    if (zero !== 0 || member?.type !== "MemberExpression") return null;
    const property = propertyName(member.property);
    if (!["offsetWidth", "offsetHeight"].includes(property)) return null;
    const element = referenceName(member.object, bindings);
    return element ? { node, element, property } : null;
  };
  walk(tree, (node) => {
    if (node.type !== "LogicalExpression" || node.operator !== "&&") return;
    const measurements = terms(node).map(measurement).filter(Boolean);
    for (const item of measurements)
      if (
        measurements.some(
          (other) =>
            item.element === other.element && item.property !== other.property,
        )
      )
        comparisons.add(item.node);
  });
  return comparisons;
}

// 스크롤 끝은 같은 요소의 이동량과 표시 너비로 계산한다. 반올림과 1px 이내의 오차만 허용한다.
function scrollEndMeasurement(node, bindings, seen = new Set()) {
  node = unwrap(node);
  if (
    node?.type === "Identifier" &&
    bindings.values.has(node.name) &&
    !seen.has(node.name)
  )
    return scrollEndMeasurement(
      bindings.values.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  const measurement = contentWidthMeasurement(node, bindings);
  if (measurement && measurement.property !== "scrollWidth")
    return {
      element: measurement.element,
      visible: measurement.property === "scrollLeft" ? 0 : 1,
      offset: measurement.property === "scrollLeft" ? 1 : 0,
    };
  const value = literal(node, bindings);
  if (
    typeof value === "number" &&
    Number.isFinite(value) &&
    Math.abs(value) <= 1
  )
    return { element: "", visible: 0, offset: 0 };
  if (node?.type === "UnaryExpression" && ["+", "-"].includes(node.operator)) {
    const inner = scrollEndMeasurement(node.argument, bindings, seen);
    return inner && inner.visible === 0 ? inner : null;
  }
  if (node?.type === "ConditionalExpression") {
    const yes = scrollEndMeasurement(node.consequent, bindings, seen);
    const no = scrollEndMeasurement(node.alternate, bindings, seen);
    return yes &&
      no &&
      yes.element === no.element &&
      yes.visible === no.visible &&
      yes.offset === no.offset
      ? yes
      : null;
  }
  if (
    node?.type === "CallExpression" &&
    /^Math\.(?:ceil|floor|round|abs)$/.test(memberName(node.callee)) &&
    node.arguments.length === 1
  )
    return scrollEndMeasurement(node.arguments[0], bindings, seen);
  if (node?.type === "BinaryExpression" && ["+", "-"].includes(node.operator)) {
    const left = scrollEndMeasurement(node.left, bindings, seen);
    const right = scrollEndMeasurement(node.right, bindings, seen);
    if (
      !left ||
      !right ||
      (left.element && right.element && left.element !== right.element) ||
      (node.operator === "-" && (right.offset || right.visible))
    )
      return null;
    return {
      element: left.element || right.element,
      visible: left.visible + right.visible,
      offset: left.offset + right.offset,
    };
  }
  return null;
}

function horizontalGeometry(node, bindings) {
  node = resolvedExpression(node, bindings);
  if (node?.type === "MemberExpression") {
    const property = propertyName(node.property);
    const element = referenceName(node.object, bindings);
    if (element && ["left", "right"].includes(property))
      return { kind: "edge", element, property };
    if (element && property === "width") return { kind: "size", element };
  }
  if (node?.type === "BinaryExpression" && node.operator === "-") {
    const viewport = resolvedExpression(node.left, bindings);
    const edge = horizontalGeometry(node.right, bindings);
    if (
      viewport?.type === "MemberExpression" &&
      (propertyName(viewport.property) === "innerWidth" ||
        (propertyName(viewport.property) === "clientWidth" &&
          referenceName(viewport.object, bindings) ===
            "document.documentElement")) &&
      edge?.kind === "edge"
    )
      return { kind: "space", element: edge.element };
  }
  if (node?.type === "BinaryExpression" && node.operator === "+") {
    const left = horizontalGeometry(node.left, bindings);
    const right = horizontalGeometry(node.right, bindings);
    const size =
      left?.kind === "size" ? left : right?.kind === "size" ? right : null;
    const gap = resolvedExpression(
      left === size ? node.right : node.left,
      bindings,
    );
    // 콘텐츠 너비에 더하는 런타임 간격은 허용하지만 너비 자체를 배율로 가공하지 않는다.
    if (
      size &&
      (gap?.type === "Identifier" ||
        (gap?.type === "Literal" && typeof gap.value === "number"))
    )
      return size;
  }
  return null;
}

function isPositionGeometryComparison(node, bindings) {
  const left = horizontalGeometry(node.left, bindings);
  const right = horizontalGeometry(node.right, bindings);
  if (!left || !right) return false;
  if ((left.kind === "size") !== (right.kind === "size"))
    return [left.kind, right.kind].some(
      (kind) => kind === "space" || kind === "edge",
    );
  return (
    left.element === right.element &&
    ((left.kind === "space" &&
      right.kind === "edge" &&
      right.property === "left") ||
      (right.kind === "space" &&
        left.kind === "edge" &&
        left.property === "left"))
  );
}

function calledName(node, bindings, seen = new Set()) {
  node = unwrap(node);
  if (
    node?.type === "Identifier" &&
    bindings.values.has(node.name) &&
    !seen.has(node.name)
  )
    return calledName(
      bindings.values.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  if (
    node?.type === "CallExpression" &&
    node.callee.type === "MemberExpression" &&
    propertyName(node.callee.property) === "bind"
  )
    return calledName(node.callee.object, bindings, seen);
  return memberName(node);
}

function bindingsFor(ast) {
  const values = new Map();
  const imports = new Map();
  walk(ast, (node) => {
    if (node.type === "AssignmentPattern" && node.left.type === "Identifier")
      values.set(node.left.name, node.right);
    if (
      node.type === "VariableDeclarator" &&
      node.id.type === "Identifier" &&
      node.init
    )
      values.set(node.id.name, node.init);
    if (
      node.type === "VariableDeclarator" &&
      node.id.type === "ObjectPattern" &&
      node.init
    )
      for (const property of node.id.properties)
        if (
          property.type === "Property" &&
          property.value.type === "Identifier"
        )
          values.set(property.value.name, {
            type: "MemberExpression",
            object: node.init,
            property: property.key,
            computed: property.computed,
          });
    if (node.type === "ImportDeclaration")
      for (const specifier of node.specifiers)
        imports.set(specifier.local.name, {
          source: node.source.value,
          name: propertyName(specifier.imported) ?? "default",
        });
  });
  return { values, imports };
}

function literal(node, bindings, seen = new Set()) {
  node = unwrap(node);
  if (!node) return undefined;
  if (node.type === "Literal") return node.value;
  if (
    node.type === "Identifier" &&
    bindings.values.has(node.name) &&
    !seen.has(node.name)
  )
    return literal(
      bindings.values.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  if (node.type === "TemplateLiteral") {
    let value = node.quasis[0].value.cooked;
    for (let index = 0; index < node.expressions.length; index++) {
      const part = literal(node.expressions[index], bindings, seen);
      if (part === undefined) return undefined;
      value += String(part) + node.quasis[index + 1].value.cooked;
    }
    return value;
  }
  if (node.type === "UnaryExpression" && ["+", "-"].includes(node.operator)) {
    const value = literal(node.argument, bindings, seen);
    if (typeof value === "number")
      return node.operator === "-" ? -value : value;
  }
  if (node.type === "BinaryExpression") {
    const left = literal(node.left, bindings, seen),
      right = literal(node.right, bindings, seen);
    if (left === undefined || right === undefined) return undefined;
    if (node.operator === "+") return left + right;
    if (typeof left === "number" && typeof right === "number") {
      if (node.operator === "-") return left - right;
      if (node.operator === "*") return left * right;
      if (node.operator === "/") return left / right;
    }
  }
  return undefined;
}

function stringChoices(node, bindings, seen = new Set()) {
  node = unwrap(node);
  const value = literal(node, bindings);
  if (typeof value === "string") return [value];
  if (!node) return [];
  if (
    node.type === "Identifier" &&
    bindings.values.has(node.name) &&
    !seen.has(node.name)
  )
    return stringChoices(
      bindings.values.get(node.name),
      bindings,
      new Set([...seen, node.name]),
    );
  if (node.type === "ConditionalExpression")
    return [
      ...stringChoices(node.consequent, bindings, seen),
      ...stringChoices(node.alternate, bindings, seen),
    ];
  if (node.type === "LogicalExpression")
    return [
      ...stringChoices(node.left, bindings, seen),
      ...stringChoices(node.right, bindings, seen),
    ];
  if (node.type === "ArrayExpression")
    return node.elements.flatMap((item) => stringChoices(item, bindings, seen));
  if (node.type === "ObjectExpression")
    return node.properties.flatMap((item) =>
      item.type === "Property"
        ? [String(propertyName(item.key) ?? "")]
        : stringChoices(item.argument, bindings, seen),
    );
  if (node.type === "CallExpression")
    return node.arguments.flatMap((item) =>
      stringChoices(item, bindings, seen),
    );
  return [];
}

/** 원본 생성 결과에서 허용 이름을 읽고 검사기에 수치표를 복제하지 않는다. */
export function readFoundationContract(base = root) {
  const themeUtilities = new Set();
  const tokens = new Set(),
    tokenValues = new Map(),
    utilities = new Set(),
    colors = new Map(),
    breakpoints = new Map(),
    componentVariants = new Map(),
    optionalProperties = new Set();
  const spacing = new Set(),
    radii = new Set();
  for (const file of [...generated, "src/styles/theme.css"]) {
    const tree = postcss.parse(
      readFileSync(
        resolve(
          base,
          base === root ? file.replace("src/styles", stylesRoot) : file,
        ),
        "utf8",
      ),
    );
    tree.walkDecls(({ prop, value }) => {
      if (prop.startsWith("--cds-")) {
        tokens.add(prop);
        const values = tokenValues.get(prop) ?? new Set();
        values.add(value);
        tokenValues.set(prop, values);
      }
      // 원본 get-var()의 선택적 입력은 initial을 기본으로 가지며 고정 토큰과 다르다.
      if (prop.startsWith("--cds-") && value === "initial")
        optionalProperties.add(prop);
      const colorToken = /^var\((--cds-[\w-]+)\)$/.exec(value);
      if (prop.startsWith("--color-") && colorToken)
        colors.set(prop.slice(8), colorToken[1]);
      if (/^--breakpoint-[\w-]+$/.test(prop))
        breakpoints.set(
          prop.slice(13),
          Number.parseFloat(value) * (value.endsWith("rem") ? 16 : 1),
        );
      if (prop.startsWith("--spacing-")) spacing.add(prop.slice(10));
      if (prop.startsWith("--radius-")) radii.add(prop.slice(9));
    });
    tree.walkAtRules("utility", (node) => {
      utilities.add(node.params);
      if (file === "src/styles/theme.css") themeUtilities.add(node.params);
    });
    tree.walkAtRules("custom-variant", (node) => {
      const name = node.params.split(/\s/)[0];
      if (file !== "src/styles/theme.css")
        componentVariants.set(name, node.params);
    });
  }
  return {
    tokens,
    tokenValues,
    utilities,
    themeUtilities,
    colors,
    breakpoints,
    componentVariants,
    optionalProperties,
    spacing,
    radii,
  };
}

export function readApplicationSources(base = root) {
  const files = new Map();
  function visit(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const file = resolve(directory, entry.name);
      if (entry.isDirectory()) visit(file);
      else if (
        /\.(?:css|svelte|html|ts|js)$/.test(file) &&
        !file.endsWith(".d.ts")
      )
        files.set(sourcePath(base, file), readFileSync(file, "utf8"));
    }
  }
  visit(resolve(base, "src"));
  return files;
}

/** 기초의 유효성과 원본 경계를 검사한다. 특정 컴포넌트의 역할 선택은 강제하지 않는다. */
export function checkFoundationSources(
  sources,
  contract = readFoundationContract(),
  { packageSources = false } = {},
) {
  const errors = new Set(),
    styles = [],
    documents = [];
  const utilities = new Set(contract.utilities);
  const aliases = new Map(),
    geometry = new Set();
  const report = (file, line, message) =>
    errors.add(`${file}:${line || 1} ${message}`);
  const responsiveAliases = new Map([
    ["mobile", `(width < ${contract.breakpoints.get("md")}px)`],
    [
      "tablet",
      `(width >= ${contract.breakpoints.get("md")}px) and (width < ${contract.breakpoints.get("lg")}px)`,
    ],
    ["desktop", `(width >= ${contract.breakpoints.get("lg")}px)`],
  ]);
  const declaredResponsiveAliases = new Set();
  const sizeCondition =
    /\b(?:width|height|inline-size|block-size|orientation|aspect-ratio)\b/;
  function addStyle(text, file, offset = 0) {
    try {
      styles.push({ tree: postcss.parse(text), file, offset });
    } catch (error) {
      report(
        file,
        offset + (error.line ?? 1),
        `CSS를 해석할 수 없습니다: ${error.reason ?? error.message}`,
      );
    }
  }
  for (const [file, source] of sources) {
    if (generated.has(file)) continue;
    try {
      if (file.endsWith(".css")) addStyle(source, file);
      else if (/\.(svelte|html)$/.test(file)) {
        const ast = parseSvelte(source, { modern: true });
        documents.push({
          file,
          source,
          ast: ast.fragment,
          scripts: [ast.instance?.content, ast.module?.content].filter(Boolean),
        });
        if (ast.css)
          addStyle(
            ast.css.content.styles,
            file,
            source.slice(0, ast.css.content.start).split("\n").length - 1,
          );
      } else
        documents.push({
          file,
          source,
          ast: null,
          scripts: [
            parseScript(source, {
              loc: true,
              range: true,
              sourceType: "module",
              filePath: file,
            }),
          ],
        });
    } catch (error) {
      report(
        file,
        error.start?.line ?? error.lineNumber,
        `소스를 해석할 수 없습니다: ${error.message}`,
      );
    }
  }
  for (const { tree } of styles) {
    tree.walkAtRules("utility", (node) => utilities.add(node.params));
    tree.walkDecls(({ prop, value }) => {
      if (
        /^(?:(?:min-|max-)?(?:width|height|inline-size|block-size))$/.test(prop)
      )
        for (const [, name] of value.matchAll(/var\(\s*(--[\w-]+)/g))
          geometry.add(name);
      if (!prop.startsWith("--")) return;
      const values = aliases.get(prop) ?? [];
      values.push(value);
      aliases.set(prop, values);
    });
  }

  function mediaCheck(params, file, line) {
    if (!sizeCondition.test(params)) return;
    const conditions = [...params.matchAll(/\(([^()]*)\)/g)]
      .map((match) => match[1].trim())
      .filter((condition) => sizeCondition.test(condition));
    if (!conditions.length)
      report(file, line, "화면 전환점은 정적으로 확인할 수 있어야 합니다.");
    for (const condition of conditions) {
      const match =
        /^(?:min-width\s*:\s*(\d+(?:\.\d+)?)(px|rem|em)|width\s*(?:>=|<)\s*(\d+(?:\.\d+)?)(px|rem|em)|(\d+(?:\.\d+)?)(px|rem|em)\s*(?:<=|>)\s*width)$/.exec(
          condition,
        );
      if (!match) {
        report(
          file,
          line,
          "화면 전환점은 지정 경계의 이상(>=)·미만(<) 너비 조건만 사용하세요.",
        );
        continue;
      }
      const value =
        Number(match[1] ?? match[3] ?? match[5]) *
        ((match[2] ?? match[4] ?? match[6]) === "px" ? 1 : 16);
      if (![...contract.breakpoints.values()].includes(value))
        report(file, line, `${value}px: Carbon에 없는 화면 전환점입니다.`);
    }
  }

  function checkClass(token, file, line, forcedColors = false) {
    if (!token) return;
    const parts = classParts(token),
      base = parts.pop().replace(/^!|!$/g, "");
    forcedColors ||= parts.some((part) => {
      if (part === "forced-colors") return true;
      const media = /^\[@media(.+)\]$/.exec(part.replaceAll("_", " "));
      return media && isForcedColorsQuery(media[1]);
    });
    for (const variant of parts) {
      if (
        /^(?:xl|2xl|portrait|landscape)$/.test(variant) ||
        /^(?:min|max)-\[/.test(variant) ||
        variant.startsWith("@") ||
        (variant.includes("@media") &&
          sizeCondition.test(variant.replaceAll("_", " ")))
      )
        report(
          file,
          line,
          `${token}: 지정된 Tailwind 화면 전환점만 사용하세요.`,
        );
      const named = /^(?:min|max)-([\w-]+)$/.exec(variant);
      if (named && !contract.breakpoints.has(named[1]))
        report(file, line, `${token}: 정의되지 않은 화면 전환점입니다.`);
    }
    const accordionContainer =
      packageSources &&
      file.startsWith("src/lib/accordion/") &&
      base === "@container/accordion";
    if (/^@container(?:[/-]|$)/.test(base) && !accordionContainer)
      report(
        file,
        line,
        `${token}: 컴포넌트 너비별 전환은 사용할 수 없습니다.`,
      );
    if (/repeat\(auto-(?:fit|fill)/.test(base))
      report(file, line, `${token}: 열 수는 지정된 화면 구간으로 선택하세요.`);
    if (/^(?:type-|grid-2x)/.test(base) && !utilities.has(base))
      report(file, line, `${base}: 정의되지 않은 기초 역할입니다.`);
    if (
      /^(?:font-|leading-|tracking-|text-(?:xs|sm|base|lg|xl|\d+xl)|italic$|not-italic$)/.test(
        base,
      )
    )
      report(file, line, `${token}: 글자는 type-* 역할을 사용하세요.`);
    const space =
      /^-?(?:[pm](?:[xytrbles]|[bi][se]?)?|gap(?:-[xy])?|space-[xy]|scroll-[pm](?:[xytrbles]|[bi][se]?)?)-(.+)$/.exec(
        base,
      );
    const size = /^(?:(?:min-|max-)?[wh]|size)-(.+)$/.exec(base);
    const arbitrarySize = size && /^(?:\[.+\]|\(--[\w-]+\))$/.test(size[1]);
    if (arbitrarySize) {
      const value = size[1].startsWith("[")
        ? size[1].slice(1, -1).replaceAll("_", " ")
        : `var(${size[1].slice(1, -1)})`;
      declaration("inline-size", value, file, line);
      const error = inspectSpacing(value);
      if (error) report(file, line, `${token}: ${error}`);
    }
    const arbitrarySpacing =
      space && /^(?:\[.+\]|\(--[\w-]+\))$/.test(space[1]);
    if (arbitrarySpacing) {
      const value = space[1].startsWith("[")
        ? space[1].slice(1, -1).replaceAll("_", " ")
        : `var(${space[1].slice(1, -1)})`;
      // 임의 속성과 정식 유틸리티의 간격 값을 같은 선언 규칙으로 검사한다.
      declaration("padding", value, file, line);
    }
    if (
      space &&
      !arbitrarySpacing &&
      !["0", "auto"].includes(space[1]) &&
      !contract.spacing.has(space[1])
    )
      report(file, line, `${token}: Carbon 간격 척도에 없는 값입니다.`);
    if (
      size &&
      !arbitrarySize &&
      !/^(?:0|auto|none|full|screen|dvh|svh|lvh|min|max|fit|grid|\d+\/\d+)$/.test(
        size[1],
      ) &&
      !contract.spacing.has(size[1])
    )
      report(file, line, `${token}: Carbon 크기 척도에 없는 값입니다.`);
    const radius =
      /^rounded(?:-(?:(?:[trblse]|[tb][lr]|[se]{2})-)?(.+))?$/.exec(base);
    const arbitraryRadius =
      radius && /^(?:\[.+\]|\(--[\w-]+\))$/.test(radius[1]);
    if (arbitraryRadius)
      declaration(
        "border-radius",
        radius[1].startsWith("[")
          ? radius[1].slice(1, -1).replaceAll("_", " ")
          : `var(${radius[1].slice(1, -1)})`,
        file,
        line,
      );
    if (radius && !arbitraryRadius && !contract.radii.has(radius[1]))
      report(file, line, `${token}: Carbon 모서리 척도에 없는 값입니다.`);
    if (/^\[/.test(base)) {
      const property = /^\[([^:]+):(.+)\]$/.exec(base);
      if (property)
        declaration(
          property[1],
          property[2].replaceAll("_", " "),
          file,
          line,
          forcedColors,
        );
    }
    const systemColorClass =
      /^(?:bg|text|fill|stroke|border(?:-[xytrbles])?|outline|accent|caret|decoration)-\[([a-z]+)\]$/i.exec(
        base,
      );
    const usesSystemColor =
      systemColorClass && systemColors.has(systemColorClass[1].toLowerCase());
    const gradient =
      /^bg-\[((?:repeating-)?(?:linear|radial|conic)-gradient\(.+\))\]$/.exec(
        base,
      );
    const backgroundSize = /^bg-size-\[(.+)\]$/.exec(base);
    if (gradient) {
      const value = gradient[1].replaceAll("_", " ");
      // 위치·각도와 투명/상속 색을 구분하고 gradient 내부의 직접 색도 허용하지 않는다.
      const withoutTokens = value.replace(/var\(\s*--[\w-]+\s*,?/g, "");
      if (
        /#|\b(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)\(/i.test(
          withoutTokens,
        ) ||
        /\b(?!(?:linear|radial|conic|repeating|gradient|to|top|bottom|left|right|center|circle|ellipse|closest|farthest|side|corner|at|from|in|deg|rad|turn|grad|px|rem|em|currentColor|transparent|calc|min|max|clamp)\b)[a-z]+\b/i.test(
          withoutTokens,
        )
      ) {
        report(
          file,
          line,
          `${token}: gradient에도 Carbon 의미 색상 토큰을 사용하세요.`,
        );
      }
      declaration("background-image", value, file, line, forcedColors);
    }
    if (backgroundSize)
      declaration(
        "background-size",
        backgroundSize[1].replaceAll("_", " "),
        file,
        line,
        forcedColors,
      );
    if (usesSystemColor && !forcedColors)
      report(file, line, `${token}: Carbon 의미 색상 토큰을 사용하세요.`);
    if (
      /^(?:bg-|text-|fill-|stroke-)/.test(base) &&
      !(usesSystemColor && forcedColors) &&
      !gradient &&
      !backgroundSize &&
      !/^stroke-\d+(?:\.\d+)?$/.test(base) &&
      !/^(?:text-(?:left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)|fill-none|stroke-none|bg-(?:none|clip-(?:border|padding|content|text)))$/.test(
        base,
      )
    ) {
      const variable = /^(bg|text|fill|stroke)-\((--[\w-]+(?:,.+)?)\)$/.exec(
        base,
      );
      const keyword =
        /^(bg|text|fill|stroke)-(transparent|current|inherit)$/.exec(base);
      // 상속·투명은 임의 속성과 같은 선언 규칙으로 판단한다.
      if (keyword)
        declaration(
          {
            bg: "background-color",
            text: "color",
            fill: "fill",
            stroke: "stroke",
          }[keyword[1]],
          keyword[2] === "current" ? "currentColor" : keyword[2],
          file,
          line,
        );
      else if (variable)
        declaration(
          {
            bg: "background-color",
            text: "color",
            fill: "fill",
            stroke: "stroke",
          }[variable[1]],
          `var(${variable[2]})`,
          file,
          line,
        );
      else {
        const named = /^(?:bg|text|fill|stroke)-([\w-]+)$/.exec(base);
        const colorToken = named && contract.colors.get(named[1]);
        if (!colorToken || !contract.tokens.has(colorToken))
          report(file, line, `${token}: Carbon 의미 색상 토큰을 사용하세요.`);
      }
    }
    const easing = /^ease-(.+)$/.exec(base);
    if (easing) {
      const value = /^\(--[\w-]+\)$/.test(easing[1])
        ? `var${easing[1]}`
        : /^\[.+\]$/.test(easing[1])
          ? easing[1].slice(1, -1).replaceAll("_", " ")
          : easing[1];
      declaration("transition-timing-function", value, file, line);
      const error = inspectEasing(value);
      if (error) report(file, line, `${token}: ${error}`);
    }
    const duration = /^(duration|delay)-(.+)$/.exec(base);
    if (duration) {
      const value = /^\(--[\w-]+\)$/.test(duration[2])
        ? `var${duration[2]}`
        : /^\[.+\]$/.test(duration[2])
          ? duration[2].slice(1, -1).replaceAll("_", " ")
          : `${duration[2]}ms`;
      declaration(
        duration[1] === "delay" ? "transition-delay" : "transition-duration",
        value,
        file,
        line,
      );
      const error = inspectDuration(value);
      if (error) report(file, line, `${token}: ${error}`);
    }
  }

  function inspectDuration(value, seen = new Set()) {
    const variable = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(value);
    if (variable) {
      const [, name, fallback] = variable;
      if (seen.has(name)) return null;
      const values = [
        ...(contract.tokenValues?.get(name) ?? aliases.get(name) ?? []),
        ...(fallback ? [fallback] : []),
      ];
      for (const resolved of values) {
        const error = inspectDuration(resolved, new Set([...seen, name]));
        if (error) return `${name} → ${error}`;
      }
      return null;
    }
    const time = /^(\d+(?:\.\d+)?)(ms|s)$/.exec(value.trim());
    const milliseconds = time && Number(time[1]) * (time[2] === "s" ? 1000 : 1);
    return milliseconds !== null &&
      [0, ...motionDurations()].includes(milliseconds)
      ? null
      : "Carbon 모션 시간 척도에 없는 값입니다.";
  }

  function inspectEasing(value, seen = new Set()) {
    const variable = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(value);
    if (variable) {
      const [, name, fallback] = variable;
      if (seen.has(name)) return null;
      for (const resolved of [
        ...(contract.tokenValues?.get(name) ?? aliases.get(name) ?? []),
        ...(fallback ? [fallback] : []),
      ]) {
        const error = inspectEasing(resolved, new Set([...seen, name]));
        if (error) return `${name} → ${error}`;
      }
      return null;
    }
    const curves = Object.values(carbonMotion.easings)
      .flatMap(Object.values)
      .map(normalizeMotionCurve)
      .concat(compatibilityCurves.map(normalizeMotionCurve));
    return curves.includes(normalizeMotionCurve(value))
      ? null
      : "Carbon 모션 곡선을 사용하세요.";
  }

  function inspectSpacing(value, seen = new Set()) {
    // 실제 콘텐츠 치수 계산과 비율 배치는 정적 간격 척도와 구분한다.
    if (isCalculatedGeometry(value)) return;
    for (const [, name] of value.matchAll(/var\(\s*(--[\w-]+)/g)) {
      if (
        contract.tokens.has(name) ||
        geometry.has(name) ||
        !aliases.has(name) ||
        seen.has(name)
      )
        continue;
      for (const alias of aliases.get(name)) {
        const error = inspectSpacing(alias, new Set([...seen, name]));
        if (error) return `${name} → ${error}`;
      }
    }
    if (
      /(?<![\w-])(?!0(?:\.0+)?(?:px|rem|em)\b)-?(?:\d*\.)?\d+(?:px|rem|em)\b/.test(
        value,
      )
    )
      return "직접 간격 값 대신 Carbon 토큰을 사용하세요.";
  }

  function declaration(prop, value, file, line, forcedColors = false) {
    if (
      (prop === "container-type" && /\b(?:inline-size|size)\b/.test(value)) ||
      (prop === "container" && /\/\s*(?:inline-size|size)\b/.test(value))
    )
      report(file, line, "컴포넌트 너비별 전환은 사용할 수 없습니다.");
    if (/repeat\(\s*auto-(?:fit|fill)/.test(value))
      report(file, line, "열 수는 지정된 화면 구간으로 선택하세요.");
    if (reservedProperty.test(prop) && !contract.optionalProperties?.has(prop))
      report(file, line, `${prop}: 원본 토큰과 척도를 재정의할 수 없습니다.`);
    for (const [, name] of value.matchAll(/var\(\s*(--cds-[\w-]+)/g))
      if (!contract.tokens.has(name))
        report(file, line, `Carbon에 없는 토큰: ${name}`);
    if (
      (colorProperty.test(prop) || contract.optionalProperties?.has(prop)) &&
      !value.includes("var(") &&
      !(forcedColors && systemColors.has(value.trim().toLowerCase())) &&
      !/^(?:none|transparent|currentcolor|inherit|initial|unset|revert(?:-layer)?)$/i.test(
        value.trim(),
      )
    )
      report(
        file,
        line,
        `${prop}: 직접 색상 대신 Carbon 의미 색상 토큰을 사용하세요.`,
      );
    if (
      /^(?:transition|animation)(?:-timing-function)?$/.test(prop) &&
      !value.includes("var(")
    ) {
      const curves = Object.values(carbonMotion.easings)
        .flatMap(Object.values)
        .map((curve) => curve.replaceAll(/\s/g, ""))
        .concat(compatibilityCurves);
      for (const [curve] of value.matchAll(
        /cubic-bezier\([^)]*\)|\b(?:ease(?:-in(?:-out)?|-out)?|linear|steps\([^)]*\))/g,
      ))
        if (!curves.includes(curve.replaceAll(/\s/g, "")))
          report(file, line, `${prop}: Carbon에 없는 모션 곡선입니다.`);
    }
    if (spacingProperty.test(prop) || /border(?:-.+)?-radius$/.test(prop)) {
      const error = inspectSpacing(value);
      if (error) report(file, line, `${prop}: ${error}`);
    }
    if (/^(?:transition|animation)(?:-duration|-delay)?$/.test(prop)) {
      for (const [, number, unit] of value.matchAll(
        /(?<![\w-])(\d+(?:\.\d+)?)(ms|s)\b/g,
      )) {
        const milliseconds = Number(number) * (unit === "s" ? 1000 : 1);
        if (milliseconds && !motionDurations().includes(milliseconds))
          report(
            file,
            line,
            `${prop}: Carbon 모션 시간 척도에 없는 ${number}${unit}`,
          );
      }
    }
  }

  for (const { tree, file, offset } of styles) {
    tree.walkDecls((node) => {
      const line = offset + node.source.start.line;
      declaration(
        node.prop,
        node.value,
        file,
        line,
        hasForcedColorsScope(node),
      );
      const role =
        node.parent.type === "atrule" &&
        node.parent.name === "utility" &&
        node.parent.params.startsWith("type-");
      if (
        role &&
        /^(?:font(?:-.+)?|line-height|letter-spacing)$/.test(node.prop) &&
        node.prop !== "font-family"
      )
        report(
          file,
          line,
          "글자 역할 별칭은 원본 type-* 전체를 적용하고 속성을 따로 재정의하지 마세요.",
        );
    });
    tree.walkRules((node) => {
      const names = [
        ...selectorTargets(node.selector)
          .join(",")
          .matchAll(/\.([a-z][\w-]*)/g),
      ].map((match) => match[1]);
      if (names.some((name) => contract.utilities.has(name)))
        report(
          file,
          offset + node.source.start.line,
          "원본 기초 클래스의 선택자를 다시 정의할 수 없습니다.",
        );
    });
    tree.walkAtRules((node) => {
      const line = offset + node.source.start.line;
      if (
        node.name === "custom-variant" &&
        contract.breakpoints.has(node.params.split(/\s/)[0])
      )
        report(file, line, "Carbon 전환점 이름을 재정의할 수 없습니다.");
      if (node.name === "custom-variant") {
        const name = node.params.split(/\s/)[0];
        if (contract.componentVariants?.has(name)) {
          report(
            file,
            line,
            "원본에서 생성한 컴포넌트 전환점을 재정의할 수 없습니다.",
          );
        }
        if (responsiveAliases.has(name)) {
          if (packageSources && file === "src/styles/theme.css")
            declaredResponsiveAliases.add(name);
          const expected = `${name} (@media ${responsiveAliases.get(name)})`;
          if (
            !packageSources ||
            file !== "src/styles/theme.css" ||
            node.params.replaceAll(/\s/g, "") !== expected.replaceAll(/\s/g, "")
          )
            report(
              file,
              line,
              "화면 구간 별칭은 패키지 theme.css에서 원본 md·lg 경계에만 연결하세요.",
            );
        } else if (
          node.params.includes("@media") &&
          sizeCondition.test(node.params)
        )
          report(file, line, "화면 전환점의 별도 별칭을 추가할 수 없습니다.");
      }
      if (
        node.name === "apply" &&
        node.params.split(/\s+/).includes("grid-2x") &&
        node.parent.nodes.some(
          (child) =>
            child.type === "decl" && child.prop === "grid-template-columns",
        )
      )
        report(
          file,
          line,
          "2x Grid를 적용하면서 원본 열 정의를 덮어쓸 수 없습니다.",
        );
      if (node.name === "media" && sizeCondition.test(node.params))
        report(
          file,
          line,
          "직접 미디어 쿼리 대신 지정된 Tailwind 화면 전환점을 사용하세요.",
        );
      if (node.name === "container")
        report(file, line, "컴포넌트 너비별 전환은 사용할 수 없습니다.");
      if (node.name === "variant") checkClass(`${node.params}:p-0`, file, line);
      if (node.name === "apply")
        node.params
          .split(/\s+/)
          .forEach((name) =>
            checkClass(name, file, line, hasForcedColorsScope(node)),
          );
      if (
        node.name === "utility" &&
        contract.utilities.has(node.params) &&
        !(
          packageSources &&
          file === "src/styles/theme.css" &&
          contract.themeUtilities.has(node.params)
        )
      )
        report(
          file,
          line,
          `${node.params}: 원본 유틸리티를 재정의할 수 없습니다.`,
        );
    });
  }

  function inlineStyle(value, file, line) {
    try {
      postcss
        .parse(`a { ${value} }`)
        .walkDecls((node) => declaration(node.prop, node.value, file, line));
    } catch {
      report(file, line, "인라인 스타일을 해석할 수 없습니다.");
    }
  }
  for (const { file, source, ast, scripts } of documents) {
    const bindings = bindingsFor({ type: "Program", body: scripts });
    const visibility = visibilityComparisons(
      { type: "Program", body: [...scripts, ast] },
      bindings,
    );
    const lineAt = (node) =>
      node.loc?.start.line ??
      source.slice(0, node.start ?? node.range?.[0] ?? 0).split("\n").length;
    const inspectScript = (node) => {
      const line = lineAt(node);
      if (node.type === "CallExpression") {
        const callee = calledName(node.callee, bindings);
        const imported =
          bindings.imports.get(callee) ??
          bindings.imports.get(callee.split(".")[0]);
        const method =
          imported?.name === "default"
            ? callee.split(".").at(-1)
            : imported?.name;
        const args = node.arguments.map((argument) =>
          literal(argument, bindings),
        );
        if (
          imported?.source === "@carbon/motion" &&
          [
            "resolveDuration",
            "resolveEasing",
            "motion",
            "getMotionSurface",
          ].includes(method) &&
          args.length &&
          args.every((value) => value !== undefined)
        ) {
          try {
            carbonMotion[method](...args);
          } catch {
            report(
              file,
              line,
              `${method}: Carbon에 없는 모션 이름이나 조합입니다.`,
            );
          }
        }
        if (/(?:^|\.)matchMedia$/.test(callee)) {
          if (typeof args[0] === "string") mediaCheck(args[0], file, line);
          else
            report(
              file,
              line,
              "matchMedia의 화면 조건은 정적으로 확인할 수 있어야 합니다.",
            );
        }
        if (/\.style\.setProperty$/.test(callee) && typeof args[0] === "string")
          declaration(args[0], String(args[1] ?? ""), file, line);
        if (
          /\.setAttribute$/.test(callee) &&
          args[0] === "style" &&
          typeof args[1] === "string"
        )
          inlineStyle(args[1], file, line);
        if (
          (/\.setAttribute$/.test(callee) && args[0] === "class") ||
          /\.classList\.(?:add|remove|toggle|replace)$/.test(callee)
        ) {
          for (const value of args)
            if (typeof value === "string")
              value
                .split(/\s+/)
                .forEach((token) => checkClass(token, file, line));
        }
      }
      if (
        node.type === "AssignmentExpression" &&
        /\.style\./.test(memberName(node.left))
      ) {
        const prop = propertyName(node.left.property)?.replace(
          /[A-Z]/g,
          (letter) => `-${letter.toLowerCase()}`,
        );
        const value = literal(node.right, bindings);
        if (prop === "css-text" && typeof value === "string")
          inlineStyle(value, file, line);
        else if (typeof prop === "string")
          declaration(prop, String(value ?? ""), file, line);
      }
      if (
        node.type === "BinaryExpression" &&
        /^(?:<|<=|>|>=|===|==|!==|!=)$/.test(node.operator)
      ) {
        if (
          visibility.has(node) ||
          isContentOverflowComparison(node, bindings) ||
          isPositionGeometryComparison(node, bindings)
        )
          return;
        const left = widthSource(node.left, bindings),
          right = widthSource(node.right, bindings);
        const source = left ?? right;
        if (!source) return;
        if (source !== "viewport") {
          report(
            file,
            line,
            "요소 너비나 가공한 화면 너비로 별도의 화면 전환점을 만들 수 없습니다.",
          );
          return;
        }
        const value = literal(left ? node.right : node.left, bindings);
        const operator = left
          ? node.operator
          : { "<": ">", "<=": ">=", ">": "<", ">=": "<=" }[node.operator];
        if (
          !["<", ">="].includes(operator) ||
          typeof value !== "number" ||
          ![...contract.breakpoints.values()].includes(value)
        )
          report(
            file,
            line,
            "화면 전환점은 원본 경계의 이상(>=)·미만(<) 너비 조건만 사용하세요.",
          );
      }
    };
    scripts.forEach((script) => walk(script, inspectScript));
    walk(ast, (node) => {
      inspectScript(node);
      if (!["RegularElement", "Component"].includes(node.type)) return;
      for (const attr of node.attributes) {
        const line = lineAt(attr);
        if (attr.type === "ClassDirective") checkClass(attr.name, file, line);
        if (attr.type === "Attribute" && attr.name === "class")
          for (const value of attributeChoices(attr, bindings))
            value
              .split(/\s+/)
              .forEach((token) => checkClass(token, file, line));
        if (attr.type === "Attribute" && attr.name === "style") {
          const value = attributeLiteral(attr, bindings);
          if (typeof value === "string") inlineStyle(value, file, line);
        }
        if (attr.type === "StyleDirective")
          declaration(
            attr.name,
            String(attributeLiteral(attr, bindings) ?? ""),
            file,
            line,
          );
      }
    });
  }
  if (packageSources && sources.has("src/styles/theme.css"))
    for (const name of responsiveAliases.keys())
      if (!declaredResponsiveAliases.has(name))
        report(
          "src/styles/theme.css",
          1,
          `${name}: 화면 구간 별칭이 없습니다.`,
        );
  return [...errors];
}

function selectorTargets(selector) {
  return postcss.list.comma(selector).map((part) => {
    let depth = 0,
      start = 0;
    for (let index = 0; index < part.length; index++) {
      const char = part[index];
      if (char === "(" || char === "[") depth++;
      if (char === ")" || char === "]") depth--;
      if (depth === 0 && /[\s>+~]/.test(char)) start = index + 1;
    }
    return part.slice(start);
  });
}

function motionDurations() {
  return Object.entries(carbonMotion)
    .filter(([name]) => /^duration[A-Z]/.test(name))
    .map(([, value]) => Number.parseFloat(value))
    .concat(compatibilityDurations);
}

function attributeExpression(attr) {
  if (attr.value?.type === "ExpressionTag") return attr.value.expression;
  if (
    Array.isArray(attr.value) &&
    attr.value.length === 1 &&
    attr.value[0].type === "ExpressionTag"
  )
    return attr.value[0].expression;
  return attr.expression;
}

function attributeLiteral(attr, bindings) {
  if (
    Array.isArray(attr.value) &&
    attr.value.every((part) => part.type === "Text")
  )
    return attr.value.map((part) => part.data).join("");
  return literal(attributeExpression(attr), bindings);
}

function attributeChoices(attr, bindings) {
  const value = attributeLiteral(attr, bindings);
  return typeof value === "string"
    ? [value]
    : stringChoices(attributeExpression(attr), bindings);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const errors = checkFoundationSources(readApplicationSources());
  if (errors.length) {
    console.error(errors.join("\n"));
    console.error(`\nCarbon 기초 위반 ${errors.length}건`);
    process.exitCode = 1;
  } else console.log("Carbon 기초 확인 완료");
}
