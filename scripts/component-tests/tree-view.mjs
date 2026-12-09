export default async function checkTreeView(page) {
  const runtimeErrors = [];
  const captureError = (error) => runtimeErrors.push(String(error));
  page.on("pageerror", captureError);
  const recursive = async (page) => {
    const report = [];
    const assert = (condition, message) => {
      if (!condition) throw new Error(message);
    };
    const state = async () =>
      JSON.parse(
        await page
          .getByRole("status", { name: "트리 상태", exact: true })
          .textContent(),
      );
    const active = () =>
      page.evaluate(() =>
        document.activeElement?.getAttribute("data-tree-row-id"),
      );
    const tree = page.getByRole("tree", {
      name: "검증용 트리 사용자 라벨",
      exact: true,
    });
    const row = (id) => tree.locator(`[data-tree-row-id="${id}"]`);
    for (const width of [390, 768, 1280])
      for (const theme of ["white", "g100"]) {
        await page.setViewportSize({ width, height: 900 });
        await page
          .getByRole("combobox", { name: "테마", exact: true })
          .selectOption(theme);
        await page
          .getByRole("button", { name: "트리 초기화", exact: true })
          .click();
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("single");
        await page
          .getByRole("checkbox", { name: "가상화", exact: true })
          .uncheck();
        await page
          .getByRole("checkbox", { name: "같은 단계 자동 접기", exact: true })
          .uncheck();
        await page
          .getByRole("combobox", { name: "트리 크기", exact: true })
          .selectOption("default");
        assert(
          (await tree.locator('[role="treeitem"][tabindex="0"]').count()) === 1,
          "one tab stop",
        );
        await row("tree-alpha").focus();
        await page.keyboard.press("ArrowRight");
        assert(
          (await state()).expandedIds.includes("tree-alpha"),
          "right expands",
        );
        await page.keyboard.press("ArrowRight");
        assert((await active()) === "tree-a1", "right enters children");
        await page.keyboard.press("ArrowDown");
        assert((await active()) === "tree-a2", "down next");
        await page.keyboard.press("ArrowDown");
        assert((await active()) === "tree-nested", "disabled skipped");
        await page.keyboard.press("ArrowLeft");
        assert((await active()) === "tree-alpha", "left parent");
        await page.keyboard.press("End");
        assert((await active()) === "tree-long", "end last");
        await page.keyboard.press("b");
        assert((await active()) === "tree-beta", "typeahead");
        await page.keyboard.press("Enter");
        assert((await state()).selectedIds[0] === "tree-beta", "enter selects");
        assert(
          (await state()).expandedIds.includes("tree-beta"),
          "enter expands branch",
        );
        await page.keyboard.press("Space");
        assert(
          (await state()).expandedIds.includes("tree-beta"),
          "space preserves expansion",
        );
        const height = await row("tree-a1")
          .locator(".cf-tree-label")
          .evaluate((el) => el.getBoundingClientRect().height);
        assert(height === 32, `default height ${height}`);
        await page
          .getByRole("combobox", { name: "트리 크기", exact: true })
          .selectOption("compact");
        const compact = await row("tree-a1")
          .locator(".cf-tree-label")
          .evaluate((el) => el.getBoundingClientRect().height);
        assert(compact === 24, `compact height ${compact}`);
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("node");
        await row("tree-a1").click();
        await row("tree-a2").click({ modifiers: ["Meta"] });
        assert((await state()).selectedIds.length === 2, "ctrl toggle");
        await row("tree-beta").click({ modifiers: ["Shift"] });
        const selected = (await state()).selectedIds;
        assert(
          selected.includes("tree-a2") &&
            selected.includes("tree-nested") &&
            selected.includes("tree-beta") &&
            !selected.includes("tree-disabled"),
          "shift range",
        );
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("deep");
        await row("tree-alpha").locator(".cf-tree-label").first().click();
        assert(
          (await state()).selectedIds.includes("tree-deep") &&
            !(await state()).selectedIds.includes("tree-disabled"),
          "deep selection",
        );
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("checkbox");
        await page
          .getByRole("button", { name: "외부 체크값", exact: true })
          .click();
        assert(
          (await state()).checkedIds.includes("tree-a1") &&
            (await state()).indeterminateIds.includes("tree-alpha"),
          "indeterminate",
        );
        assert(
          (await row("tree-alpha").getAttribute("aria-checked")) === "mixed",
          "aria mixed",
        );
        await row("tree-alpha").focus();
        await page.keyboard.press("Space");
        assert(
          (await state()).checkedIds.includes("tree-deep") &&
            !(await state()).checkedIds.includes("tree-disabled"),
          "checkbox cascade",
        );
        await row("tree-a1").focus();
        await page.keyboard.press("Space");
        assert(
          !(await state()).checkedIds.includes("tree-alpha") &&
            (await state()).indeterminateIds.includes("tree-alpha"),
          "uncheck child",
        );
        await page
          .getByRole("button", { name: "중첩 항목 표시", exact: true })
          .click();
        assert((await active()) === "tree-deep", "showNode focus");
        await page
          .getByRole("button", { name: "모두 접기", exact: true })
          .click();
        assert(!(await state()).expandedIds.length, "collapseAll");
        await page
          .getByRole("button", { name: "모두 펼치기", exact: true })
          .click();
        assert(
          (await state()).expandedIds.includes("tree-lazy"),
          "lazy expandAll",
        );
        await page
          .getByRole("button", { name: "자식 불러오기", exact: true })
          .click();
        assert(await row("tree-loaded").isVisible(), "lazy children loaded");
        await page
          .getByRole("button", { name: "노드 조회", exact: true })
          .click();
        assert(
          (
            await page
              .getByRole("status", { name: "조회 결과", exact: true })
              .textContent()
          ).includes("숫자 식별자 0"),
          "getNode numeric",
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          "no horizontal page overflow",
        );
        report.push({
          width,
          theme,
          defaultHeight: height,
          compactHeight: compact,
          interactions: "passed",
        });
      }
    return report;
  };
  const virtual = async (page) => {
    const report = [];
    const assert = (condition, message) => {
      if (!condition) throw new Error(message);
    };
    const state = async () =>
      JSON.parse(
        await page
          .getByRole("status", { name: "트리 상태", exact: true })
          .textContent(),
      );
    const active = () =>
      page.evaluate(() =>
        document.activeElement?.getAttribute("data-tree-row-id"),
      );
    const tree = page.getByRole("tree", {
      name: "검증용 트리 사용자 라벨",
      exact: true,
    });
    const row = (id) => tree.locator(`[data-tree-row-id="${id}"]`);
    for (const width of [390, 768, 1280])
      for (const theme of ["white", "g100"]) {
        await page.setViewportSize({ width, height: 900 });
        await page
          .getByRole("combobox", { name: "테마", exact: true })
          .selectOption(theme);
        await page
          .getByRole("button", { name: "트리 초기화", exact: true })
          .click();
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("single");
        await page
          .getByRole("checkbox", { name: "가상화", exact: true })
          .check();
        await page
          .getByRole("checkbox", { name: "같은 단계 자동 접기", exact: true })
          .uncheck();
        await page
          .getByRole("combobox", { name: "트리 크기", exact: true })
          .selectOption("default");
        assert((await state()).scrollContainer, "scrollRef binds");
        await page
          .getByRole("button", { name: "중첩 항목 표시", exact: true })
          .click();
        assert((await active()) === "tree-deep", "virtual showNode");
        assert(
          (await row("tree-deep").getAttribute("aria-level")) === "3",
          "virtual hierarchy",
        );
        await page.keyboard.press("ArrowLeft");
        assert((await active()) === "tree-nested", "virtual left");
        await page.keyboard.press("ArrowLeft");
        assert(
          !(await state()).expandedIds.includes("tree-nested"),
          "virtual collapse",
        );
        await page
          .getByRole("button", { name: "500개 항목", exact: true })
          .click();
        assert(
          (await tree.locator('[role="treeitem"]').count()) < 15,
          "only window rendered",
        );
        assert(
          (await tree.locator('[role="treeitem"][tabindex="0"]').count()) === 1,
          "virtual one tab stop",
        );
        await row("large-0").focus();
        await page.keyboard.press("End");
        assert((await active()) === "large-498", "virtual end skips disabled");
        assert(
          (await row("large-498").getAttribute("aria-posinset")) === "499",
          "virtual aria-posinset",
        );
        assert(
          (await row("large-498").getAttribute("aria-setsize")) === "500",
          "virtual aria-setsize",
        );
        assert(
          (await tree.evaluate((el) => el.scrollTop)) > 0,
          "virtual scroll follows focus",
        );
        await page.keyboard.press("Home");
        assert((await active()) === "large-0", "virtual home");
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("node");
        await row("large-0").focus();
        await page.keyboard.press("Control+a");
        assert(
          (await state()).selectedIds.filter((id) =>
            String(id).startsWith("large-"),
          ).length === 499,
          "virtual select all",
        );
        await page.keyboard.press("Control+Shift+End");
        assert(
          (await active()) === "large-498",
          "virtual selection range to end",
        );
        await page
          .getByRole("button", { name: "트리 초기화", exact: true })
          .click();
        assert(
          (await tree.locator('[role="treeitem"]').count()) > 0,
          "shrinking data stays rendered",
        );
        assert(
          (await tree.evaluate((el) => el.scrollTop)) === 0,
          "shrinking clamps scroll",
        );
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("shallow");
        await row("tree-alpha").locator(".cf-tree-label").first().click();
        assert(
          (await state()).selectedIds.includes("tree-nested") &&
            !(await state()).selectedIds.includes("tree-deep"),
          "shallow excludes grandchild",
        );
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("checkbox-node");
        await row("tree-alpha").focus();
        await page.keyboard.press("Space");
        assert(
          JSON.stringify((await state()).checkedIds) === '["tree-alpha"]',
          "checkbox node mode",
        );
        await page
          .getByRole("combobox", { name: "트리 선택 방식", exact: true })
          .selectOption("single");
        await page
          .getByRole("checkbox", { name: "같은 단계 자동 접기", exact: true })
          .check();
        await page
          .getByRole("button", { name: "모두 접기", exact: true })
          .click();
        await row("tree-alpha").focus();
        await page.keyboard.press("ArrowRight");
        await row("tree-beta").focus();
        await page.keyboard.press("ArrowRight");
        assert(
          (await state()).expandedIds.includes("tree-beta") &&
            !(await state()).expandedIds.includes("tree-alpha"),
          "autoCollapse siblings",
        );
        await page
          .getByRole("button", { name: "외부 활성값", exact: true })
          .click();
        assert(
          (await state()).activeId === 0 &&
            (await state()).selectedIds[0] === 0,
          "numeric active id",
        );
        await page
          .getByRole("combobox", { name: "방향", exact: true })
          .selectOption("rtl");
        await page
          .getByRole("button", { name: "중첩 항목 표시", exact: true })
          .click();
        assert((await active()) === "tree-deep", "RTL focus");
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          "RTL no overflow",
        );
        await page
          .getByRole("combobox", { name: "방향", exact: true })
          .selectOption("ltr");
        report.push({
          width,
          theme,
          virtualization: "passed",
          selectionModes: "passed",
          rtl: "passed",
        });
      }
    return report;
  };
  const recursiveResult = await recursive(page);
  const virtualResult = await virtual(page);
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const tree = page.getByRole("tree", {
    name: "검증용 트리 사용자 라벨",
    exact: true,
  });
  const row = (id) => tree.locator(`[data-tree-row-id="${id}"]`);
  const state = async () =>
    JSON.parse(
      await page
        .getByRole("status", { name: "트리 상태", exact: true })
        .textContent(),
    );
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page
      .getByRole("button", { name: "트리 초기화", exact: true })
      .click();
    await page
      .getByRole("checkbox", { name: "같은 단계 자동 접기", exact: true })
      .uncheck();
    await page.getByRole("checkbox", { name: "가상화", exact: true }).uncheck();
    await page
      .getByRole("combobox", { name: "트리 선택 방식", exact: true })
      .selectOption("single");
    await page
      .getByRole("button", { name: "일부 펼치기", exact: true })
      .click();
    assert(
      (await state()).expandedIds.includes("tree-alpha") &&
        (await state()).expandedIds.includes("tree-nested"),
      "expandNodes filter includes the direct parent",
    );
    await row("tree-alpha").focus();
    const outlines = await tree
      .locator(".cf-tree-label")
      .evaluateAll(
        (labels) =>
          labels.filter(
            (label) => getComputedStyle(label).outlineStyle !== "none",
          ).length,
      );
    assert(outlines === 1, "only the focused row has an outline");
    await page.getByRole("button", { name: "일부 접기", exact: true }).click();
    assert(
      !(await state()).expandedIds.includes("tree-alpha") &&
        (await state()).expandedIds.includes("tree-nested"),
      "collapseNodes preserves descendant expansion",
    );
    await page
      .getByRole("button", { name: "외부 선택·펼침값", exact: true })
      .click();
    assert(
      (await row("tree-b1").getAttribute("aria-selected")) === "true",
      "external selection binding",
    );
    await page
      .getByRole("button", { name: "모두 펼치기", exact: true })
      .click();
    await page
      .getByRole("combobox", { name: "트리 선택 방식", exact: true })
      .selectOption("checkbox");
    await row("tree-a1").locator("[data-tree-checkbox]").click();
    assert(
      (await state()).checkedIds.includes("tree-a1"),
      "pointer checkbox check",
    );
    await row("tree-a1").locator("[data-tree-checkbox]").click();
    assert(
      !(await state()).checkedIds.includes("tree-a1"),
      "pointer checkbox uncheck exactly once",
    );
    await row("tree-a1")
      .locator(".cf-tree-label")
      .click({ position: { x: 150, y: 8 } });
    assert(
      !(await state()).checkedIds.includes("tree-a1"),
      "row activation does not check outside the checkbox",
    );
    await row("tree-link").focus();
    await page.keyboard.press("Enter");
    assert(page.url().endsWith("#tree-link-target"), "link Enter navigation");
    assert(
      !(await state()).checkedIds.includes("tree-link"),
      "link does not become a checkbox",
    );
    await page.getByRole("checkbox", { name: "가상화", exact: true }).check();
    await page.getByRole("button", { name: "500개 항목", exact: true }).click();
    for (const [mode, height] of [
      ["default", 320],
      ["number", 160],
      ["css", 160],
    ]) {
      await page
        .getByRole("combobox", { name: "가상화 높이", exact: true })
        .selectOption(mode);
      assert(
        (await tree.evaluate((el) => el.clientHeight)) === height,
        `virtual container ${mode}`,
      );
    }
    await page
      .getByRole("combobox", { name: "가상화 높이", exact: true })
      .selectOption("rows");
    await row("large-0").focus();
    await tree.evaluate((el) => {
      el.scrollTop = 400;
      el.dispatchEvent(new Event("scroll"));
    });
    await page.waitForFunction(
      () => document.activeElement?.getAttribute("role") === "tree",
    );
    await page.keyboard.press("ArrowDown");
    assert(
      (await page.evaluate(() =>
        document.activeElement?.getAttribute("data-tree-row-id"),
      )) === "large-1",
      "virtual focus survives unmounted row",
    );
  }
  page.off("pageerror", captureError);
  assert(
    runtimeErrors.length === 0,
    `runtime errors: ${runtimeErrors.join(", ")}`,
  );
  return {
    recursive: recursiveResult,
    virtual: virtualResult,
    extra:
      "pointer, links, imperative API, focus styles, virtual height and focus recovery passed",
  };
}
