import { cp, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";

const root = fileURLToPath(new URL("../", import.meta.url));
const entry = resolve(root, "src/styles/entry.css");
const compiler = await compile(await readFile(entry, "utf8"), {
  base: dirname(entry),
  onDependency() {},
});
const scanner = new Scanner({ sources: compiler.sources });
await writeFile(
  resolve(root, "dist/styles.css"),
  compiler.build(scanner.scan()),
);
// Tailwind를 쓰는 소비자도 같은 토큰과 유틸리티 정의를 참조한다.
await cp(resolve(root, "src/styles"), resolve(root, "dist/styles"), {
  recursive: true,
});
await cp(resolve(root, "src/pictograms"), resolve(root, "dist/pictograms"), {
  recursive: true,
});
console.log("Carbon 컴포넌트 CSS와 토큰 내보내기 완료");
