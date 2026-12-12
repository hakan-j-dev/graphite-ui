import measureInteractions from "../interaction-audit.mjs";
import assert from "node:assert/strict";
import { browserCli } from "../browser-cli.mjs";
import { writeFileSync } from "node:fs";

// 같은 표를 별도 문서로 연다. 다른 구현의 CSS와 상태가 섞이면 측정값을 비교할 수 없다.
async function measure(page) {
  const data = [];
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  const root =
    "http://127.0.0.1:5178/scripts/component-reference/carbon-table/index.html";
  const order = () =>
    page
      .locator("tbody tr:has(input[type=checkbox]) td:last-child")
      .allTextContents();
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const kind of ["react", "svelte", "graphite"]) {
      for (const size of ["xs", "sm", "md", "xl", "lg"]) {
        if (kind === "svelte" && size === "md") continue;
        await page.goto(`${root}?kind=${kind}&size=${size}`);
        await page
          .getByRole("table", { name: "목록" })
          .waitFor({ timeout: 10000 });
        const geometry = await page.evaluate(async () => {
          const doc = globalThis.document;
          await doc.fonts.ready;
          const box = (selector) => {
            const r = doc.querySelector(selector).getBoundingClientRect();
            return [r.width, r.height].map(Math.round);
          };
          return {
            tableHeight: box("table")[1],
            separator: globalThis.getComputedStyle(
              doc.querySelector("tbody td:last-child"),
            ).borderBottomColor,
            searchBorder: globalThis.getComputedStyle(
              doc.querySelector('input[type="search"]'),
            ).borderBottomWidth,
            toolbar: box('[aria-label="data table toolbar"]')[1],
            header: box("thead tr")[1],
            row: box("tbody tr")[1],
            expand: box("tbody button"),
            check: box("tbody label"),
            sort: box("thead th:last-child button"),
            pageOverflow:
              doc.documentElement.scrollWidth - globalThis.innerWidth,
          };
        });
        const sample = { width, kind, size, ...geometry };
        data.push(sample);
        if (size !== "lg") continue;
        const first = page.locator("tbody tr").first();
        const toggle = first.locator("button").first();
        const firstCheck = first.locator("input[type=checkbox]");
        const sort = page.locator("thead th:last-child button");
        const all = page.locator("thead input[type=checkbox]");
        const search = page.getByRole("searchbox");
        const cancel = page.getByRole("button", {
          name: "Cancel",
          exact: true,
        });
        const expanded = () => toggle.getAttribute("aria-expanded");
        const selected = () => page.locator("tbody input:checked").count();
        const current = async () => ({
          expanded: await expanded(),
          selected: await selected(),
          order: await order(),
        });
        sample.start = await current();
        await page.mouse.move(0, 0);
        const main = page.locator("main");
        const shot = async (suffix) =>
          main.screenshot({
            path: `output/playwright/carbon-table/${width}-${kind}${suffix}.png`,
            animations: "disabled",
          });
        await shot("");
        const overlay = await page.addStyleTag({
          content:
            "thead button,tbody button, table label {box-shadow:inset 0 0 0 90px rgba(225,0,96,.16)!important; outline:1px solid #c90054!important;outline-offset:-1px!important}",
        });
        await shot("-areas");
        await overlay.evaluate((node) => node.remove());
        // 칸 전체와 버튼의 경계를 구분한다. 첫 셀의 왼쪽 끝에서 2px, 체크 상자 라벨 중심에서 오른쪽으로 12px.
        const cell = await first.locator("td").first().boundingBox();
        const check = await first.locator("label").first().boundingBox();
        await page.mouse.click(cell.x + 2, cell.y + cell.height / 2);
        sample.expandEdge = await expanded();
        if (sample.expandEdge === "true") await toggle.click();
        await page.mouse.click(
          check.x + check.width / 2 + 12,
          check.y + check.height / 2,
        );
        sample.checkEdge = await selected();
        if (sample.checkEdge) await firstCheck.press("Space");

        await toggle.click();
        await page.locator('a[href="#a"]').waitFor({ state: "visible" });
        await shot("-open");
        sample.open = await current();
        await toggle.press("Enter");
        sample.close = await current();
        await firstCheck.press("Space");
        await cancel.waitFor({ timeout: 3000 });
        await shot("-selected");
        sample.batch = await cancel.evaluate((node) => {
          const bar = node.closest('[aria-label="data table toolbar"]');
          const box = bar.getBoundingClientRect();
          const b = node.getBoundingClientRect();
          return {
            height: box.height,
            buttonHeight: b.height,
            over: Math.round(b.bottom - box.bottom),
            top: Math.round(b.top - box.top),
          };
        });
        // 취소 버튼이 머리글 위에 그려질 때 그 지점의 실제 클릭 대상도 확인한다.
        sample.batch.coversHeader = await cancel.evaluate((node) => {
          const bounds = node.getBoundingClientRect();
          const header = node.ownerDocument
            .querySelector("thead")
            .getBoundingClientRect();
          return node.contains(
            node.ownerDocument.elementFromPoint(
              bounds.x + bounds.width / 2,
              header.top + 3,
            ),
          );
        });
        sample.pick = {
          ...(await current()),
          partial: await all.evaluate((node) => node.indeterminate),
        };
        await page.locator("thead label").first().click();
        sample.afterPartial = await selected();
        if (!(await selected()))
          await page.locator("thead label").first().click();
        await cancel.click();
        sample.cancelled = await selected();
        await sort.press("Enter");
        sample.ascending = await current();
        await sort.click();
        sample.descending = await order();
        await sort.click();
        sample.third = await order();
        await search.fill("동부");
        await page.waitForFunction(
          () =>
            globalThis.document.querySelectorAll(
              "tbody tr:has(input[type=checkbox])",
            ).length === 2,
          null,
          { timeout: 2500 },
        );
        sample.filtered = await order();
        await search.fill("");
        await page.waitForFunction(
          () =>
            globalThis.document.querySelectorAll(
              "tbody tr:has(input[type=checkbox])",
            ).length === 3,
          null,
          { timeout: 2500 },
        );
        sample.restored = await order();
      }
    }
  }
  return { data, errors };
}

