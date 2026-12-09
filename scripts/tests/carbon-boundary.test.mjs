import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { checkCarbonBoundary } from "../check-carbon-boundary.mjs";

// 앱 밖의 임시 프로젝트로 검사하여 실제 참고 환경이나 생성 파일을 바꾸지 않는다.
function fixture(t, files = {}, packageJson = {}) {
  const app = mkdtempSync(resolve(tmpdir(), "careflow-carbon-boundary-"));
  t.after(() => rmSync(app, { recursive: true, force: true }));
  const write = (name, source) => {
    const file = resolve(app, name);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, source);
  };
  write(
    "package.json",
    JSON.stringify({
      name: "boundary-fixture",
      type: "module",
      ...packageJson,
    }),
  );
  write(
    "references/carbon-reference/package.json",
    '{"name":"careflow-carbon-reference"}',
  );
  write("references/carbon-reference/tokens.js", "export default {};");
  write("references/carbon-reference/carbon-tokens.json", "{}");
  for (const [name, source] of Object.entries(files)) write(name, source);
  return {
    app,
    write,
    errors: () => checkCarbonBoundary(app),
    link: (target, name) => {
      mkdirSync(dirname(resolve(app, name)), { recursive: true });
      symlinkSync(resolve(app, target), resolve(app, name));
    },
  };
}

test("기존 Carbon 런타임과 자체 컴포넌트를 허용한다", (t) => {
  const project = fixture(
    t,
    {
      "src/App.svelte": `<script lang="ts">
      import Button from "carbon-components-svelte/src/Button/Button.svelte";
      import Add from "carbon-icons-svelte/lib/Add.svelte";
      import { motion } from "@carbon/motion";
      import Field from "#lib/Field.svelte";
    </script><Button icon={Add} /><Field />`,
      "src/lib/Field.svelte": "<input />",
      "src/base.css":
        '@import "carbon-components-svelte/css/all.css" layer(components);',
    },
    {
      dependencies: {
        "carbon-components-svelte": "0.113.1",
        "carbon-icons-svelte": "13.16.0",
        "@carbon/motion": "11.54.0",
      },
      imports: { "#lib/*": "./src/lib/*" },
    },
  );
  assert.deepEqual(project.errors(), []);
});

test("생성한 v11 foundations CSS는 앱에서 명시적으로 연결할 수 있다", (t) => {
  const project = fixture(t, {
    "src/routes/layout.css": `@import "tailwindcss";
      @import "../../src/styles/foundations.css";
      @import "../../src/styles/colors.css";
      @import "../../src/styles/type.css";
      @source not "../../references";
      @source not "../../docs";`,
    "src/main.ts": 'import "./lib/styles/application.css";',
    "src/styles/foundations.css": ":root { --cds-spacing-01: 0.125rem; }",
    "src/styles/colors.css": ":root { --cds-text-primary: #161616; }",
    "src/styles/type.css": "@utility type-body-01 { font-size: 0.875rem; }",
    "src/lib/styles/application.css":
      ":root { --cf-control-size: var(--cds-spacing-01); }",
  });
  assert.deepEqual(project.errors(), []);
  project.write(
    "src/styles/colors.css",
    '@import "../../references/carbon-reference/tokens.js";',
  );
  assert.match(project.errors().join("\n"), /src\/styles\/colors.css/);
});

test("주석·예시 문자열·문서·생성 도구의 참고 경로는 앱 연결로 오인하지 않는다", (t) => {
  const project = fixture(t, {
    "src/example.ts": `// import { white } from '@carbon/themes';
      /* require('../references/carbon-reference'); */
      const example = "import('@carbon/styles')";
      const documentation = "../references/carbon-reference";`,
    "src/App.svelte": `<!-- <script>import '@carbon/themes';</script> -->
      <p>import('@carbon/styles')</p><style>/* @import '@carbon/styles'; */</style>`,
    "docs/example.md": "import '@carbon/themes';",
    "scripts/generate.mjs":
      "import '../references/carbon-reference/tokens.js';",
    "vite.config.ts": `export default { description: "references/carbon-reference" };`,
  });
  assert.deepEqual(project.errors(), []);
});

