import { spawnSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// 전체 고정 Carbon 스타일을 렌더링한 실제 React 표의 상태별 표면을 보관한다.
export async function captureDataTableAIStaticReference(page) {
  await page.evaluate(() => globalThis.document.fonts.ready);
  const cases = [];
  for (const theme of ["white", "g100"]) {
    const baseline = {
      theme,
      mode: "row",
      rowKind: "expand",
      parentLast: false,
      size: "md",
      selection: "checkbox",
      selected: false,
      expanded: false,
      generic: false,
      slug: false,
      slugText: false,
      slugMixed: false,
      title: true,
      zebra: false,
      dir: "ltr",
      sort: "NONE",
    };
    const settings = [];
    for (const mode of ["none", "table", "row", "column", "cell"])
      for (const size of ["xs", "sm", "md", "lg", "xl"])
        settings.push({ ...baseline, mode, size });
    for (const mode of ["none", "row"])
      for (const selected of [false, true])
        for (const expanded of [false, true])
          for (const hover of [
            "none",
            "parent",
            ...(expanded ? ["child"] : []),
          ])
            settings.push({ ...baseline, mode, selected, expanded, hover });
    for (const mode of ["none", "row"])
      for (const selected of [false, true])
        for (const hover of ["none", "parent"])
          settings.push({
            ...baseline,
            rowKind: "regular",
            mode,
            selected,
            hover,
          });
    for (const rowKind of ["regular", "expand"])
      settings.push({
        ...baseline,
        rowKind,
        parentLast: true,
        selected: true,
        expanded: rowKind === "expand",
      });
    for (const selection of ["none", "radio"])
      settings.push({ ...baseline, selection, expanded: true });
    for (const mode of ["table", "row", "column", "cell"])
      settings.push({ ...baseline, mode, dir: "rtl" });
    for (const slug of [false, true])
      for (const generic of [false, true])
        settings.push({ ...baseline, slug, generic });
    settings.push({ ...baseline, slug: true, slugText: true });
    settings.push({ ...baseline, slug: true, slugMixed: true });
    for (const hover of ["none", "parent", "child"])
      settings.push({
        ...baseline,
        slug: true,
        selected: true,
        expanded: true,
        hover,
      });
    for (const item of settings) {
      await page.mouse.move(1, 1);
      await page.evaluate((item) => globalThis.setTableAIProps(item), item);
      await page.waitForFunction((theme) => {
        const sheet = globalThis.document.getElementById("theme").sheet;
        return sheet?.href.includes(`/${theme}-`) && sheet.cssRules.length > 0;
      }, item.theme);
      if (item.hover === "parent")
        await page.getByTestId("table-ai-parent").locator("td").last().hover();
      if (item.hover === "child")
        await page.locator("#table-ai-expanded").hover();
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
      const expected = await page
        .getByTestId("table-ai-frame")
        .evaluate((node) => {
          const css = (element) => {
            if (!element) return null;
            const style = globalThis.getComputedStyle(element);
            return {
              image: style.backgroundImage,
              attachment: style.backgroundAttachment,
              color: style.color,
              shadow: style.boxShadow,
              padding: style.padding,
              borderTop:
                style.borderTopWidth === "0px" ? null : style.borderTopColor,
              borderBottom:
                style.borderBottomWidth === "0px"
                  ? null
                  : style.borderBottomColor,
              h: element.getBoundingClientRect().height,
            };
          };
          const parent = node.querySelector('[data-testid="table-ai-parent"]');
          const header = node.querySelector("#table-ai-first");
          const label = node.querySelector(".cds--ai-label,.cf-ai-label");
          const trigger = label?.querySelector("button");
          const width = trigger?.getBoundingClientRect().width;
          return {
            row: css(parent),
            cells: [...parent.cells].map(css),
            header: css(header),
            headerPlain: css(node.querySelector("#table-ai-second")),
            labelPlain: css(
              node.querySelector("#table-ai-second").firstElementChild,
            ),
            sort: css(header.querySelector("button")),
            child: css(node.querySelector("#table-ai-expanded>td")),
            label: trigger
              ? {
                  width,
                  height: trigger.getBoundingClientRect().height,
                  inline: trigger.className.includes("button--inline"),
                }
              : null,
            decoratorWidth:
              parent
                .querySelector(
                  ".cds--table-column-decorator,.cds--table-column-slug",
                )
                ?.getBoundingClientRect().width ?? null,
            decoratorText: parent.cells[0].textContent.trim(),
            decoratorVisibility: parent.cells[0].firstElementChild
              ? globalThis.getComputedStyle(parent.cells[0].firstElementChild)
                  .visibility
              : null,
            full: globalThis.getComputedStyle(node.firstElementChild, "::after")
              .backgroundImage,
          };
        });
      cases.push({ item, expected });
    }
  }
  return cases;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const session = "data-table-ai-static-original";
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
    "http://127.0.0.1:5178/output/playwright/data-table-ai-react/index.html",
  );
  try {
    const result = run(
      "run-code",
      captureDataTableAIStaticReference.toString(),
    );
    const cases = JSON.parse(result.split("### Result\n")[1].split("\n###")[0]);
    await writeFile(
      new URL(
        "./upstream/data-table-ai-react-1.118.0-static.json",
        import.meta.url,
      ),
      JSON.stringify(
        {
          source: "@carbon/react",
          version: "1.118.0",
          gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
          cases,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(`${cases.length}개 실제 React 상태 보관`);
  } finally {
    run("close");
  }
}
