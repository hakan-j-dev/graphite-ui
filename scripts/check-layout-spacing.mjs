import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import postcss from "postcss";
import { parse } from "svelte/compiler";
import {
  isCalculatedGeometry,
  readApplicationSources,
  readFoundationContract,
} from "./check-ui-foundations.mjs";

const formStyles = "src/lib/styles/form-spacing.css";
const formGaps = {
  standalone: "var(--cds-spacing-07)",
  contained: "var(--cds-spacing-06)",
  compact: "var(--cds-spacing-05)",
  fluid: "0",
};
const formModes = new Set([...Object.keys(formGaps), "inherit"]);
const generatedStyles = /\/(?:foundations|colors|type)\.css$/;
const elements = new Set(["RegularElement", "Component", "SvelteElement"]);
const fieldNames = new Set([
  "TextField",
  "PasswordField",
  "Quantity",
  "Money",
  "Dates",
  "Time",
  "Weekdays",
  "ChoiceTiles",
  "RadioGroup",
  "CheckboxGroup",
  "RadioTileGroup",
  "Address",
  "TextInput",
  "PasswordInput",
  "CareFlowTextInput",
  "CareFlowPasswordInput",
  "TextArea",
  "NumberInput",
  "Select",
  "Dropdown",
  "DatePicker",
  "TimePicker",
]);
const spacingProperty =
  /^(?:(?:row-|column-)?gap|margin(?:-.+)?|padding(?:-.+)?)$/;
const gapProperty = /^(?:row-|column-)?gap$/;

function walk(node, visit) {
  if (!node || typeof node !== "object") return;
  visit(node);
  for (const [key, child] of Object.entries(node)) {
    if (["parent", "metadata", "loc", "range"].includes(key)) continue;
    if (Array.isArray(child)) child.forEach((item) => walk(item, visit));
    else if (child && typeof child === "object") walk(child, visit);
  }
}

function values(node) {
  if (!node) return [];
  if (node.type === "Text") return [node.data];
  if (node.type === "Literal") return [node.value];
  if (node.type === "ExpressionTag") return values(node.expression);
  if (node.type === "ConditionalExpression")
    return [...values(node.consequent), ...values(node.alternate)];
  if (node.type === "LogicalExpression") return values(node.right);
  if (node.type === "ArrayExpression") return node.elements.flatMap(values);
  if (node.type === "ObjectExpression")
    return node.properties.flatMap((item) =>
      item.type === "Property" && !item.computed
        ? [item.key.name ?? item.key.value]
        : [],
    );
  if (node.type === "TemplateLiteral")
    return node.quasis.map((item) => item.value.cooked);
  if (["TSAsExpression", "TSSatisfiesExpression"].includes(node.type))
    return values(node.expression);
  return [];
}

function attributeValues(attribute) {
  if (Array.isArray(attribute?.value))
    return attribute.value
      .flatMap(values)
      .filter((value) => typeof value === "string");
  return values(attribute?.value).filter((value) => typeof value === "string");
}

// 동적 값은 CSS 주석 자리표시자로 연결해 선언 앞뒤의 정적 규칙도 함께 검사한다.
function styleValues(node) {
  if (!node) return ["/* dynamic */"];
  if (node.type === "Text") return [node.data];
  if (node.type === "Literal")
    return typeof node.value === "string" || typeof node.value === "number"
      ? [String(node.value)]
      : ["/* dynamic */"];
  if (node.type === "ExpressionTag") return styleValues(node.expression);
  if (node.type === "ConditionalExpression")
    return [...styleValues(node.consequent), ...styleValues(node.alternate)];
  if (node.type === "LogicalExpression")
    return [...styleValues(node.left), ...styleValues(node.right)];
  if (node.type === "BinaryExpression" && node.operator === "+")
    return styleValues(node.left).flatMap((left) =>
      styleValues(node.right).map((right) => left + right),
    );
  if (node.type === "TemplateLiteral") {
    let variants = [node.quasis[0].value.cooked ?? node.quasis[0].value.raw];
    for (let index = 0; index < node.expressions.length; index++) {
      const quasi = node.quasis[index + 1];
      variants = variants.flatMap((prefix) =>
        styleValues(node.expressions[index]).map(
          (expression) =>
            prefix + expression + (quasi.value.cooked ?? quasi.value.raw),
        ),
      );
    }
    return variants;
  }
  if (["TSAsExpression", "TSSatisfiesExpression"].includes(node.type))
    return styleValues(node.expression);
  return ["/* dynamic */"];
}

