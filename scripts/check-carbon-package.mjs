import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import {
  cp,
  mkdtemp,
  readFile,
  readdir,
  realpath,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import checkBrowser from "./package-tests/browser.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const sandbox = await mkdtemp(join(tmpdir(), "carbon-independent-"));
const library = join(sandbox, "library");
const consumer = join(sandbox, "consumer");
const environment = { ...process.env };
delete environment.NO_COLOR;

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    env: environment,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
  });
  if (result.status !== 0 || /### Error\b/.test(result.stdout ?? ""))
    throw new Error(
      `${command} ${args.join(" ")}\n${result.stdout}\n${result.stderr}`,
    );
  process.stdout.write(result.stdout ?? "");
  process.stderr.write(result.stderr ?? "");
  return result.stdout;
}

let server;
try {
  // 패키지 소유 소스와 개발 자료만 복사하고 설치물과 빌드 결과는 새로 만든다.
  await cp(root, library, {
    recursive: true,
    filter: (path) =>
      !/(?:^|\/)(?:node_modules|dist|output|\.playwright-cli|\.svelte-kit)(?:\/|$)/.test(
        path,
      ),
  });
  run("npm", ["install", "--no-audit", "--no-fund"], library);
  run("npm", ["run", "setup"], library);
  run("npm", ["run", "check:design-system"], library);
  run("npm", ["test"], library);
  run("npm", ["run", "check"], library);
  run(
    "npm",
    ["pack", "--loglevel=warn", "--pack-destination", sandbox],
    library,
  );
  const archive = (await readdir(sandbox)).find((name) =>
    name.endsWith(".tgz"),
  );
  assert.ok(archive, "npm pack 결과가 없습니다.");
  await cp(join(root, "scripts/fixtures/carbon-consumer"), consumer, {
    recursive: true,
  });
  const manifest = JSON.parse(
    await readFile(join(consumer, "package.json"), "utf8"),
  );
  manifest.dependencies = { "graphite-ui": `file:../${archive}` };
  await writeFile(
    join(consumer, "package.json"),
    JSON.stringify(manifest, null, 2),
  );
  run("npm", ["install", "--no-audit", "--no-fund"], consumer);
  assert.ok(
    (await realpath(join(consumer, "node_modules/graphite-ui"))).startsWith(
      await realpath(consumer),
    ),
    "소비자는 복사된 패키지를 설치해야 합니다.",
  );
  assert.ok(
    !("tailwindcss" in manifest.devDependencies),
    "소비자에게 Tailwind 빌드를 요구하지 않습니다.",
  );
  run("npm", ["run", "check"], consumer);
  run("npm", ["run", "build"], consumer);
  run("npm", ["run", "ssr"], consumer);
  if (process.argv.includes("--browser")) {
    let output = "";
    server = spawn(
      "node",
      [
        "node_modules/vite/bin/vite.js",
        "preview",
        "--host",
        "127.0.0.1",
        "--port",
        "5187",
        "--strictPort",
      ],
      { cwd: consumer, env: environment, stdio: ["ignore", "pipe", "pipe"] },
    );
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error(`미리보기 시작 실패: ${output}`)),
        30000,
      );
      const collect = (chunk) => {
        output += chunk.toString();
        if (output.includes("http://127.0.0.1:5187")) {
          clearTimeout(timeout);
          resolve();
        }
      };
      server.stdout.on("data", collect);
      server.stderr.on("data", collect);
      server.once("error", (error) => {
        clearTimeout(timeout);
        reject(error);
      });
      server.once("exit", (code) => {
        clearTimeout(timeout);
        reject(new Error(`미리보기 종료 ${code}: ${output}`));
      });
    });
    const cli = [
      "--yes",
      "--package",
      "@playwright/cli",
      "playwright-cli",
      "-s=carbon-independent",
    ];
    for (const browser of ["chrome", "webkit"]) {
      try {
        run(
          "npx",
          [...cli, "open", "http://127.0.0.1:5187", "--browser", browser],
          root,
        );
        const result = run(
          "npx",
          [...cli, "run-code", checkBrowser.toString()],
          root,
        );
        assert.match(result, /^### Result\s*$/m);
      } finally {
        run("npx", [...cli, "close"], root);
      }
    }
  }
  console.log(
    "독립 소스 빌드, tarball 설치, 소비자 타입·클라이언트 빌드·SSR 검증 완료",
  );
} finally {
  if (server && server.exitCode === null) {
    server.kill();
    await new Promise((resolve) => server.once("exit", resolve));
  }
  if (process.argv.includes("--keep")) console.log(`검증 파일: ${sandbox}`);
  else await rm(sandbox, { recursive: true, force: true });
}
