// 비교 환경에 고정한 원본에서 지정 크기의 도형만 추출한다. 배포 코드에는 React가 들어가지 않는다.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { format, resolveConfig } from "prettier";

const load = createRequire(
  resolve("output/playwright/carbon-table/package.json"),
);
const source = resolve(
  "output/playwright/carbon-table/node_modules/@carbon/icons-react",
);
const version = load(resolve(source, "package.json")).version;
assert.equal(version, "11.91.0");
const sizes = JSON.parse(
  readFileSync(new URL("./icon-sizes.json", import.meta.url), "utf8"),
);
const { createElement } = load("react");
const { renderToStaticMarkup } = load("react-dom/server");
const check = process.argv.includes("--check");
const allowed = new Set([
  "d",
  "transform",
  "data-icon-path",
  "opacity",
  "fill",
  "cx",
  "cy",
  "r",
  "fill-rule",
]);
const options = await resolveConfig("src/lib/icons/Menu.svelte");

function drawing(name, size) {
  const icon = load(resolve(source, "lib", name + ".js"));
  const svg = renderToStaticMarkup(createElement(icon, { size }));
  assert.ok(svg.includes(`viewBox="0 0 ${size} ${size}"`), name + " " + size);
  const body = svg.match(/^<svg [^>]*>(.*)<\/svg>$/)[1];
  const shapes = [];
  const remainder = body.replace(
    /<(path|circle) ([^>]+)><\/\1>/g,
    (_, tag, attributes) => {
      const shape = {};
      const unknown = attributes.replace(
        /([\w-]+)="([^"]+)"/g,
        (_, attribute, value) => {
          assert.ok(allowed.has(attribute), attribute);
          shape[attribute] = value;
          return "";
        },
      );
      assert.equal(unknown.trim(), "");
      assert.ok(tag === "path" ? shape.d : shape.r && shape.cx && shape.cy);
      shapes.push(shape);
      return "";
    },
  );
  assert.equal(remainder, "");
  assert.ok(shapes.length);
  return shapes;
}
for (const [name, list] of Object.entries(sizes)) {
  assert.match(name, /^[A-Z][a-zA-Z0-9]+$/);
  const variants = Object.fromEntries(
    list.map((size) => [size, drawing(name, size)]),
  );
  const filepath = "src/lib/icons/" + name + ".svelte";
  const contents = await format(
    `<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  @carbon/icons-react ${version} lib/${name}.js의 크기별 도형을 Svelte로 이식했다.
  생성 파일. scripts/component-reference/foundations/generate-icons.mjs로 갱신한다.
-->
<script lang="ts" module>
  const variants=${JSON.stringify(variants)} as const;
</script>
<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import Base from "carbon-icons-svelte/lib/${name}.svelte";
  import CarbonGlyph from "./CarbonGlyph.svelte";
  let {size=$bindable(),title=$bindable(),...rest}:CarbonIconProps=$props();
</script>
<CarbonGlyph base={Base} {variants} {size} {title} {rest} />`,
    { ...options, filepath },
  );
  if (check) assert.equal(readFileSync(filepath, "utf8"), contents, filepath);
  else writeFileSync(filepath, contents);
}
console.log(
  `아이콘 ${Object.keys(sizes).length}종·${Object.values(sizes).flat().length}개 조합 ${check ? "확인" : "생성"} 완료`,
);
