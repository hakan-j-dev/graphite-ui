import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build, createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// SSR의 최초 value 속성과 하이드레이션 뒤 실제 defaultValue·폼 초기화를 원본과 비교한다.
const root = fileURLToPath(new URL("../", import.meta.url));
const temporary = await mkdtemp(join(tmpdir(), "careflow-combo-hydration-"));
const server = await createServer({
  root,
  configFile: false,
  cacheDir: temporary,
  publicDir: false,
  plugins: [
    svelte({
      configFile: false,
      preprocess: vitePreprocess(),
      compilerOptions: { dev: false },
    }),
  ],
  resolve: { alias: { "#lib": join(root, "src/lib") } },
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, ws: false },
  ssr: {
    noExternal: [
      "svelte",
      "carbon-icons-svelte",
      "@carbon/motion",
      "@floating-ui/dom",
    ],
  },
});
try {
  const { render } = await server.ssrLoadModule("svelte/server");
  const { default: Probe } = await server.ssrLoadModule(
    "/scripts/component-reference/ComboBoxSourceContractProbe.svelte",
  );
  const output = new URL(
    "../output/playwright/combo-box-source-hydration/",
    import.meta.url,
  );
  await mkdir(output, { recursive: true });
  const entry = join(temporary, "hydrate.js");
  await writeFile(
    entry,
    `import {hydrate,tick} from 'svelte';import Probe from ${JSON.stringify(join(root, "scripts/component-reference/ComboBoxSourceContractProbe.svelte"))};const props=JSON.parse(document.getElementById('fixture-props').textContent);hydrate(Probe,{target:document.getElementById('fixture'),props,recover:false});await tick();window.comboHydrated=true;`,
  );
  // 별도 SSR 예시는 개발 HMR 래퍼 없이 같은 production compiler 경로로 하이드레이션한다.
  const bundled = await build({
    root,
    configFile: false,
    cacheDir: join(temporary, "client"),
    publicDir: false,
    logLevel: "error",
    plugins: [
      svelte({
        configFile: false,
        preprocess: vitePreprocess(),
        compilerOptions: { dev: false },
      }),
    ],
    resolve: {
      alias: { "#lib": join(root, "src/lib") },
      conditions: ["browser"],
    },
    build: {
      outDir: fileURLToPath(new URL("assets/", output)),
      emptyOutDir: true,
      target: "esnext",
      minify: false,
      lib: { entry, formats: ["es"], fileName: "hydrate" },
      rollupOptions: { output: { entryFileNames: "hydrate-[hash].js" } },
    },
  });
  const builds = Array.isArray(bundled) ? bundled : [bundled];
  const entryFile = builds
    .flatMap((result) => ("output" in result ? result.output : []))
    .find((chunk) => chunk.type === "chunk" && chunk.isEntry)?.fileName;
  if (!entryFile)
    throw new Error("하이드레이션 검증 진입 파일을 찾지 못했습니다.");
  for (const original of [true, false]) {
    const props = {
      original,
      settings: { selectedId: "alpha", value: "Alpha" },
    };
    const html = render(Probe, { props }).body;
    await writeFile(
      new URL(original ? "original.html" : "ported.html", output),
      `<!doctype html><html lang="ko" data-theme="white" theme="white"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/preview/styles.css"><link rel="stylesheet" href="/references/carbon-reference/node_modules/carbon-components-svelte/css/all.css"><body class="p-05 type-body-01 type-sans bg-background text-text-primary"><div id="fixture">${html}</div><script type="application/json" id="fixture-props">${JSON.stringify(props)}</script><script type="module" src="./assets/${entryFile}"></script></body></html>`,
    );
  }
  process.stdout.write(
    "ComboBox 고정 원본·이식본 SSR hydration 자산을 준비했습니다.\n",
  );
} finally {
  await server.close();
  await rm(temporary, { recursive: true, force: true });
}