for (const statement of [
  'import { white } from "@carbon/themes";',
  'export { white } from "@carbon/themes";',
  'export * from "@carbon/layout/es/index.js";',
  'const tokens = require("@carbon/type");',
  'const tokens = import("@carbon/styles/css/styles.css");',
  'const source = "@carbon/themes"; import(source);',
  'import("@carbon/" + "grid");',
  'const source = "themes"; import(`@carbon/${source}`);',
  "import(`../references/carbon-reference/${name}.js`);",
  'import("../references/carbon-reference/" + name);',
  'import.meta.glob("../references/**/*.js");',
])
  test(`실제 모듈 연결을 차단한다: ${statement}`, (t) => {
    const project = fixture(t, { "src/main.ts": statement });
    assert.notDeepEqual(project.errors(), []);
  });

for (const source of [
  '@import "@carbon/styles/css/styles.css";',
  '@import url("../references/carbon-reference/style.css");',
  '@use "@carbon/type";',
  '@forward "@carbon/layout";',
])
  test(`CSS 원본 연결을 차단한다: ${source}`, (t) => {
    const project = fixture(t, { "src/base.css": source });
    assert.notDeepEqual(project.errors(), []);
  });

test("Svelte의 스크립트와 스타일을 각각 검사한다", (t) => {
  const project = fixture(t, {
    "src/App.svelte": `<script lang="ts">import '@carbon/themes';</script>
      <style>@import '@carbon/styles';</style>`,
  });
  assert.equal(project.errors().length, 2);
});

test("Tailwind의 참고 자료와 문서 폴더 자동 탐색 제외를 유지한다", (t) => {
  const project = fixture(t, {
    "src/routes/layout.css":
      '@import "tailwindcss"; @source not "../../references"; @source not "../../docs";',
  });
  assert.deepEqual(project.errors(), []);
  project.write(
    "src/routes/layout.css",
    '@import "tailwindcss"; @source not "../../references";',
  );
  assert.match(project.errors().join("\n"), /자동 탐색 제외 누락: docs/);
});

test("Tailwind가 참고 폴더와 생성 기준값을 직접 탐색하게 하는 연결은 차단한다", (t) => {
  const project = fixture(t, {
    "src/base.css":
      '@source "../references/carbon-reference"; @source "../references/carbon-reference/carbon-tokens.json";',
  });
  assert.equal(project.errors().length, 2);
});

for (const specifier of [
  "../references/carbon-reference/tokens.js",
  "../references/carbon-reference/carbon-tokens.json",
  "../references/carbon-reference/carbon-tokens.json?raw",
  "/references/carbon-reference/tokens.js",
])
  test(`로컬 참고 원본과 기준값을 차단한다: ${specifier}`, (t) => {
    const project = fixture(t, {
      "src/main.ts": `import tokens from ${JSON.stringify(specifier)};`,
    });
    assert.notDeepEqual(project.errors(), []);
  });

test("src 밖의 로컬 중계 모듈도 실제 import 경로를 따라 검사한다", (t) => {
  const project = fixture(t, {
    "src/main.ts": 'import { tokens } from "../shared/theme.js";',
    "shared/theme.ts":
      'export { default as tokens } from "../references/carbon-reference/carbon-tokens.json";',
  });
  assert.match(project.errors().join("\n"), /shared\/theme.ts/);
});

test("폴더 import와 확장자가 없는 JSON 연결도 실제 파일을 검사한다", (t) => {
  const project = fixture(t, {
    "src/main.ts": 'import "../shared";',
    "shared/index.ts": 'import "./theme";',
  });
  project.link(
    "references/carbon-reference/carbon-tokens.json",
    "shared/theme.json",
  );
  assert.match(project.errors().join("\n"), /shared\/theme.json/);
});

