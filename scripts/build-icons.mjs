import { mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = dirname(
  fileURLToPath(import.meta.resolve("carbon-icons-svelte/lib/Add.svelte")),
);
const output = fileURLToPath(new URL("../dist/icons/", import.meta.url));
await mkdir(output, { recursive: true });
// 패키지 안에 이식한 도형은 내부 컴포넌트와 공개 경로에서 함께 사용한다.
const local = new Set(await readdir(output));
const reexport = (path) => `export { default } from "${path}";\n`;
for (const file of await readdir(source)) {
  if (!file.endsWith(".svelte")) continue;
  const name = file.slice(0, -7);
  const original = `carbon-icons-svelte/lib/${file}`;
  const runtime = local.has(file) ? `./${file}` : original;
  await writeFile(join(output, `${name}.js`), reexport(runtime));
  // 공개 타입은 이식한 아이콘도 원래 CarbonIconProps와 바인딩 계약을 유지한다.
  await writeFile(join(output, `${name}.d.ts`), reexport(original));
}
