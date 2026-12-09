import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const multiSelectMenuReferenceCases = ["multi", "filterable"].flatMap(
  (component) =>
    [
      { mode: "none", props: {} },
      { mode: "ai", props: {} },
      { mode: "ai", props: { selected: true } },
      { mode: "revert", props: { selected: true } },
      { mode: "ai", props: { fluid: true } },
      { mode: "ai", props: { fluid: true, selected: true } },
      { mode: "ai", props: { fluid: true, condensed: true } },
      ...["xs", "sm", "xl"].map((size) => ({ mode: "ai", props: { size } })),
      { mode: "ai", props: { type: "inline" } },
      { mode: "none", props: { light: true } },
      { mode: "none", props: {}, layer: 2 },
      { mode: "none", props: {}, layer: 3 },
      { mode: "none", props: { light: true }, layer: 2 },
      { mode: "none", props: { light: true }, layer: 3 },
    ].map((entry) => ({ component, ...entry })),
);
// 두 프레임워크에 같은 상태와 실제 치수 읽기를 적용해 SCSS의 우선순위를 비교한다.
export async function captureMultiSelectMenuStaticReference(page, cases) {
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
  const output = [];
  for (const theme of ["white", "g100"])
    for (const direction of ["ltr", "rtl"])
      for (const item of cases) {
        await page.evaluate(
          ({ theme, direction, item }) => {
            globalThis.document.documentElement.dataset.theme = theme;
            globalThis.document.documentElement.dir = direction;
            const host =
              globalThis.document.querySelector(
                "[data-multi-select-ai-reference]",
              ) ?? globalThis.document.getElementById("root");
            host.dataset.layer = String(item.layer ?? 1);
            host.classList.toggle("cds--layer-two", item.layer === 2);
            host.classList.toggle("cds--layer-three", item.layer === 3);
            globalThis.renderMultiSelectAI({
              referenceContext: [theme, direction, item.layer ?? 1],
              component: item.component,
              mode: item.mode,
              controlProps: item.props,
            });
          },
          { theme, direction, item },
        );
        const host = page.locator("#multi-select-ai-contract");
        const field =
          (await host.getAttribute("role")) === "combobox"
            ? host
            : host.getByRole("combobox");
        // 고정 Svelte의 light 속성은 React에서 제거되어 원본의 남아 있는 공식 SCSS 클래스로 대조한다.
        if (item.props.light)
          await field.evaluate((node) =>
            node
              .closest(".cds--list-box")
              ?.classList.add("cds--list-box--light"),
          );
        await field.click();
        await page.getByRole("listbox").waitFor();
        // React의 선택된 항목 자동 강조와 고정 Svelte의 열기 계약을 바꾸지 않고 같은 강조 상태로 비교한다.
        if (item.component === "multi" && item.props.selected)
          await field.press("Home");
        await page.mouse.move(0, 0);
        await page.evaluate(async () => {
          await new Promise((resolve) =>
            globalThis.requestAnimationFrame(() =>
              globalThis.requestAnimationFrame(resolve),
            ),
          );
          await Promise.all(
            globalThis.document
              .getAnimations()
              .filter(
                (animation) =>
                  animation.effect?.getTiming().iterations !== Infinity,
              )
              .map((animation) => animation.finished.catch(() => {})),
          );
        });
        const expected = await page.getByRole("listbox").evaluate((menu) => {
          const round = (value) => Math.round(value * 1000) / 1000;
          const css = globalThis.getComputedStyle(menu);
          const dimension = (node, base) => {
            const r = node.getBoundingClientRect();
            return {
              x: round(r.x - base.x),
              y: round(r.y - base.y),
              w: round(r.width),
              h: round(r.height),
            };
          };
          const fields = (node) => {
            const c = globalThis.getComputedStyle(node);
            return {
              color: c.color,
              fontSize: c.fontSize,
              fontWeight: c.fontWeight,
              lineHeight: c.lineHeight,
              paddingStart: c.paddingInlineStart,
              paddingEnd: c.paddingInlineEnd,
              borderTopWidth: c.borderTopWidth,
              borderTopColor: c.borderTopColor,
              background: c.backgroundColor,
            };
          };
          return {
            menu: {
              width: round(menu.getBoundingClientRect().width),
              background: css.backgroundColor,
              maxHeight: css.maxHeight,
              // Tailwind의 투명한 0크기 그림자는 제외하고 실제로 그리는 그림자만 비교한다.
              shadow: css.boxShadow.replace(
                /^(?:rgba\(0, 0, 0, 0\) 0px 0px 0px 0px, )+/,
                "",
              ),
            },
            rows: [...menu.querySelectorAll('[role="option"]')].map((row) => {
              const option = row.querySelector(
                ".cds--list-box__menu-item__option,[data-list-box-option]",
              );
              const label = option.querySelector("label"),
                span = label.querySelector(".cds--checkbox-label-text,span");
              // React Text의 dir=auto는 고정 Svelte Checkbox에 없는 동작이다.
              // 글자 잉크만 같은 상속 방향에서 읽고 원본 속성은 즉시 복원한다.
              const originalDirection = span.getAttribute("dir");
              if (originalDirection === "auto") span.removeAttribute("dir");
              const glyph = globalThis.document.createRange();
              glyph.selectNodeContents(span);
              const glyphBox = dimension(glyph, label.getBoundingClientRect());
              if (originalDirection === "auto")
                span.setAttribute("dir", originalDirection);
              const before = globalThis.getComputedStyle(label, "::before"),
                after = globalThis.getComputedStyle(label, "::after");
              return {
                row: {
                  h: round(row.getBoundingClientRect().height),
                  ...fields(row),
                },
                option: {
                  box: dimension(option, row.getBoundingClientRect()),
                  ...fields(option),
                },
                label: {
                  box: dimension(label, option.getBoundingClientRect()),
                  ...fields(label),
                },
                glyph: glyphBox,
                text: {
                  box: dimension(span, label.getBoundingClientRect()),
                  ...fields(span),
                },
                // 배경으로 채운 체크 상태의 투명·없는 테두리는 같은 미표시 경계로 비교한다.
                before: {
                  top: before.top,
                  // 같은 경계를 inset과 margin으로 나눠 표현한 경우 실제 시작 위치로 비교한다.
                  start: `${round(Number.parseFloat(before.insetInlineStart) + Number.parseFloat(before.marginInlineStart))}px`,
                  marginTop: before.marginTop,
                  w: before.width,
                  h: before.height,
                  color: before.backgroundColor,
                  border:
                    before.borderTopStyle === "none" ||
                    before.borderTopWidth === "0px" ||
                    before.borderTopColor === "rgba(0, 0, 0, 0)"
                      ? null
                      : before.borderTopColor,
                },
                after: {
                  top: after.top,
                  start: after.insetInlineStart,
                  marginTop: after.marginTop,
                  w: after.width,
                  h: after.height,
                  color: after.borderBottomColor,
                  transform: after.transform,
                },
              };
            }),
          };
        });
        output.push({ theme, direction, ...item, expected });
      }
  return output;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const check = process.argv.includes("--check");
  const session = check
    ? "multi-select-menu-ported-static"
    : "multi-select-menu-original-static";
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
        captureMultiSelectMenuStaticReference.toString() +
        ")(page," +
        JSON.stringify(multiSelectMenuReferenceCases) +
        "); }",
    );
    const serialized = result.match(/### Result\n([^\n]+)/)?.[1];
    if (!serialized)
      throw new Error("입력 AI 원본 치수 결과를 읽을 수 없습니다.");
    const cases = JSON.parse(serialized);
    if (check) {
      await writeFile(
        new URL(
          "../../output/playwright/multi-select-ai-reference/ported-menu-static.json",
          import.meta.url,
        ),
        JSON.stringify(cases, null, 2) + "\n",
      );
      const original = JSON.parse(
        await readFile(
          new URL(
            "./upstream/multi-select-menu-react-1.118.0-static.json",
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
          "../../output/playwright/multi-select-ai-reference/menu-differences.json",
          import.meta.url,
        ),
        JSON.stringify(differences, null, 2) + "\n",
      );
      if (differences.length)
        throw new Error(JSON.stringify(differences.slice(0, 16), null, 2));
      console.log(
        cases.length +
          "개 메뉴의 원본 외형과 공통 방향을 둔 글자 배치가 같습니다.",
      );
    } else {
      await writeFile(
        new URL(
          "./upstream/multi-select-menu-react-1.118.0-static.json",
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
            comparison: {
              glyphDirection:
                "inherit: React Text의 dir=auto만 측정 동안 상속으로 맞추고 즉시 복원한다.",
              selectedHighlight:
                "일반형 선택 상태는 양쪽 Home으로 첫 항목 강조를 맞춘다.",
              existingContexts:
                "고정 Svelte light는 공식 SCSS 클래스, 기존 data-layer 2·3은 같은 Carbon layer 클래스와 대조한다.",
            },
            cases,
          },
          null,
          2,
        ) + "\n",
      );
      console.log(
        cases.length +
          "개 원본 메뉴 외형과 공통 방향의 글자 배치를 저장했습니다.",
      );
    }
  } finally {
    run("close");
  }
}