for (const config of [
  'export default { resolve: { alias: { "#tokens": "./references/carbon-reference" } } };',
  'export default { resolve: { alias: [{ find: "#tokens", replacement: "./references/carbon-reference/carbon-tokens.json" }] } };',
  'import { fileURLToPath } from "node:url"; export default { resolve: { alias: { "#tokens": fileURLToPath(new URL("./references/carbon-reference", import.meta.url)) } } };',
  'import { resolve } from "node:path"; const aliases = { "#tokens": resolve(__dirname, "references", "carbon-reference") }; export default { resolve: { alias: aliases } };',
  'import "@carbon/styles"; export default {};',
])
  test(`Vite의 실제 import와 alias 연결을 차단한다: ${config}`, (t) => {
    const project = fixture(t, { "vite.config.ts": config });
    assert.notDeepEqual(project.errors(), []);
  });

test("tsconfig 경로 별칭과 package imports 별칭을 차단한다", (t) => {
  const project = fixture(
    t,
    {
      "tsconfig.json":
        '{"compilerOptions":{"baseUrl":".","paths":{"#tokens/*":["references/carbon-reference/*"]}}}',
    },
    {
      imports: {
        "#snapshot": {
          default: "./references/carbon-reference/carbon-tokens.json",
        },
      },
    },
  );
  const errors = project.errors().join("\n");
  assert.match(errors, /tsconfig.json/);
  assert.match(errors, /package.json/);
});

for (const dependencies of [
  { "@carbon/themes": "11.0.0" },
  { theme: "npm:@carbon/themes@11.0.0" },
  { theme: "file:./references/carbon-reference" },
  { theme: "link:./references/carbon-reference" },
])
  test(`루트 의존성 연결을 차단한다: ${JSON.stringify(dependencies)}`, (t) => {
    const project = fixture(t, {}, { dependencies });
    assert.notDeepEqual(project.errors(), []);
  });

for (const workspaces of [
  ["references/*"],
  { packages: ["references/carbon-reference"] },
])
  test(`참고 환경 workspace 연결을 차단한다: ${JSON.stringify(workspaces)}`, (t) => {
    const project = fixture(t, {}, { workspaces });
    assert.notDeepEqual(project.errors(), []);
  });

test("src의 파일·폴더 심볼릭 링크와 별칭 뒤의 실제 경로를 차단한다", (t) => {
  const project = fixture(t, {
    "src/main.ts": 'import "#theme/tokens.js";',
    "vite.config.ts":
      'export default { resolve: { alias: { "#theme": "./vendor/theme" } } };',
  });
  project.link("references/carbon-reference", "src/reference");
  project.link(
    "references/carbon-reference/carbon-tokens.json",
    "src/data.json",
  );
  project.link("references/carbon-reference", "vendor/theme");
  const errors = project.errors().join("\n");
  assert.match(errors, /src\/reference/);
  assert.match(errors, /src\/data.json/);
  assert.match(errors, /vite.config.ts/);
});

test("다른 패키지 이름의 npm link도 실제 참고 경로를 차단한다", (t) => {
  const project = fixture(
    t,
    { "src/main.ts": 'import "theme/tokens.js";' },
    { dependencies: { theme: "1.0.0" } },
  );
  project.link("references/carbon-reference", "node_modules/theme");
  assert.notDeepEqual(project.errors(), []);
});

test("workers와 설정의 URL 연결도 같은 경계를 지킨다", (t) => {
  const project = fixture(t, {
    "workers/main.ts":
      'import "../references/carbon-reference/carbon-tokens.json";',
    "vite.config.ts":
      'const tokens = new URL("./references/carbon-reference/carbon-tokens.json", import.meta.url);',
  });
  const errors = project.errors().join("\n");
  assert.match(errors, /workers\/main.ts/);
  assert.match(errors, /vite.config.ts/);
});
