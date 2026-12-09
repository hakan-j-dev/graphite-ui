import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// 앱의 생성기·JSON·CSS와 분리해 고정 패키지의 공개 API에서 비교 기준을 읽는다.
const referenceRoot = fileURLToPath(new URL("./", import.meta.url));
const referenceRequire = createRequire(
  new URL("./package.json", import.meta.url),
);
const referenceTarget = new URL(
  "./upstream/text-typography-v11.json",
  import.meta.url,
);
const PUBLIC_TEXT_ROLE_COUNT = 34;
const TYPE_VERSION = "11.70.0";
const LAYOUT_VERSION = "11.62.0";
const THEMES_VERSION = "11.84.0";
const SVELTE_VERSION = "0.113.1";
const declarations = new Set([
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "fontFamily",
]);

function textRoleNames(source) {
  const union = source.match(/\btype\?\s*:\s*([^;]+);/)?.[1];
  assert.ok(union, "고정 Text 선언의 type 선택지를 찾을 수 없습니다.");
  const names = [...union.matchAll(/"([\w-]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(names).size, names.length, "Text 역할이 중복됐습니다.");
  assert.ok(names.includes("inherit"), "Text의 inherit 계약이 사라졌습니다.");
  const roles = names.filter((name) => name !== "inherit");
  assert.equal(
    roles.length,
    PUBLIC_TEXT_ROLE_COUNT,
    "Text 공개 역할 수가 바뀌었습니다.",
  );
  return roles;
}

function readDeclarations(style, families) {
  assert.ok(style && typeof style === "object", "글자 규격이 객체가 아닙니다.");
  const result = {};
  for (const [name, value] of Object.entries(style)) {
    assert.ok(declarations.has(name), `지원하지 않는 글자 속성: ${name}`);
    assert.ok(
      (typeof value === "string" && value.length > 0) ||
        (typeof value === "number" && Number.isFinite(value)),
      `글자 속성의 값 형식이 바뀌었습니다: ${name}`,
    );
    if (name === "fontFamily")
      assert.ok(
        value === families.mono || value === families.serif,
        "기본 sans 이외에 명시한 글꼴 계열이 바뀌었습니다.",
      );
    result[name] = value;
  }
  return result;
}

function readTextColors(themes) {
  const tokens = {
    primary: "textPrimary",
    secondary: "textSecondary",
    placeholder: "textPlaceholder",
    helper: "textHelper",
    "on-color": "textOnColor",
    inverse: "textInverse",
    error: "textError",
    link: "linkPrimary",
    disabled: "textDisabled",
  };
  return Object.fromEntries(
    ["white", "g10", "g90", "g100"].map((name) => {
      const theme = themes[name];
      assert.ok(
        theme && typeof theme === "object",
        `고정 테마가 없습니다: ${name}`,
      );
      return [
        name,
        Object.fromEntries(
          Object.entries(tokens).map(([role, token]) => {
            const value = theme[token];
            assert.equal(
              typeof value,
              "string",
              `테마 글자색이 없습니다: ${name}.${token}`,
            );
            assert.match(
              value,
              /^(?:#[a-f\d]{3,8}|rgba?\([\d.,\s%]+\))$/i,
              `글자색이 리터럴이 아닙니다: ${name}.${token}`,
            );
            return [role, value];
          }),
        ),
      ];
    }),
  );
}

export function extractTextTypography(api, declarationSource) {
  assert.equal(typeof api.fluid, "function", "고정 type.fluid API가 없습니다.");
  assert.ok(api.fontFamilies?.mono && api.fontFamilies?.serif);
  const roles = {};
  for (const name of textRoleNames(declarationSource)) {
    const sourceExport = name.replace(/-([a-z\d])/g, (_, value) =>
      value.toUpperCase(),
    );
    const original = api[sourceExport];
    assert.ok(
      original && typeof original === "object",
      `고정 글자 export가 없습니다: ${sourceExport}`,
    );
    const kind = original.breakpoints ? "fluid" : "fixed";
    const runtime = kind === "fluid" ? api.fluid(original) : original;
    const base = {};
    const media = [];
    for (const [property, value] of Object.entries(runtime)) {
      if (property.startsWith("@media ")) {
        const query = property.slice("@media ".length).trim();
        assert.match(query, /^\(min-width:\s*[\d.]+rem\)$/);
        media.push({
          query,
          declarations: readDeclarations(value, api.fontFamilies),
        });
      } else base[property] = value;
    }
    const initial = readDeclarations(base, api.fontFamilies);
    assert.ok(initial.fontSize, `기본 글자 크기가 없습니다: ${name}`);
    assert.equal(
      media.length,
      Object.keys(original.breakpoints ?? {}).length,
      `${name}의 유동 조건 수가 바뀌었습니다.`,
    );
    roles[name] = { sourceExport, kind, base: initial, media };
  }
  return {
    roleCount: PUBLIC_TEXT_ROLE_COUNT,
    inherit: { declarations: {} },
    fontFamilyPolicy: { default: "app-sans", explicit: ["mono", "serif"] },
    roles,
  };
}

async function sourceMetadata(name, version, entry, lock) {
  const packageFile = resolve(
    referenceRoot,
    "node_modules",
    name,
    "package.json",
  );
  const manifest = JSON.parse(await readFile(packageFile, "utf8"));
  assert.equal(
    manifest.version,
    version,
    `${name}의 고정 버전이 바뀌었습니다.`,
  );
  if (manifest.gitHead !== undefined)
    assert.match(manifest.gitHead, /^[a-f\d]{40}$/);
  const content = await readFile(entry);
  const dependency = lock.packages[`node_modules/${name}`];
  assert.equal(dependency.version, version);
  assert.ok(dependency.resolved && dependency.integrity);
  return {
    package: name,
    version,
    gitHead: manifest.gitHead ?? null,
    license: manifest.license,
    repository: manifest.repository,
    npm: { resolved: dependency.resolved, integrity: dependency.integrity },
    entry: relative(referenceRoot, entry).split(sep).join("/"),
    sha256: createHash("sha256").update(content).digest("hex"),
  };
}

export async function createTextTypographyReference() {
  const typeEntry = referenceRequire.resolve("@carbon/type");
  const sveltePackage = resolve(
    referenceRoot,
    "node_modules/carbon-components-svelte/package.json",
  );
  const declarationFile = resolve(
    dirname(sveltePackage),
    "src/Text/Text.svelte.d.ts",
  );
  const lock = JSON.parse(
    await readFile(new URL("./package-lock.json", import.meta.url), "utf8"),
  );
  const [
    typeSource,
    layoutSource,
    themeSource,
    scopeSource,
    declarationSource,
  ] = await Promise.all([
    sourceMetadata("@carbon/type", TYPE_VERSION, typeEntry, lock),
    sourceMetadata(
      "@carbon/layout",
      LAYOUT_VERSION,
      referenceRequire.resolve("@carbon/layout"),
      lock,
    ),
    sourceMetadata(
      "@carbon/themes",
      THEMES_VERSION,
      referenceRequire.resolve("@carbon/themes"),
      lock,
    ),
    sourceMetadata(
      "carbon-components-svelte",
      SVELTE_VERSION,
      declarationFile,
      lock,
    ),
    readFile(declarationFile, "utf8"),
  ]);
  return {
    schemaVersion: 1,
    sources: {
      typography: typeSource,
      fluidLayout: layoutSource,
      colorThemes: themeSource,
      publicTextScope: scopeSource,
    },
    api: { fixed: "named style export", fluid: "fluid(named style export)" },
    ...extractTextTypography(
      referenceRequire("@carbon/type"),
      declarationSource,
    ),
    textColors: readTextColors(referenceRequire("@carbon/themes")),
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  assert.ok(
    process.argv.slice(2).every((value) => value === "--check"),
    "지원하지 않는 인자입니다.",
  );
  const reference = await createTextTypographyReference();
  if (process.argv.includes("--check"))
    assert.deepEqual(
      JSON.parse(await readFile(referenceTarget, "utf8")),
      reference,
      "고정 Text v11 비교 기준이 달라졌습니다.",
    );
  else
    await writeFile(referenceTarget, JSON.stringify(reference, null, 2) + "\n");
  console.log(
    "실제 고정 @carbon/type의 Text 34개 역할 비교 기준을 확인했습니다.",
  );
}
