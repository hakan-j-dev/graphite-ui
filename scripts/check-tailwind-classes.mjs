import { readFileSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { __unstable__loadDesignSystem } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";
import postcss from "postcss";
import { parse as parseSvelte } from "svelte/compiler";
import ts from "typescript";
import { readApplicationSources } from "./check-ui-foundations.mjs";

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));

/** 실행 코드의 연산자·식별자는 제외하고 문자열·템플릿 조각의 원래 위치를 유지한다. */
function classCandidateSource(file, source, svelteAst) {
  const visible = new Uint8Array(source.length).fill(1);
  const hide = (start, end) => visible.fill(0, start, end);
  const show = (start, end) => visible.fill(1, start, end);
  function walk(value, visitor) {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach((node) => walk(node, visitor));
      return;
    }
    if (visitor(value) === false) return;
    Object.values(value).forEach((child) => walk(child, visitor));
  }
  if (svelteAst) {
    walk(svelteAst, (node) => {
      if (node.type === "Comment") {
        hide(node.start, node.end);
        return false;
      }
      const javascript =
        /(?:Expression|Statement|Declaration|Pattern)$/.test(node.type ?? "") ||
        /^(?:Program|Identifier|PrivateIdentifier|Literal|TemplateElement|Super|MetaProperty|VariableDeclarator|Property|MethodDefinition|PropertyDefinition|TS\w+)$/.test(
          node.type ?? "",
        );
      if (
        !javascript ||
        !Number.isInteger(node.start) ||
        !Number.isInteger(node.end)
      )
        return;
      hide(node.start, node.end);
      walk(node, (child) => {
        if (
          (child.type === "Literal" && typeof child.value === "string") ||
          child.type === "TemplateElement"
        )
          show(child.start, child.end);
      });
      return false;
    });
  } else if (/\.[cm]?[jt]sx?$/.test(file)) {
    hide(0, source.length);
    const ast = ts.createSourceFile(
      file,
      source,
      ts.ScriptTarget.Latest,
      true,
      /x$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    function visit(node) {
      if (
        ts.isStringLiteralLike(node) ||
        ts.isTemplateHead(node) ||
        ts.isTemplateMiddle(node) ||
        ts.isTemplateTail(node)
      )
        show(node.getStart(ast), node.end);
      ts.forEachChild(node, visit);
    }
    visit(ast);
  }
  return source
    .split("")
    .map((character, index) =>
      visible[index] || character === "\n" ? character : " ",
    )
    .join("");
}

export async function loadTailwindDesignSystem(base = root) {
  const entry = resolve(
    base,
    base === root ? "src/styles/entry.css" : "src/routes/layout.css",
  );
  const designSystem = await __unstable__loadDesignSystem(
    readFileSync(entry, "utf8"),
    {
      base: dirname(entry),
    },
  );
  // 토큰 별칭 유틸리티도 먼저 컴파일해야 엔진의 권장 표기 조회에 포함된다.
  designSystem.getClassOrder(
    designSystem.getClassList().map(([candidate]) => candidate),
  );
  return designSystem;
}

/** IntelliSense와 같은 프로젝트 엔진·기본 rem 환산값으로 권장 표기를 검사한다. */
export function checkTailwindSources(sources, designSystem) {
  const scanner = new Scanner({});
  const diagnostics = [];
  for (const [file, source] of sources) {
    const seen = new Set();
    const candidates = [];
    // CSS 선언·선택자는 클래스 사용이 아니다. CSS 안에서는 유틸리티 지시문만 검사한다.
    function scanCss(css, offset = 0) {
      postcss.parse(css).walkAtRules((rule) => {
        if (
          rule.name !== "apply" &&
          !(rule.name === "source" && /^inline\(/.test(rule.params))
        )
          return;
        const position =
          offset + css.indexOf(rule.params, rule.source.start.offset);
        if (rule.name === "apply") {
          for (const token of rule.params.matchAll(/\S+/g))
            candidates.push({
              candidate: token[0],
              position: position + token.index,
            });
        } else {
          for (const candidate of scanner.getCandidatesWithPositions({
            content: rule.params,
            extension: "html",
          }))
            candidates.push({
              ...candidate,
              position: position + candidate.position,
            });
        }
      });
    }
    let markup;
    if (file.endsWith(".css")) {
      scanCss(source);
      markup = "";
    } else if (file.endsWith(".svelte")) {
      const ast = parseSvelte(source, { modern: true });
      const { css } = ast;
      markup = classCandidateSource(file, source, ast);
      if (css) {
        scanCss(css.content.styles, css.content.start);
        markup =
          markup.slice(0, css.start) +
          source.slice(css.start, css.end).replace(/[^\n]/g, " ") +
          markup.slice(css.end);
      }
    } else {
      markup = classCandidateSource(file, source);
    }
    candidates.push(
      ...scanner.getCandidatesWithPositions({
        content: markup,
        extension: extname(file).slice(1),
      }),
    );
    for (const { candidate, position } of candidates) {
      const key = `${position}:${candidate}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const canonical = designSystem.canonicalizeCandidates([candidate], {
        rem: 16,
      })[0];
      if (canonical === candidate) continue;
      const prefix = source.slice(0, position);
      diagnostics.push({
        file,
        candidate,
        canonical,
        position,
        line: prefix.split("\n").length,
        column: position - prefix.lastIndexOf("\n"),
      });
    }
  }
  return diagnostics;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const diagnostics = checkTailwindSources(
    readApplicationSources(),
    await loadTailwindDesignSystem(),
  );
  for (const { file, line, column, candidate, canonical } of diagnostics)
    console.error(
      `${file}:${line}:${column} suggestCanonicalClasses: ${candidate} → ${canonical}`,
    );
  if (diagnostics.length) {
    console.error(`\nTailwind 권장 표기 위반 ${diagnostics.length}건`);
    process.exitCode = 1;
  } else console.log("Tailwind 권장 클래스 표기 확인 완료 (경고 0개)");
}
