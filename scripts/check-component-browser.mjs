import { spawnSync } from "node:child_process";
import { readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// 실행 중인 preview 화면에 저장한 조작을 반복한다. 서비스 데이터는 사용하지 않는다.
const testRoot = new URL("./component-tests/", import.meta.url);
const requested = process.argv.slice(2);
const names = requested.length
  ? requested
  : (await readdir(testRoot))
      .filter((name) => name.endsWith(".mjs"))
      .map((name) => name.slice(0, -4));
for (const name of names) {
  if (!/^[a-z][a-z0-9-]*$/.test(name))
    throw new Error("검증 이름이 올바르지 않습니다.");
  const { default: check } = await import(new URL(`${name}.mjs`, testRoot));
  let failed = false;
  for (const args of [
    [
      "open",
      `http://127.0.0.1:5178/scripts/component-preview.html?component=${name}`,
    ],
    ["run-code", check.toString()],
    ["close"],
  ]) {
    if (failed && args[0] !== "close") continue;
    const result = spawnSync(
      "npx",
      [
        "--yes",
        "--package",
        "@playwright/cli",
        "playwright-cli",
        `-s=component-${name}`,
        ...args,
      ],
      {
        cwd: fileURLToPath(new URL("../", import.meta.url)),
        encoding: "utf8",
      },
    );
    process.stdout.write(result.stdout ?? "");
    process.stderr.write(result.stderr ?? "");
    if (
      result.status !== 0 ||
      /### Error\b/.test(result.stdout ?? "") ||
      (args[0] === "run-code" && !/^### Result\s*$/m.test(result.stdout ?? ""))
    )
      failed = true;
  }
  if (failed) process.exit(1);
}
