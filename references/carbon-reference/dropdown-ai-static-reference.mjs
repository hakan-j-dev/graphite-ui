import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dropdownAIReferenceCases } from "./dropdown-ai-reference.mjs";

// 같은 실제 필드 폭에서 원본 SCSS와 이식한 AI 장식의 치수·그라데이션을 비교한다.
export async function captureDropdownAIStaticReference(page, cases) {
  await page.waitForFunction(
    () => typeof globalThis.renderDropdownAI === "function",
  );
  await page.evaluate(() => globalThis.document.fonts.ready);
  await page.evaluate(() => {
    const host =
      globalThis.document.querySelector("[data-dropdown-ai-reference]") ??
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
    const round = (value) => Math.round(value * 1000) / 1000;
    const measure = (component) => {
      const root = globalThis.document.querySelector(
        "[data-dropdown-ai-reference] [data-list-box],#root .cds--list-box",
      );
      const field = root.querySelector(
        component === "combo"
          ? "input[role=combobox]"
          : "button[role=combobox]",
      );
      if (!field) throw new Error("목록 필드를 찾을 수 없습니다.");
      const ai = root.querySelector(".cds--ai-label,.cf-ai-label");
      const box = root.getBoundingClientRect();
      const rect = (node) => {
        const r = node.getBoundingClientRect();
        return {
          end: round(
            globalThis.document.documentElement.dir === "rtl"
              ? r.left - box.left
              : box.right - r.right,
          ),
          y: round(r.y - box.y),
          w: round(r.width),
          h: round(r.height),
        };
      };
      const css = globalThis.getComputedStyle(field);
      const rootCSS = globalThis.getComputedStyle(root);
      const aiCSS = ai && globalThis.getComputedStyle(ai);
      const visibleBorder = [css, rootCSS].find(
        (style) =>
          parseFloat(style.borderBlockEndWidth) > 0 &&
          style.borderBlockEndColor !== "rgba(0, 0, 0, 0)",
      );
      const pseudo = (kind) => {
        const p = globalThis.getComputedStyle(ai, kind);
        if (
          p.display === "none" ||
          ["none", "normal"].includes(p.content) ||
          parseFloat(p.width) === 0 ||
          p.backgroundColor === "rgba(0, 0, 0, 0)"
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
      const status = root.querySelector(
        ".cds--list-box__invalid-icon,[data-list-box-status]",
      );
      const generic = root.querySelector("[data-dropdown-generic]");
      return {
        surface: {
          h: round(box.height),
          gradient: rootCSS.backgroundImage,
          // 기존 Dropdown은 필드가, 공용 ListBox는 루트가 실제 배경을 소유한다.
          background:
            css.backgroundColor === "rgba(0, 0, 0, 0)"
              ? rootCSS.backgroundColor
              : css.backgroundColor,
          border: visibleBorder ? visibleBorder.borderBlockEndColor : null,
          borderWidth: visibleBorder
            ? visibleBorder.borderBlockEndWidth
            : "0px",
        },
        field: {
          paddingEnd: css.paddingInlineEnd,
          h: round(field.getBoundingClientRect().height),
        },
        ai: ai
          ? {
              box: rect(ai),
              top: aiCSS.top,
              end: aiCSS.insetInlineEnd,
              transform: aiCSS.transform,
              button: rect(ai.querySelector("button")),
              before: pseudo("::before"),
              after: pseudo("::after"),
            }
          : null,
        generic: generic ? rect(generic) : null,
        status: status ? rect(status) : null,
      };
    };
    for (const theme of ["white", "g100"])
      for (const direction of ["ltr", "rtl"])
        for (const item of cases) {
          globalThis.document.documentElement.dataset.theme = theme;
          globalThis.document.documentElement.dir = direction;
          globalThis.renderDropdownAI({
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
          output.push({
            theme,
            direction,
            ...item,
            expected: measure(item.component),
          });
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
    ? "dropdown-ai-ported-static"
    : "dropdown-ai-original-static";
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
      ? "http://127.0.0.1:5178/scripts/component-preview.html?component=dropdown-ai-reference"
      : "http://127.0.0.1:5178/output/playwright/dropdown-ai-reference/index.html",
  );
  try {
    const result = run(
      "run-code",
      "async page => { await page.setViewportSize({width:1280,height:1000}); return await (" +
        captureDropdownAIStaticReference.toString() +
        ")(page," +
        JSON.stringify(dropdownAIReferenceCases) +
        "); }",
    );
    const serialized = result.match(/### Result\n([^\n]+)/)?.[1];
    if (!serialized)
      throw new Error("목록 AI 원본 치수 결과를 읽을 수 없습니다.");
    const cases = JSON.parse(serialized);
    const path = new URL(
      "./upstream/dropdown-ai-react-1.118.0-static.json",
      import.meta.url,
    );
    if (check) {
      const original = JSON.parse(await readFile(path, "utf8"));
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
      if (differences.length) {
        await writeFile(
          new URL(
            "../../output/playwright/dropdown-ai-static-differences.json",
            import.meta.url,
          ),
          JSON.stringify(differences, null, 2) + "\n",
        );
        throw new Error(JSON.stringify(differences.slice(0, 24), null, 2));
      }
      console.log(
        cases.length + "개 이식판 목록 AI 정적 배치가 실제 React와 같습니다.",
      );
    } else {
      await writeFile(
        path,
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
      console.log(cases.length + "개 원본 목록 AI 정적 배치를 저장했습니다.");
    }
  } finally {
    run("close");
  }
}