const cli = browserCli("carbon-table-compare");
try {
  cli("open", "about:blank");
  const output = cli("run-code", measure.toString());
  const result = JSON.parse(output.split("### Result\n")[1].split("\n### ")[0]);
  const interaction = cli("run-code", measureInteractions.toString());
  result.interactions = JSON.parse(
    interaction.split("### Result\n")[1].split("\n### ")[0],
  );
  assert.deepEqual(result.interactions.errors, []);
  writeFileSync(
    new URL(
      "../../../output/playwright/carbon-table/report.json",
      import.meta.url,
    ),
    JSON.stringify(result, null, 2) + "\n",
  );
  if (result.errors.length || result.data.length !== 42)
    throw new Error(JSON.stringify(result.errors));
  const samples = result.data.filter((item) => item.start);
  assert.equal(samples.length, 9);
  for (const item of samples.filter((item) => item.kind === "graphite")) {
    const source = samples.find(
      (row) => row.kind === "react" && row.width === item.width,
    );
    for (const key of ["expandEdge", "checkEdge", "batch"])
      assert.deepEqual(item[key], source[key], `${item.width}px ${key}`);
  }
  const initial = { expanded: "false", selected: 0, order: ["10", "2", "5"] };
  for (const row of samples) {
    const label = `${row.kind} ${row.width}px`;
    assert.deepEqual(row.start, initial, label);
    assert.deepEqual(row.open, { ...initial, expanded: "true" }, label);
    assert.deepEqual(row.close, initial, label);
    assert.deepEqual(
      row.pick,
      { ...initial, selected: 1, partial: true },
      label,
    );
    assert.equal(row.afterPartial, 0, label);
    assert.equal(row.cancelled, 0, label);
    assert.deepEqual(
      row.ascending,
      { ...initial, order: ["2", "5", "10"] },
      label,
    );
    assert.deepEqual(row.descending, ["10", "5", "2"], label);
    assert.deepEqual(row.third, initial.order, label);
    assert.deepEqual(row.filtered, ["2", "5"], label);
    assert.deepEqual(row.restored, initial.order, label);
  }
  for (const row of result.data.filter((item) => item.kind === "graphite")) {
    const source = result.data.find(
      (item) =>
        item.kind === "react" &&
        item.size === row.size &&
        item.width === row.width,
    );
    for (const key of [
      "header",
      "tableHeight",
      "separator",
      "searchBorder",
      "row",
      "toolbar",
      "pageOverflow",
      "expand",
      "check",
      "sort",
    ])
      assert.deepEqual(
        row[key],
        source[key],
        `${row.width}px ${row.size} ${key}`,
      );
  }
  console.log(
    `치수 ${result.data.length}건, 조작 ${result.data.filter((item) => item.start).length}건 측정. report.json에서 차이를 확인하세요.`,
  );
} finally {
  cli("close");
}
