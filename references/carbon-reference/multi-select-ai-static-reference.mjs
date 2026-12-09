import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { multiSelectAIReferenceCases } from "./multi-select-ai-reference.mjs";

// 두 프레임워크에 같은 상태와 실제 치수 읽기를 적용해 SCSS의 우선순위를 비교한다.
export async function captureMultiSelectAIStaticReference(page, cases) {
  await page.waitForFunction(
    () => typeof globalThis.renderMultiSelectAI === "function",
  );
  await page.evaluate(() => globalThis.document.fonts.ready);
  await page.evaluate(() => {
    const host =
      globalThis.document.querySelector("[data-multi-select-ai-reference]") ??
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
      const host = globalThis.document.getElementById(
        "multi-select-ai-contract",
      );
      const field = host.matches('[role="combobox"]')
        ? host
        : host.querySelector('[role="combobox"]');
      const wrapper = field.closest(".cds--list-box,.cf-list-box");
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
      const css = globalThis.getComputedStyle(field),
        wrapperCss = globalThis.getComputedStyle(wrapper);
      const aiCss = ai && globalThis.getComputedStyle(ai);
      const generic = wrapper.querySelector("[data-multi-select-generic]");
      const status = wrapper.querySelector(
        ".cds--list-box__invalid-icon,[data-multi-select-status]",
      );
      const tag = wrapper.querySelector(".cds--tag,.cf-tag");
      const menuIcon = wrapper.querySelector(
        ".cds--list-box__menu-icon,[data-list-box-menu-icon]",
      );
      let genericText = null;
      if (!generic) {
        const walker = globalThis.document.createTreeWalker(
          wrapper,
          globalThis.NodeFilter.SHOW_TEXT,
        );
        let node;
        while ((node = walker.nextNode())) {
          if (node.nodeValue?.trim() !== "일반 장식") continue;
          const range = globalThis.document.createRange();
          range.selectNodeContents(node);
          genericText = rect(range);
          break;
        }
      }
      const pseudo = (kind) => {
        const p = globalThis.getComputedStyle(ai, kind);
        if (p.display === "none" || p.content === "none") return null;
        // 빈 가상 요소에 면적·테두리·그림자가 모두 없으면 화면에 그려지는 구분선도 없다.
        if (
          p.content === '""' &&
          (Number.parseFloat(p.width) === 0 ||
            Number.parseFloat(p.height) === 0) &&
          [
            p.borderTopWidth,
            p.borderRightWidth,
            p.borderBottomWidth,
            p.borderLeftWidth,
          ].every((value) => Number.parseFloat(value) === 0) &&
          p.boxShadow === "none"
        )
          return null;
        return {
          display: p.display,
          w: p.width,
          h: p.height,
          start: p.insetInlineStart,
          end: p.insetInlineEnd,
          top: p.insetBlockStart,
          color: p.backgroundColor,
        };
      };
      return {
        field: {
          paddingStart: css.paddingInlineStart,
          paddingEnd: css.paddingInlineEnd,
          height: rounded(field.getBoundingClientRect().height),
        },
        wrapper: {
          gradient: wrapperCss.backgroundImage,
          border:
            wrapperCss.borderBlockEndWidth === "0px"
              ? null
              : wrapperCss.borderBlockEndColor,
          borderWidth: wrapperCss.borderBlockEndWidth,
          height: rounded(box.height),
        },
        ai: ai
          ? {
              box: rect(ai),
              top: aiCss.top,
              end: aiCss.insetInlineEnd,
              transform: aiCss.transform,
              button: rect(ai.querySelector("button")),
              before: pseudo("::before"),
              after: pseudo("::after"),
            }
          : null,
        generic: generic ? rect(generic) : null,
        genericText,
        menuIcon: menuIcon
          ? {
              box: rect(menuIcon),
              svg: rect(menuIcon.querySelector("svg")),
              fill: globalThis.getComputedStyle(menuIcon.querySelector("svg"))
                .fill,
            }
          : null,
        status: status ? rect(status) : null,
        tag: tag ? rect(tag) : null,
      };
    };
    for (const theme of ["white", "g100"])
      for (const direction of ["ltr", "rtl"])
        for (const item of cases) {
          globalThis.document.documentElement.dataset.theme = theme;
          globalThis.document.documentElement.dir = direction;
          globalThis.renderMultiSelectAI({
            component: item.component,
            mode: item.mode,
            controlProps: item.props,
          });
          await frame();
          await Promise.all(
            globalThis.document
              .getAnimations()
              .filter(
                (animation) =>
                  animation.effect?.getTiming().iterations !== Infinity,
              )
              .map((animation) => animation.finished.catch(() => {})),
          );
          if (!globalThis.document.getElementById("multi-select-ai-contract"))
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
    ? "multi-select-ai-ported-static"
    : "multi-select-ai-original-static";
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
      ? "http://127.0.0.1:5178/scripts/component-preview.html?component=multi-select-ai-reference"
      : "http://127.0.0.1:5178/output/playwright/multi-select-ai-reference/index.html",
  );
  try {
    const result = run(
      "run-code",
      "async page => { await page.setViewportSize({width:1280,height:1000}); return await (" +
        captureMultiSelectAIStaticReference.toString() +
        ")(page," +
        JSON.stringify(multiSelectAIReferenceCases) +
        "); }",
    );
    const serialized = result.match(/### Result\n([^\n]+)/)?.[1];
    if (!serialized)
      throw new Error("입력 AI 원본 치수 결과를 읽을 수 없습니다.");
    const cases = JSON.parse(serialized);
    if (check) {
      await writeFile(
        new URL(
          "../../output/playwright/multi-select-ai-reference/ported-static.json",
          import.meta.url,
        ),
        JSON.stringify(cases, null, 2) + "\n",
      );
      const original = JSON.parse(
        await readFile(
          new URL(
            "./upstream/multi-select-ai-react-1.118.0-static.json",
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
      await writeFile(
        new URL(
          "../../output/playwright/multi-select-ai-reference/differences.json",
          import.meta.url,
        ),
        JSON.stringify(differences, null, 2) + "\n",
      );
      if (differences.length)
        throw new Error(JSON.stringify(differences.slice(0, 16), null, 2));
      console.log(
        cases.length + "개 이식판 입력 AI 정적 배치가 실제 React와 같습니다.",
      );
    } else {
      await writeFile(
        new URL(
          "./upstream/multi-select-ai-react-1.118.0-static.json",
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
