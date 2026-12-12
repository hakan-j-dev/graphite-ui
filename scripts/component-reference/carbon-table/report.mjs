import { readFileSync, writeFileSync } from "node:fs";
const root = new URL(
  "../../../output/playwright/carbon-table/",
  import.meta.url,
);
const read = (name) => readFileSync(new URL(name, root));
const report = JSON.parse(read("report.json"));
const samples = report.data.filter((row) => row.start);
const images = {};
for (const { kind, width } of samples) {
  for (const state of ["", "-areas", "-selected", "-open"]) {
    const key = `${width}-${kind}${state}`;
    images[key] =
      "data:image/png;base64," + read(key + ".png").toString("base64");
  }
}
const template = readFileSync(new URL("report.html", import.meta.url), "utf8");
writeFileSync(
  new URL("index.html", root),
  template.replace("/* 결과 */ null", () =>
    JSON.stringify({ samples, images }),
  ),
);

const { results } = JSON.parse(read("core.json"));
const { coreComponents: names } = JSON.parse(
  readFileSync(
    new URL("../../../docs/component-parity.json", import.meta.url),
    "utf8",
  ),
);
for (const { kind, width } of results)
  for (const suffix of ["core", "modal"]) {
    const key = `${width}-${kind}-${suffix}`;
    images[key] =
      "data:image/png;base64," + read(key + ".png").toString("base64");
  }
const gallery = readFileSync(
  new URL("../carbon-core/report.html", import.meta.url),
  "utf8",
);
writeFileSync(
  new URL("core.html", root),
  gallery.replace("/* 결과 */ null", () =>
    JSON.stringify({ results, images, names, table: samples }),
  ),
);
