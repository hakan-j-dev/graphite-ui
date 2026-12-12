// 독립 앱에서 실행한다. Vite가 이전 dist를 계속 들고 있지 않도록 빌드 후 서버를 새로 띄운다.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";

async function run(command, args) {
  const task = spawn(command, args, { stdio: "inherit" });
  const [code, signal] = await once(task, "exit");
  if (code !== 0)
    throw new Error(`${command} ${args.join(" ")} 실패 (${signal ?? code})`);
}
const output = resolve("output/playwright/carbon-table");
const packages = {
  "@carbon/react": "1.118.0",
  react: "19.2.0",
  "react-dom": "19.2.0",
  esbuild: "0.25.12",
  sass: "1.109.0",
};
await mkdir(output, { recursive: true });
for (const [name, version] of Object.entries(packages)) {
  const path = resolve(output, "node_modules", name, "package.json");
  const contents = await readFile(path, "utf8").catch((error) => {
    if (error.code === "ENOENT") return "{}";
    throw error;
  });
  if (JSON.parse(contents).version === version) continue;
  await run("npm", [
    "install",
    "--prefix",
    output,
    "--no-save",
    "--ignore-scripts",
    "--no-fund",
    "--no-audit",
    ...Object.entries(packages).map(([pkg, v]) => pkg + "@" + v),
  ]);
  break;
}
const check = (file, ...args) =>
  run(process.execPath, ["scripts/" + file + ".mjs", ...args]);
await check("component-reference/carbon-table/prepare");
const { server } = await import("../component-preview.mjs");
try {
  const headerOnly = process.argv.includes("--header");
  if (!headerOnly) {
    await check("component-reference/foundations/check");
    await check("component-reference/carbon-core/compare");
    await check("component-reference/carbon-table/compare");
    await check("component-reference/carbon-table/report");
    await check(
      "check-component-browser",
      "table-actions",
      "composition",
      "search",
      "modal",
      "menu",
      "date-picker",
      "notification",
      "text-input",
      "text-area",
      "time-picker",
      "breadcrumb",
      "structured-list",
      "pagination",
      "progress-indicator",
      "portal",
      "button",
    );
    console.log("Carbon 41종 검증 완료", resolve(output, "core.html"));
  }
  for (const stage of ["capture", "diff", "compare"])
    await check("component-reference/carbon-header/" + stage);
  await check(
    "check-component-browser",
    "header-combined",
    "header-action",
    "header-actions",
    "header-content",
    "header-search",
    "ui-shell-nav",
  );
  console.log(
    "헤더 검증 완료",
    resolve("output/playwright/carbon-header/index.html"),
  );
} finally {
  await server.close();
}
