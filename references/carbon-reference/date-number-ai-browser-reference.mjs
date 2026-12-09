import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createReactDatePickerAIProbe } from "./date-picker-ai-reference.mjs";
import { createReactNumberInputAIProbe } from "./number-input-ai-reference.mjs";

const runtimeRoot = process.argv[2];
if (!runtimeRoot) throw new Error("고정 React 참고 환경 경로가 필요합니다.");
const require = createRequire(resolve(runtimeRoot, "package.json"));
const pkg = JSON.parse(
  await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
);
if (
  pkg.version !== "1.118.0" ||
  pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
)
  throw new Error("고정 React 원본이 필요합니다.");
const sass = require("sass"),
  esbuild = require("esbuild");
const assets = new URL(
  "../../output/playwright/date-number-ai-react/",
  import.meta.url,
);
await mkdir(assets, { recursive: true });
const css = sass.compileString(
  `
  @use "@carbon/styles/scss/themes";
  @use "@carbon/styles/scss/theme" with ($theme: themes.$white);
  @use "@carbon/styles/scss/type";
  @use "@carbon/styles";
  :root { @include theme.theme(); }
  :root[data-theme="g100"] { @include theme.theme(themes.$g100); }
  body { @include type.type-style('body-01'); margin: 0; padding: 32px; font-family: var(--font-family-sans); }
  #root { width: 280px; }
`,
  { loadPaths: [fileURLToPath(new URL("./node_modules", import.meta.url))] },
).css;
const entry = `import React from "react";
  import {flushSync} from "react-dom";
  import {createRoot} from "react-dom/client";
  import DatePicker from "@carbon/react/es/components/DatePicker/DatePicker.js";
  import FluidDatePicker from "@carbon/react/es/components/FluidDatePicker/FluidDatePicker.js";
  import DatePickerInput from "@carbon/react/es/components/DatePickerInput/DatePickerInput.js";
  import {NumberInput} from "@carbon/react/es/components/NumberInput/NumberInput.js";
  import FluidNumberInput from "@carbon/react/es/components/FluidNumberInput/FluidNumberInput.js";
  import {Layout} from "@carbon/react/es/components/Layout/index.js";
  import {AILabel,AILabelContent} from "@carbon/react/es/components/AILabel/index.js";
  const DateProbe=(${createReactDatePickerAIProbe.toString()})(React,{DatePicker,FluidDatePicker,DatePickerInput,AILabel,AILabelContent});
  const NumberProbe=(${createReactNumberInputAIProbe.toString()})(React,{NumberInput,FluidNumberInput,Layout,AILabel,AILabelContent});
  const root=createRoot(document.getElementById("root"));
  window.renderDateNumberAI=(state)=>flushSync(()=>root.render(React.createElement(state.component==="number"?NumberProbe:DateProbe,state)));
  window.renderDateNumberAI({component:"date"});`;
await esbuild.build({
  stdin: {
    contents: entry,
    resolveDir: resolve(runtimeRoot),
    sourcefile: "date-number-ai-reference.js",
  },
  bundle: true,
  format: "iife",
  outfile: fileURLToPath(new URL("reference.js", assets)),
  define: { "process.env.NODE_ENV": '"production"' },
});
await writeFile(new URL("reference.css", assets), css);
const hash = createHash("sha256")
  .update(css)
  .update(await readFile(new URL("reference.js", assets)))
  .digest("hex")
  .slice(0, 12);
await writeFile(new URL(`reference-${hash}.css`, assets), css);
await writeFile(
  new URL(`reference-${hash}.js`, assets),
  await readFile(new URL("reference.js", assets)),
);
await writeFile(
  new URL("index.html", assets),
  `<!doctype html><html lang="ko"><meta charset="utf-8"><link rel="icon" href="data:,"><link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="reference-${hash}.css"><div id="root"></div><script src="reference-${hash}.js"></script></html>`,
);
