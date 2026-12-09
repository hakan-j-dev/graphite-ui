import { mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = dirname(
  fileURLToPath(import.meta.resolve("carbon-icons-svelte/lib/Add.svelte")),
);
const output = fileURLToPath(new URL("../dist/icons/", import.meta.url));
await mkdir(output, { recursive: true });
// 아이콘 원본은 의존 패키지에 두고 소비자는 이 패키지의 공개 경로로 연결한다.
for (const file of await readdir(source)) {
  if (!file.endsWith(".svelte")) continue;
  const name = file.slice(0, -7);
  const code = `export { default } from "carbon-icons-svelte/lib/${file}";\n`;
  await writeFile(join(output, `${name}.js`), code);
  await writeFile(join(output, `${name}.d.ts`), code);
}
