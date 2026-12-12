import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { browserCli } from "../browser-cli.mjs";
import { folder, prepare } from "./prepare.mjs";
import { styles, graphics, movement } from "./measure.mjs";

const catalog = await prepare();
const { sources, reference, icons, roles, selected, legacyRoles } = catalog;
const widths = [
  390, 671, 672, 673, 768, 1055, 1056, 1057, 1280, 1311, 1312, 1313, 1583, 1584,
  1585,
];
const cli = browserCli("graphite-foundations");
const save = (name, data) =>
  writeFileSync(folder + "/" + name + ".json", JSON.stringify(data, null, 2));
function capture(fn, name, ...args) {
  const command =
    "async page=>(" +
    fn.toString() +
    ")(page,..." +
    JSON.stringify([folder, ...args]) +
    ")";
  const data = JSON.parse(
    cli("run-code", command).split("### Result\n")[1].split("\n### ")[0],
  );
  save(name, data);
  return data;
}
const data = {};
try {
  cli("open", "about:blank");
  for (const kind of ["carbon", "theme", "prebuilt", "svelte"])
    data[kind] = capture(styles, kind, kind, widths);
  data.base = capture(graphics, "original-icons", true);
  data.graphics = capture(graphics, "icons", false);
  data.movement = capture(movement, "motion");
} finally {
  cli("close");
}

