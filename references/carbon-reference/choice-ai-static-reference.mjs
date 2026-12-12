import { spawnSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// 같은 글자 문맥에서 고정 React의 개별·그룹 AI 배치를 읽는다.
export async function captureChoiceAIStaticReference(page) {
  return page.evaluate(async () => {
    await globalThis.document.fonts.ready;
    const cases = [];
    for (const theme of ["white", "g100"])
      for (const component of [
        "checkbox",
        "checkbox-group",
        "radio",
        "radio-group",
      ])
        for (const mode of ["ai", "inline-ai", "slug"]) {
          globalThis.document.documentElement.dataset.theme = theme;
          globalThis.renderChoiceAI({
            component,
            mode,
            choiceProps: { orientation: "vertical" },
          });
          await new Promise((resolve) =>
            globalThis.requestAnimationFrame(() =>
              globalThis.requestAnimationFrame(resolve),
            ),
          );
          const button = globalThis.document.querySelector(
            ".cds--ai-label__button",
          );
          const root = button.closest(".cds--ai-label");
          const owner = globalThis.document.querySelector(
            ".cds--checkbox-wrapper,.cds--radio-button-wrapper,.cds--checkbox-group,.cds--radio-button-group",
          );
          const label = owner.querySelector("legend,label");
          const box = button.getBoundingClientRect(),
            outer = root.getBoundingClientRect(),
            title = label.getBoundingClientRect(),
            css = globalThis.getComputedStyle(button);
          cases.push({
            theme,
            component,
            mode,
            expected: {
              w: box.width,
              h: box.height,
              font: css.fontSize,
              weight: css.fontWeight,
              line: css.lineHeight,
              gap: outer.left - title.right,
              dy: outer.top - title.top,
              margin: css.marginTop,
              kind: button.className.includes("button--inline")
                ? "inline"
                : "default",
              background: css.backgroundImage,
              color: css.color,
            },
          });
        }
    return cases;
  });
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const session = "choice-ai-original-static";
  const run = (...args) => {
    const result = spawnSync(
      "npx",
      [
        "--yes",
        "--package",
        "@playwright/cli",
        "playwright-cli",
        `-s=${session}`,
        ...args,
      ],
      {
        cwd: fileURLToPath(new URL("../../", import.meta.url)),
        encoding: "utf8",
        maxBuffer: 10_000_000,
      },
    );
    if (result.status !== 0 || /### Error\b/.test(result.stdout))
      throw new Error(result.stdout + result.stderr);
    return result.stdout;
  };
  run(
    "open",
    "http://127.0.0.1:5178/output/playwright/choice-ai-reference/index.html",
  );
  try {
    const output = run(
      "run-code",
      `async page => { await page.waitForFunction(()=>typeof globalThis.renderChoiceAI==='function'); return await (${captureChoiceAIStaticReference.toString()})(page); }`,
    );
    const serialized = output.match(/### Result\n([^\n]+)/)?.[1];
    if (!serialized) throw new Error("원본 브라우저 결과를 읽을 수 없습니다.");
    const cases = JSON.parse(serialized);
    await writeFile(
      new URL(
        "./upstream/choice-ai-react-1.118.0-static.json",
        import.meta.url,
      ),
      JSON.stringify(
        {
          source: "@carbon/react",
          version: "1.118.0",
          gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
          stylesVersion: "1.118.0",
          browser: "Chromium",
          fontContext: "Graphite UI sans/body-01 (Arial, sans-serif)",
          cases,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(`${cases.length}개 선택 AI 원본 배치`);
  } finally {
    run("close");
  }
}
