import ts from "typescript-eslint";
import { dirname, resolve } from "node:path";

const baseRule = ts.plugin.rules["no-magic-numbers"];
const options = {
  detectObjects: false,
  enforceConst: true,
  ignore: [],
  ignoreArrayIndexes: true,
  ignoreDefaultValues: true,
  ignoreEnums: true,
  ignoreNumericLiteralTypes: true,
  ignoreReadonlyClassProperties: true,
  ignoreTypeIndexes: true,
};
const comparisons = new Set(["===", "!==", "==", "!=", "<", "<=", ">", ">="]);
const arithmetic = new Set(["+", "-", "*", "/", "%", "**"]);
const presentationAttributes = new Set([
  "size",
  "textSize",
  "columns",
  "width",
  "height",
  "rows",
  "cols",
]);
const svgNumberAttributes = new Set([
  "x",
  "y",
  "x1",
  "x2",
  "y1",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "dx",
  "dy",
  "rotate",
  "pathLength",
  "textLength",
  "startOffset",
  "refX",
  "refY",
  "markerWidth",
  "markerHeight",
  "opacity",
  "fill-opacity",
  "stroke-opacity",
  "stroke-width",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stop-opacity",
  "offset",
]);
const httpArguments = new Map([
  ["error", [0, "@sveltejs/kit"]],
  ["redirect", [0, "@sveltejs/kit"]],
]);

function memberName(node) {
  if (node?.type !== "MemberExpression") return undefined;
  return node.computed ? node.property.value : node.property.name;
}

function numericExpression(node) {
  if (!node) return false;
  if (node.type === "Literal") return typeof node.value === "number";
  if (node.type === "UnaryExpression" && ["+", "-"].includes(node.operator))
    return numericExpression(node.argument);
  return (
    node.type === "BinaryExpression" &&
    arithmetic.has(node.operator) &&
    numericExpression(node.left) &&
    numericExpression(node.right)
  );
}

function numericData(node) {
  return node?.type === "ArrayExpression"
    ? node.elements.every(numericData)
    : numericExpression(node);
}

function constantDefinition(node) {
  let expression = node;
  while (
    ["BinaryExpression", "ArrayExpression"].includes(expression.parent?.type) &&
    numericData(expression.parent)
  )
    expression = expression.parent;
  while (
    ["TSAsExpression", "TSSatisfiesExpression"].includes(
      expression.parent?.type,
    )
  )
    expression = expression.parent;
  const parent = expression.parent;
  return (
    parent?.type === "VariableDeclarator" &&
    parent.init === expression &&
    parent.parent.kind === "const" &&
    numericExpression(node)
  );
}

function namedDefault(node) {
  let expression = node;
  while (
    ["TSAsExpression", "TSSatisfiesExpression"].includes(
      expression.parent?.type,
    )
  )
    expression = expression.parent;
  const parent = expression.parent;
  if (parent.type === "Property" && parent.value === expression) return true;
  if (
    parent.type !== "VariableDeclarator" ||
    parent.init !== expression ||
    parent.parent.kind !== "let" ||
    parent.parent.parent.type !== "ExportNamedDeclaration"
  )
    return false;
  const script = parent.parent.parent.parent;
  return (
    script.type === "SvelteScriptElement" &&
    !script.startTag.attributes.some(
      (attribute) =>
        attribute.type === "SvelteAttribute" &&
        (attribute.key.name === "module" ||
          (attribute.key.name === "context" &&
            attribute.value.some((value) => value.value === "module"))),
    )
  );
}

