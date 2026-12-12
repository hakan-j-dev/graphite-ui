import { createRequire } from "node:module";
import { readFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// 비교용 React와 번들러는 별도 폴더에 설치한다. 패키지의 의존성을 변경하지 않는다.
const directory = fileURLToPath(new URL(".", import.meta.url));
const output = resolve(directory, "../../../output/playwright/carbon-table");
const modules = resolve(process.argv[2] || output, "node_modules");
const load = createRequire(resolve(modules, "../package.json"));
const reference = resolve(
  directory,
  "../../../references/carbon-reference/node_modules",
);
for (const path of [
  resolve(modules, "@carbon/react"),
  resolve(reference, "@carbon/styles"),
]) {
  if (load(resolve(path, "package.json")).version !== "1.118.0")
    throw new Error(`비교 버전 확인 필요: ${path}`);
}
await mkdir(output, { recursive: true });
const css = await readFile(
  resolve(reference, "@carbon/styles/css/styles.css"),
  "utf8",
);
await load("esbuild").build({
  entryPoints: {
    react: resolve(directory, "react.jsx"),
    core: resolve(directory, "../carbon-core/react.jsx"),
    header: resolve(directory, "../carbon-header/react.jsx"),
  },
  nodePaths: [modules],
  bundle: true,
  define: { "process.env.NODE_ENV": '"production"' },
  banner: {
    js: `const style = document.createElement("style"); style.textContent=${JSON.stringify(css.replaceAll("https://1.www.s81c.com/common/carbon/plex/fonts/", "/references/carbon-reference/node_modules/@ibm/plex/"))}; document.head.append(style);`,
  },
  outdir: output,
});
