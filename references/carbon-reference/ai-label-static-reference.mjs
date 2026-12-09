import { spawnSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// 고정 원본을 매 상태마다 처음 열어 CSS 우선순위까지 실제 브라우저에서 읽는다.
export async function captureAILabelStaticReference(page) {
  return page.evaluate(async () => {
    const cases = [];
    const frame = () =>
      new Promise((resolve) =>
        globalThis.requestAnimationFrame(() =>
          globalThis.requestAnimationFrame(resolve),
        ),
      );
    for (const direction of ["ltr", "rtl"])
      for (const align of [
        "top",
        "top-start",
        "top-end",
        "bottom",
        "bottom-start",
        "bottom-end",
        "left",
        "left-start",
        "left-end",
        "right",
        "right-start",
        "right-end",
      ])
        for (const caret of [true, false])
          for (const isTabTip of [false, true]) {
            globalThis.setAILabelProps({
              key: [direction, align, caret, isTabTip].join("/"),
              defaultOpen: true,
              autoAlign: false,
              align,
              caret,
              isTabTip,
            });
            await frame();
            const root = globalThis.document.querySelector(
              '[data-testid="static-ai-label"]',
            );
            if (
              root?.querySelector("button")?.getAttribute("aria-expanded") !==
              "true"
            )
              throw new Error("원본 설명이 처음 열린 상태가 아닙니다.");
            root.dir = direction;
            root.style.cssText =
              "position:fixed;left:400px;top:300px;width:24px;height:24px;display:block;--cds-popover-offset:13px;";
            const panel = root.querySelector(".cds--ai-label-content");
            panel.style.cssText = "inline-size:280px;block-size:180px;";
            const measure = (node) => {
              const box = node.getBoundingClientRect();
              return {
                x: Math.round((box.x - 400) * 1000) / 1000,
                y: Math.round((box.y - 300) * 1000) / 1000,
                w: box.width,
                h: box.height,
              };
            };
            const arrow = measure(root.querySelector(".cds--popover-caret"));
            cases.push({
              direction,
              align,
              caret,
              isTabTip,
              expected: {
                panel: measure(panel),
                radius: globalThis.getComputedStyle(panel).borderRadius,
                arrow: arrow.w && arrow.h ? arrow : null,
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
  const session = "ai-label-original-static";
  const url =
    "http://127.0.0.1:5178/output/playwright/ai-label-reference/index.html";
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
  run("open", url);
  try {
    const output = run(
      "run-code",
      `async page => { await page.setViewportSize({width:1280,height:1000}); await page.waitForFunction(()=>typeof window.setAILabelProps==='function'); return await (${captureAILabelStaticReference.toString()})(page); }`,
    );
    const serialized = output.match(/### Result\n([^\n]+)/)?.[1];
    if (!serialized) throw new Error("원본 브라우저 결과를 읽을 수 없습니다.");
    const cases = JSON.parse(serialized);
    const reference = {
      source: "@carbon/react",
      version: "1.118.0",
      gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
      stylesVersion: "1.118.0",
      browser: "Chromium",
      fixture: {
        anchor: { x: 400, y: 300, width: 24, height: 24 },
        surface: { width: 280, height: 180 },
        offset: 13,
        autoAlign: false,
        defaultOpen: true,
      },
      cases,
    };
    const file = new URL(
      "./upstream/ai-label-react-1.118.0-static.json",
      import.meta.url,
    );
    await writeFile(file, JSON.stringify(reference, null, 2) + "\n");
    console.log(`${cases.length}개 원본 정적 배치: ${fileURLToPath(file)}`);
  } finally {
    run("close");
  }
}
