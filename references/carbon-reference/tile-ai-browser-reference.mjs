import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createTileAIReferenceElement,
  tileAIReferenceCases,
} from "./tile-ai-reference.mjs";

// 고정 React와 고정 SCSS를 앱 CSS 없이 실행하는 실제 브라우저 기준이다.
const runtime = process.argv[2];
if (!runtime)
  throw new Error("고정 React 독립 참고 환경의 경로를 전달해 주세요.");
const require = createRequire(resolve(runtime, "package.json"));
const pkg = JSON.parse(
  await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
);
if (
  pkg.version !== "1.118.0" ||
  pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
)
  throw new Error("고정 Tile AI 브라우저 원본이 다릅니다.");
const sass = require("sass"),
  esbuild = require("esbuild");
const root = fileURLToPath(new URL("../../", import.meta.url));
const output = new URL(
  "../../output/playwright/tile-ai-reference/",
  import.meta.url,
);
await mkdir(output, { recursive: true });
const defaults = {
  "enable-css-custom-properties": true,
  "enable-css-grid": true,
  "enable-v11-release": true,
  "enable-v12-release": false,
  "enable-experimental-tile-contrast": false,
  "enable-tile-contrast": false,
  "enable-v12-tile-radio-icons": false,
  "enable-v12-structured-list-visible-icons": false,
  "enable-dialog-element": false,
  "enable-v12-toggle-reduced-label-spacing": false,
  "enable-presence": false,
};
const warnings = new Set();
const cacheKey = createHash("sha256")
  .update(await readFile(fileURLToPath(import.meta.url)))
  .update(createTileAIReferenceElement.toString())
  .update(JSON.stringify(tileAIReferenceCases))
  .digest("hex")
  .slice(0, 12);
for (let mask = 0; mask < 8; mask++) {
  const flags = {
    ...defaults,
    "enable-tile-contrast": !!(mask & 1),
    "enable-experimental-tile-contrast": !!(mask & 2),
    "enable-v12-tile-radio-icons": !!(mask & 4),
  };
  const config = Object.entries(flags)
    .map(([name, value]) => `'${name}':${value}`)
    .join(",");
  const css = sass.compileString(
    `
@use '@carbon/styles/scss/feature-flags' with($feature-flags:(${config}));
@use '@carbon/styles/scss/themes';
@use '@carbon/styles/scss/theme';
@use '@carbon/styles/scss/type';
@use '@carbon/styles/scss/spacing';
@use '@carbon/styles';
:root[data-theme='white'] { @include theme.theme(themes.$white); }
:root[data-theme='g100'] { @include theme.theme(themes.$g100); }
body { @include type.type-style('body-01'); padding:spacing.$spacing-05; background:var(--cds-background); color:var(--cds-text-primary); }
#app { font-family:var(--font-family-sans); }
[data-tile-native-action] { margin:0; padding:0; border:0; background:transparent; color:inherit; font:inherit; }
`,
    {
      loadPaths: [resolve(root, "references/carbon-reference/node_modules")],
      logger: { warn: (message) => warnings.add(message) },
    },
  ).css;
  await writeFile(
    new URL(`style-${mask}.css`, output),
    css.replaceAll(
      "~@ibm/plex/",
      "/references/carbon-reference/node_modules/@ibm/plex/",
    ),
  );
}
const code = `
import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Tile,ClickableTile,SelectableTile,RadioTile,ExpandableTile,AILabel,AILabelContent,AILabelActions,FeatureFlags} from '@carbon/react';
const api={Tile,ClickableTile,SelectableTile,RadioTile,ExpandableTile,AILabel,AILabelContent,AILabelActions,FeatureFlags};
const factory=${createTileAIReferenceElement.toString()};
const cases=${JSON.stringify(tileAIReferenceCases)};
const params=new URLSearchParams(location.search);
const item=cases.find(item=>item.name===params.get('case'))??cases[0];
window.sourceCase=item;
document.documentElement.dataset.theme=params.get('theme')??'white';
document.documentElement.dir=params.get('dir')??'ltr';
const styles=item.styleFlags??{};
const mask=(styles['enable-tile-contrast']?1:0)|(styles['enable-experimental-tile-contrast']?2:0)|(styles['enable-v12-tile-radio-icons']?4:0);
const stylesLink=document.getElementById('source-styles');
const sheetReady=new Promise(resolve=>{stylesLink.addEventListener('load',resolve,{once:true});stylesLink.href='./style-'+mask+'.css?'+${JSON.stringify(cacheKey)};});
window.sourceEvents=[];
function App(){
 const[selected,setSelected]=useState(!!item.selected),[checked,setChecked]=useState(!!item.selected),[expanded,setExpanded]=useState(!!item.expanded),[reverted,setReverted]=useState(false);
 const record=event=>window.sourceEvents.push(event);
 useEffect(()=>{window.sourceState={selected,checked,expanded,reverted};},[selected,checked,expanded,reverted]);
 const handlers={click:event=>{event.preventDefault();record('tile-click');},select:(_event,next)=>{setSelected(next);record(next?'select':'deselect');},radio:()=>{setChecked(true);record('radio-change');},expand:()=>{setExpanded(value=>!value);record('expand-click');},generic:()=>record('generic'),explanationAction:()=>record('explanation-action'),inside:()=>record('inside-action'),revert:()=>{setReverted(true);record('revert');}};
 return React.createElement('div',{'data-testid':'tile-ai-frame'},factory(React,api,item,{selected,checked,expanded,reverted},handlers));
}
sheetReady.then(()=>document.fonts.load('14px "Pretendard Variable"')).then(()=>createRoot(document.getElementById('app')).render(React.createElement(App)));
`;
await esbuild.build({
  stdin: {
    contents: code,
    resolveDir: resolve(runtime),
    sourcefile: "tile-ai-reference.js",
  },
  bundle: true,
  format: "iife",
  outfile: fileURLToPath(new URL("reference.js", output)),
  define: { "process.env.NODE_ENV": '"production"' },
});
await writeFile(
  new URL("index.html", output),
  `<!doctype html><html lang="ko" data-theme="white"><meta charset="utf-8"><link rel="icon" href="data:,"><meta name="viewport" content="width=device-width,initial-scale=1"><link id="source-styles" rel="stylesheet"><div id="app"></div><script src="./reference.js?${cacheKey}"></script></html>`,
);
await writeFile(
  new URL("source.json", output),
  JSON.stringify(
    {
      version: pkg.version,
      gitHead: pkg.gitHead,
      styleVersion: "1.118.0",
      sass: sass.info,
      warnings: [...warnings],
      cases: tileAIReferenceCases.length,
    },
    null,
    2,
  ) + "\n",
);
console.log(fileURLToPath(output));
