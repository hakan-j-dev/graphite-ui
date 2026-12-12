import assert from "node:assert/strict";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { compile } from "@tailwindcss/node";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

export const folder = "output/playwright/foundations";
const upstream = resolve("references/carbon-reference/node_modules");
const reactRoot = resolve("output/playwright/carbon-table/node_modules");
const load = createRequire(resolve(reactRoot, "../package.json"));
const read = (file) => readFileSync(file, "utf8");
const version = (root, name) =>
  JSON.parse(read(resolve(root, name, "package.json"))).version;
const toCss = (name) =>
  name.replace(/[A-Z]|[0-9]+/g, (value) => "-" + value.toLowerCase());
const themes = ["white", "g10", "g90", "g100"];
const layers = ["one", "two", "three"];

// 패키지의 Svelte 아이콘을 렌더링한 뒤 같은 이름과 크기의 IBM SVG를 따로 보관한다.
async function icons() {
  const server = await createServer({
    configFile: false,
    cacheDir: folder + "/cache",
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    // 다른 검사에서 생성한 파일이 아이콘 비교용 SSR 모듈을 무효화하지 않게 한다.
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { createElement } = load("react"),
      { renderToStaticMarkup } = load("react-dom/server");
    const source = resolve(reactRoot, "@carbon/icons-react/es");
    const names = new Set(
      readdirSync("node_modules/carbon-icons-svelte/lib")
        .filter((name) => name.endsWith(".svelte"))
        .map((name) => name.slice(0, -7)),
    );
    const variants = JSON.parse(
      read(new URL("./icon-sizes.json", import.meta.url)),
    );
    for (const name of names) {
      const original = "carbon-icons-svelte/lib/" + name + ".svelte";
      for (const ext of ["js", "d.ts"]) {
        const target =
          ext === "js" && Object.hasOwn(variants, name)
            ? "./" + name + ".svelte"
            : original;
        assert.equal(
          read("dist/icons/" + name + "." + ext).trim(),
          `export { default } from "${target}";`,
        );
      }
    }
    const samples = [];
    let matched = 0;
    for (const file of readdirSync(source).sort()) {
      const name = file.slice(0, -3);
      if (!file.endsWith(".js") || !names.has(name)) continue;
      matched++;
      // 비표준 glyph 옵션은 Svelte의 숫자형 size 계약에 포함되지 않는다.
      if (
        !/size === (16|20|24) /.test(read(resolve(source, file))) &&
        !["Close", "Switcher", "Add"].includes(name)
      )
        continue;
      const Icon = load(resolve(reactRoot, "@carbon/icons-react/lib", file));
      const { default: Actual } = await server.ssrLoadModule(
        "/dist/icons/" + file,
      );
      const { default: Base } = await server.ssrLoadModule(
        "carbon-icons-svelte/lib/" + name + ".svelte",
      );
      for (const size of [16, 20, 24, 32]) {
        const original = renderToStaticMarkup(createElement(Icon, { size }));
        const actual = render(Actual, { props: { size } }).body.replace(
          /<!--[^]*?-->/g,
          "",
        );
        const base = render(Base, { props: { size } }).body.replace(
          /<!--[^]*?-->/g,
          "",
        );
        const changed = variants[name]?.includes(size) ?? false;
        if (!changed)
          assert.equal(actual.trim(), base.trim(), name + " " + size);
        samples.push({ name, size, original, actual, base, changed });
      }
    }
    return { available: names.size, matched, samples };
  } finally {
    await server.close();
  }
}

export async function prepare() {
  mkdirSync(folder, { recursive: true });
  const expected = {
    styles: "1.118.0",
    themes: "11.84.0",
    type: "11.70.0",
    motion: "11.55.0",
  };
  const sources = {};
  for (const [name, wanted] of Object.entries(expected)) {
    const key = "@carbon/" + name;
    sources[key] = version(upstream, key);
    assert.equal(sources[key], wanted, key);
  }
  sources["carbon-components-svelte"] = version(
    upstream,
    "carbon-components-svelte",
  );
  sources["carbon-icons-svelte"] = version(
    "node_modules",
    "carbon-icons-svelte",
  );
  sources["@carbon/icons-react"] = version(reactRoot, "@carbon/icons-react");
  sources.runtimeMotion = version("node_modules", "@carbon/motion");
  assert.equal(sources["carbon-components-svelte"], "0.113.1");
  assert.equal(sources["carbon-icons-svelte"], "13.16.0");
  assert.equal(sources["@carbon/icons-react"], "11.91.0");
  const type = load(resolve(upstream, "@carbon/type"));
  const roles = Object.entries(type)
    .filter(([, v]) => v?.fontSize)
    .map(([name]) => toCss(name));
  assert.equal(roles.length, 58);
  const sass = load("sass");
  const original = sass.compileString(
    `
 @use '@carbon/styles/scss/reset';
 @use '@carbon/styles/scss/theme';
 @use '@carbon/styles/scss/themes';
 @use '@carbon/styles/scss/layer';
 @use '@carbon/type';
 ${themes.map((theme) => `[data-theme="${theme}"]{@include theme.theme(themes.$${theme})}`).join("\n")}
 ${roles.map((name) => `.type-${name}{@include type.type-style('${name}',true)}`).join("\n")}`,
    { loadPaths: [upstream], quietDeps: true },
  ).css;
  const common = [
    "background",
    "background-hover",
    "background-active",
    "background-selected",
    "background-inverse",
    "focus",
    "focus-inset",
    "focus-inverse",
    "interactive",
    "link-primary",
    "link-primary-hover",
    "link-secondary",
    "link-visited",
    "link-inverse",
    "support-error",
    "support-info",
    "support-success",
    "support-warning",
    "text-primary",
    "text-secondary",
    "text-placeholder",
    "text-helper",
    "text-disabled",
    "text-error",
    "text-inverse",
    "text-on-color",
    "icon-primary",
    "icon-secondary",
    "icon-interactive",
    "icon-inverse",
    "icon-on-color",
    "icon-disabled",
  ];
  const layered = Array.from(
    original
      .match(/\.cds--layer-one\s*\{([^}]+)\}/)[1]
      .matchAll(/--cds-([\w-]+):/g),
    (m) => m[1],
  );
  assert.ok(layered.includes("layer") && layered.includes("border-subtle"));
  writeFileSync(folder + "/carbon.css", original);
  const compiler = await compile(
    '@import "tailwindcss" source(none);\n@import "./theme.css";',
    { base: resolve("dist/styles"), onDependency() {} },
  );
  const full = compiler.build(roles.map((role) => "type-" + role));
  writeFileSync(folder + "/theme.css", full);
  const legacy = read(
    resolve(upstream, "carbon-components-svelte/css/white.css"),
  );
  const legacyRoles = roles.filter((role) =>
    legacy.includes(".bx--type-" + role + "{"),
  );
  writeFileSync(folder + "/svelte.css", legacy);
  const prebuilt = read("dist/styles.css");
  writeFileSync(folder + "/prebuilt.css", prebuilt);
  const selected = roles.filter((role) =>
    prebuilt.includes(".type-" + role + " {"),
  );
  const motion = load(resolve(upstream, "@carbon/motion"));
  const reference = {
    durations: {},
    easings: motion.easings,
    contextual: motion.getMotionSurface("contextual"),
    disclosure: motion.getMotionSurface("disclosure"),
  };
  for (const name of [
    "fast-01",
    "fast-02",
    "moderate-01",
    "moderate-02",
    "slow-01",
    "slow-02",
  ])
    reference.durations[name] = motion.resolveDuration(name);
  await load("esbuild").build({
    entryPoints: ["dist/motion/index.js"],
    outfile: folder + "/motion.js",
    bundle: true,
    globalName: "graphiteMotion",
    format: "iife",
  });
  const catalog = {
    sources,
    roles,
    legacyRoles,
    selected,
    common,
    layered,
    themes,
    layers,
    reference,
    icons: await icons(),
  };
  writeFileSync(
    folder + "/catalog.js",
    "globalThis.catalog=" + JSON.stringify(catalog),
  );
  return catalog;
}
