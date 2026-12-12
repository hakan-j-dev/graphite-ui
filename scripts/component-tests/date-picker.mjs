// 일곱 날짜 모드와 바인딩·제약·포털을 실제 Chromium에서 확인한다.
export default async function checkDatePicker(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  const state = async () =>
    JSON.parse(await page.getByTestId("date-picker-state").textContent());
  const root = page.getByTestId("date-picker-main");
  const input = () => root.getByRole("textbox").first();
  const calendar = () => root.locator(".flatpickr-calendar");
  const day = (number) =>
    calendar()
      .locator(`.flatpickr-day:not(.prevMonthDay):not(.nextMonthDay)`)
      .filter({ hasText: new RegExp(`^${number}$`) });
  const mode = page.getByLabel("달력 종류", { exact: true });
  const checked = [];
  // 합성 키 이벤트로 일반 입력과 flatpickr의 표시용 대체 입력을 모두 점검한다.
  async function checkComposition() {
    const field = root.locator("input:visible").first();
    const value = (await state()).value;
    await field.click();
    await calendar().waitFor();
    for (const [key, keyCode] of [
      ["Enter", 13],
      ["Escape", 27],
      ["ArrowDown", 40],
      ["Escape", 229],
    ]) {
      const allowed = await field.evaluate(
        (n, [key, keyCode]) =>
          n.dispatchEvent(
            new KeyboardEvent("keydown", {
              key,
              keyCode,
              which: keyCode,
              isComposing: keyCode !== 229,
              cancelable: true,
              bubbles: true,
            }),
          ),
        [key, keyCode],
      );
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(resolve)),
      );
      const current = await state();
      assert(
        allowed &&
          current.open &&
          current.value === value &&
          (await field.evaluate((n) => document.activeElement === n)),
        "한글 조합 중 입력 유지 " + key + " " + keyCode,
      );
    }
    await page.keyboard.press("Escape");
    assert(!(await state()).open, "조합 후 Escape로 달력 닫기");
  }
  async function chooseMode(next) {
    await mode.selectOption(next);
    await page.waitForFunction((expected) => {
      const value = JSON.parse(
        document.querySelector('[data-testid="date-picker-state"]').textContent,
      );
      return (
        value.mode === expected &&
        (expected === "simple" ? !value.ready : value.ready)
      );
    }, next);
  }
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        `http://127.0.0.1:5178/scripts/component-preview.html?component=date-picker`,
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await page.getByTestId("date-picker-state").waitFor();
      await page.waitForFunction(
        () =>
          JSON.parse(
            document.querySelector('[data-testid="date-picker-state"]')
              .textContent,
          ).ready,
      );
      assert((await input().inputValue()) === "2026-10-15", "최초 문자열 날짜");
      const instanceContract = await state();
      assert(
        instanceContract.sameInstance &&
          instanceContract.sameKeys &&
          instanceContract.sameConstructor,
        "flatpickr callback와 공개 instance의 identity/ownKeys/constructor 보존",
      );
      await input().focus();
      await page.keyboard.press("ArrowDown");
      assert(await calendar().isVisible(), "방향키로 달력 열기");
      assert(
        await calendar()
          .locator(".flatpickr-day.selected")
          .evaluate((n) => n === document.activeElement),
        "선택 날짜로 키보드 포커스",
      );
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("Enter");
      assert(
        (await state()).value === "2026-10-16",
        "방향키와 Enter 날짜 선택",
      );
      await input().click();
      await day(31).click();
      await input().focus();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("Enter");
      assert(
        (await state()).value === "2026-11-01",
        "10월 말에서 11월 첫날로 키보드 이동",
      );
      await input().focus();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("Enter");
      assert(
        (await state()).value === "2026-10-31",
        "11월 첫날에서 10월 말로 복귀",
      );
      await input().click();
      await day(16).click();
      await input().click();
      await page.keyboard.press("Escape");
      assert(!(await state()).open, "Escape 닫기");
      assert(
        await input().evaluate((n) => n === document.activeElement),
        "Escape 뒤 입력 포커스",
      );
      assert(
        (await page.getByTestId("date-picker-events").textContent()).includes(
          "escape-key",
        ),
        "Escape 원인 이벤트",
      );
      await page
        .getByRole("button", { name: "달력 열기 전환", exact: true })
        .click();
      assert((await state()).open, "open 바인딩 열기");
      await page
        .getByRole("button", { name: "달력 열기 전환", exact: true })
        .press("Space");
      assert(!(await state()).open, "open 바인딩 닫기");
      await root
        .getByRole("button", { name: "Clear date", exact: true })
        .click();
      assert(
        (await state()).value === "" && (await state()).selected.length === 0,
        "clear 바인딩과 날짜 비우기",
      );
      await page.keyboard.press("Escape");
      await page.getByLabel("아이콘 경로", { exact: true }).check();
      await input().focus();
      assert(
        !(await state()).open,
        "clickOpens=false는 입력 포커스로 열리지 않음",
      );
      const calendarImage = root.getByRole("img", {
        name: "날짜 달력",
        exact: true,
      });
      assert(
        (await calendarImage.count()) === 1,
        "iconDescription을 SVG의 접근성 이름으로 전달",
      );
      await calendarImage.dispatchEvent("click");
      assert((await state()).open, "Calendar SVG의 원본 click 경로");
      await page.keyboard.press("Escape");
      await page.getByLabel("아이콘 경로", { exact: true }).uncheck();
      await page
        .getByRole("button", { name: "Date 바인딩", exact: true })
        .click();
      assert((await input().inputValue()) === "2026-10-18", "Date 배열 바인딩");
      await page
        .getByRole("button", { name: "문자열 바인딩", exact: true })
        .click();
      assert(
        (await input().inputValue()) === "2026-10-22",
        "외부 문자열 바인딩",
      );
      await page.getByLabel("읽기 전용", { exact: true }).check();
      await input().focus();
      await page.keyboard.press("ArrowDown");
      assert(!(await state()).open, "읽기 전용 달력 차단");
      assert(
        (await input().getAttribute("readonly")) !== null,
        "읽기 전용 input",
      );
      await page.getByLabel("읽기 전용", { exact: true }).uncheck();
      await page.getByLabel("비활성", { exact: true }).check();
      assert(await input().isDisabled(), "비활성 입력");
      await page.getByLabel("비활성", { exact: true }).uncheck();
      await checkComposition();
      await page.getByLabel("표시 형식", { exact: true }).check();
      await page.waitForFunction(
        () => document.querySelector('input[name="date"]').type === "hidden",
      );
      assert(
        (await input().inputValue()) === "October 22, 2026",
        "별도 표시 형식",
      );
      assert(
        (await page
          .getByTestId("date-picker-form")
          .evaluate((n) => new FormData(n).get("date"))) === "2026-10-22",
        "제출 형식 보존",
      );
      await checkComposition();
      await page
        .getByRole("button", { name: "폼 초기화", exact: true })
        .click();
      await page.waitForFunction(
        () =>
          JSON.parse(
            document.querySelector('[data-testid="date-picker-state"]')
              .textContent,
          ).value === "",
      );
      assert(
        (await state()).selected.length === 0,
        "별도 표시 입력 초기화와 선택값 동기화",
      );
      await page
        .getByRole("button", { name: "문자열 바인딩", exact: true })
        .click();
      await page.getByLabel("표시 형식", { exact: true }).uncheck();
      await page.getByLabel("한국어", { exact: true }).check();
      await input().click();
      assert(
        (await calendar().locator(".cur-month").textContent()) === "10월",
        "한국어 월",
      );
      assert(
        await calendar()
          .locator(".cur-year")
          .evaluate(
            (n) =>
              !!n.parentElement.previousElementSibling?.classList.contains(
                "cur-month",
              ),
          ),
        "동적 locale의 연·월 순서는 고정 원본의 초기 locale을 유지",
      );
      await page.keyboard.press("Escape");
      await page.getByLabel("한국어", { exact: true }).uncheck();
      await chooseMode("range");
      await page
        .getByRole("button", { name: "문자열 바인딩", exact: true })
        .click();
      await page.waitForFunction(
        () => document.querySelector("#date-picker-to")?.value === "2026-10-16",
      );
      assert((await input().inputValue()) === "2026-10-12", "범위 시작 바인딩");
      await root
        .getByRole("button", { name: "Clear date", exact: true })
        .click();
      await page.getByLabel("날짜 제한", { exact: true }).check();
      await input().click();
      await day(12).click();
      assert(
        (await day(13).getAttribute("aria-disabled")) === "true",
        "최소 범위 날짜 차단",
      );
      assert(
        (await day(19).getAttribute("aria-disabled")) === "true",
        "최대 범위 날짜 차단",
      );
      assert(
        (await day(20).getAttribute("aria-disabled")) === "true",
        "개별 비활성 날짜",
      );
      await day(16).click();
      assert(
        (await state()).from === "2026-10-12" &&
          (await state()).to === "2026-10-16",
        "범위 선택 값",
      );
      await page.getByLabel("날짜 제한", { exact: true }).uncheck();
      await chooseMode("multiple");
      await root
        .getByRole("button", { name: "Clear date", exact: true })
        .click();
      await input().click();
      await day(12).click();
      await day(15).click({ modifiers: ["Shift"] });
      assert((await state()).selected.length === 4, "복수 날짜 Shift 범위");
      await page.keyboard.press("Escape");
      await chooseMode("week");
      await root
        .getByRole("button", { name: "Clear date", exact: true })
        .click();
      await input().click();
      await day(15).click();
      assert((await state()).value === "2026-10-11", "주 선택은 주의 시작일");
      await chooseMode("month");
      await input().click();
      await calendar().locator(".flatpickr-monthSelect-month").nth(10).click();
      assert((await state()).value === "2026-11", "월 선택");
      await chooseMode("year");
      await input().click();
      await calendar()
        .locator('.flatpickr-yearSelect-year[data-year="2027"]')
        .click();
      assert((await state()).value === "2027", "연도 선택");
      await chooseMode("simple");
      await input().fill("2026-10-21");
      await page
        .getByRole("button", { name: "폼 초기화", exact: true })
        .focus();
      assert(
        (await state()).value === "2026-10-21" && !(await state()).ready,
        "단순 날짜 입력과 달력 제거",
      );
      await chooseMode("single");
      await page.getByLabel("항상 표시", { exact: true }).check();
      await page.getByLabel("Fluid", { exact: true }).check();
      await page.waitForFunction(
        () =>
          !!document.querySelector(
            '[data-testid="date-picker-main"] .flatpickr-calendar.inline',
          ),
      );
      assert(await calendar().isVisible(), "항상 표시 달력");
      assert(
        await input().evaluate((n) => n.getBoundingClientRect().height === 64),
        "Fluid 입력 높이",
      );
      await page.getByLabel("읽기 전용", { exact: true }).check();
      const before = JSON.stringify(await state());
      await day(18).click();
      assert(
        (await state()).value === JSON.parse(before).value,
        "읽기 전용 inline 선택 차단",
      );
      await page.getByLabel("읽기 전용", { exact: true }).uncheck();
      await page.getByLabel("항상 표시", { exact: true }).uncheck();
      await page.getByLabel("Fluid", { exact: true }).uncheck();
      await page
        .getByRole("button", { name: "포털 대화상자", exact: true })
        .click();
      await page.locator("dialog").evaluate((dialog) => {
        dialog.style.transform = "translate3d(0, 0, 0)";
      });
      await page.getByLabel("포털 날짜", { exact: true }).click();
      const portal = page.locator("dialog>.flatpickr-calendar");
      assert(await portal.isVisible(), "native dialog 최상위 포털");
      await page.waitForFunction(() => {
        const input = document.querySelector("#date-portal");
        const popup = document.querySelector("dialog>.flatpickr-calendar.open");
        if (!input || !popup) return false;
        const anchor = input.getBoundingClientRect();
        const calendar = popup.getBoundingClientRect();
        const verticalGap = Math.max(
          calendar.top - anchor.bottom,
          anchor.top - calendar.bottom,
        );
        return (
          Math.abs(verticalGap - 2) <= 1 &&
          (Math.abs(calendar.left - anchor.left) <= 1 ||
            Math.abs(calendar.right - anchor.right) <= 1)
        );
      });
      await page.keyboard.press("Escape");
      assert(
        await page.locator("dialog").evaluate((n) => n.open),
        "달력 Escape는 dialog를 닫지 않음",
      );
      await page
        .getByRole("button", { name: "대화상자 닫기", exact: true })
        .click();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      const fluidError = page.getByTestId("date-fluid-error");
      const errorMetrics = await fluidError.evaluate((root) => {
        const box = root.getBoundingClientRect(),
          input = root.querySelector("input"),
          icon = root.querySelector("svg");
        return {
          width: box.width,
          height: box.height,
          inputHeight: input.getBoundingClientRect().height,
          iconY: icon.getBoundingClientRect().top - box.top,
          padding: getComputedStyle(input).padding,
        };
      });
      assert(
        errorMetrics.width === 288 &&
          Math.abs(errorMetrics.height - 97) < 0.1 &&
          errorMetrics.inputHeight === 64 &&
          errorMetrics.iconY === 72 &&
          errorMetrics.padding === "32px 16px 13px",
        "고정 원본의 Fluid 오류 너비·높이·아이콘·여백",
      );
      const fluidRange = page.getByTestId("date-fluid-range");
      assert(
        await fluidRange.evaluate((root) => {
          const fields = [...root.querySelectorAll("input[type=text]")];
          return (
            root.getBoundingClientRect().height === 64 &&
            fields.every(
              (input) =>
                input.getBoundingClientRect().width === 144 &&
                input.getBoundingClientRect().height === 63,
            ) &&
            getComputedStyle(fields[1]).borderInlineStartWidth === "1px"
          );
        }),
        "고정 원본의 Fluid 범위 높이·경계",
      );
      await input().click();
      await page.screenshot({
        path: `/tmp/careflow-date-picker-${width}-${theme}.png`,
        scale: "css",
      });
      await page.keyboard.press("Escape");
      checked.push({ width, theme });
    }
  assert(errors.length === 0, errors.join("\n"));
  return { checked, errors };
}
