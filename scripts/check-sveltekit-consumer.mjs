import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import checkBrowser from "./package-tests/browser.mjs";

// 대상 앱의 버전과 설정을 읽되 설치와 빌드는 임시 디렉터리에서만 수행한다.
const projectArgument = process.argv.indexOf("--project");
if (projectArgument < 0 || !process.argv[projectArgument + 1])
  throw new Error(
    "사용법: npm run test:sveltekit -- --project <SvelteKit 앱> [--browser] [--keep]",
  );
const project = resolve(process.argv[projectArgument + 1]);
let lockRoot = project;
while (!existsSync(join(lockRoot, "package-lock.json"))) {
  const parent = dirname(lockRoot);
  if (parent === lockRoot)
    throw new Error("대상 앱의 npm lockfile을 찾을 수 없습니다.");
  lockRoot = parent;
}
const lock = JSON.parse(
  await readFile(join(lockRoot, "package-lock.json"), "utf8"),
);
const names = [
  "svelte",
  "@sveltejs/kit",
  "@sveltejs/adapter-node",
  "@sveltejs/vite-plugin-svelte",
  "@tailwindcss/vite",
  "tailwindcss",
  "svelte-check",
  "typescript",
  "vite",
];
const versions = Object.fromEntries(
  names.map((name) => {
    const version = lock.packages[`node_modules/${name}`]?.version;
    assert.ok(version, `대상 lockfile의 버전을 찾을 수 없습니다: ${name}`);
    return [name, version];
  }),
);
const root = fileURLToPath(new URL("../", import.meta.url));
const sandbox = await mkdtemp(join(tmpdir(), "carbon-sveltekit-"));
const environment = { ...process.env };
delete environment.NO_COLOR;
function run(command, args, cwd = sandbox) {
  const result = spawnSync(command, args, {
    cwd,
    env: environment,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
  });
  process.stdout.write(result.stdout ?? "");
  process.stderr.write(result.stderr ?? "");
  if (result.status !== 0 || /### Error\b/.test(result.stdout ?? ""))
    throw new Error(`${command} ${args.join(" ")} 실패`);
  return result.stdout;
}
let server;
try {
  run("npm", ["pack", "--loglevel=warn", "--pack-destination", sandbox], root);
  const archive = (await readdir(sandbox)).find((name) =>
    name.endsWith(".tgz"),
  );
  assert.ok(archive);
  await mkdir(join(sandbox, "src/routes"), { recursive: true });
  await writeFile(
    join(sandbox, "package.json"),
    JSON.stringify(
      {
        name: "carbon-sveltekit-consumer",
        private: true,
        type: "module",
        scripts: {
          prepare: "svelte-kit sync",
          check:
            "svelte-kit sync && svelte-check --tsconfig tsconfig.json --fail-on-warnings",
          build: "vite build",
        },
        dependencies: { "graphite-ui": `file:./${archive}` },
        devDependencies: versions,
      },
      null,
      2,
    ),
  );
  await copyFile(
    join(project, "vite.config.ts"),
    join(sandbox, "vite.config.ts"),
  );
  await copyFile(
    join(project, "tsconfig.json"),
    join(sandbox, "tsconfig.json"),
  );
  await copyFile(
    join(root, "scripts/fixtures/carbon-consumer/src/App.svelte"),
    join(sandbox, "src/routes/+page.svelte"),
  );
  await writeFile(
    join(sandbox, "src/routes/+layout.svelte"),
    '<script lang="ts">import "graphite-ui/styles.css"; let {children} = $props();</script>{@render children()}',
  );
  await writeFile(
    join(sandbox, "src/app.html"),
    '<!doctype html><html lang="ko" data-theme="white"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><link rel="icon" href="data:,"/>%sveltekit.head%</head><body data-sveltekit-preload-data="hover"><div style="display:contents">%sveltekit.body%</div></body></html>',
  );
  run("npm", ["install", "--no-audit", "--no-fund"]);
  run("npm", ["run", "check"]);
  run("npm", ["run", "build"]);
  server = spawn(process.execPath, ["build/index.js"], {
    cwd: sandbox,
    env: {
      ...environment,
      HOST: "127.0.0.1",
      PORT: "5188",
      ORIGIN: "http://127.0.0.1:5188",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  await new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(
      () => reject(new Error(`서버 시작 실패: ${output}`)),
      30000,
    );
    const collect = (chunk) => {
      output += chunk.toString();
      if (output.includes("5188")) {
        clearTimeout(timer);
        resolve();
      }
    };
    server.stdout.on("data", collect);
    server.stderr.on("data", collect);
    server.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    server.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`서버 종료 ${code}: ${output}`));
    });
  });
  const response = await fetch("http://127.0.0.1:5188");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.ok(
    html.includes("독립 Svelte 앱") && html.includes('id="name"'),
    "SvelteKit 서버 렌더링",
  );
  if (process.argv.includes("--browser")) {
    const cli = [
      "--yes",
      "--package",
      "@playwright/cli",
      "playwright-cli",
      "-s=carbon-sveltekit",
    ];
    for (const browser of ["chrome", "webkit"]) {
      try {
        run(
          "npx",
          [...cli, "open", "http://127.0.0.1:5188", "--browser", browser],
          root,
        );
        assert.match(
          run("npx", [...cli, "run-code", checkBrowser.toString()], root),
          /^### Result\s*$/m,
        );
      } finally {
        run("npx", [...cli, "close"], root);
      }
    }
  }
  console.log(
    JSON.stringify(
      {
        result: "SvelteKit 소비자 타입·빌드·SSR 검증 완료",
        versions,
        browser: process.argv.includes("--browser"),
      },
      null,
      2,
    ),
  );
} finally {
  if (server && server.exitCode === null) {
    server.kill();
    await once(server, "exit");
  }
  if (process.argv.includes("--keep")) console.log(`검증 파일: ${sandbox}`);
  else await rm(sandbox, { recursive: true, force: true });
}
