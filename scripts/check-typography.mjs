import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { sourcePath } from "./source-path.mjs";
import { fileURLToPath, pathToFileURL } from "node:url";
import postcss from "postcss";

// 글자 속성은 원본에서 생성한 type.css와 앱 역할 별칭의 @utility type-*에서만 정합니다.
// 다른 CSS는 @apply type-*로, 마크업은 type-* 클래스로 역할을 가져다 쓰며, 이 검사가 임의의 글자 설정을 막습니다.
const root = new URL("../", import.meta.url);
const definitionFile = "src/routes/layout.css";
const generatedDefinitionFile = "src/styles/type.css";
const typographyProps =
  /^(font|font-size|font-weight|line-height|letter-spacing|font-family|font-style|font-stretch|font-variant|font-variation-settings|font-feature-settings)$/;
// 숫자 표기 기능(고정폭 숫자)은 글자 크기가 아니므로 허용합니다.
const allowedProps = /^font-variant-numeric$/;
// Tailwind 기본 글자 유틸리티와 임의 값은 역할을 우회하므로 막습니다.
const forbiddenClass =
  /^(?:[a-z-]+:)*(?:text-(?:xs|sm|base|lg|xl|[2-9]xl|\[.*)|font-.+|leading-.+|tracking-.+|italic|not-italic|\[(?:font|line-height|letter-spacing)[^\]]*\].*)$/;
const forbiddenScript =
  /\.style\.(?:fontSize|fontWeight|lineHeight|letterSpacing|fontFamily|font)\b|setProperty\(\s*["'](?:font|line-height|letter-spacing)/;

/** CSS 원문에서 역할 정의 밖의 글자 선언을 찾습니다. */
export function checkCss(css, file, from = 1) {
  const found = [];
  postcss.parse(css).walkDecls((decl) => {
    if (!typographyProps.test(decl.prop) || allowedProps.test(decl.prop))
      return;
    for (let node = decl.parent; node; node = node.parent) {
      if (node.type !== "atrule") continue;
      if (node.name === "font-face") return;
      // 생성 결과의 원본 일치는 check:design-system이 검사한다. 파일 전체를 예외로 두지 않는다.
      if (
        (file === definitionFile ||
          file === "src/styles/theme.css" ||
          file === generatedDefinitionFile) &&
        node.name === "utility" &&
        /^type-[a-z0-9-]+$/.test(node.params)
      )
        return;
      // 앱의 기본 reset은 기존 역할 정의 파일에서만 허용한다.
      if (file === definitionFile && node.name === "layer") return;
    }
    found.push(
      `${file}:${from + (decl.source?.start?.line ?? 1) - 1} ${decl.prop} — 글자 속성을 직접 쓰지 말고 @apply type-* 역할을 쓰세요.`,
    );
  });
  return found;
}

/** Svelte와 HTML 원문의 class, style, 스크립트에서 글자 설정을 찾습니다. */
export function checkMarkup(source, file) {
  const found = [];
  const lineOf = (index) => source.slice(0, index).split("\n").length;
  // <style> 블록은 CSS 규칙으로 검사합니다.
  for (const match of source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g))
    found.push(...checkCss(match[1], file, lineOf(match.index)));
  const markup = source.replace(/<style[^>]*>[\s\S]*?<\/style>/g, (block) =>
    block.replace(/[^\n]/g, " "),
  );
  for (const match of markup.matchAll(
    /class(?::[\w-]+)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/g,
  )) {
    const text = match[1] ?? match[2] ?? match[3] ?? "";
    for (const token of text.split(/\s+/).filter(Boolean))
      if (forbiddenClass.test(token))
        found.push(
          `${file}:${lineOf(match.index)} class "${token}" — Tailwind 기본 글자 유틸리티 대신 type-* 역할을 쓰세요.`,
        );
  }
  for (const match of markup.matchAll(/class:([\w-]+)/g))
    if (forbiddenClass.test(match[1]))
      found.push(
        `${file}:${lineOf(match.index)} class:${match[1]} — type-* 역할을 쓰세요.`,
      );
  for (const match of markup.matchAll(
    /style\s*=\s*"([^"]*)"|style:([\w-]+)|style\s*=\s*\{`([^`]*)`\}/g,
  )) {
    const text = `${match[1] ?? ""} ${match[2] ?? ""} ${match[3] ?? ""}`;
    if (
      /(?:^|[\s;])(?:font|font-size|font-weight|line-height|letter-spacing|font-family|font-style)\b/.test(
        text,
      )
    )
      found.push(
        `${file}:${lineOf(match.index)} style에 글자 속성이 있습니다 — type-* 역할을 쓰세요.`,
      );
  }
  if (forbiddenScript.test(source))
    found.push(
      `${file} 스크립트가 글자 스타일을 직접 바꿉니다 — type-* 역할을 쓰세요.`,
    );
  return found;
}

export function checkTypography(base = fileURLToPath(root)) {
  const found = [];
  const visit = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name);
      const name = sourcePath(base, path);
      if (entry.isDirectory()) visit(path);
      else if (entry.name.endsWith(".css"))
        found.push(...checkCss(readFileSync(path, "utf8"), name));
      else if (/\.(svelte|html|ts|js)$/.test(entry.name))
        found.push(...checkMarkup(readFileSync(path, "utf8"), name));
    }
  };
  visit(resolve(base, "src"));
  return found;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const found = checkTypography();
  if (found.length) {
    console.error(found.join("\n"));
    console.error(`\n글자 역할을 우회한 설정 ${found.length}건`);
    process.exit(1);
  }
  console.log("글자 역할 사용 확인 완료");
}