function structuralNumber(node, value) {
  const parent = node.parent;
  if (value === 0) {
    if (parent.type === "VariableDeclarator" && parent.init === node)
      return true;
    if (
      parent.type === "AssignmentExpression" &&
      parent.operator === "=" &&
      parent.right === node
    )
      return true;
    if (parent.type === "CallExpression" && parent.arguments[0] === node) {
      if (
        parent.callee.type === "Identifier" &&
        parent.callee.name === "$state"
      )
        return true;
      if (
        memberName(parent.callee) === "raw" &&
        parent.callee.object.name === "$state"
      )
        return true;
      if (
        ["slice", "substring", "charCodeAt", "codePointAt"].includes(
          memberName(parent.callee),
        )
      )
        return true;
    }
    if (parent.type === "CallExpression") {
      if (
        ["min", "max"].includes(memberName(parent.callee)) &&
        parent.callee.object.name === "Math"
      )
        return true;
      if (
        ["reduce", "reduceRight"].includes(memberName(parent.callee)) &&
        parent.arguments[1] === node
      )
        return true;
    }
    if (parent.type === "ReturnStatement" && parent.argument === node)
      return true;
    if (parent.type === "ArrowFunctionExpression" && parent.body === node)
      return true;
    if (
      parent.type === "LogicalExpression" &&
      ["??", "||"].includes(parent.operator) &&
      parent.right === node
    )
      return true;
    if (parent.type === "BinaryExpression" && comparisons.has(parent.operator))
      return true;
    if (
      parent.type === "ConditionalExpression" &&
      (parent.consequent === node || parent.alternate === node)
    )
      return true;
  }
  if (
    value === 1 &&
    parent.type === "BinaryExpression" &&
    comparisons.has(parent.operator) &&
    memberName(parent.left === node ? parent.right : parent.left) === "length"
  )
    return true;
  if (
    value === 1 &&
    parent.type === "CallExpression" &&
    memberName(parent.callee) === "splice" &&
    parent.arguments[1] === node
  )
    return true;
  if (
    value === 1 &&
    parent.type === "ConditionalExpression" &&
    (parent.consequent === node || parent.alternate === node) &&
    (numberValue(parent.consequent) === 0 ||
      numberValue(parent.alternate) === 0)
  )
    return true;
  if (
    Math.abs(value) === 1 &&
    parent.type === "AssignmentExpression" &&
    ["+=", "-="].includes(parent.operator) &&
    parent.right === node
  )
    return true;
  if (
    value === -1 &&
    parent.type === "CallExpression" &&
    memberName(parent.callee) === "at" &&
    parent.arguments[0] === node
  )
    return true;
  if (
    Math.abs(value) === 1 &&
    parent.type === "BinaryExpression" &&
    arithmetic.has(parent.operator)
  )
    return true;
  if (
    Math.abs(value) === 1 &&
    parent.type === "ConditionalExpression" &&
    (parent.consequent === node || parent.alternate === node) &&
    ((numberValue(parent.consequent) === -1 &&
      numberValue(parent.alternate) === 1) ||
      (numberValue(parent.consequent) === 1 &&
        numberValue(parent.alternate) === -1))
  )
    return true;
  // 작은 수학 계수의 업무상 의미까지는 정적 검사로 구분하지 않는다.
  if (parent.type === "BinaryExpression") {
    if (parent.operator === "/" && parent.right === node && value === 2)
      return true;
    if (
      parent.operator === "**" &&
      parent.right === node &&
      (value === 2 || value === 3)
    )
      return true;
    if (parent.operator === "*" && (value === 2 || value === 3)) return true;
  }
  return false;
}

function numberValue(node) {
  if (node.type === "Literal") return node.value;
  if (node.type === "UnaryExpression" && ["+", "-"].includes(node.operator))
    return node.operator === "-"
      ? -numberValue(node.argument)
      : numberValue(node.argument);
  return undefined;
}

function binding(node, context) {
  for (
    let scope = context.sourceCode.getScope(node);
    scope;
    scope = scope.upper
  ) {
    const variable = scope.set.get(node.name);
    if (variable) return variable;
  }
  return undefined;
}

function statusValue(node, context) {
  if (memberName(node) === "status") return true;
  if (node.type !== "Identifier") return false;
  return (
    binding(node, context)?.defs.some(({ node: definition }) => {
      const initial = definition.init;
      return (
        memberName(initial) === "status" ||
        (initial?.type === "CallExpression" &&
          initial.callee.name === "$derived" &&
          memberName(initial.arguments[0]) === "status")
      );
    }) ?? false
  );
}

