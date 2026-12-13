// 패키지 공개 선언의 부품별 속성·메서드 이름을 검사한다. 외부 구현의 API는 사용하지 않는다.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const entry = dist + "index.d.ts";
const program = ts.createProgram([entry], {
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ESNext,
  allowArbitraryExtensions: true,
  skipLibCheck: true,
  strict: true,
});
const checker = program.getTypeChecker();
const file = program.getSourceFile(entry);
if (!file) throw new Error("먼저 npm run build를 실행하세요.");
const types = (type) => (type.isUnion() ? type.types : [type]);
const names = (type) =>
  [
    ...new Set(
      types(type).flatMap((t) =>
        t
          .getProperties()
          .filter((p) =>
            p.declarations?.some((d) =>
              d.getSourceFile().fileName.startsWith(dist),
            ),
          )
          .map((p) => p.name),
      ),
    ),
  ].sort();
const contracts = {};
for (const symbol of checker.getExportsOfModule(
  checker.getSymbolAtLocation(file),
)) {
  const target =
    symbol.flags & ts.SymbolFlags.Alias
      ? checker.getAliasedSymbol(symbol)
      : symbol;
  if (
    !target.declarations?.some((d) =>
      d.getSourceFile().fileName.endsWith(".svelte.d.ts"),
    )
  )
    continue;
  const call = checker
    .getTypeOfSymbolAtLocation(symbol, file)
    .getCallSignatures()[0];
  const props = call?.getParameters()[1];
  if (!props) throw new Error(symbol.name + " 공개 선언을 읽을 수 없습니다.");
  const attributes = checker.getTypeOfSymbolAtLocation(props, file);
  contracts[symbol.name] = [
    ...names(attributes),
    ...names(call.getReturnType()).map((name) => name + "()"),
  ].join(" ");
}
const path = new URL("./fixtures/public-contracts.json", import.meta.url);
if (process.argv.includes("--write"))
  writeFileSync(
    path,
    JSON.stringify(contracts, Object.keys(contracts).sort(), 2) + "\n",
  );
const expected = JSON.parse(readFileSync(path, "utf8"));
const changes = [];
for (const key of new Set([
  ...Object.keys(expected),
  ...Object.keys(contracts),
])) {
  if (expected[key] !== contracts[key])
    changes.push(key + "\n- " + expected[key] + "\n+ " + contracts[key]);
}
if (changes.length) throw new Error("공개 계약 변경\n" + changes.join("\n"));
console.log("공개 부품 계약", Object.keys(contracts).length + "종");
