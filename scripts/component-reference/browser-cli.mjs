import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const cwd = fileURLToPath(new URL("../../", import.meta.url));
export const browserCli =
  (name) =>
  (...args) => {
    const run = spawnSync(
      "npx",
      [
        "--yes",
        "--package",
        "@playwright/cli",
        "playwright-cli",
        "-s=" + name,
        ...args,
      ],
      { cwd, encoding: "utf8" },
    );
    if (run.status !== 0 || run.stdout.includes("### Error"))
      throw new Error(run.stderr + run.stdout);
    return run.stdout;
  };
