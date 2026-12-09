// 타일의 링크·선택·범위·폼과 실제 펼침·포커스를 세 구간에서 확인한다.
export default async function checkTile(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const warnings = [];
  const onError = (error) => errors.push(error.message);
  const onConsole = (message) => {
    if (["error", "warning"].includes(message.type()))
      warnings.push(message.text());
  };
  page.on("pageerror", onError);
  page.on("console", onConsole);
  const state = async () =>
    JSON.parse(await page.getByTestId("tile-state").textContent());
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=tile",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await page.getByTestId("tile-base").waitFor();
      for (const id of [
        "tile-link",
        "tile-single-label",
        "radio-a",
        "tile-expand",
      ])
        assert(
          (await page
            .getByTestId(id)
            .evaluate((node) =>
              getComputedStyle(node)
                .getPropertyValue("--tile-caller-value")
                .trim(),
            )) === "preserved",
          `${id} 호출자 style 보존`,
        );
      await page
        .getByRole("button", { name: "하위 선택 외부 변경", exact: true })
        .click();
      await page.waitForFunction(
        () =>
          document
            .querySelector('[data-testid="tile-owned-selection"]')
            ?.getAttribute("data-selected") === "false",
      );
      assert(
        !(await page.locator("#tile-owned-child").isChecked()),
        "개별 바인딩을 그룹 소유 값으로 재동기화",
      );
      const base = await page.getByTestId("tile-base").evaluate((node) => {
        const css = getComputedStyle(node);
        return {
          minHeight: css.minHeight,
          minWidth: css.minWidth,
          padding: css.padding,
          font: css.fontSize,
          line: css.lineHeight,
        };
      });
      assert(
        base.minHeight === "64px" &&
          base.minWidth === "128px" &&
          base.padding === "16px" &&
          base.font === "14px" &&
          Math.abs(Number.parseFloat(base.line) - 18) < 0.01,
        `기본 규격 ${JSON.stringify(base)}`,
      );
      await page.getByLabel("noPadding", { exact: true }).check();
      assert(
        (await page
          .getByTestId("tile-base")
          .evaluate((n) => getComputedStyle(n).padding)) === "0px",
        "패딩 없는 기본 타일",
      );
      await page.getByLabel("noPadding", { exact: true }).uncheck();
      const link = page.getByTestId("tile-link");
      await link.click();
      assert(
        (await state()).clicked && (await state()).linkClicks === 1,
        "포인터 링크 한 번 실행",
      );
      await link.focus();
      await link.press("Enter");
      assert(
        !(await state()).clicked && (await state()).linkClicks === 2,
        "href Enter 한 번 실행",
      );
      await link.press("Space");
      assert(
        (await state()).clicked && (await state()).linkClicks === 3,
        "href Space 한 번 실행",
      );
      const nohref = page.getByTestId("tile-link-without-href");
      await nohref.focus();
      await nohref.press("Enter");
      assert(
        (await nohref.getAttribute("data-clicked")) === "true",
        "href 없는 Enter",
      );
      await nohref.press("Space");
      assert(
        (await nohref.getAttribute("data-clicked")) === null,
        "href 없는 Space",
      );
      await page.getByLabel("disabled", { exact: true }).check();
      await link.click({ force: true });
      assert(
        (await state()).linkClicks === 3 &&
          (await link.getAttribute("href")) === null,
        "비활성 링크 실행·이동 방지",
      );
      await page.getByLabel("disabled", { exact: true }).uncheck();
      await page.getByTestId("tile-single-label").click();
      assert((await state()).selected, "독립 체크 타일 선택");
      const single = page.locator("#tile-single");
      await single.focus();
      await single.press("Enter");
      assert(!(await state()).selected, "독립 체크 Enter 해제");
      await single.press("Space");
      assert((await state()).selected, "독립 체크 Space 선택");
      await page.getByTestId("radio-a").click();
      assert((await state()).radio === "a", "그룹 라디오 선택");
      await page.locator("#tile-radio-a").focus();
      await page.locator("#tile-radio-a").press("ArrowRight");
      assert(
        (await state()).radio === "b" &&
          (await page
            .locator("#tile-radio-b")
            .evaluate((n) => n === document.activeElement)),
        "네이티브 방향키",
      );
      await page.locator("#tile-radio-b").press("Enter");
      assert((await state()).radio === "b", "라디오 Enter");
      const beforeDisabled = await state();
      await page.getByTestId("radio-disabled").click({ force: true });
      assert((await state()).radio === beforeDisabled.radio, "비활성 라디오");
      await page.getByTestId("multi-a").click();
      await page.getByTestId("multi-c").click({ modifiers: ["Shift"] });
      const selected = (await state()).multi;
      assert(
        ["a", "b", "c"].every((v) => selected.includes(v)) &&
          !selected.includes("disabled"),
        "Shift 범위가 비활성 건너뛰기",
      );
      await page.locator("#tile-multi-a").focus();
      await page.locator("#tile-multi-a").press("Enter");
      assert(!(await state()).multi.includes("a"), "그룹 체크 Enter 해제");
      await page
        .getByRole("button", { name: "외부 선택", exact: true })
        .click();
      assert(
        (await state()).radio === "c" &&
          (await page.locator("#tile-radio-c").isChecked()),
        "외부 라디오 바인딩",
      );
      assert(
        (await page.locator("#tile-multi-a").isChecked()) &&
          (await page.locator("#tile-multi-c").isChecked()),
        "외부 그룹 바인딩",
      );
      await page
        .getByRole("button", { name: "이름 변경", exact: true })
        .click();
      assert(
        (await page.locator("#tile-radio-c").getAttribute("name")) ===
          "renamed",
        "그룹 이름 갱신",
      );
      const data = await page
        .getByTestId("tile-form")
        .evaluate((form) => [...new FormData(form).entries()]);
      assert(
        data.some(([key, value]) => key === "renamed" && value === "c") &&
          data.some(
            ([key, value]) => key === "tile-multi-form" && value === "a",
          ),
        "네이티브 폼 값",
      );
      await page
        .getByRole("button", { name: "선택값 변경", exact: true })
        .click();
      assert(
        (await state()).multi.includes("changed") &&
          !(await state()).multi.includes("c"),
        "선택된 체크 값 재등록",
      );
      await page
        .getByRole("button", { name: "타일 마운트", exact: true })
        .click();
      assert((await page.locator("#tile-radio-c").count()) === 0, "동적 해제");
      await page
        .getByRole("button", { name: "타일 마운트", exact: true })
        .click();
      assert(
        (await page.locator("#tile-radio-c").count()) === 1,
        "동적 재마운트",
      );
      const nativeDefault = await page
        .getByTestId("tile-radio-group")
        .evaluate(
          (group) =>
            [...group.querySelectorAll('input[type="radio"]')].find(
              (n) => n.defaultChecked,
            )?.value ?? null,
        );
      const countBeforeReset = (await state()).changes;
      await page.getByTestId("tile-reset").click();
      await page.waitForTimeout(50);
      assert(
        ((await state()).radio ?? null) === nativeDefault &&
          (await state()).changes === countBeforeReset,
        "폼 초기화는 네이티브 기본값을 읽고 선택 이벤트를 내지 않음",
      );
      const expand = page.getByTestId("tile-expand");
      await expand.click();
      assert(
        (await state()).expanded &&
          (await expand.getAttribute("aria-expanded")) === "true",
        "펼침 클릭",
      );
      await expand.press("Space");
      assert(!(await state()).expanded, "접기 Space");
      await expand.press("Enter");
      assert((await state()).expanded, "펼침 Enter");
      await page.locator("#tile-expand-content").waitFor({ state: "visible" });
      assert(
        (await page
          .locator("#tile-expand-content")
          .evaluate((n) => getComputedStyle(n).visibility)) === "visible",
        "펼친 본문 표시",
      );
      const interactive = page.getByTestId("tile-interactive");
      await page.getByTestId("tile-interior-link").click();
      assert(
        !(await state()).interactiveExpanded,
        "안쪽 링크가 펼침을 바꾸지 않음",
      );
      const control = interactive.getByRole("button", {
        name: "Interact to expand Tile",
        exact: true,
      });
      await control.focus();
      await control.press("Enter");
      await page
        .getByTestId("tile-interior-button")
        .waitFor({ state: "visible" });
      assert(
        (await state()).interactiveExpanded &&
          (await page.getByTestId("tile-interior-button").isVisible()),
        "독립 버튼으로 펼침",
      );
      await interactive
        .getByRole("button", { name: "Interact to collapse Tile", exact: true })
        .press("Space");
      assert(!(await state()).interactiveExpanded, "독립 버튼 Space 접기");
      const check = await page.getByTestId("multi-a").evaluate((n) => {
        const css = getComputedStyle(n);
        return { padding: css.paddingInlineEnd, minHeight: css.minBlockSize };
      });
      assert(
        check.padding === "48px" && check.minHeight === "64px",
        `선택 타일 규격 ${JSON.stringify(check)}`,
      );
      await page.screenshot({
        path: `output/playwright/tile-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(30);
  assert(
    (await page
      .getByTestId("tile-expand")
      .evaluate((n) => getComputedStyle(n).transitionProperty)) === "none",
    "줄인 모션",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "active",
  });
  await page.locator("#tile-radio-a").focus();
  assert(
    (await page
      .getByTestId("radio-a")
      .evaluate((n) => getComputedStyle(n).outlineWidth)) === "2px",
    "강제 색상 포커스 폭",
  );
  await page.emulateMedia({ forcedColors: "none" });
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  const rtl = await page
    .getByTestId("radio-a")
    .locator(".cf-tile-checkmark")
    .evaluate((n) => ({
      left: getComputedStyle(n).left,
      right: getComputedStyle(n).right,
    }));
  assert(rtl.left === "16px" && rtl.right !== "16px", "RTL 체크 위치");
  assert(errors.length === 0, JSON.stringify(errors));
  assert(warnings.length === 0, JSON.stringify(warnings));
  page.off("pageerror", onError);
  page.off("console", onConsole);
  return { results, errors, warnings };
}
