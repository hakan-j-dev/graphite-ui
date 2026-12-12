import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// 고정 Core SCSS의 원래 포함 순서로 공식 크기와 paint를 측정하는 독립 참고 환경이다.
const runtime = process.argv[2];
if (!runtime) throw new Error("고정 React 참고 환경 경로를 전달해 주세요.");
const require = createRequire(resolve(runtime, "package.json"));
const pkg = JSON.parse(
  await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
);
if (
  pkg.version !== "1.118.0" ||
  pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
)
  throw new Error("Pagination 원본 버전이 다릅니다.");
const sass = require("sass"),
  esbuild = require("esbuild");
const root = fileURLToPath(new URL("../../", import.meta.url));
const output = new URL(
  "../../output/playwright/pagination-reference/",
  import.meta.url,
);
await mkdir(output, { recursive: true });
const warnings = new Set();
const css = sass.compileString(
  `
@use '@carbon/styles/scss/themes';
@use '@carbon/styles/scss/theme' with($theme:themes.$white);
@use '@carbon/styles';
:root { @include theme.theme(); }
:root[data-theme='g100'] { @include theme.theme(themes.$g100); }
body { margin:0; padding:16px; background:var(--cds-background); color:var(--cds-text-primary); }
#root { font-family:var(--font-family-sans); }
`,
  {
    loadPaths: [resolve(root, "references/carbon-reference/node_modules")],
    logger: { warn: (message) => warnings.add(message) },
  },
).css;
const code = `
import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import Pagination from '@carbon/react/es/components/Pagination/Pagination.js';
import PaginationNav from '@carbon/react/es/components/PaginationNav/PaginationNav.js';
const item=JSON.parse(new URLSearchParams(location.search).get('case')??'{}');
document.documentElement.dataset.theme=new URLSearchParams(location.search).get('theme')??'white';
document.documentElement.dir=new URLSearchParams(location.search).get('dir')??'ltr';
function App(){
 const[page,setPage]=useState(item.page??(item.kind==='nav'?1:2));
 const[pageSize,setSize]=useState(item.pageSize??10);
 useEffect(()=>{window.paginationReferenceReady=true;window.paginationReferenceState={page,pageSize};},[page,pageSize]);
 return item.kind==='nav'
  ? React.createElement(PaginationNav,{size:item.size??'lg',totalItems:item.total??20,itemsShown:item.shown??5,page:page-1,loop:item.loop??false,onChange:value=>setPage(value+1),'data-testid':'pagination-instance'})
  : React.createElement(Pagination,{size:item.size??'md',totalItems:item.totalItems??102,page,pageSize,pageSizes:item.pageSizes??[10,15,20],disabled:item.disabled??false,itemText:(min,max)=>min.toLocaleString()+'–'+max.toLocaleString()+' item'+(max===1?'':'s'),itemRangeText:(min,max,total)=>total<=0?'0 items':min.toLocaleString()+'–'+max.toLocaleString()+' of '+total.toLocaleString()+' item'+(max===1?'':'s'),onChange:value=>{setPage(value.page);setSize(value.pageSize);},'data-testid':'pagination-instance'});
}
document.fonts.load('14px "Pretendard Variable"').then(()=>createRoot(document.getElementById('root')).render(React.createElement(App)));
`;
await esbuild.build({
  stdin: {
    contents: code,
    resolveDir: resolve(runtime),
    sourcefile: "pagination-reference.js",
  },
  bundle: true,
  format: "iife",
  outfile: fileURLToPath(new URL("reference.js", output)),
  define: { "process.env.NODE_ENV": '"production"' },
});
await writeFile(
  new URL("reference.css", output),
  css.replaceAll(
    "~@ibm/plex/",
    "/references/carbon-reference/node_modules/@ibm/plex/",
  ),
);
const hash = createHash("sha256")
  .update(code)
  .update(css)
  .digest("hex")
  .slice(0, 12);
await writeFile(
  new URL("index.html", output),
  '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="reference.css?' +
    hash +
    '"><div id="root"></div><script src="reference.js?' +
    hash +
    '"></script></html>',
);
await writeFile(
  new URL("source.json", output),
  JSON.stringify(
    {
      version: pkg.version,
      gitHead: pkg.gitHead,
      sass: sass.info,
      warnings: [...warnings],
    },
    null,
    2,
  ) + "\n",
);
console.log(fileURLToPath(output));
