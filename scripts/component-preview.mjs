import { readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

// 서비스 인증·API와 분리해 실제 공통 컴포넌트의 모든 공개 상태를 검증한다.
const root = fileURLToPath(new URL("../", import.meta.url));
const server = await createServer({
  root,
  configFile: false,
  cacheDir: "node_modules/.vite-component-preview",
  publicDir: false,
  // 비교용 Svelte 원본을 새로 열어도 런타임 최적화가 다른 검증 화면을 초기화하지 않게 한다.
  optimizeDeps: {
    noDiscovery: true,
    include: [
      "@carbon/motion",
      "@floating-ui/dom",
      "flatpickr",
      "flatpickr/dist/l10n/ko",
    ],
    exclude: ["carbon-icons-svelte"],
  },
  plugins: [
    {
      name: "fresh-component-preview",
      configureServer(previewServer) {
        previewServer.middlewares.use((request, response, next) => {
          if (request.url?.split("?")[0] !== "/__component-previews")
            return next();
          // 이름 목록만 제공해 다른 예시의 HMR이 현재 예시의 상태를 초기화하지 않게 한다.
          void Promise.all(
            [
              ["../preview", "/preview/"],
              ["./component-reference", "/scripts/component-reference/"],
            ].map(async ([directory, url]) =>
              (await readdir(new URL(directory, import.meta.url)))
                .filter((name) => name.endsWith("Preview.svelte"))
                .map((name) => `${url}${name}`),
            ),
          )
            .then((files) => {
              response.setHeader(
                "Content-Type",
                "application/json; charset=utf-8",
              );
              response.setHeader("Cache-Control", "no-store");
              response.end(JSON.stringify(files.flat()));
            })
            .catch(next);
        });
      },
    },
    svelte({ configFile: false, preprocess: vitePreprocess() }),
    tailwindcss(),
  ],
  resolve: {
    conditions: ["browser"],
  },
  server: {
    host: "127.0.0.1",
    port: 5178,
    strictPort: true,
    // 원본 비교 산출물과 서버 검사 파일은 열린 UI의 새로고침을 유발하지 않는다.
    watch: {
      ignored: [
        "**/output/**",
        "**/.playwright-cli/**",
        "**/scripts/tests/**",
        "**/scripts/component-tests/**",
        "**/references/**",
      ],
    },
  },
});
await server.listen();
console.log(
  "컴포넌트 검증: http://127.0.0.1:5178/scripts/component-preview.html",
);
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, async () => {
    await server.close();
    process.exit(0);
  });
}

export { server };
