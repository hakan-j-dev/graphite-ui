import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// 사용처가 없어도 원본 공개 컴포넌트가 전체 이식 목록에서 빠지지 않게 확인한다.
const root = new URL("../", import.meta.url);
const readJson = (path) =>
  JSON.parse(readFileSync(new URL(path, root), "utf8"));
const catalog = readJson("docs/component-parity.json");
const sourceRoot =
  "references/carbon-reference/node_modules/carbon-components-svelte/";
const installed = readJson(`${sourceRoot}package.json`);
if (installed.version !== catalog.baseline.svelte)
  throw new Error("전체 이식 목록의 Svelte 기준 버전이 다릅니다.");
const index = readFileSync(new URL(`${sourceRoot}src/index.js`, root), "utf8");
const exported = new Map(
  [
    ...index.matchAll(
      /export \{ default as (\w+) \} from "\.\/([^"]+\.svelte)"/g,
    ),
  ].map(([, name, path]) => [name, `carbon-components-svelte/src/${path}`]),
);
const entries = new Map(catalog.components.map((row) => [row.name, row]));
if (entries.size !== catalog.components.length)
  throw new Error("전체 이식 목록에 중복 이름이 있습니다.");
for (const [name, source] of exported) {
  const row = entries.get(name);
  if (!row || row.source !== source)
    throw new Error(`전체 이식 목록의 공개 원본이 없거나 다릅니다: ${name}`);
  if (!Object.hasOwn(catalog.statuses, row.status))
    throw new Error(`알 수 없는 이식 상태: ${name}`);
  if (
    ["implemented", "verified"].includes(row.status) &&
    (!row.target || !row.evidence?.length)
  )
    throw new Error(`구현·검증 근거가 누락됐습니다: ${name}`);
  for (const path of [row.target, ...(row.evidence ?? [])].filter(Boolean)) {
    if (!existsSync(fileURLToPath(new URL(path, root))))
      throw new Error(`구현 또는 근거 파일이 없습니다: ${name}: ${path}`);
  }
}
for (const name of entries.keys())
  if (!exported.has(name))
    throw new Error(`고정 공개 export에 없는 목록 항목: ${name}`);
console.log(
  `공개 Svelte 컴포넌트 ${exported.size}개의 목록·상태·근거 경로를 확인했습니다. 기능 완료는 각 문서의 검증 근거로 판단합니다.`,
);
