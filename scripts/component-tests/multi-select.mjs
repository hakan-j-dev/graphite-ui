// 고정 원본과 같은 하네스로 선택·검색·가상창을 대조하고 승인한 ref 보정을 따로 확인한다.
export default async function checkMultiSelect(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const waitFor = async (condition) => {
    try {
      await page.waitForFunction(condition);
    } catch (error) {
      throw new Error(`조건 대기 실패 ${condition}: ${error.message}`, {
        cause: error,
      });
    }
  };
  const state = async () =>
    JSON.parse(await page.getByTestId("multi-state").textContent());
  const set = async (id, value = true) =>
    page.locator("#multi-" + id).setChecked(value);
  const button = async (id) => page.locator("#multi-" + id).click();
  const field = () => page.locator("#multi-main");
  const option = (id) => page.locator("#multi-main-" + id);
  const load = async (
    original,
    width = 1280,
    theme = "white",
    initialFilterable = false,
  ) => {
    await page.setViewportSize({ width, height: 1100 });
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=" +
        (original ? "original-multi-select" : "multi-select") +
        (initialFilterable ? "&initial-filterable=true" : ""),
    );
    await page.getByLabel("테마", { exact: true }).selectOption(theme);
    await field().waitFor();
  };
  const selected = async () => [...(await state()).selectedIds].sort();
  const same = (actual, expected, message) =>
    assert(
      JSON.stringify(actual) === JSON.stringify(expected),
      message + ": " + JSON.stringify({ actual, expected }),
    );
  const snapshot = async (label, trace) => {
    const s = await state();
    trace.push({
      label,
      ids: s.selectedIds,
      value: s.value,
      open: s.open,
      highlightedId: s.highlightedId,
      sorted: s.sorted,
      events: s.events
        .filter((event) =>
          ["select", "clear", "close", "native-click"].includes(event.type),
        )
        .map(({ type, detail }) => ({ type, detail })),
    });
  };
  // 외부 제어·체크 변경·Shift·정렬은 실제 고정 원본에서 얻은 동일한 결과와 비교한다.
  const traces = [];
  for (const original of [true, false]) {
    await load(original);
    const trace = [];
    await snapshot("initial", trace);
    await button("external-select");
    await snapshot("external", trace);
    await field().click();
    await option("delta").click();
    await snapshot("click", trace);
    await field().press("Escape");
    await field().click();
    await snapshot("reopen", trace);
    await field().press("Home");
    await field().press("ArrowDown");
    await field().press("Enter");
    await snapshot("keyboard", trace);
    await field().press("End");
    await field().press("Shift+Enter");
    await snapshot("range", trace);
    await field().press("Control+a");
    await snapshot("ctrl-a", trace);
    await field().press("Escape");
    await field().press("Delete");
    await snapshot("delete", trace);
    await set("filterable");
    await field().fill("ap");
    await snapshot("filter", trace);
    await option("apricot").click();
    await snapshot("filtered-select", trace);
    await field().press("Escape");
    await button("clear-open");
    await snapshot("method", trace);
    await field().press("Escape");
    await button("external-value");
    await field().press("ArrowUp");
    await snapshot("closed-query-arrow-up", trace);
    traces.push(trace);
  }
  same(traces[1], traces[0], "실제 원본 선택·이벤트 추적");
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await load(false, width, theme);
      for (const mode of ["disabled", "readonly"]) {
        await field().click();
        assert((await state()).open, "메뉴 전환 전 열림");
        const flag = page.locator("#multi-" + mode);
        await flag.evaluate((n) => {
          n.checked = true;
          n.dispatchEvent(new Event("change", { bubbles: true }));
        });
        const changed = await state();
        assert(
          changed.open === (mode === "readonly"),
          mode + " 전환 직후 열림 상태",
        );
        if (await option("alpha").isVisible()) await option("alpha").click();
        same(await selected(), [], mode + " 전환 뒤 선택 차단");
        assert(
          !(await state()).events.some((e) =>
            ["select", "close"].includes(e.type),
          ),
          mode + " 전환 시 선택과 닫기 이벤트 없음",
        );
        await load(false, width, theme);
      }
      let s = await state();
      assert(
        !s.events.some((event) => event.type === "select"),
        "초기 select 없음",
      );
      assert(s.refs.field === "BUTTON" && s.refs.root, "일반 버튼·루트 ref");
      assert(
        (await field().getAttribute("data-native")) === "multi" &&
          (await field().getAttribute("class")).includes("custom-multi"),
        "native 속성·클래스",
      );
      await field().click();
      await option("alpha").click();
      same(await selected(), ["alpha"], "클릭 선택");
      await option("beta").click({ force: true });
      same(await selected(), ["alpha"], "disabled 변경 차단");
      await option("gamma").click({ modifiers: ["Shift"] });
      same(
        await selected(),
        ["alpha", "apricot", "delta", "gamma"],
        "Shift 범위·disabled 제외",
      );
      assert(
        (await option("all").getAttribute("aria-checked")) === "true",
        "selectAll 동기화",
      );
      await option("all").click();
      same(await selected(), [], "전체 해제");
      await page.mouse.move(0, 0);
      await field().press("End");
      assert((await state()).highlightedId === "gamma", "End 마지막 강조");
      await field().press("Home");
      assert((await state()).highlightedId === "all", "Home 첫 강조");
      await field().press("a");
      assert((await state()).highlightedId === "alpha", "typeahead");
      await field().press("Enter");
      same(await selected(), ["alpha"], "타이핑 이후 Enter");
      await field().press("Escape");
      await button("events-reset");
      await button("external-select");
      assert(
        !(await state()).events.some((event) => event.type === "select"),
        "외부 값 이벤트 억제",
      );
      await button("submit");
      same(
        JSON.parse((await state()).formData),
        [
          ["choices", "value:alpha"],
          ["choices", "value:gamma"],
        ],
        "폼 원래 items 순서와 값",
      );
      await set("disabled");
      await button("submit");
      same(JSON.parse((await state()).formData), [], "disabled 폼 제외");
      await set("disabled", false);
      await set("readonly");
      await field().click();
      await option("delta").click();
      same(await selected(), ["alpha", "gamma"], "readonly 읽기·변경 차단");
      await field().press("Delete");
      same(await selected(), ["alpha", "gamma"], "readonly Delete 차단");
      await field().press("Escape");
      await set("readonly", false);
      await button("clear-no-focus");
      assert(
        await page
          .locator("#multi-clear-no-focus")
          .evaluate((node) => node === document.activeElement),
        "clear focus:false",
      );
      await page.locator("#multi-cap").fill("1");
      await field().click();
      await option("alpha").click();
      assert(
        (await option("apricot").getAttribute("aria-disabled")) === "true" &&
          (await option("all").getAttribute("aria-disabled")) === "true",
        "상한·전체선택 비활성",
      );
      await field().press("Escape");
      await page.locator("#multi-cap").fill("0");
      await button("clear");
      await set("filterable");
      assert(
        (await state()).refs.field === "DIV" &&
          (await state()).refs.input === "multi-main",
        "필터 div ref 보정",
      );
      await field().fill("ap");
      await option("apricot").click();
      same(await selected(), ["apricot"], "검색 선택");
      await field().fill("no-match");
      await waitFor(() =>
        document
          .querySelector("#multi-form [role=status]")
          ?.textContent?.includes("No results"),
      );
      await field().fill("ap");
      await waitFor(() =>
        document
          .querySelector("#multi-form [role=status]")
          ?.textContent?.includes("1 result"),
      );
      await field().press("Escape");
      await set("select-text");
      await button("external-value");
      await field().focus();
      assert(
        await field().evaluate(
          (node) =>
            node.selectionStart === 0 &&
            node.selectionEnd === node.value.length,
        ),
        "selectTextOnFocus",
      );
      await field().fill("");
      await field().press("Backspace");
      same(await selected(), [], "빈 검색 Backspace 해제");
      await field().fill("alpha");
      await field().press("ControlOrMeta+a");
      assert(
        await field().evaluate(
          (node) => node.selectionEnd === node.value.length,
        ),
        "필터 Ctrl+A는 텍스트",
      );
      await field().press("Escape");
      await field().fill("");
      await field().press("Escape");
      await set("groups");
      await set("custom");
      await field().click();
      assert(
        (await page.locator("[data-multi-group]").count()) === 2 &&
          (await page.locator("[data-multi-option]").count()) === 6,
        "group/option snippets",
      );
      assert(
        (await page.locator("[data-multi-label]").textContent()) ===
          "사용자 레이블",
        "labelChildren snippet",
      );
      await field().press("Escape");
      await set("fluid");
      await set("invalid");
      await field().click();
      assert(
        await page.getByText("선택 오류", { exact: true }).isVisible(),
        "Fluid invalid",
      );
      await field().press("Escape");
      await set("invalid", false);
      await set("warn");
      assert(
        await page.getByText("선택 경고", { exact: true }).isVisible(),
        "Fluid warn",
      );
      await set("warn", false);
      await set("fluid", false);
      await set("groups", false);
      await set("custom", false);
      await set("filterable", false);
      assert(
        (await state()).refs.field === "BUTTON",
        "필터 해제 button ref 교체",
      );
      const v = page.locator("#multi-virtual");
      await v.click();
      await page.mouse.move(0, 0);
      assert(
        (await page
          .locator('[id^="multi-virtual-row-"][role=option]')
          .count()) < 40,
        "가상 목록 창 제한",
      );
      await v.press("End");
      await waitFor(() => document.getElementById("multi-virtual-row-319"));
      await v.press("Enter");
      const vs = JSON.parse(
        await page.getByTestId("multi-virtual-state").textContent(),
      );
      assert(vs.selected.includes("row-319"), "가상 마지막 키보드 선택");
      const active = await v.getAttribute("aria-activedescendant");
      assert(
        (await page.locator('[id="' + active + '"]').count()) === 1,
        "가상 activeDescendant 실제 DOM",
      );
      await v.press("Escape");
      await page.locator("#multi-virtual-wrap").check();
      await v.click();
      await page.mouse.move(0, 0);
      await v.press("End");
      await waitFor(() => document.getElementById("multi-virtual-row-319"));
      await v.press("Escape");
      assert(
        (await page
          .locator("#multi-fluid-context")
          .evaluate(
            (node) =>
              node.closest("[data-list-box]").getBoundingClientRect().height,
          )) === 64,
        "FluidForm 문맥 상속",
      );
      await button("modal-show");
      const modalField = page.locator("#multi-modal");
      await modalField.click();
      assert(
        JSON.parse(await page.getByTestId("multi-modal-state").textContent())
          .portaled,
        "Modal 기본 portalMenu",
      );
      await page.locator("#multi-modal-alpha").click();
      await modalField.press("Escape");
      const modalState = JSON.parse(
        await page.getByTestId("multi-modal-state").textContent(),
      );
      assert(
        modalState.open && modalState.selected.includes("alpha"),
        "Escape는 목록만 닫고 Modal 선택 유지",
      );
      await modalField.click();
      await page
        .getByRole("dialog", { name: "기본 포털 문맥", exact: true })
        .getByRole("button", { name: "Close the modal", exact: true })
        .press("Enter");
      await page.locator("#menu-multi-modal").waitFor({ state: "detached" });
      await button("dialog-show");
      const df = page.locator("#multi-dialog");
      await df.click();
      await waitFor(() =>
        document
          .querySelector('[data-testid="multi-dialog-state"]')
          ?.textContent?.includes('"inside":true'),
      );
      const ds = JSON.parse(
        await page.getByTestId("multi-dialog-state").textContent(),
      );
      assert(
        ds.field === "DIV" && ds.input === "multi-dialog",
        "dialog anchor/ref",
      );
      const geometry = await page.evaluate(() => {
        const field = document
          .getElementById("multi-dialog")
          .closest("[data-list-box-field]");
        const list = document.querySelector("dialog [role=listbox]");
        const a = field.getBoundingClientRect(),
          b = list.getBoundingClientRect();
        return {
          x: Math.abs(a.left - b.left),
          y: Math.abs(a.bottom - b.top),
          w: Math.abs(a.width - b.width),
        };
      });
      assert(
        geometry.x < 1 && geometry.y < 1 && geometry.w < 1,
        "dialog 포털 actual anchor 위치 " + JSON.stringify(geometry),
      );
      await page.locator("#multi-dialog-alpha").click();
      await df.press("Escape");
      if (!(await page.locator("dialog").evaluate((node) => node.open)))
        await button("dialog-show");
      await page.locator("#multi-dialog-filterable").uncheck();
      await df.click();
      assert(
        JSON.parse(await page.getByTestId("multi-dialog-state").textContent())
          .field === "BUTTON",
        "dialog ref 전환",
      );
      await page.locator("#multi-dialog-remove").click();
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await field().click();
      await field().press("ArrowDown");
      assert((await state()).open, "RTL 키보드 열기");
      await field().press("Escape");
      await set("custom");
      await field().click();
      await page.getByTestId("multi-remove-open").click();
      assert(
        (await field().count()) === 0 &&
          (await page.locator('[id="menu-multi-main"]').count()) === 0,
        "열린 채 제거와 menu 정리",
      );
      await button("mount");
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "가로 넘침 없음",
      );
      await page.screenshot({
        path: `/private/tmp/careflow-multi-select-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  // 원본의 필터 div는 fieldRef를 선언하지 않는다. 고정 본체에서 결함을 실제 재현한다.
  await load(true, 1280, "white", true);
  assert((await state()).refs.field === null, "원본 filter fieldRef null 재현");
  await set("portal");
  await field().click();
  const originalPosition = await page
    .locator('[role="listbox"]')
    .evaluate((node) => ({
      position: node.closest("[data-floating-portal]").style.position,
      width: node.closest("[data-floating-portal]").style.width,
      left: node.closest("[data-floating-portal]").style.left,
      top: node.closest("[data-floating-portal]").style.top,
    }));
  assert(
    originalPosition.left === "0px" && originalPosition.top === "0px",
    "원본 null anchor 위치 계산 누락 재현",
  );
  await field().press("Escape");
  await button("dialog-show");
  await page.locator("#multi-dialog").click();
  const originalDialog = JSON.parse(
    await page.getByTestId("multi-dialog-state").textContent(),
  );
  originalDialog.insideActual = await page
    .locator("#menu-multi-dialog")
    .evaluate((node) => !!node.closest("dialog"));
  assert(
    originalDialog.field === null && !originalDialog.insideActual,
    "원본 dialog의 null anchor·body 포털 재현",
  );
  await page.locator("#multi-dialog-remove").click();
  await load(false, 1280, "white", true);
  await set("portal");
  await field().click();
  await waitFor(() => {
    const portal = document.querySelector("[data-floating-portal]");
    return portal && parseFloat(portal.style.width) > 0;
  });
  const fixedPosition = await page
    .locator('[role="listbox"]')
    .evaluate((node) => ({
      left: node.closest("[data-floating-portal]").style.left,
      top: node.closest("[data-floating-portal]").style.top,
    }));
  assert(
    parseFloat(fixedPosition.left) > 0 && parseFloat(fixedPosition.top) > 0,
    "보정 portal 위치 계산",
  );
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await field().focus();
  assert(
    await field().evaluate(
      (node) => getComputedStyle(node).outlineStyle !== "none",
    ),
    "강제 색상 포커스",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  assert(errors.length === 0, "브라우저 오류·경고 " + errors.join(" | "));
  return {
    results,
    sourceTrace: traces[0].length,
    originalPosition,
    originalDialog,
    fixedPosition,
  };
}
