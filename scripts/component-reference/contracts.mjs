// 빌드한 선언 파일의 공개 이름을 고정 Svelte 원본과 비교한다.
// 값의 의미, 이벤트 순서, 동적으로 만든 이벤트 이름은 별도의 조작 검사에서 확인한다.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "svelte/compiler";
import ts from "typescript";

const root = new URL("../../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const rows = JSON.parse(read("docs/component-parity.json")).components.filter(
  (row) => row.workScope !== "excluded",
);
const output = (row) =>
  fileURLToPath(
    new URL(row.target.replace(/^src\/lib\//, "dist/") + ".d.ts", root),
  );
const program = ts.createProgram(rows.map(output), {
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ESNext,
  allowArbitraryExtensions: true,
  skipLibCheck: true,
  strict: true,
});
const checker = program.getTypeChecker();
const aliases = {
  "blur:stepper": "onstepperblur",
  "click:stepper": "onstepperclick",
  "click:button--previous": "onpreviousclick",
  "click:button--next": "onnextclick",
  "close:tag": "oncloseTag",
  "overflow:change": "onoverflowChange",
  "click:overflow": "onclickOverflow",
};
function visit(node, fn) {
  if (!node || typeof node !== "object") return;
  if (node.type) fn(node);
  for (const [key, value] of Object.entries(node))
    if (key !== "loc" && key !== "metadata") visit(value, fn);
}
function sourceContract(source) {
  const ast = parse(source, { modern: true });
  const props = new Set(),
    slots = new Set(),
    events = new Set(),
    methods = new Set();
  for (const item of ast.instance?.content.body ?? []) {
    if (item.type !== "ExportNamedDeclaration") continue;
    const decl = item.declaration;
    if (decl?.type === "VariableDeclaration")
      for (const entry of decl.declarations)
        (decl.kind === "let" ? props : methods).add(entry.id.name);
    if (decl?.type === "FunctionDeclaration") methods.add(decl.id.name);
    for (const spec of item.specifiers) props.add(spec.exported.name);
  }
  function addEvent(expr) {
    if (expr?.type === "Literal") events.add(expr.value);
    if (expr?.type === "ConditionalExpression") {
      addEvent(expr.consequent);
      addEvent(expr.alternate);
    }
  }
  visit(ast.instance?.content, (node) => {
    if (node.type === "CallExpression" && node.callee.name === "dispatch")
      addEvent(node.arguments[0]);
  });
  visit(ast.fragment, (node) => {
    if (node.type === "OnDirective" && !node.expression) events.add(node.name);
    if (node.type === "SlotElement")
      slots.add(
        node.attributes.find((x) => x.name === "name")?.value?.[0]?.data ??
          "children",
      );
  });
  return { props, slots, events, methods };
}
const counts = { props: 0, slots: 0, methods: 0, events: 0 };
const missing = [];
for (const row of rows) {
  const file = program.getSourceFile(output(row));
  if (!file) throw new Error("먼저 npm run build를 실행하세요. " + row.name);
  const moduleSymbol = checker.getSymbolAtLocation(file);
  const exp = checker
    .getExportsOfModule(moduleSymbol)
    .find((s) => s.name === "default");
  const type = checker.getTypeOfSymbolAtLocation(exp, file);
  const call = type.getCallSignatures()[0];
  const param = call?.getParameters()[1];
  if (!param)
    throw new Error(row.name + "의 Svelte 5 공개 선언을 읽을 수 없습니다.");
  const props = checker.getTypeOfSymbolAtLocation(param, file);
  const methods = call.getReturnType();
  const source = sourceContract(
    read("references/carbon-reference/node_modules/" + row.source),
  );
  for (const [key, names] of Object.entries(source)) {
    counts[key] += names.size;
    for (const name of names) {
      const target = key === "methods" ? methods : props;
      const candidates =
        key === "events"
          ? [aliases[name] ?? "on" + name.toLowerCase().replace(/[:-]/g, "")]
          : key === "slots"
            ? [name, name + "Children"]
            : [name];
      if (!candidates.some((n) => target.getProperty(n)))
        missing.push([row.name, key, name].join("."));
    }
  }
}
console.log(rows.length + "종", counts);
if (missing.length) throw new Error("공개 이름 누락\n" + missing.join("\n"));
