import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { inputAIReferenceCases } from "./text-input-ai-reference.mjs";

// 두 프레임워크에 같은 상태와 실제 치수 읽기를 적용해 SCSS의 우선순위를 비교한다.
export async function captureInputAIStaticReference(page, cases) {
  await page.waitForFunction(
    () => typeof globalThis.renderInputAI === "function",
  );
  await page.evaluate(() => globalThis.document.fonts.ready);
  await page.evaluate(() => {
    const host =
      globalThis.document.querySelector("[data-input-ai-reference]") ??
      globalThis.document.getElementById("root");
    host.style.inlineSize = "280px";
  });
  return page.evaluate(async (cases) => {
    const output = [];
    const frame = () =>
      new Promise((resolve) =>
        globalThis.requestAnimationFrame(() =>
          globalThis.requestAnimationFrame(resolve),
        ),
      );
    const rounded = (value) => Math.round(value * 1000) / 1000;
    const measure = () => {
      const field = globalThis.document.getElementById("input-ai-contract");
      const wrapper = field.closest(
        ".cds--text-input__field-wrapper,.cf-text-input-field-wrapper,.cds--text-area__wrapper,.cf-text-area-wrapper",
      );
      const ai = wrapper.querySelector(".cds--ai-label,.cf-ai-label");
      const box = wrapper.getBoundingClientRect();
      const rect = (node) => {
        const r = node.getBoundingClientRect();
        return {
          end: rounded(
            globalThis.document.documentElement.dir === "rtl"
              ? r.left - box.left
              : box.right - r.right,
          ),
          y: rounded(r.y - box.y),
          w: rounded(r.width),
          h: rounded(r.height),
        };
      };
      const css = globalThis.getComputedStyle(field);
      const wrapperCss = globalThis.getComputedStyle(wrapper);
      const aiCss = ai && globalThis.getComputedStyle(ai);
      const generic = wrapper.querySelector("[data-input-generic]");
      return {
        field: {
          paddingEnd: css.paddingInlineEnd,
          gradient: css.backgroundImage,
          border:
            css.borderBlockEndWidth === "0px" ? null : css.borderBlockEndColor,
          borderWidth: css.borderBlockEndWidth,
        },
        wrapper: {
          gradient: wrapperCss.backgroundImage,
          border:
            wrapperCss.borderBlockEndWidth === "0px"
              ? null
              : wrapperCss.borderBlockEndColor,
        },
        ai: ai
          ? {
              box: rect(ai),
              top: aiCss.top,
              end: aiCss.insetInlineEnd,
              transform: aiCss.transform,
              button: rect(ai.querySelector("button")),
            }
          : null,
        generic: generic ? rect(generic) : null,
      };
    };
    for (const theme of ["white", "g100"])
      for (const direction of ["ltr", "rtl"])
        for (const item of cases) {
          globalThis.document.documentElement.dataset.theme = theme;
          globalThis.document.documentElement.dir = direction;
          globalThis.renderInputAI({
            component: item.component,
            mode: item.mode,
            inputProps: item.props,
          });
          await frame();
          if (!globalThis.document.getElementById("input-ai-contract"))
            throw new Error("원본 입력이 없습니다: " + JSON.stringify(item));
          output.push({ theme, direction, ...item, expected: measure() });
        }
    return output;
  }, cases);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const check = process.argv.includes("--check");
  const session = check
    ? "text-input-ai-ported-static"
    : "text-input-ai-original-static";
  const run = (...args) => {
    const result = spawnSync(
      "npx",
      [
        "--yes",
        "--package",
        "@playwright/cli",
        "playwright-cli",
        "-s=" + session,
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
    check
      ? "http://127.0.0.1:5178/scripts/component-preview.html?component=text-input-ai-reference"
      : "http://127.0.0.1:5178/output/playwright/text-input-ai-reference/index.html",
  );
  try {
    const result = run(
      "run-code",
      "async page => { await page.setViewportSize({width:1280,height:1000}); return await (" +
        captureInputAIStaticReference.toString() +
        ")(page," +
        JSON.stringify(inputAIReferenceCases) +
        "); }",
    );
    const serialized = result.match(/### Result\n([^\n]+)/)?.[1];
    if (!serialized)
      throw new Error("입력 AI 원본 치수 결과를 읽을 수 없습니다.");
    const cases = JSON.parse(serialized);
    if (check) {
      const original = JSON.parse(
        await readFile(
          new URL(
            "./upstream/text-input-ai-react-1.118.0-static.json",
            import.meta.url,
          ),
          "utf8",
        ),
      );
      const differences = [];
      const compare = (expected, actual, path) => {
        if (typeof expected === "number" && typeof actual === "number") {
          if (Math.abs(expected - actual) > 0.15)
            differences.push({ path, expected, actual });
        } else if (
          expected &&
          actual &&
          typeof expected === "object" &&
          typeof actual === "object"
        ) {
          for (const key of Object.keys(expected))
            compare(expected[key], actual[key], path + "." + key);
        } else if (expected !== actual)
          differences.push({ path, expected, actual });
      };
      compare(original.cases, cases, "cases");
      if (differences.length)
        throw new Error(JSON.stringify(differences.slice(0, 16), null, 2));
      console.log(
        cases.length + "개 이식판 입력 AI 정적 배치가 실제 React와 같습니다.",
      );
    } else {
      await writeFile(
        new URL(
          "./upstream/text-input-ai-react-1.118.0-static.json",
          import.meta.url,
        ),
        JSON.stringify(
          {
            source: "@carbon/react",
            version: "1.118.0",
            gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
            stylesVersion: "1.118.0",
            browser: "Chromium",
            fixture: { width: 280 },
            cases,
          },
          null,
          2,
        ) + "\n",
      );
      console.log(cases.length + "개 원본 입력 AI 정적 배치를 저장했습니다.");
    }
  } finally {
    run("close");
  }
}