function httpStatusArgument(callee, context) {
  for (const definition of binding(callee, context)?.defs ?? []) {
    const imported =
      definition.type === "ImportBinding" &&
      definition.node.type === "ImportSpecifier";
    const name = imported ? definition.node.imported.name : callee.name;
    const entry = httpArguments.get(name);
    if (!entry) continue;
    const [index, source] = entry;
    if (imported) {
      const importedSource = definition.parent.source.value.replace(
        /\.[jt]s$/,
        "",
      );
      if (importedSource === source) return index;
      if (
        importedSource.startsWith(".") &&
        source.startsWith("#lib/") &&
        resolve(dirname(context.filename), importedSource)
          .replaceAll("\\", "/")
          .endsWith(`/src/lib/${source.slice(5)}`)
      )
        return index;
    }
    // 업무 오류의 정의 파일 안에서는 같은 클래스·함수 선언의 호출도 확인한다.
    if (
      ["ClassName", "FunctionName"].includes(definition.type) &&
      source.startsWith("#lib/") &&
      context.filename
        .replaceAll("\\", "/")
        .endsWith(`/src/lib/${source.slice(5)}.ts`)
    )
      return index;
  }
  return undefined;
}

function protocolNumber(node, value, context) {
  if (!Number.isInteger(value) || value < 100 || value > 599) return false;
  const parent = node.parent;
  if (
    ["CallExpression", "NewExpression"].includes(parent.type) &&
    parent.callee.type === "Identifier"
  ) {
    const index = httpStatusArgument(parent.callee, context);
    if (index !== undefined && parent.arguments[index] === node) return true;
  }
  if (parent.type === "BinaryExpression" && comparisons.has(parent.operator))
    return statusValue(
      parent.left === node ? parent.right : parent.left,
      context,
    );
  return false;
}

function presentationNumber(node, value) {
  let expression = node;
  let nullishDefault = false;
  while (
    (expression.parent.type === "ConditionalExpression" &&
      (expression.parent.consequent === expression ||
        expression.parent.alternate === expression)) ||
    (expression.parent.type === "LogicalExpression" &&
      expression.parent.operator === "??" &&
      expression.parent.right === expression)
  ) {
    nullishDefault ||= expression.parent.type === "LogicalExpression";
    expression = expression.parent;
  }
  const tag = expression.parent;
  if (
    tag.type !== "SvelteMustacheTag" ||
    tag.expression !== expression ||
    tag.parent.type !== "SvelteAttribute"
  )
    return false;
  const attribute = tag.parent;
  const name = attribute.key.name;
  if (nullishDefault)
    return name === "tabindex" && (value === 0 || value === -1);
  if (presentationAttributes.has(name)) return true;
  if (name === "tabindex" && (value === 0 || value === -1)) return true;
  // SVG의 명시한 도형 속성만 허용하고 HTML·컴포넌트의 업무 입력까지 넓히지 않는다.
  if (!svgNumberAttributes.has(name)) return false;
  for (let ancestor = attribute.parent; ancestor; ancestor = ancestor.parent) {
    if (ancestor.type !== "SvelteElement") continue;
    if (ancestor.kind === "component" || ancestor.name.name === "foreignObject")
      return false;
    if (ancestor.name.name === "svg") return true;
  }
  return false;
}

export default {
  ...baseRule,
  meta: {
    ...baseRule.meta,
    docs: {
      description:
        "실행식의 직접 수치를 검사하고 의미가 명확한 구조·표시·통신 문맥은 허용합니다.",
    },
    defaultOptions: [options],
  },
  defaultOptions: [options],
  create(context) {
    const listeners = baseRule.create(context);
    return {
      ...listeners,
      Literal(literal) {
        if (typeof literal.value !== "number")
          return listeners.Literal(literal);
        const signed =
          literal.parent.type === "UnaryExpression" &&
          ["+", "-"].includes(literal.parent.operator);
        const node = signed ? literal.parent : literal;
        const value =
          signed && node.operator === "-" ? -literal.value : literal.value;
        if (
          node.parent.type === "TSLiteralType" ||
          constantDefinition(node) ||
          namedDefault(node) ||
          structuralNumber(node, value) ||
          protocolNumber(node, value, context) ||
          presentationNumber(node, value)
        )
          return;
        listeners.Literal(literal);
      },
    };
  },
};
