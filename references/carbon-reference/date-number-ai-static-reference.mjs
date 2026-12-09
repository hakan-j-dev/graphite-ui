import { spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { extractDatePickerSvelteIconPadding } from "./date-picker-ai-rules.mjs";

// AI로 추가되는 표면과 장식 치수를 실제 전체 React 스타일에서 읽는다.
export function measureDateNumberAI(component) {
  const input = globalThis.document.getElementById(
    component === "number" ? "number-ai-first" : "date-ai-first",
  );
  const wrapper = input.closest(
    ".cds--number__input-wrapper,.cf-number-input-wrapper,.cds--date-picker-input__wrapper,.cf-date-picker-input-wrapper",
  );
  const label = wrapper.querySelector(".cds--ai-label,.cf-ai-label");
  const generic = wrapper.querySelector("[data-input-generic]");
  const decoration = label ?? generic;
  const field = globalThis.getComputedStyle(input),
    container = globalThis.getComputedStyle(wrapper),
    rect = input.getBoundingClientRect();
  const measured = decoration?.getBoundingClientRect();
  const button = label?.querySelector("button");
  const status = wrapper.querySelector(
    ".cds--number__invalid,[data-number-status]",
  );
  const statusRect = status?.getBoundingClientRect();
  const end = (item) =>
    field.direction === "rtl" ? item.left - rect.left : rect.right - item.right;
  const controls = [
    ...wrapper.querySelectorAll(
      ".cds--number__controls>button,.cf-number-controls>button",
    ),
  ].map((node) => {
    const style = globalThis.getComputedStyle(node);
    const pseudo = (name) => {
      const value = globalThis.getComputedStyle(node, name);
      return value.content === "none" || value.display === "none"
        ? null
        : {
            width: value.width,
            height: value.height,
            end: value.insetInlineEnd,
            background: value.backgroundColor,
          };
    };
    return {
      background: style.backgroundColor,
      shadow:
        style.boxShadow.replace(
          /(?:rgba\(0, 0, 0, 0\) 0px 0px 0px 0px,? ?)+/g,
          "",
        ) || "none",
      before: pseudo("::before"),
      after: pseudo("::after"),
    };
  });
  return {
    controls,
    image: field.backgroundImage,
    border: field.borderBottomWidth === "0px" ? null : field.borderBottomColor,
    paddingEnd: field.paddingInlineEnd,
    height: rect.height,
    wrapperImage: component === "number" ? container.backgroundImage : null,
    decoration: measured
      ? {
          position: globalThis.getComputedStyle(decoration).position,
          inlineOffset:
            globalThis.getComputedStyle(decoration).position === "absolute"
              ? end(measured)
              : field.direction === "rtl"
                ? rect.right - measured.right
                : measured.left - rect.left,
          top: measured.top - rect.top,
          width: measured.width,
          height: measured.height,
          before: globalThis.getComputedStyle(decoration, "::before").display,
        }
      : null,
    mini: button
      ? {
          width: button.getBoundingClientRect().width,
          height: button.getBoundingClientRect().height,
        }
      : null,
    statusEnd: statusRect ? end(statusRect) : null,
  };
}

export async function captureDateNumberAIStaticReference(page) {
  const measure = (component) => {
    const input = globalThis.document.getElementById(
      component === "number" ? "number-ai-first" : "date-ai-first",
    );
    const wrapper = input.closest(
      ".cds--number__input-wrapper,.cf-number-input-wrapper,.cds--date-picker-input__wrapper,.cf-date-picker-input-wrapper",
    );
    const label = wrapper.querySelector(".cds--ai-label,.cf-ai-label"),
      generic = wrapper.querySelector("[data-input-generic]"),
      decoration = label ?? generic;
    const field = globalThis.getComputedStyle(input),
      container = globalThis.getComputedStyle(wrapper),
      rect = input.getBoundingClientRect(),
      measured = decoration?.getBoundingClientRect(),
      button = label?.querySelector("button"),
      status = wrapper.querySelector(
        ".cds--number__invalid,[data-number-status]",
      ),
      statusRect = status?.getBoundingClientRect();
    const end = (item) =>
      field.direction === "rtl"
        ? item.left - rect.left
        : rect.right - item.right;
    const controls = [
      ...wrapper.querySelectorAll(
        ".cds--number__controls>button,.cf-number-controls>button",
      ),
    ].map((node) => {
      const style = globalThis.getComputedStyle(node);
      const pseudo = (name) => {
        const value = globalThis.getComputedStyle(node, name);
        return value.content === "none" || value.display === "none"
          ? null
          : {
              width: value.width,
              height: value.height,
              end: value.insetInlineEnd,
              background: value.backgroundColor,
            };
      };
      return {
        background: style.backgroundColor,
        shadow:
          style.boxShadow.replace(
            /(?:rgba\(0, 0, 0, 0\) 0px 0px 0px 0px,? ?)+/g,
            "",
          ) || "none",
        before: pseudo("::before"),
        after: pseudo("::after"),
      };
    });
    return {
      controls,
      image: field.backgroundImage,
      border:
        field.borderBottomWidth === "0px" ? null : field.borderBottomColor,
      paddingEnd: field.paddingInlineEnd,
      height: rect.height,
      wrapperImage: component === "number" ? container.backgroundImage : null,
      decoration: measured
        ? {
            position: globalThis.getComputedStyle(decoration).position,
            inlineOffset:
              globalThis.getComputedStyle(decoration).position === "absolute"
                ? end(measured)
                : field.direction === "rtl"
                  ? rect.right - measured.right
                  : measured.left - rect.left,
            top: measured.top - rect.top,
            width: measured.width,
            height: measured.height,
            before: globalThis.getComputedStyle(decoration, "::before").display,
          }
        : null,
      mini: button
        ? {
            width: button.getBoundingClientRect().width,
            height: button.getBoundingClientRect().height,
          }
        : null,
      statusEnd: statusRect ? end(statusRect) : null,
    };
  };
  const cases = [];
  for (const theme of ["white", "g100"]) {
    const settings = [];
    for (const component of ["date", "number"]) {
      const baseline = {
        component,
        type: "single",
        fluid: false,
        mode: "ai",
        props: {},
        dir: "ltr",
      };
      for (const fluid of [false, true]) {
        for (const mode of [
          "none",
          "ai",
          "slug",
          "slug-revert",
          "both",
          "generic",
          "generic-text",
          "slug-generic",
          "empty",
          "revert",
        ])
          settings.push({ ...baseline, fluid, mode });
        for (const mode of ["ai", "revert", "slug-revert"])
          for (const props of [
            { disabled: true },
            { readonly: true },
            { invalid: true, invalidText: "오류" },
            { warn: true, warnText: "경고" },
          ])
            settings.push({ ...baseline, fluid, mode, props });
      }
      for (const fluid of [false, true])
        settings.push({ ...baseline, fluid, dir: "rtl" });
      if (component === "date")
        for (const type of ["simple", "range"])
          for (const fluid of [false, true])
            settings.push({ ...baseline, type, fluid });
      else
        for (const size of ["sm", "xl"])
          for (const mode of ["ai", "revert"])
            for (const invalid of [false, true])
              settings.push({
                ...baseline,
                mode,
                props: { size, invalid, invalidText: "오류" },
              });
    }
    for (const fluid of [false, true])
      for (const interaction of [
        "input-focus",
        "decrement-hover",
        "increment-hover",
        "decrement-focus",
        "increment-focus",
        "input-focus-decrement-hover",
        "input-focus-increment-hover",
      ])
        settings.push({
          component: "number",
          type: "single",
          fluid,
          mode: "ai",
          props: {},
          dir: "ltr",
          interaction,
        });
    for (const item of settings) {
      await page.mouse.move(1, 1);
      await page.evaluate(() => globalThis.document.activeElement?.blur());
      await page.evaluate(
        ({ item, theme }) => {
          globalThis.document.documentElement.dataset.theme = theme;
          globalThis.document.documentElement.dir = item.dir;
          globalThis.renderDateNumberAI(item);
        },
        { item, theme },
      );
      if (item.interaction?.startsWith("input-focus"))
        await page.locator("#number-ai-first").focus();
      if (item.interaction?.endsWith("hover"))
        await page
          .locator(".cds--number__controls>button")
          .nth(item.interaction.includes("decrement") ? 0 : 1)
          .hover();
      if (
        item.interaction?.endsWith("focus") &&
        item.interaction !== "input-focus"
      )
        await page
          .locator(".cds--number__controls>button")
          .nth(item.interaction.includes("decrement") ? 0 : 1)
          .focus();
      await page.evaluate(async () => {
        await globalThis.document.fonts.ready;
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
      const expected = await page.evaluate(measure, item.component);
      if (
        item.fluid &&
        expected.height !==
          (item.component === "date" && item.type === "range" ? 63 : 64)
      )
        throw new Error("실제 Fluid wrapper의 높이가 필요합니다.");
      cases.push({
        theme,
        ...item,
        expected,
      });
    }
  }
  return {
    source: "@carbon/react",
    version: "1.118.0",
    gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
    cases,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const run = (args) => {
    const result = spawnSync(
      "npx",
      [
        "--yes",
        "--package",
        "@playwright/cli",
        "playwright-cli",
        "-s=date-number-ai-original",
        ...args,
      ],
      { cwd: root, encoding: "utf8" },
    );
    if (result.status !== 0 || /### Error\b/.test(result.stdout))
      throw new Error(result.stdout + result.stderr);
    return result.stdout;
  };
  run([
    "open",
    "http://127.0.0.1:5178/output/playwright/date-number-ai-react/index.html",
  ]);
  try {
    const output = run([
      "run-code",
      `async (page) => { const capture=${captureDateNumberAIStaticReference.toString()}; return await capture(page); }`,
    ]);
    const data = output
      .match(/### Result\s*\n([^]*?)(?=\n### |$)/)?.[1]
      ?.trim();
    if (!data) throw new Error(output);
    const result = JSON.parse(data);
    result.svelteIconPadding = extractDatePickerSvelteIconPadding(
      await readFile(
        new URL(
          "./node_modules/carbon-components-svelte/css/white.css",
          import.meta.url,
        ),
        "utf8",
      ),
    );
    await writeFile(
      new URL(
        "./upstream/date-number-ai-react-1.118.0-static.json",
        import.meta.url,
      ),
      JSON.stringify(result, null, 2) + "\n",
    );
    process.stdout.write(
      `실제 React AI 상태 ${result.cases.length}개를 저장했습니다.\n`,
    );
  } finally {
    run(["close"]);
  }
}
