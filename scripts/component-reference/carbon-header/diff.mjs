import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { browserCli } from "../browser-cli.mjs";
import pixels from "./pixels.mjs";
const dir = "output/playwright/carbon-header/";
const base = process.argv.includes("--before")
  ? "before/"
  : process.argv.includes("--same-font")
    ? "same-font/"
    : process.argv.includes("--smooth")
      ? "smooth/"
      : "";
const load = (path) =>
  JSON.parse(readFileSync(dir + base + path + ".json", "utf8"));
const cases = [];
for (const mode of ["global", "nav", "default", "action", "search"]) {
  const kind = ["action", "search"].includes(mode) ? "svelte" : "react";
  const originals = load(mode + "-" + kind).samples;
  const alt =
    mode === "search" && base !== "before/" ? load("search-react") : null;
  if (alt && alt.errors.length) throw new Error(alt.errors.join(", "));
  for (const { key, file, state, metrics } of load(mode + "-graphite")
    .samples) {
    const original = originals.find((entry) => entry.key === key);
    const targets = [];
    for (const [name, m] of Object.entries(original.metrics)) {
      if (!m?.width) continue;
      if (["menu", "global", "disabled", "search"].includes(name))
        targets.push([name, m.x, m.y, m.width, m.height]);
      // 텍스트 너비의 영향을 피하고자 16px 뒤쪽 아이콘은 끝 40px에서 비교한다.
      if (["account", "add", "dropdown"].includes(name))
        targets.push([name, m.x + m.width - 40, m.y, 40, m.height]);
    }
    if (!existsSync(dir + base + file)) throw new Error(key + " 캡처 누락");
    let alternate;
    if (alt && ["cleared", "hover"].includes(state)) {
      const source =
        state === "hover" ? alt.samples.find((x) => x.key === key) : original;
      alternate = [
        base + source.file,
        source.metrics.search.x,
        metrics.search.x,
      ];
    }
    cases.push([key, base + original.file, base + file, targets, alternate]);
  }
}
const cli = browserCli("carbon-header-pixels");
try {
  cli("open", "about:blank");
  const raw = cli(
    "run-code",
    "async page=>(" +
      pixels.toString() +
      ")(page," +
      JSON.stringify(cases) +
      ")",
  );
  const result = JSON.parse(raw.split("### Result\n")[1].split("\n### ")[0]);
  writeFileSync(dir + base + "pixels.json", JSON.stringify(result, null, 2));
  console.log(Object.keys(result).length + "개 비교 완료");
} finally {
  cli("close");
}
