import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const check = process.argv.includes("--check");
const generatedNotice =
  "<!-- references/pictograms/export.mjs로 생성한 파일입니다. 직접 수정하지 마세요. 원본과 라이선스: references/pictograms/ -->\n";
const assets = ["calendar", "group", "magnify"];
const outputs = await Promise.all(
  assets.map(async (name) => ({
    target: new URL(`../../src/pictograms/${name}.svg`, import.meta.url),
    contents:
      generatedNotice +
      (await readFile(new URL(`./svg/${name}.svg`, import.meta.url), "utf8")),
  })),
);
outputs.push({
  target: new URL("../../licenses/carbon-pictograms.txt", import.meta.url),
  contents: await readFile(new URL("./LICENSE", import.meta.url), "utf8"),
});

let failed = false;
for (const { target, contents } of outputs) {
  const path = fileURLToPath(target);
  if (check) {
    let actual;
    try {
      actual = await readFile(target, "utf8");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    if (actual !== contents) {
      failed = true;
      console.error(
        `${relative(root, path)}: 원본과 생성 결과가 다릅니다. npm run export:tokens를 실행하세요.`,
      );
    }
  } else {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(target, contents);
  }
}

if (failed) process.exitCode = 1;
else
  console.log(
    check
      ? "Carbon 픽토그램 3개와 라이선스가 원본과 일치합니다."
      : "Carbon 픽토그램 3개와 라이선스를 생성했습니다.",
  );
