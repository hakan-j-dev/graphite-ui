import { browserCli } from "../browser-cli.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

// 각 구현에서 같은 역할을 맡은 요소를 잰다. 내부 래퍼의 개수나 이름은 대조하지 않는다.
async function inspect(page) {
  const results = [];
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  const version = Date.now();
  const root =
    "http://127.0.0.1:5178/scripts/component-reference/carbon-core/index.html";
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const kind of ["react", "graphite"]) {
      await page.goto(root + "?build=" + version + "&kind=" + kind);
      await page
        .locator("[data-case=tree-view] [role=treeitem]")
        .waitFor({ timeout: 8000 });
      await page.evaluate(async () => {
        const doc = globalThis.document;
        await doc.fonts.ready;
        await new Promise((resolve) =>
          globalThis.requestAnimationFrame(() =>
            globalThis.requestAnimationFrame(resolve),
          ),
        );
        await Promise.all(
          doc
            .getAnimations()
            .filter((a) => a.effect.getTiming().iterations !== Infinity)
            .map((a) => a.finished.catch(() => {})),
        );
      });
      const cases = await page.evaluate(() => {
        const doc = globalThis.document;
        const targets = {
          "ui-shell": "header",
          accordion: "button",
          "ai-label": "button",
          breadcrumb: "a",
          button: "button",
          checkbox: "label",
          "code-snippet": "[role=textbox]",
          "contained-list": "li",
          "content-switcher": "button",
          "date-picker": "input:not([type=hidden])",
          dropdown: "[role=combobox]",
          "file-uploader": "button",
          form: "textarea",
          "inline-loading": null,
          link: "a",
          list: "li",
          loading: null,
          menu: "button",
          "menu-buttons": "button",
          multiselect: "[role=combobox]",
          notification: "button",
          "number-input": "input",
          pagination: "button:disabled",
          popover: ".cds--popover-content,.cf-popover-contents",
          "progress-bar": "[role=progressbar]",
          "progress-indicator": "button",
          "radio-button": "label",
          search: "input",
          select: "select",
          slider: "[role=slider]",
          "structured-list": "[role=row]",
          tabs: "[role=tab]",
          tag: null,
          "text-input": "input",
          tile: null,
          toggle: ".cds--toggle__switch,[data-toggle-track]",
          toggletip: "button",
          tooltip: "button,[role=button]",
          "tree-view": "[role=treeitem]",
        };
        return Object.entries(targets).map(([name, selector]) => {
          const host = doc.querySelector("[data-case=" + name + "]");
          const node = selector
            ? host.querySelector(selector)
            : host.firstElementChild;
          if (!node) throw new Error(name + " " + selector);
          const rect = node.getBoundingClientRect();
          const css = (element) => globalThis.getComputedStyle(element);
          // 회전하는 원은 변환 후 사각형이 아닌 레이아웃 크기를 비교한다.
          const target =
            name === "loading"
              ? { height: node.offsetHeight, width: node.offsetWidth }
              : rect;
          const sample = {
            name,
            height: Math.round(target.height),
            width: Math.round(target.width),
          };
          const icon = [
            "menu",
            "notification",
            "pagination",
            "toggletip",
            "tooltip",
          ].includes(name);
          if (icon) {
            const svg = node.querySelector("svg");
            sample.iconHeight = svg.getBoundingClientRect().height;
            if (name !== "toggletip" && name !== "tooltip")
              sample.fill = css(svg).fill;
          } else {
            const text = {
              "progress-indicator": ".cds--progress-label,.cf-progress-label",
              accordion: ".cds--accordion__title,.cf-accordion-title",
              dropdown: "[role=combobox] span",
              multiselect: "[role=combobox] span",
              "tree-view":
                ".cds--tree-node__label__text,[role=treeitem] span.block",
            }[name];
            const content = text ? host.querySelector(text) : node;
            if (!content) throw new Error(name + " 텍스트 없음");
            sample.font = css(content).fontSize;
            sample.color = css(content).color;
          }
          // 투명 버튼은 바로 아래 칠해진 배경까지 확인한다.
          let surface = node;
          while (
            surface !== host &&
            css(surface).backgroundColor === "rgba(0, 0, 0, 0)"
          )
            surface = surface.parentElement;
          sample.bg = css(surface).backgroundColor;
          if (
            [
              "dropdown",
              "multiselect",
              "date-picker",
              "number-input",
              "text-input",
              "select",
              "form",
            ].includes(name)
          ) {
            const label = host.querySelector("label");
            sample.labelWidth = label.offsetWidth;
            sample.gap = Math.round(
              rect.top - label.getBoundingClientRect().bottom,
            );
          }
          if (name === "popover")
            sample.offset = Math.round(
              rect.top -
                host.querySelector("button").getBoundingClientRect().bottom,
            );
          return sample;
        });
      });
      const frames = await page.locator("[data-case]").evaluateAll((nodes) =>
        Object.fromEntries(
          nodes.map((n) => {
            const rect = n.getBoundingClientRect();
            return [
              n.dataset.case,
              n.dataset.case === "ui-shell"
                ? [0, 48]
                : [
                    Math.floor(rect.top + globalThis.scrollY) - 8,
                    Math.ceil(rect.height) + 16,
                  ],
            ];
          }),
        ),
      );
      const path = "output/playwright/carbon-table/" + width + "-" + kind;
      await page.screenshot({
        path: path + "-core.png",
        fullPage: true,
        animations: "disabled",
      });
      await page.goto(root + "?build=" + version + "&kind=" + kind + "&modal");
      const dialog = page.getByRole("dialog");
      await dialog.waitFor({ timeout: 5000 });
      await dialog.evaluate(async (node) => {
        await Promise.all(
          node
            .getAnimations({ subtree: true })
            .filter((a) => a.effect.getTiming().iterations !== Infinity)
            .map((a) => a.finished),
        );
      });
      const { height, width: dialogWidth } = await dialog.boundingBox();
      const close = await dialog.getByRole("button").first().boundingBox();
      cases.push({
        name: "modal",
        height: Math.round(height),
        width: Math.round(dialogWidth),
        buttonHeight: close.height,
        buttonWidth: close.width,
      });
      await page.screenshot({
        path: path + "-modal.png",
        animations: "disabled",
      });
      await dialog.getByRole("button").first().click();
      await dialog.waitFor({ state: "hidden", timeout: 4000 });
      results.push({ width, kind, cases, frames });
    }
  }
  return { errors, results };
}
const cli = browserCli("carbon-core-compare");
try {
  cli("open", "about:blank");
  const raw = cli("run-code", inspect.toString());
  const report = JSON.parse(raw.split("### Result\n")[1].split("\n### ")[0]);
  assert.deepEqual(report.errors, []);
  const source = JSON.parse(
    readFileSync(
      new URL("../../../docs/component-parity.json", import.meta.url),
      "utf8",
    ),
  );
  const names = source.coreComponents
    .map(({ name }) => name.toLowerCase().replaceAll(" ", "-"))
    .filter((name) => name !== "data-table")
    .sort();
  assert.deepEqual(
    report.results.map((x) => [x.width, x.kind]),
    [390, 768, 1280].flatMap((width) => [
      [width, "react"],
      [width, "graphite"],
    ]),
  );
  const diff = {};
  for (const { width, cases } of report.results.filter(
    (x) => x.kind === "graphite",
  )) {
    const reference = report.results.find(
      (x) => x.kind === "react" && x.width === width,
    );
    for (const collection of [cases, reference.cases]) {
      assert.deepEqual(collection.map((x) => x.name).sort(), names);
      for (const item of collection)
        assert.ok(
          item.width > 0 && item.height > 0,
          item.name + " 조작 영역 없음",
        );
    }
    for (const test of cases) {
      const item = reference.cases.find((x) => x.name === test.name);
      for (const [key, value] of Object.entries(item)) {
        if (test.name === "structured-list" && key === "width") {
          // 웹 Structure는 최소 500px을 명시한다. 고정 React의 측정값은 results에 그대로 남긴다.
          assert.equal(test.width, Math.max(500, value), "목록 최소 너비");
          continue;
        }
        if (value !== test[key]) {
          const name = test.name + "." + key;
          diff[name] ??= {};
          diff[name][width] = [value, test[key]];
        }
      }
    }
  }
  writeFileSync(
    new URL(
      "../../../output/playwright/carbon-table/core.json",
      import.meta.url,
    ),
    JSON.stringify({ ...report, diff }, null, 2) + "\n",
  );
  assert.deepEqual(diff, {}, "원본과의 차이는 core.json을 확인하세요.");
  console.log(
    names.length,
    "종 × 3개 너비의 대표 영역 검사 통과. 구조화 목록은 웹 최소 너비 500px 적용.",
  );
} finally {
  cli("close");
}
