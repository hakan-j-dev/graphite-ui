// 숨긴 입력의 값 Tooltip이 기존 단일·범위 핸들의 조작과 폼 계약을 유지하는지 확인한다.
export default async function checkSliderTooltip(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const results = [];
  const state = async () =>
    JSON.parse(await page.getByTestId("slider-tooltip-state").textContent());
  const single = () => page.getByTestId("slider-tooltip-single");
  const range = () => page.getByTestId("slider-tooltip-range");
  const thumb = () =>
    single().getByRole("slider", { name: "단일 선택", exact: true });
  const lower = () =>
    range().getByRole("slider", { name: "하한 선택", exact: true });
  const upper = () =>
    range().getByRole("slider", { name: "상한 선택", exact: true });
  const tip = (root, index = 0) => root.locator('[role="tooltip"]').nth(index);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const focus = async (handle) => {
    await page.getByTestId("slider-tooltip-after").focus();
    await handle.focus();
  };
  const settled = () =>
    page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  const geometry = async (root, index = 0, isRange = false, rtl = false) => {
    const measured = await root.evaluate(
      (node, { index, isRange }) => {
        const handle = node.querySelectorAll('[role="slider"]')[index];
        const wrapper = isRange ? handle.parentElement : handle;
        const body = node.querySelectorAll('[role="tooltip"]')[index];
        const anchor = wrapper.getBoundingClientRect();
        const box = body.getBoundingClientRect();
        const caret = getComputedStyle(body, "::before");
        return {
          center: box.x + box.width / 2 - anchor.x - anchor.width / 2,
          gap:
            (isRange ? anchor.y : anchor.y + anchor.height / 2 - 7) -
            box.bottom,
          width: box.width,
          height: box.height,
          caretLeft: Number.parseFloat(caret.left),
          caretWidth: Number.parseFloat(caret.width),
          caretHeight: Number.parseFloat(caret.height),
          zIndex: getComputedStyle(body).zIndex,
        };
      },
      { index, isRange },
    );
    assert(
      Math.abs(measured.center) < 0.1,
      "실제 원본 cascade의 핸들 중앙 본문",
    );
    assert(
      Math.abs(measured.gap - (isRange ? 4 : 8)) < 0.1,
      "원본 단일·범위 Tooltip 간격",
    );
    assert(
      measured.height === 22 &&
        measured.caretWidth === 8 &&
        measured.caretHeight === 4,
      "원본 본문과 caret 치수",
    );
    assert(
      Math.abs(
        measured.caretLeft -
          (measured.width - 8) / 2 -
          (rtl && isRange && index === 0 ? 8 : 0),
      ) < 0.1,
      "원본 RTL 하한을 포함한 caret 위치",
    );
    assert(
      measured.zIndex === "3",
      "회전 밖 값 설명도 원래 핸들의 쌓임 순서 유지",
    );
  };
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=slider-tooltip",
      );
      await page.setViewportSize({ width, height: 1000 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await thumb().waitFor();
      assert(
        (await single().locator('input[type="hidden"]').count()) === 1 &&
          (await range().locator('input[type="hidden"]').count()) === 2,
        "숨긴 입력과 두 범위 값 유지",
      );
      assert(
        (await thumb().getAttribute("aria-describedby")) ===
          "helper-tooltip-single",
        "값 설명이 기존 도움말 연결을 바꾸지 않음",
      );
      assert(
        (await thumb().getAttribute("aria-valuenow")) === "20" &&
          (await lower().getAttribute("aria-valuenow")) === "20" &&
          (await upper().getAttribute("aria-valuenow")) === "80",
        "숫자 모델 초기값",
      );
      assert(
        (await tip(single()).isHidden()) &&
          (await tip(range(), 0).isHidden()) &&
          (await tip(range(), 1).isHidden()),
        "초기 값 설명 숨김",
      );
      await page.getByTestId("slider-tooltip-before").focus();
      await page.keyboard.press("Tab");
      assert(
        await thumb().evaluate((node) => node === document.activeElement),
        "숨긴 단일 입력의 첫 탭은 기존 핸들",
      );
      await tip(single()).waitFor({ state: "visible" });
      await geometry(single());
      assert(
        (await tip(single()).textContent()) === "20",
        "키보드 포커스의 현재 값",
      );
      assert(
        (await tip(single()).evaluate(
          (node) => getComputedStyle(node).paddingInlineStart,
        )) === "8px",
        "Slider 고유 Tooltip 좌우 여백",
      );
      assert(
        (await tip(single()).evaluate(
          (node) => getComputedStyle(node).paddingBlockStart,
        )) === "2px",
        "아이콘 Tooltip 위아래 여백",
      );
      await thumb().press("ArrowRight");
      assert(
        (await state()).single === 21 &&
          (await tip(single()).textContent()) === "21",
        "키보드 값 변경을 설명에도 즉시 반영",
      );
      await thumb().press("Escape");
      assert(await tip(single()).isHidden(), "Escape로 값 설명 닫기");
      assert((await state()).single === 21, "설명 닫기가 값을 바꾸지 않음");
      await thumb().press("Tab");
      assert(
        await lower().evaluate((node) => node === document.activeElement),
        "단일 핸들 뒤 하한 핸들",
      );
      await tip(range(), 0).waitFor({ state: "visible" });
      await geometry(range(), 0, true);
      await lower().press("Tab");
      assert(
        await upper().evaluate((node) => node === document.activeElement),
        "하한 뒤 상한 핸들",
      );
      assert(await tip(range(), 0).isHidden(), "이전 핸들의 설명 닫기");
      await tip(range(), 1).waitFor({ state: "visible" });
      await geometry(range(), 1, true);
      assert(
        (await tip(range(), 1).textContent()) === "80",
        "상한은 자신의 값을 표시",
      );
      await upper().press("Tab");
      assert(
        await page
          .getByTestId("slider-tooltip-submit")
          .evaluate((node) => node === document.activeElement),
        "설명 자체는 새 탭 정지를 만들지 않음",
      );
      await page.getByLabel("값 표시 변환", { exact: true }).check();
      await focus(thumb());
      assert(
        (await tip(single()).textContent()) === "21%" &&
          (await thumb().getAttribute("aria-valuetext")) === "21%",
        "표시 함수와 ARIA 값",
      );
      await button("외부 값 변경").click();
      await focus(lower());
      assert(
        (await tip(range(), 0).textContent()) === "25%",
        "외부 하한 값 반영",
      );
      await focus(upper());
      assert(
        (await tip(range(), 1).textContent()) === "75%",
        "외부 상한 값 반영",
      );
      await page.getByTestId("slider-tooltip-submit").click();
      assert(
        JSON.stringify((await state()).submitted) ===
          '{"single":"35","lower":"25","upper":"75"}',
        "표시 함수가 네이티브 폼 숫자를 바꾸지 않음",
      );
      await button("값 복원").click();
      await thumb().hover();
      await tip(single()).waitFor({ state: "visible" });
      const track = await single().locator("[data-slider-track]").boundingBox();
      const handle = await thumb().boundingBox();
      await page.mouse.move(
        handle.x + handle.width / 2,
        handle.y + handle.height / 2,
      );
      await page.mouse.down();
      await page.mouse.move(
        handle.x + handle.width / 2 + track.width * 0.15,
        handle.y + handle.height / 2,
        { steps: 5 },
      );
      assert(
        (await state()).single === 35 &&
          (await tip(single()).textContent()) === "35%",
        "실제 드래그 중 값 설명 갱신",
      );
      await page.mouse.up();
      await page.mouse.move(2, 2);
      await tip(single()).waitFor({ state: "hidden" });
      await page.getByLabel("슬라이더 오류", { exact: true }).check();
      assert(
        (await thumb().getAttribute("aria-invalid")) === "true" &&
          (await thumb().getAttribute("aria-describedby")) ===
            "error-tooltip-single",
        "오류 이름과 설명 연결 유지",
      );
      await page.getByLabel("슬라이더 비활성", { exact: true }).check();
      const locked = (await state()).single;
      assert(
        (await thumb().getAttribute("tabindex")) === null,
        "비활성 핸들 탭 제외",
      );
      await page.getByTestId("slider-tooltip-submit").click();
      assert(
        JSON.stringify((await state()).submitted) === "{}",
        "비활성 숨긴 입력은 제출 제외",
      );
      await thumb().hover();
      await tip(single()).waitFor({ state: "visible" });
      assert(
        (await state()).single === locked,
        "비활성 값 설명은 수치를 바꾸지 않음",
      );
      await page.getByLabel("슬라이더 비활성", { exact: true }).uncheck();
      await page.getByLabel("슬라이더 읽기 전용", { exact: true }).check();
      assert(
        (await thumb().getAttribute("aria-readonly")) === "true" &&
          (await thumb().getAttribute("tabindex")) === "0",
        "숫자 입력이 없으면 읽기 전용 핸들에 탭으로 접근",
      );
      await focus(thumb());
      await tip(single()).waitFor({ state: "visible" });
      await thumb().press("ArrowRight");
      assert(
        (await state()).single === locked,
        "읽기 전용 핸들은 값 변경 차단",
      );
      await page.getByLabel("슬라이더 읽기 전용", { exact: true }).uncheck();
      await page.getByLabel("슬라이더 오류", { exact: true }).uncheck();
      await page.getByLabel("숫자 입력 숨김", { exact: true }).uncheck();
      assert(
        (await single().locator(".cf-slider-value-tooltip").count()) === 0 &&
          (await range().locator(".cf-slider-value-tooltip").count()) === 0,
        "숫자 입력 표시 때 값 설명 래퍼 없음",
      );
      assert(
        (await single().getByRole("spinbutton").inputValue()) === "35",
        "숫자 입력을 다시 표시해도 모델 유지",
      );
      await page.getByLabel("숫자 입력 숨김", { exact: true }).check();
      await page
        .getByLabel("값 설명 방향", { exact: true })
        .selectOption("vertical");
      await focus(thumb());
      await tip(single()).waitFor({ state: "visible" });
      await settled();
      const vertical = await tip(single()).evaluate((node) => {
        const body = node.getBoundingClientRect();
        const handle = node.parentElement
          .querySelector('[role="slider"]')
          .getBoundingClientRect();
        return {
          width: body.width,
          height: body.height,
          center: body.x + body.width / 2 - handle.x - handle.width / 2,
          below: body.bottom < handle.top,
        };
      });
      assert(
        vertical.width > vertical.height &&
          Math.abs(vertical.center) < 1 &&
          vertical.below,
        "세로 값 설명은 회전하지 않고 핸들 위에 표시",
      );
      await focus(lower());
      await tip(range(), 0).waitFor({ state: "visible" });
      await focus(upper());
      await tip(range(), 1).waitFor({ state: "visible" });
      await page
        .getByLabel("값 설명 방향", { exact: true })
        .selectOption("horizontal");
      await button("값 복원").click();
      await page.evaluate(() => (document.documentElement.dir = "rtl"));
      await settled();
      await focus(thumb());
      await tip(single()).waitFor({ state: "visible" });
      await thumb().press("ArrowLeft");
      await geometry(single(), 0, false, true);
      assert(
        (await state()).single === 21 &&
          (await tip(single()).textContent()) === "21%",
        "RTL 좌우키·값 설명 동기화",
      );
      await focus(lower());
      await tip(range(), 0).waitFor({ state: "visible" });
      await geometry(range(), 0, true, true);
      await focus(upper());
      await tip(range(), 1).waitFor({ state: "visible" });
      await geometry(range(), 1, true, true);
      await page.evaluate(() => (document.documentElement.dir = "ltr"));
      await focus(thumb());
      await tip(single()).waitFor({ state: "visible" });
      await page.getByLabel("슬라이더 표시", { exact: true }).uncheck();
      assert(
        (await page.locator(".cf-slider-value-tooltip").count()) === 0 &&
          (await page.locator('[role="tooltip"]').count()) === 0,
        "열린 값 설명 제거와 타이머 정리",
      );
      await page.getByLabel("슬라이더 표시", { exact: true }).check();
      await focus(thumb());
      await tip(single()).waitFor({ state: "visible" });
      await single().scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `/tmp/careflow-slider-tooltip-${width}-${theme}.png`,
        scale: "css",
      });
      results.push({ width, theme });
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await focus(thumb());
  await tip(single()).waitFor({ state: "visible" });
  await geometry(single());
  assert(
    (await tip(single()).evaluate(
      (node) => getComputedStyle(node).backgroundColor,
    )) !== "rgba(0, 0, 0, 0)",
    "강제 색상에서도 값 설명 표시",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    vertical: "passed",
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    errors,
  };
}
