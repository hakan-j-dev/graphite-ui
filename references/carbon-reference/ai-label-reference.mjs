import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// 원본의 생성 ID와 장식은 제외하고 네이티브 이름·상태·본문 계약을 저장한다.
export function aiLabelSemantic(html) {
  const attribute = (tag, name) =>
    tag?.match(new RegExp(`\\s${name}(?:="([^"]*)")?(?=\\s|/?>)`));
  const attrs = (tag) =>
    Object.fromEntries(
      [
        "id",
        "title",
        "tabindex",
        "role",
        "disabled",
        "type",
        "name",
        "value",
        "href",
        "aria-label",
        "aria-expanded",
        "aria-controls",
        "aria-describedby",
        "aria-labelledby",
        "aria-pressed",
        "data-native",
      ].flatMap((name) => {
        const value = attribute(tag, name);
        if (!value) return [];
        let text = value[1] ?? "";
        if (["aria-controls", "aria-describedby"].includes(name))
          text = "$CONTENT";
        if (name === "aria-labelledby") text = "$TOOLTIP";
        if (name === "aria-label" && attribute(tag, "aria-labelledby"))
          return [];
        return [[name, text]];
      }),
    );
  const tags = [...html.matchAll(/<(div|span|button|a)\b[^>]*>/g)].map(
    (match) => match[0],
  );
  const root = tags.find((tag) =>
    /class="[^"]*(?:cds--ai-label|cf-ai-label)(?:\s|--revert|")/.test(tag),
  );
  const toggletip = tags.find((tag) =>
    /class="[^"]*(?:cds--toggletip|cf-ai-label-toggletip)(?:\s|")/.test(tag),
  );
  const button = tags.find((tag) => /^<button\b/.test(tag));
  const controls = attribute(button, "aria-controls")?.[1];
  const rootAttrs = root ? attrs(root) : undefined;
  if (rootAttrs?.id) rootAttrs.id = "$LABEL";
  return {
    ...(root ? { root: rootAttrs } : {}),
    ...(toggletip
      ? {
          toggletip: {
            tag: toggletip.match(/^<(\w+)/)[1],
            ...attrs(toggletip),
          },
        }
      : {}),
    ...(button ? { button: attrs(button) } : {}),
    linkedContent: controls ? html.includes(`id="${controls}"`) : false,
    ignoredAttributesAbsent: !/id="ignored-|title="무시/.test(html),
    text: html
      .replace(/(?:class|style)="[^"]*"/g, "")
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<svg\b[^]*?<\/svg>/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  };
}

