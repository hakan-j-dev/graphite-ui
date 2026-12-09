import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import postcss from "postcss";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

const generatedStylesheets = [
  "src/styles/colors.css",
  "src/styles/type.css",
  "src/styles/foundations.css",
];
const colorProperty =
  /^(?:color|background(?:-color)?|(?:border|outline)(?:-(?:color|top|right|bottom|left|block|inline|start|end))*(?:-color)?|fill|stroke)$/;

function foundationTokens() {
  const tokens = new Set();
  for (const stylesheet of generatedStylesheets)
    postcss
      .parse(
        read(
          existsSync(new URL(stylesheet, root))
            ? stylesheet
            : stylesheet.replace("src/styles", "dist/styles"),
        ),
      )
      .walkDecls((declaration) => {
        if (declaration.prop.startsWith("--cds-")) tokens.add(declaration.prop);
      });
  return tokens;
}

/** CSS 파일은 생성한 v11 원본의 역할만 참조한다. */
export function assertCarbonReferences(
  css,
  tokens = foundationTokens(),
  file = "CSS",
) {
  postcss.parse(css).walkDecls(({ value }) => {
    for (const match of value.matchAll(/var\((--cds-[\w-]+)/g))
      assert.ok(
        tokens.has(match[1]),
        `${file}의 Carbon에 없는 토큰: ${match[1]}`,
      );
  });
}

/** 소비자가 등록한 역할별 색상과 생성한 v11 토큰 사용을 검사한다. */
export function assertCarbonStyles(
  css,
  tokens = foundationTokens(),
  policy = { roles: {} },
) {
  assertCarbonReferences(css, tokens);
  const tree = postcss.parse(css);
  const found = new Map();
  tree.walkDecls((declaration) => {
    const { prop, value, parent } = declaration;
    assert.ok(
      !prop.startsWith("--cds-"),
      "Carbon 원본 토큰을 재정의할 수 없습니다.",
    );
    if (!colorProperty.test(prop)) return;
    const expected = policy.roles[parent.selector]?.[prop];
    assert.equal(
      value,
      expected,
      `${parent.selector}/${prop}의 미등록 색상 조합`,
    );
    assert.ok(
      !declaration.important,
      "색상 우선순위를 강제로 덮어쓸 수 없습니다.",
    );
    const key = `${parent.selector}/${prop}`;
    assert.ok(!found.has(key), `${key}의 중복 선언`);
    found.set(key, value);
  });
  for (const [selector, properties] of Object.entries(policy.roles))
    for (const [property, value] of Object.entries(properties))
      assert.equal(
        found.get(`${selector}/${property}`),
        value,
        `${selector}/${property}의 필수 매핑 누락`,
      );
}

/** 가공 CSS를 검사하고, 다른 CSS 파일이 색상 정의를 우회하지 못하게 합니다. */
export function checkCarbonStyles(base = fileURLToPath(root)) {
  const policyPath = resolve(base, "src/lib/styles/roles.json");
  const policy = existsSync(policyPath)
    ? JSON.parse(readFileSync(policyPath, "utf8"))
    : undefined;
  const rolePath = policy ? resolve(base, policy.stylesheet) : undefined;
  const tokens = foundationTokens();
  if (rolePath)
    assertCarbonStyles(readFileSync(rolePath, "utf8"), tokens, policy);
  const generatedPaths = new Set(
    generatedStylesheets.map((path) => fileURLToPath(new URL(path, root))),
  );
  const layoutPath = resolve(base, "src/routes/layout.css");
  function visit(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) visit(path);
      else if (entry.name.endsWith(".css")) {
        const css = readFileSync(path, "utf8");
        assertCarbonReferences(css, tokens, path);
        if (
          path !== rolePath &&
          path !== layoutPath &&
          path !== fileURLToPath(new URL("src/styles/theme.css", root)) &&
          !generatedPaths.has(path)
        )
          assert.ok(
            !/(?:color|background|border|outline|fill|stroke)\s*:|--cds-[\w-]+\s*:|@apply[^;]*(?:bg-|text-|ring-|border-)/.test(
              css,
            ),
            `${path}의 역할 미등록 색상 스타일`,
          );
      }
    }
  }
  visit(resolve(base, "src"));
  console.log("Carbon 색상 매핑 확인 완료");
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  checkCarbonStyles();
