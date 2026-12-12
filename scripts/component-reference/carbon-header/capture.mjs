import { browserCli } from "../browser-cli.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import measure from "./measure.mjs";
const sameFont = process.argv.includes("--smooth")
  ? "smooth"
  : process.argv.includes("--same-font")
    ? "same-font"
    : null;
const folder =
  "output/playwright/carbon-header" + (sameFont ? "/" + sameFont : "");
mkdirSync(folder, { recursive: true });
const cli = browserCli(
  sameFont ? "carbon-header-font" : "carbon-header-capture",
);
const selection = process.argv.slice(2).filter((m) => !m.startsWith("--"));
const modes = selection.length
  ? selection
  : ["global", "nav", "default", "action", "search"];
try {
  cli("open", "about:blank");
  for (const mode of modes) {
    const widths =
      mode === "nav"
        ? [390, 768, 1055, 1056, 1280]
        : mode === "default"
          ? [1280]
          : [390, 768, 1280];
    const kinds =
      mode === "search"
        ? ["react", "svelte", "graphite"]
        : mode === "action"
          ? ["svelte", "graphite"]
          : ["react", "graphite"];
    for (const kind of kinds) {
      const args = [mode, kind, folder, widths, sameFont]
        .map((v) => JSON.stringify(v))
        .join(",");
      const raw = cli(
        "run-code",
        "async page=>(" + measure.toString() + ")(page," + args + ")",
      );
      const result = JSON.parse(
        raw.split("### Result\n")[1].split("\n### ")[0],
      );
      writeFileSync(
        folder + "/" + mode + "-" + kind + ".json",
        JSON.stringify(result, null, 2),
      );
      console.log(mode, kind, result.samples.length, "개 상태", result.errors);
    }
  }
} finally {
  cli("close");
}