const differences = [];
const check = (group, key, original, actual) => {
  if (original == null && actual == null && group === "color")
    throw new Error(key + " 색상 선언이 없습니다.");
  if (JSON.stringify(original) !== JSON.stringify(actual))
    differences.push({ group, key, original, actual });
};
// 웹 Type sets의 고정 제목은 배포 CSS의 반올림된 행간과 따로 판정한다.
const webHeadings = {
  "heading-06": ["42px", "50px"],
  "productive-heading-06": ["42px", "50px"],
  "heading-07": ["54px", "64px"],
  "productive-heading-07": ["54px", "64px"],
};
const webComparison = [];
const stats = {};
const properties = [
  "size",
  "weight",
  "lineHeight",
  "letterSpacing",
  "family",
  "sampleWidth",
  "textRendering",
  "webkitFontSmoothing",
];
for (const kind of ["prebuilt", "theme"]) {
  const sample = data[kind];
  assert.deepEqual(
    sample.helperWeights,
    { "type-helper-text-01": "400", "type-helper-text-02": "400" },
    "부모가 600이어도 웹 도움말은 Regular",
  );
  let colors = 0,
    rows = 0;
  for (const [condition, values] of Object.entries(data.carbon.colors)) {
    for (const [key, value] of Object.entries(values)) {
      check(
        "color",
        [kind, condition, key],
        value,
        sample.colors[condition][key],
      );
      colors++;
    }
  }
  for (const width of widths) {
    for (const mode of ["default", "shared"]) {
      const original = data.carbon.typography[width][mode],
        actual = sample.typography[width][mode];
      const available = kind === "prebuilt" ? selected : roles;
      assert.equal(Object.keys(actual).length, available.length + 1);
      for (const name of ["body", ...available]) {
        for (const [i, prop] of properties.entries()) {
          const group =
            i >= 6
              ? "rendering"
              : name === "body"
                ? "reset"
                : i >= 4
                  ? mode === "shared"
                    ? "sharedFont"
                    : "defaultFont"
                  : "type";
          const expected =
            webHeadings[name]?.[{ size: 0, lineHeight: 1 }[prop]];
          if (expected && original[name][i] !== expected)
            webComparison.push({
              kind,
              width,
              mode,
              name,
              prop,
              web: expected,
              carbon: original[name][i],
              graphite: actual[name][i],
            });
          check(
            group,
            [kind, width, mode, name, prop],
            expected ?? original[name][i],
            actual[name][i],
          );
        }
        rows++;
      }
    }
  }
  stats[kind] = { colors, rows };
}
const { easings, durations, disclosure, contextual } = reference;
const easing = (preset, open) => {
  const { name, mode } = open ? preset.enterEasing : preset.exitEasing;
  return easings[name][mode];
};
for (const [i, sample] of data.movement.entries()) {
  const verify = (key, expected, value) =>
    check("motion", [i, key], expected, value);
  verify("reduced", i === 1, sample.reduced);
  verify("durations", durations, sample.durations);
  verify("easings", easings, sample.easings);
  verify(
    "panel",
    [durations["moderate-02"], easings.standard.productive],
    sample.panel,
  );
  for (const event of sample.events) {
    const { open } = event;
    verify(
      [open, "disclosure"],
      i ? 0 : parseFloat(durations[disclosure.duration]),
      event.disclosure,
    );
    for (const [target, value] of event.samples)
      if (Math.abs(target - value) > 0.00001)
        verify([open, "easing"], target, value);
    verify(
      [open, "menu"],
      i
        ? null
        : [
            parseFloat(durations[contextual.duration]),
            easing(contextual, open),
          ],
      event.menu,
    );
    const frames = (
      open
        ? [contextual.exit, contextual.enter]
        : [contextual.enter, contextual.exit]
    ).map(({ opacity, transform }) => ({
      opacity: String(opacity),
      transform,
    }));
    verify([open, "frames"], i ? undefined : frames, event.keyframes);
    verify(
      [open, "completed"],
      [1, open ? "open" : "closed", !open, String(!open)],
      [event.completed, event.state, event.inert, event.hidden],
    );
  }
}
assert.equal(data.graphics.length, icons.samples.length);
const different = data.graphics.filter((row) => row.pixels);
const baseline = data.base.filter((row) => row.pixels);
assert.equal(data.graphics.filter((row) => row.changed).length, 55);
assert.deepEqual(
  baseline.map((row) => [row.name, row.size]),
  data.graphics.filter((row) => row.changed).map((row) => [row.name, row.size]),
);
assert.ok(
  data.graphics.every((row) => !row.changed || row.sameGeometry),
  "교체한 도형의 원본 좌표를 확인하세요.",
);
const summary = {
  sources,
  widths,
  stats,
  webHeadings,
  helperWeights: Object.fromEntries(
    ["carbon", "theme", "prebuilt"].map((kind) => [
      kind,
      data[kind].helperWeights,
    ]),
  ),
  roles: roles.length,
  missingPrebuilt: roles.filter((name) => !selected.includes(name)),
  legacyRoles,
  counts: Object.fromEntries(
    [
      "color",
      "type",
      "motion",
      "rendering",
      "sharedFont",
      "defaultFont",
      "reset",
    ].map((group) => [
      group,
      differences.filter((d) => d.group === group).length,
    ]),
  ),
  icons: {
    available: icons.available,
    matched: icons.matched,
    samples: data.graphics.length,
    baseline: baseline.length,
    baselineInterior: baseline.filter((row) => row.interior).length,
    baselineBySize: Object.fromEntries(
      [16, 20, 24, 32].map((size) => [
        size,
        baseline.filter((row) => row.size === size).length,
      ]),
    ),
    geometry: data.graphics.filter((row) => !row.sameGeometry).length,
    different: different.length,
    inside: different.filter((row) => row.interior).length,
    bySize: Object.fromEntries(
      [16, 20, 24, 32].map((size) => [
        size,
        different.filter((row) => row.size === size).map((row) => row.name),
      ]),
    ),
  },
};
save("web-headings", webComparison);
save("summary", summary);
save("differences", differences);
console.log(
  folder + "/summary.json",
  summary.counts,
  summary.icons.different,
  "개 아이콘 크기 조합에서 픽셀 차이",
);
if (
  summary.counts.color ||
  summary.counts.type ||
  summary.counts.motion ||
  summary.counts.rendering ||
  summary.counts.sharedFont ||
  different.length
)
  process.exitCode = 1;
