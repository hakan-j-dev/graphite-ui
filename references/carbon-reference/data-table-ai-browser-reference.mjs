import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// 실제 React와 전체 고정 SCSS를 함께 렌더링하는 비교용 예시다. 앱에서 import하지 않는다.
const require = createRequire(resolve(process.argv[2], "package.json"));
const { version } = require("@carbon/react/package.json");
if (version !== "1.118.0")
  throw new Error("고정 @carbon/react 1.118.0 원본이 필요합니다.");
const root = fileURLToPath(new URL("../../", import.meta.url));
const output = resolve(root, "output/playwright/data-table-ai-react");
await mkdir(output, { recursive: true });
const build = createHash("sha256")
  .update(await readFile(fileURLToPath(import.meta.url)))
  .digest("hex")
  .slice(0, 12);
const sass = require("sass"),
  esbuild = require("esbuild");
for (const theme of ["white", "g100"]) {
  const css = sass.compileString(
    `@use '@carbon/styles/scss/themes'; @use '@carbon/styles/scss/theme' with ($theme: themes.$${theme}); @use '@carbon/styles'; :root { @include theme.theme(); } body { padding:16px; font-family:var(--font-family-sans); }`,
    {
      loadPaths: [resolve(root, "references/carbon-reference/node_modules")],
      silenceDeprecations: [
        "mixed-decls",
        "global-builtin",
        "color-functions",
        "if-function",
        "import",
      ],
      logger: { warn() {}, debug() {} },
    },
  ).css;
  await writeFile(
    resolve(output, `${theme}-${build}.css`),
    css.replaceAll(
      "~@ibm/plex/",
      "/references/carbon-reference/node_modules/@ibm/plex/",
    ),
  );
}
const code = `
import React from 'react';
import { createRoot } from 'react-dom/client';
import { TableContainer, Table, TableHead, TableBody, TableHeader, TableRow, TableCell, TableDecoratorRow, TableSlugRow, TableExpandRow, TableExpandedRow, TableSelectRow, AILabel, AILabelContent, AILabelActions } from '@carbon/react';
const h = React.createElement;
let state = { mode:'row', rowKind:'expand', parentLast:false, size:'md', selection:'checkbox', selected:false, expanded:false, generic:false, slugText:false, slugMixed:false, slug:false, title:true, zebra:false, theme:'white', dir:'ltr', sort:'NONE', actions:0, expandCalls:0 };
const source = createRoot(document.getElementById('app'));
const update = (next) => { state = {...state,...next}; document.documentElement.dir = state.dir; const link=document.getElementById('theme'), href='./'+state.theme+'-${build}.css'; if(link.getAttribute('href')!==href) link.setAttribute('href',href); source.render(h(App)); };
window.setTableAIProps = update;
window.getTableAIState = () => state;
function label(name='AI',inline=false) { return h(AILabel,{size:inline?'md':'lg',kind:inline?'inline':'default',aiText:name,slugLabel:'생성 근거',autoAlign:true,align:'bottom-start'},h(AILabelContent,null,h('p',null,'AI가 표시한 값의 근거'),h(AILabelActions,null,h('button',{type:'button',onClick:()=>update({actions:state.actions+1})},'근거 행동')))); }
const candidate = () => state.slugMixed ? h(React.Fragment,null,'앞',h('span',null,'중간'),'뒤') : state.slugText ? '길이가 긴 장식 텍스트를 행의 너비에 반영하지 않는다' : state.generic ? h('span',null,'일반 장식') : label();
const decorator = (empty=false) => state.slug ? h(TableSlugRow,{slug:empty?undefined:candidate()}) : h(TableDecoratorRow,{decorator:empty?undefined:candidate()});
function cells() { const result=[]; if(state.selection!=='none') result.push(h(TableSelectRow,{key:'select',checked:state.selected,radio:state.selection==='radio',name:'table-ai-radio','aria-label':'AI 행 선택',onSelect:()=>update({selected:!state.selected})})); result.push(h(TableCell,{key:'first',hasAILabelHeader:state.mode==='column'},h('span',null,'첫 값')),h(TableCell,{key:'second'},state.mode==='cell'?label('AI',true):null,h('span',null,'둘째 값'))); return result; }
function normalRow() { return h(TableRow,{'data-testid':'table-ai-normal'},state.mode==='row'?decorator(true):null,state.rowKind==='expand'?h(TableCell):null,state.selection!=='none'?h(TableCell):null,h(TableCell,{hasAILabelHeader:state.mode==='column'},'일반 값'),h(TableCell,null,'다른 값')); }
function App() { return h('main',{'data-testid':'table-ai-frame',style:state.width?{width:state.width}:undefined},h(TableContainer,{aiEnabled:state.mode==='table',decorator:state.mode==='table'?candidate():undefined,title:state.title?'AI 표':'',description:state.title?'표의 생성 범위를 확인한다':''},h(Table,{size:state.size,useZebraStyles:state.zebra,isSortable:true},h(TableHead,null,h(TableRow,null,state.mode==='row'?h('th',{scope:'col'}):null,state.rowKind==='expand'?h('th',{scope:'col',id:'table-ai-expand'},'펼침'):null,state.selection!=='none'?h('th',{scope:'col'},'선택'):null,h(TableHeader,{id:'table-ai-first',isSortable:true,isSortHeader:state.sort!=='NONE',sortDirection:state.sort,decorator:state.mode==='column'&&!state.slug?candidate():undefined,slug:state.mode==='column'&&state.slug?candidate():undefined,onClick:()=>update({sort:state.sort==='NONE'?'ASC':state.sort==='ASC'?'DESC':'NONE'})},'첫 열'),h(TableHeader,{id:'table-ai-second'},'둘째 열'))),h(TableBody,null,state.parentLast?normalRow():null,h(state.rowKind==='regular'?TableRow:TableExpandRow,{'data-testid':'table-ai-parent','aria-label':'행 펼침','aria-controls':'table-ai-expanded',expandHeader:'table-ai-expand',isExpanded:state.expanded,isSelected:state.selected,onExpand:()=>update({expanded:!state.expanded,expandCalls:state.expandCalls+1})},state.mode==='row'?decorator():null,...cells()),state.rowKind==='expand'?h(TableExpandedRow,{id:'table-ai-expanded',colSpan:3+Number(state.selection!=='none')+Number(state.mode==='row')},h('p',null,'펼친 상세 내용'),h('button',{type:'button',style:{border:'1px solid',padding:'8px 12px',font:'inherit',lineHeight:'inherit'}},'상세 행동')):null,state.parentLast?null:normalRow())))); }
update({});
`;
await esbuild.build({
  stdin: {
    contents: code,
    resolveDir: resolve(process.argv[2]),
    sourcefile: "data-table-ai-reference.js",
  },
  bundle: true,
  format: "iife",
  outfile: resolve(output, `reference-${build}.js`),
  define: { "process.env.NODE_ENV": '"production"' },
});
await writeFile(
  resolve(output, "index.html"),
  `<!doctype html><html lang="ko"><meta charset="utf-8"><link id="theme" rel="stylesheet" href="./white-${build}.css"><div id="app"></div><script src="./reference-${build}.js"></script></html>`,
);
console.log(output);