export const aiLabelReferenceCases = [
  { name: "기본", props: {} },
  ...["mini", "2xs", "xs", "sm", "md", "lg", "xl"].map((size) => ({
    name: `크기 ${size}`,
    props: { size },
  })),
  { name: "처음 열기", props: { defaultOpen: true } },
  { name: "inline", props: { kind: "inline" } },
  { name: "현재 설명", props: { textLabel: "현재 설명" } },
  { name: "inline 설명", props: { kind: "inline", textLabel: "현재 설명" } },
  {
    name: "이전 설명 우선",
    props: { kind: "inline", aiTextLabel: "이전 설명", textLabel: "현재 설명" },
  },
  {
    name: "이전 이름 우선",
    props: { "aria-label": "현재 이름", slugLabel: "이전 이름" },
  },
  { name: "현재 이름", props: { "aria-label": "현재 이름", slugLabel: "" } },
  { name: "AI 번역", props: { aiText: "인공지능", textLabel: "생성 정보" } },
  { name: "빈 AI 글자", props: { aiText: "" } },
  {
    name: "네이티브 속성",
    props: {
      id: "explicit-ai-root",
      title: "네이티브",
      tabindex: -1,
      "data-native": "전달",
    },
  },
  {
    name: "다른 root",
    props: { as: "div", id: "explicit-ai-root", defaultOpen: true },
  },
  { name: "비활성 전달", props: { disabled: true } },
  {
    name: "정적 이전 방향",
    props: {
      autoAlign: false,
      align: "left-bottom",
      border: true,
      caret: false,
    },
  },
  { name: "기본 되돌리기", props: { revertActive: true } },
  {
    name: "되돌리기 설명",
    props: { revertActive: true, revertLabel: "AI 입력 복원" },
  },
  { name: "비활성 되돌리기", props: { revertActive: true, disabled: true } },
  {
    name: "되돌리기 처음 열기",
    props: {
      revertActive: true,
      defaultOpen: true,
      id: "native-revert",
      title: "되돌리기",
    },
  },
  { name: "독립 본문", mode: "content", props: {} },
  { name: "독립 작업", mode: "actions", props: {} },
];

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const runtimeRoot = process.argv[2];
  if (!runtimeRoot)
    throw new Error(
      "고정 @carbon/react 1.118.0을 설치한 독립 참고 환경의 경로를 전달해 주세요.",
    );
  const require = createRequire(resolve(runtimeRoot, "package.json"));
  const packageFile = require.resolve("@carbon/react/package.json");
  const pkg = JSON.parse(await readFile(packageFile, "utf8"));
  if (pkg.version !== "1.118.0")
    throw new Error("@carbon/react 1.118.0 원본만 대조할 수 있습니다.");
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const {
    AILabel,
    AILabelContent,
    AILabelActions,
  } = require("@carbon/react/lib/components/AILabel/index.js");
  const h = React.createElement;
  const actions = () =>
    h(
      AILabelActions,
      { id: "ignored-actions-id", title: "무시 작업" },
      h("button", { type: "button" }, "수정"),
      h("button", { type: "button" }, "적용"),
    );
  const content = () =>
    h(
      AILabelContent,
      { id: "ignored-content-id", title: "무시 본문" },
      h("p", null, "본문"),
      actions(),
    );
  const cases = aiLabelReferenceCases.map((item) => {
    const props = { ...item.props };
    if ("tabindex" in props) {
      props.tabIndex = props.tabindex;
      delete props.tabindex;
    }
    return {
      ...item,
      semantic: aiLabelSemantic(
        renderToStaticMarkup(
          item.mode === "content"
            ? content()
            : item.mode === "actions"
              ? actions()
              : h(AILabel, props, content()),
        ),
      ),
    };
  });
  const output = new URL(
    "./upstream/ai-label-react-1.118.0-ssr.json",
    import.meta.url,
  );
  await writeFile(
    output,
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
        reactVersion: React.version,
        cases,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(fileURLToPath(output));
  if (process.argv.includes("--browser-assets")) {
    const sass = require("sass");
    const esbuild = require("esbuild");
    const assets = new URL(
      "../../output/playwright/ai-label-reference/",
      import.meta.url,
    );
    await mkdir(assets, { recursive: true });
    const css = sass.compileString(
      `
      @use "@carbon/styles/scss/themes";
      @use "@carbon/styles/scss/theme" with ($theme: themes.$white);
      @use "@carbon/styles/scss/reset";
      @use "@carbon/styles/scss/components/ai-label";
      :root { @include theme.theme(); }
    `,
      {
        loadPaths: [fileURLToPath(new URL("./node_modules", import.meta.url))],
      },
    ).css;
    const entry = `import React from 'react';
      import {createRoot} from 'react-dom/client';
      import {AILabel,AILabelContent} from '@carbon/react/lib/components/AILabel/index.js';
      const h=React.createElement,root=createRoot(document.getElementById('root'));
      window.setAILabelProps=(props)=>root.render(h(AILabel,{...props,'data-testid':'static-ai-label'},h(AILabelContent,null,h('p',null,'본문'))));
      window.setAILabelProps({});`;
    await esbuild.build({
      stdin: {
        contents: entry,
        resolveDir: resolve(runtimeRoot),
        sourcefile: "ai-label-reference.js",
      },
      bundle: true,
      format: "iife",
      outfile: fileURLToPath(new URL("reference.js", assets)),
      define: { "process.env.NODE_ENV": '"production"' },
    });
    await writeFile(new URL("reference.css", assets), css);
    await writeFile(
      new URL("index.html", assets),
      '<!doctype html><html lang="ko"><meta charset="utf-8"><link rel="icon" href="data:,"><link rel="stylesheet" href="reference.css"><div id="root"></div><script src="reference.js"></script></html>',
    );
    console.log(fileURLToPath(assets));
  }
}