function styleAttributeValues(attribute) {
  if (!attribute) return [];
  if (!Array.isArray(attribute.value)) return styleValues(attribute.value);
  return attribute.value.reduce(
    (prefixes, part) =>
      prefixes.flatMap((prefix) =>
        styleValues(part).map((value) => prefix + value),
      ),
    [""],
  );
}

function classParts(token) {
  let depth = 0,
    start = 0;
  const parts = [];
  for (let index = 0; index < token.length; index++) {
    if ("[(".includes(token[index])) depth++;
    if ("])".includes(token[index])) depth--;
    if (token[index] === ":" && !depth) {
      parts.push(token.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(token.slice(start));
  return parts;
}

function utility(token) {
  const parts = classParts(token);
  const base = parts.pop().replace(/^!|!$/g, "");
  const result = { variant: parts.join(":"), token };
  const display = {
    flex: "flex",
    "inline-flex": "inline-flex",
    grid: "grid",
    "inline-grid": "inline-grid",
  }[base];
  if (display) return { ...result, prop: "display", value: display };
  if (/^flex-(?:col|row)(?:-reverse)?$/.test(base))
    return {
      ...result,
      prop: "flex-direction",
      value: base.slice(5).replace("col", "column"),
    };
  if (["absolute", "fixed"].includes(base))
    return { ...result, prop: "position", value: base };
  const arbitrary = /^\[([^:]+):(.+)\]$/.exec(base);
  if (arbitrary)
    return {
      ...result,
      prop: arbitrary[1],
      value: arbitrary[2].replaceAll("_", " "),
    };
  const match =
    /^(-?)(gap(?:-[xy])?|[mp](?:[xytrblse]|[bi][se]?)?|(?:min-|max-)?(?:h|block))-(.+)$/.exec(
      base,
    );
  if (!match) return null;
  const [, negative, name, raw] = match;
  let prop;
  if (name.startsWith("gap"))
    prop = { gap: "gap", "gap-x": "column-gap", "gap-y": "row-gap" }[name];
  else if (/^(?:min-|max-)?(?:h|block)$/.test(name))
    prop = name.replace(/h$|block$/, "block-size");
  else {
    const suffix = {
      "": "",
      x: "-inline",
      y: "-block",
      t: "-top",
      r: "-right",
      b: "-bottom",
      l: "-left",
      s: "-inline-start",
      e: "-inline-end",
      bs: "-block-start",
      be: "-block-end",
      is: "-inline-start",
      ie: "-inline-end",
    }[name.slice(1)];
    if (suffix === undefined) return null;
    prop = (name[0] === "m" ? "margin" : "padding") + suffix;
  }
  const value = raw.startsWith("[")
    ? raw.slice(1, -1).replaceAll("_", " ")
    : raw.startsWith("(")
      ? `var(${raw.slice(1, -1)})`
      : raw;
  return { ...result, prop, value: negative + value, raw };
}

function nonzero(value) {
  return !/^(?:0(?:px|rem|em)?\s*)+$|^(?:auto|none|normal|initial|unset|inherit)$/.test(
    value.trim(),
  );
}

// 단순 선택자의 관계만 판정한다. 가상 상태와 복잡한 선택자를 임의로 실행 상태라고 가정하지 않는다.
function matchesSimple(selector, item) {
  if (!item) return false;
  const rest = selector
    .replace(/\[([\w-]+)(?:=["']?([^\]"']+)["']?)?\]/g, (_, name, value) => {
      if (
        !item.attributes.has(name) ||
        (value !== undefined &&
          !attributeValues(item.attributes.get(name)).includes(value))
      )
        return "?";
      return "";
    })
    .replace(/\.([\w-]+)/g, (_, name) => (item.classes.has(name) ? "" : "?"));
  return rest === "" || rest === "*" || rest === item.node.name;
}

function matches(selector, item) {
  if (/[():+~#]/.test(selector)) return false;
  const parts = selector
    .trim()
    .split(/\s*(>)\s*|\s+/)
    .filter(Boolean);
  if (!matchesSimple(parts.pop(), item)) return false;
  let ancestor = item.parent;
  while (parts.length) {
    const part = parts.pop();
    if (part === ">") {
      if (!matchesSimple(parts.pop(), ancestor)) return false;
      ancestor = ancestor.parent;
    } else {
      while (ancestor && !matchesSimple(part, ancestor))
        ancestor = ancestor.parent;
      if (!ancestor) return false;
      ancestor = ancestor.parent;
    }
  }
  return true;
}

function readRules(source, file, offset = 0) {
  const rules = [];
  postcss.parse(source).walkRules((rule) => {
    const declarations = rule.nodes.flatMap((node) => {
      if (node.type === "decl")
        return [
          {
            prop: node.prop,
            value: node.value,
            file,
            line: offset + node.source.start.line,
          },
        ];
      if (node.type === "atrule" && node.name === "apply")
        return node.params
          .split(/\s+/)
          .map(utility)
          .filter(Boolean)
          .map((declaration) => ({
            ...declaration,
            file,
            line: offset + node.source.start.line,
          }));
      return [];
    });
    const conditions = [];
    for (let parent = rule.parent; parent; parent = parent.parent)
      if (
        parent.type === "atrule" &&
        ["media", "supports", "container", "variant"].includes(parent.name)
      )
        conditions.unshift(
          parent.name === "variant"
            ? parent.params
            : `@${parent.name}(${parent.params})`,
        );
    for (const selector of postcss.list.comma(rule.selector))
      rules.push({ selector, declarations, condition: conditions.join(":") });
  });
  return rules;
}

/** 파일 이름과 무관하게 폼 문맥, 간격 중복과 빈 높이 예약을 검사한다. */
export function checkLayoutSpacingSources(
  sources,
  { spacing = readFoundationContract().spacing } = {},
) {
  const errors = [];
  const seen = new Set();
  const report = (file, line, rule, message) => {
    const key = `${file}:${line}:${rule}:${message}`;
    if (!seen.has(key)) {
      seen.add(key);
      errors.push({ file, line, rule, message });
    }
  };
  const globalRules = [...sources]
    .filter(([file]) => file.endsWith(".css") && !generatedStyles.test(file))
    .flatMap(([file, source]) => readRules(source, file));
  if (sources.has(formStyles)) {
    const baseGaps = globalRules
      .filter(({ selector }) => selector === "[data-form-spacing]")
      .flatMap(({ declarations }) =>
        declarations.filter(({ prop }) => gapProperty.test(prop)),
      );
    if (
      baseGaps.length !== 1 ||
      baseGaps[0].value.replaceAll(/\s/g, "") !==
        "var(--cf-form-field-gap,var(--cds-spacing-06))"
    )
      report(
        formStyles,
        baseGaps[0]?.line ?? 1,
        "form-contract",
        "공통 폼 gap은 선택한 문맥의 --cf-form-field-gap을 사용해야 합니다.",
      );
    for (const [mode, expected] of Object.entries(formGaps)) {
      const definitions = globalRules
        .filter(({ selector }) => selector === `[data-form-spacing="${mode}"]`)
        .flatMap(({ declarations }) =>
          declarations.filter(({ prop }) => prop === "--cf-form-field-gap"),
        );
      if (definitions.length !== 1 || definitions[0].value !== expected)
        report(
          formStyles,
          definitions[0]?.line ?? 1,
          "form-contract",
          `${mode} 폼의 입력 간격은 ${expected}여야 합니다.`,
        );
    }
  }
  function checkProtectedRules(rules) {
    for (const { selector, declarations } of rules) {
      for (const declaration of declarations)
        if (
          declaration.file !== formStyles &&
          ((/\[data-form-spacing\b/.test(selector) &&
            gapProperty.test(declaration.prop)) ||
            declaration.prop === "--cf-form-field-gap")
        )
          report(
            declaration.file,
            declaration.line,
            "form-override",
            "폼 문맥의 간격은 form-spacing.css에서 관리하세요.",
          );
    }
  }
  checkProtectedRules(globalRules);
  for (const [file, source] of sources) {
    if (!file.endsWith(".svelte")) continue;
    const ast = parse(source, { modern: true });
    const line = (node) => source.slice(0, node.start).split("\n").length;
    const rules = [...globalRules];
    if (ast.css) {
      const localRules = readRules(
        ast.css.content.styles,
        file,
        line(ast.css) - 1,
      );
      rules.push(...localRules);
      checkProtectedRules(localRules);
    }
    const fields = new Set();
    const animators = new Set();
    walk(ast.instance, (node) => {
      if (node.type !== "ImportDeclaration") return;
      const name = node.source.value
        .split("/")
        .at(-1)
        .replace(/\.svelte$/, "");
      for (const specifier of node.specifiers) {
        if (specifier.type === "ImportDefaultSpecifier" && fieldNames.has(name))
          fields.add(specifier.local.name);
        if (
          specifier.type === "ImportSpecifier" &&
          fieldNames.has(specifier.imported.name)
        )
          fields.add(specifier.local.name);
        if (
          specifier.type === "ImportSpecifier" &&
          specifier.imported.name === "animateHeight" &&
          /(?:^|\/)animate-height(?:\.js|\.ts)?$/.test(node.source.value)
        )
          animators.add(specifier.local.name);
      }
    });
    const items = [];
    function collect(
      node,
      parent = null,
      branches = new Map(),
      loops = new Set(),
    ) {
      if (!node || typeof node !== "object") return;
      if (elements.has(node.type)) {
        const attributes = new Map(
          (node.attributes ?? [])
            .filter((attribute) => attribute.type === "Attribute")
            .map((attribute) => [attribute.name, attribute]),
        );
        const classes = new Set(
          attributeValues(attributes.get("class"))
            .flatMap((value) => value.split(/\s+/))
            .filter(Boolean),
        );
        for (const attribute of node.attributes ?? [])
          if (attribute.type === "ClassDirective") classes.add(attribute.name);
        const item = {
          node,
          parent,
          branches,
          loops,
          attributes,
          classes,
          children: [],
          declarations: [],
        };
        parent?.children.push(item);
        items.push(item);
        parent = item;
      }
      for (const [key, child] of Object.entries(node)) {
        if (["parent", "metadata", "loc", "range", "attributes"].includes(key))
          continue;
        const branchKeys =
          {
            IfBlock: ["consequent", "alternate"],
            AwaitBlock: ["pending", "then", "catch"],
            EachBlock: ["body", "fallback"],
          }[node.type] ?? [];
        const nextBranches = branchKeys.includes(key)
          ? new Map([...branches, [node.start, key]])
          : branches;
        const nextLoops =
          node.type === "EachBlock" && key === "body"
            ? new Set([...loops, node.start])
            : loops;
        if (Array.isArray(child))
          child.forEach((value) =>
            collect(value, parent, nextBranches, nextLoops),
          );
        else if (child && typeof child === "object")
          collect(child, parent, nextBranches, nextLoops);
      }
    }
    collect(ast.fragment);
    const isField = (item) =>
      fields.has(item.node.name) ||
      (["input", "textarea", "select"].includes(item.node.name) &&
        !attributeValues(item.attributes.get("type")).some((type) =>
          ["hidden", "checkbox", "radio", "submit", "button"].includes(type),
        ));
    function multipleFields(children, parentLoops) {
      const candidates = children.filter((child) => fieldCount(child));
      if (
        candidates.some((child) =>
          [...child.loops].some((loop) => !parentLoops.has(loop)),
        )
      )
        return true;
      return candidates.some((left, index) =>
        candidates
          .slice(index + 1)
          .some((right) =>
            [...left.branches].every(
              ([branch, choice]) =>
                !right.branches.has(branch) ||
                right.branches.get(branch) === choice,
            ),
          ),
      );
    }
    function fieldCount(item) {
      if (isField(item)) return 1;
      if (item.attributes.has("data-form-spacing")) return 0;
      // 컴포넌트 내부의 부품을 외부 폼의 입력으로 중복 계산하지 않습니다.
      if (item.node.type === "Component") return 0;
      return !multipleFields(item.children, item.loops) &&
        item.children.some((child) => fieldCount(child))
        ? 1
        : 0;
    }
    for (const item of items) {
      const { node, attributes, classes } = item;
      for (const rule of rules)
        if (matches(rule.selector, item))
          item.declarations.push(
            ...rule.declarations.map((declaration) => ({
              ...declaration,
              variant: rule.condition || declaration.variant,
            })),
          );
      for (const token of classes) {
        const declaration = utility(token);
        if (!declaration) continue;
        declaration.file = file;
        declaration.line = line(node);
        item.declarations.push(declaration);
        if (
          spacingProperty.test(declaration.prop) &&
          declaration.raw &&
          !/^[[(]/.test(declaration.raw) &&
          !["0", "auto"].includes(declaration.raw) &&
          !spacing.has(declaration.raw)
        )
          report(
            file,
            line(node),
            "spacing-token",
            `${token}: Carbon 간격 토큰을 사용하세요.`,
          );
      }
      for (const value of styleAttributeValues(attributes.get("style")))
        postcss.parse(`x{${value}}`).walkDecls((declaration) =>
          item.declarations.push({
            prop: declaration.prop,
            value: declaration.value,
            file,
            line: line(node),
          }),
        );
      for (const attribute of node.attributes ?? [])
        if (attribute.type === "StyleDirective")
          for (const value of attributeValues(attribute))
            item.declarations.push({
              prop: attribute.name,
              value,
              file,
              line: line(attribute),
            });
      for (const declaration of item.declarations)
        if (
          spacingProperty.test(declaration.prop) &&
          nonzero(declaration.value) &&
          /(?<![\w-])\d+(?:px|rem|em)\b/.test(declaration.value) &&
          !isCalculatedGeometry(declaration.value)
        )
          report(
            file,
            line(node),
            "spacing-token",
            `${declaration.prop}: 직접 수치 대신 Carbon 간격 토큰을 사용하세요.`,
          );
      const mode = attributes.get("data-form-spacing");
      const modes = attributeValues(mode);
      if (
        mode &&
        (!modes.length || modes.some((value) => !formModes.has(value)))
      )
        report(
          file,
          line(mode),
          "form-context",
          "data-form-spacing은 standalone, contained, compact, fluid, inherit 중에서 선택하세요.",
        );
      if (
        !mode &&
        node.type !== "Component" &&
        multipleFields(item.children, item.loops)
      )
        report(
          file,
          line(node),
          "form-context",
          "여러 입력을 배치하는 컨테이너에 data-form-spacing으로 폼 문맥을 지정하세요.",
        );
      for (const declaration of item.declarations)
        if (
          declaration.file !== formStyles &&
          ((mode && gapProperty.test(declaration.prop)) ||
            declaration.prop === "--cf-form-field-gap")
        )
          report(
            file,
            line(node),
            "form-override",
            "선택한 폼 간격을 gap 클래스나 별도 CSS로 덮어쓰지 마세요.",
          );
      const animated = (node.attributes ?? []).some(
        (attribute) =>
          attribute.type === "UseDirective" && animators.has(attribute.name),
      );
      if (animated)
        for (const declaration of item.declarations)
          if (
            /^(?:(?:min-|max-)?(?:height|block-size)|padding(?:-block(?:-start|-end)?|-top|-bottom)?)$/.test(
              declaration.prop,
            ) &&
            nonzero(declaration.value)
          )
            report(
              file,
              line(node),
              "reserved-feedback",
              "높이가 전환되는 영역에 빈 높이·세로 패딩을 예약하지 마세요. 실제 내용 높이를 사용하세요.",
            );
    }
    function styles(item, variant) {
      const result = new Map();
      for (const { prop, value } of [
        ...item.declarations.filter((declaration) => !declaration.variant),
        ...item.declarations.filter(
          (declaration) => variant && declaration.variant === variant,
        ),
      ]) {
        if (prop === "margin")
          for (const key of result.keys())
            if (key.startsWith("margin")) result.delete(key);
        if (prop === "gap") {
          result.delete("row-gap");
          result.delete("column-gap");
        }
        result.set(prop, value);
      }
      return result;
    }
    function resolvedValue(value, item, variant, seen = new Set()) {
      const match = /^var\(\s*(--[\w-]+)(?:,\s*(.*))?\)$/.exec(value);
      if (!match || seen.has(match[1])) return value;
      for (let ancestor = item; ancestor; ancestor = ancestor.parent) {
        const next = styles(ancestor, variant).get(match[1]);
        if (next !== undefined)
          return resolvedValue(
            next,
            ancestor,
            variant,
            new Set([...seen, match[1]]),
          );
      }
      return match[2] ? resolvedValue(match[2], item, variant, seen) : value;
    }
    for (const item of items) {
      for (const child of item.children) {
        const variants = new Set(
          [
            "",
            ...item.declarations.map(({ variant }) => variant),
            ...child.declarations.map(({ variant }) => variant),
          ].filter((variant) => variant !== undefined),
        );
        for (const variant of variants) {
          const current = styles(item, variant),
            childStyles = styles(child, variant);
          const display = current.get("display");
          if (
            !/^(?:inline-)?(?:flex|grid)$/.test(display ?? "") &&
            !item.attributes.has("data-form-spacing")
          )
            continue;
          if (["fixed", "absolute"].includes(childStyles.get("position")))
            continue;
          const vertical =
            display?.endsWith("grid") ||
            item.attributes.has("data-form-spacing") ||
            current.get("flex-direction")?.startsWith("column");
          const horizontal = display?.endsWith("grid") || !vertical;
          const hasGap = (axis) => {
            const gaps = postcss.list.space(
              resolvedValue(current.get("gap") ?? "0", item, variant),
            );
            const value =
              current.get(axis) ??
              (axis === "column-gap" ? (gaps[1] ?? gaps[0]) : gaps[0]);
            return nonzero(resolvedValue(value, item, variant));
          };
          for (const [prop, value] of childStyles) {
            if (!prop.startsWith("margin")) continue;
            const margins = postcss.list.space(
              resolvedValue(value, child, variant),
            );
            const block =
              prop === "margin"
                ? [margins[0], margins[2] ?? margins[0]].some(nonzero)
                : /^(?:margin-block(?:-start|-end)?|margin-top|margin-bottom)$/.test(
                    prop,
                  ) && margins.some(nonzero);
            const inline =
              prop === "margin"
                ? [
                    margins[1] ?? margins[0],
                    margins[3] ?? margins[1] ?? margins[0],
                  ].some(nonzero)
                : /^(?:margin-inline(?:-start|-end)?|margin-left|margin-right)$/.test(
                    prop,
                  ) && margins.some(nonzero);
            if (
              (vertical && block && hasGap("row-gap")) ||
              (horizontal && inline && hasGap("column-gap"))
            )
              report(
                file,
                line(child.node),
                "double-spacing",
                "부모 gap과 같은 방향의 자식 margin이 겹칩니다. 컴포넌트 사이 간격은 한 컨테이너에서 정하세요.",
              );
          }
        }
      }
    }
  }
  return errors;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const errors = checkLayoutSpacingSources(readApplicationSources());
  if (errors.length) {
    console.error(
      errors
        .map(
          ({ file, line, rule, message }) =>
            `${file}:${line}: [${rule}] ${message}`,
        )
        .join("\n"),
    );
    process.exitCode = 1;
  } else console.log("공통 폼 간격, 중복 여백과 빈 높이 예약 검사 완료");
}
