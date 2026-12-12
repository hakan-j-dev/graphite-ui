// 시간 입력과 숫자 선택값·그룹 상태·Fluid를 실제 Chromium에서 확인한다.
export default async function checkTimePicker(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  const checked = [];
  const state = async () =>
    JSON.parse(await page.getByTestId("time-picker-state").textContent());
  const input = page.getByLabel("수령 시간", { exact: true }),
    period = page.getByLabel("오전 오후", { exact: true }),
    zone = page.getByLabel("시간대", { exact: true });
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        `http://127.0.0.1:5178/scripts/component-preview.html?component=time-picker`,
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await input.waitFor();
      assert((await input.inputValue()) === "10:30", "최초 시간");
      await input.focus();
      assert(
        await input.evaluate((n) => n.selectionEnd - n.selectionStart === 5),
        "포커스 때 전체 선택",
      );
      await input.fill("11:45");
      await period.focus();
      await period.selectOption("AM");
      await zone.selectOption("0");
      assert(
        (await state()).value === "11:45" &&
          (await state()).period === "AM" &&
          (await state()).zone === 0,
        "입력과 숫자 선택값 바인딩",
      );
      assert(
        (await state()).events.includes("input:input") &&
          (await state()).events.includes("change:change"),
        "네이티브 입력 이벤트",
      );
      await input.evaluate((n) => {
        n.form.addEventListener("reset", (event) => event.preventDefault(), {
          once: true,
        });
        n.form.reset();
      });
      assert(
        (await state()).value === "11:45" &&
          (await input.inputValue()) === "11:45",
        "취소한 reset은 값과 바인딩을 유지",
      );
      const resetValue = await input.evaluate((node) => node.defaultValue);
      await page
        .getByRole("button", { name: "폼 초기화", exact: true })
        .click();
      // formReset은 브라우저가 입력을 초기화한 다음 작업에서 바인딩을 갱신한다.
      await page.waitForFunction((expected) => {
        const output = document.querySelector(
          '[data-testid="time-picker-state"]',
        );
        return JSON.parse(output.textContent).value === expected;
      }, resetValue);
      assert(
        (await input.inputValue()) === resetValue &&
          (await state()).value === resetValue,
        "소유 폼 초기화의 네이티브 값을 바인딩에 반영",
      );
      await page
        .getByRole("button", { name: "문맥 선택값", exact: true })
        .click();
      assert(
        (await state()).zone === 9 && (await zone.inputValue()) === "9",
        "공개 선택 store 쓰기와 숫자 바인딩",
      );
      await zone.selectOption("0");
      await page.getByLabel("읽기 전용", { exact: true }).check();
      assert((await input.getAttribute("readonly")) !== null, "시간 읽기 전용");
      assert(
        (await zone.getAttribute("aria-readonly")) === "true",
        "선택 읽기 전용 전파",
      );
      await zone.focus();
      await page.keyboard.press("ArrowDown");
      assert((await state()).zone === 0, "읽기 전용 키보드 선택 차단");
      await page.getByLabel("읽기 전용", { exact: true }).uncheck();
      await page.getByLabel("비활성", { exact: true }).check();
      assert(
        (await input.isDisabled()) &&
          (await period.isDisabled()) &&
          (await zone.isDisabled()),
        "비활성 그룹 전파",
      );
      await page.getByLabel("비활성", { exact: true }).uncheck();
      await page.getByLabel("오류", { exact: true }).check();
      await page.getByLabel("주의", { exact: true }).check();
      assert(
        (await input.getAttribute("aria-invalid")) === "true",
        "오류 우선순위",
      );
      assert(
        (await page.getByRole("alert").textContent()) === "시간을 확인하세요.",
        "오류 문구",
      );
      assert(
        (await input.getAttribute("aria-describedby")) === null,
        "오류는 errormessage 연결",
      );
      await page.getByLabel("오류", { exact: true }).uncheck();
      assert(
        (await page.getByText("예정 시간입니다.", { exact: true }).count()) ===
          1,
        "주의 문구",
      );
      await page.getByLabel("주의", { exact: true }).uncheck();
      for (const [size, height] of [
        ["sm", 32],
        ["default", 40],
        ["xl", 48],
      ]) {
        await page.getByLabel("시간 크기", { exact: true }).selectOption(size);
        assert(
          (await input.evaluate((n) => n.getBoundingClientRect().height)) ===
            height,
          "시간 크기 " + size,
        );
        assert(
          (await zone.evaluate((n) => n.getBoundingClientRect().height)) ===
            height,
          "선택 크기 " + size,
        );
      }
      await page.getByLabel("Fluid", { exact: true }).check();
      assert(
        (await input.evaluate((n) => n.getBoundingClientRect().height)) ===
          64 &&
          (await zone.evaluate((n) => n.getBoundingClientRect().height)) === 64,
        "Fluid 크기",
      );
      await page.getByLabel("오류", { exact: true }).check();
      assert(
        (await page
          .getByRole("alert")
          .textContent()
          .then((t) => t.trim())) === "시간을 확인하세요.",
        "Fluid 오류 문구",
      );
      await page.getByLabel("오류", { exact: true }).uncheck();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `/tmp/careflow-time-picker-${width}-${theme}.png`,
        scale: "css",
      });
      checked.push({ width, theme });
    }
  assert(errors.length === 0, errors.join("\n"));
  return { checked, errors };
}
