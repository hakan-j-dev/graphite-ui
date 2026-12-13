// 공개 예시의 조작과 실제 브라우저 입력·폼 동작을 검증한다.
export default async function checkNumberInput(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const results = [];
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=number-input",
      );
      await page.setViewportSize({ width, height: 900 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const input = page.locator("#controlled-number");
      const controlled = page.getByTestId("controlled-number");
      const increase = controlled.getByRole("button", { name: "수량 증가" });
      const decrease = controlled.getByRole("button", { name: "수량 감소" });
      await input.waitFor();
      assert(
        (await page.locator("#implicit-number").inputValue()) === "1",
        "값 생략 시 기본 수량",
      );
      assert(
        (await page.locator("#implicit-bounded-number").inputValue()) === "3",
        "최솟값을 지키는 기본 수량",
      );
      const defaults = await page
        .locator("#number-defaults")
        .evaluate((form) => Object.fromEntries(new FormData(form)));
      assert(
        defaults.default === "1" &&
          defaults.bounded === "3" &&
          defaults.even === "0" &&
          defaults.zero === "0" &&
          defaults.empty === "" &&
          defaults.null === "",
        "생략·제한·명시한 값과 빈 값의 폼 제출",
      );
      assert((await input.inputValue()) === "4", "초기 숫자 값");
      assert(
        (await input.getAttribute("type")) === "number",
        "기본 네이티브 숫자 입력",
      );
      assert(
        (await input.getAttribute("data-input-contract")) === "forwarded",
        "기타 속성은 입력에 전달",
      );
      assert(
        (await page.getByTestId("number-instance").textContent()) ===
          "increment/decrement",
        "인스턴스 번역 ID 공개",
      );
      assert(
        (await input.evaluate((node) => getComputedStyle(node).height)) ===
          "40px",
        "기본 md 높이",
      );
      assert(
        (await increase.getAttribute("tabindex")) === "-1",
        "증감 버튼 탭 순서 제외",
      );
      await input.focus();
      await page.keyboard.press("ArrowUp");
      assert((await input.inputValue()) === "6", "네이티브 위 화살표 증감");
      await increase.click();
      assert((await input.inputValue()) === "8", "버튼 증가");
      assert(
        (await page.getByTestId("number-events").textContent()).includes(
          'stepper:{"value":8,"direction":"up"}',
        ),
        "증감 이벤트 데이터",
      );
      await input.focus();
      await page.keyboard.press("PageUp");
      assert((await input.inputValue()) === "10", "PageUp 10배 증감과 최댓값");
      await increase.click();
      assert((await input.inputValue()) === "10", "최댓값에서 추가 증가 제한");
      await input.focus();
      await page.keyboard.press("PageDown");
      assert((await input.inputValue()) === "0", "PageDown과 최솟값");
      await decrease.click();
      assert((await input.inputValue()) === "0", "최솟값에서 추가 감소 제한");
      await page
        .getByRole("button", { name: "외부 값 8", exact: true })
        .click();
      assert((await input.inputValue()) === "8", "외부 바인딩 값 동기화");
      await input.fill("12");
      await input.blur();
      assert(
        (await input.getAttribute("aria-invalid")) === "true",
        "범위 밖 자동 오류",
      );
      assert(
        (await input.getAttribute("aria-errormessage")) ===
          "error-controlled-number",
        "오류 메시지 연결",
      );
      await page
        .getByRole("button", { name: "사용자 검증 전환", exact: true })
        .click();
      assert(
        (await input.getAttribute("aria-invalid")) === null,
        "사용자 유효 판정의 범위 오류 우선권",
      );
      await page.getByRole("button", { name: "invalid", exact: true }).click();
      assert(
        (await input.getAttribute("aria-invalid")) === "true",
        "명시 오류가 사용자 검증보다 우선",
      );
      await page.getByRole("button", { name: "warn", exact: true }).click();
      assert(
        (await input.getAttribute("aria-describedby")) ===
          "warn-controlled-number",
        "경고 설명 연결",
      );
      await page.getByRole("button", { name: "readonly", exact: true }).click();
      assert(
        (await input.getAttribute("aria-invalid")) === null,
        "읽기 전용 오류 억제",
      );
      assert(await increase.isDisabled(), "읽기 전용 증감 잠금");
      const readonlyIcon = controlled.locator(
        '[data-number-status="readonly"]',
      );
      assert(
        (await readonlyIcon.count()) === 1,
        "읽기 전용 EditOff 아이콘 보존",
      );
      const bounds = await readonlyIcon.boundingBox();
      const decrementBounds = await decrease.boundingBox();
      assert(
        bounds.x + bounds.width < decrementBounds.x,
        "읽기 전용 아이콘과 증감 버튼 충돌 없음",
      );
      await page
        .getByRole("button", { name: "증감 표시 전환", exact: true })
        .click();
      assert((await increase.count()) === 0, "증감 버튼 숨김");
      const hiddenIcon = await readonlyIcon.boundingBox();
      const inputBounds = await input.boundingBox();
      assert(
        inputBounds.x + inputBounds.width - hiddenIcon.x - hiddenIcon.width ===
          16,
        "버튼 없는 읽기 전용 아이콘 끝 여백",
      );
      await page.getByRole("button", { name: "disabled", exact: true }).click();
      assert(await input.isDisabled(), "비활성 상태");
      assert((await readonlyIcon.count()) === 0, "비활성 읽기 전용 해제");
      await page.getByRole("button", { name: "neutral", exact: true }).click();
      await page
        .getByRole("button", { name: "증감 표시 전환", exact: true })
        .click();
      await page.getByRole("button", { name: "sm", exact: true }).click();
      assert(
        (await input.evaluate((node) => getComputedStyle(node).height)) ===
          "32px",
        "sm 높이",
      );
      await page.getByRole("button", { name: "xl", exact: true }).click();
      assert(
        (await input.evaluate((node) => getComputedStyle(node).height)) ===
          "48px",
        "xl 높이",
      );
      await page.getByRole("button", { name: "md", exact: true }).click();
      await page
        .getByRole("button", { name: "ref 포커스", exact: true })
        .click();
      assert(
        await input.evaluate((node) => node === document.activeElement),
        "bind:ref 포커스",
      );
      const wheelCanceled = await input.evaluate(
        (node) =>
          !node.dispatchEvent(
            new WheelEvent("wheel", {
              deltaY: 100,
              bubbles: true,
              cancelable: true,
            }),
          ),
      );
      assert(wheelCanceled, "disableWheel 비수동 취소");
      await page
        .getByRole("button", { name: "Fluid 전환", exact: true })
        .click();
      assert(
        (await input.evaluate((node) => getComputedStyle(node).height)) ===
          "64px",
        "Fluid 입력 높이",
      );
      assert(
        (await input.getAttribute("aria-describedby")) === null,
        "Fluid 도움말 생략",
      );
      await page.getByRole("button", { name: "invalid", exact: true }).click();
      await input.focus();
      const fluidStyle = await input.evaluate((node) => ({
        root: getComputedStyle(node.closest(".cf-number-input")).outlineColor,
        focus: getComputedStyle(node).getPropertyValue("--cds-focus").trim(),
        height: node.getBoundingClientRect().height,
      }));
      assert(fluidStyle.height === 64, "Fluid 오류에서도 입력 높이 유지");
      assert(
        (await controlled.locator("hr").count()) === 1,
        "Fluid 상태 구분선",
      );
      assert(
        (await controlled.getByRole("alert").count()) === 1,
        "Fluid 오류 알림",
      );
      await increase.click();
      assert(
        (await input.inputValue()) === "12",
        "원본 네이티브 범위 밖 증감 동작 유지",
      );

      const decimal = page.locator("#decimal-number");
      await decimal.focus();
      assert(
        await decimal.evaluate(
          (node) =>
            node.selectionStart === 0 &&
            node.selectionEnd === node.value.length,
        ),
        "포커스 시 전체 선택",
      );
      await decimal.fill("1.0");
      assert(
        (await decimal.inputValue()) === "1.0",
        "소수 입력 중 끝자리 0 보존",
      );
      await decimal.fill("1.5");
      await decimal.fill("1.5.");
      assert((await decimal.inputValue()) === "1.5.", "잘못 입력한 원문 보존");
      assert(
        (await page.getByTestId("decimal-value").textContent()) === "1.5",
        "마지막 유효 숫자 보존",
      );
      await decimal.blur();
      assert(
        (await decimal.inputValue()) === "1.5",
        "change에서 마지막 유효 숫자로 정규화",
      );
      await decimal.fill("١٫٥");
      assert(
        (await page.getByTestId("decimal-value").textContent()) === "1.5",
        "비라틴 숫자와 소수점 정규화",
      );
      await decimal.press("ArrowUp");
      assert(
        (await decimal.inputValue()) === "1.6",
        "소수 화살표 증감과 반올림",
      );
      await decimal.press("PageDown");
      assert((await decimal.inputValue()) === "0.6", "소수 PageDown 10배 증감");
      await decimal.fill("");
      await decimal.blur();
      assert(
        (await page.getByTestId("decimal-value").textContent()) === "null",
        "allowEmpty null 유지",
      );
      await page
        .getByRole("button", { name: "소수 외부 값", exact: true })
        .click();
      assert((await decimal.inputValue()) === "2.5", "소수 외부 값 동기화");

      const localized = page.locator("#locale-number");
      assert(
        (await localized.inputValue()) === "1.234,50",
        "Intl 로케일과 표시 옵션",
      );
      await localized.fill("2.345,50");
      await localized.blur();
      assert(
        (await page.getByTestId("locale-value").textContent()) === "2345.5",
        "로케일 파싱",
      );
      await page
        .getByRole("button", { name: "숫자 제출", exact: true })
        .click();
      assert(
        (await page.getByTestId("submitted-number").textContent()) === "2345.5",
        "숨은 입력이 원시 숫자 제출",
      );
      const start = page.locator("#start-number");
      await start
        .locator("..")
        .getByRole("button", { name: "Increment number" })
        .click();
      assert(
        (await start.inputValue()) === "7",
        "빈 값의 stepStartValue 첫 이동",
      );
      const defaultField = page.locator("#default-number");
      await defaultField.fill("");
      await defaultField.blur();
      assert(
        (await defaultField.inputValue()) === "3",
        "빈 값 비허용의 min 기본값",
      );

      await page
        .getByRole("button", { name: "재설정 값 변경", exact: true })
        .click();
      await page
        .getByRole("button", { name: "재설정 취소 전환", exact: true })
        .click();
      await page
        .getByRole("button", { name: "폼 초기화", exact: true })
        .click();
      await page.waitForTimeout(30);
      assert(
        (await page.getByTestId("reset-values").textContent()) === "8/8/8",
        "취소한 form reset 보존",
      );
      await page
        .getByRole("button", { name: "재설정 취소 전환", exact: true })
        .click();
      await page
        .getByRole("button", { name: "폼 초기화", exact: true })
        .click();
      await page.waitForTimeout(30);
      assert(
        (await page.getByTestId("reset-values").textContent()) === "8/null/8",
        "현재 값 유지·allowEmpty 비움·readonly 보존",
      );
      assert(
        (await page.locator("#external-form-number").inputValue()) === "",
        "외부 form 속성 reset",
      );
      assert(
        (await page
          .locator("#context-fluid-number")
          .evaluate((node) => getComputedStyle(node).height)) === "64px",
        "FluidForm 문맥 상속",
      );
      assert(
        (await page.locator("#hidden-number").getAttribute("aria-label")) ===
          null,
        "숨긴 레이블도 연결 유지",
      );
      assert(
        (await page.locator("#snippet-number").getAttribute("aria-label")) ===
          "스니펫 레이블",
        "레이블 스니펫과 명시 접근성 이름",
      );
      const skeleton = page
        .getByTestId("number-skeleton")
        .locator(".cf-number-input-skeleton");
      assert(
        (await skeleton.first().locator(":scope > span").count()) === 1,
        "일반 Skeleton 레이블",
      );
      assert(
        (await skeleton.last().locator(":scope > span").count()) === 0,
        "Skeleton 레이블 숨김",
      );
      assert(
        (await skeleton
          .first()
          .locator(":scope > div")
          .evaluate((node) => getComputedStyle(node).height)) === "40px",
        "Skeleton 입력 높이",
      );
      const fluidSkeleton = page.getByTestId("fluid-number-skeleton");
      assert(
        (await fluidSkeleton.evaluate(
          (node) => getComputedStyle(node).height,
        )) === "64px",
        "Fluid Skeleton 높이",
      );
      await fluidSkeleton.click();
      assert(
        (await page.getByTestId("skeleton-events").textContent()) === "1",
        "Skeleton 네이티브 이벤트",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "긴 문구와 모바일 가로 넘침 없음",
      );
      results.push({
        width,
        theme,
        numberInput: "passed",
        skeletons: "passed",
      });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.getByRole("button", { name: "Fluid 전환", exact: true }).click();
  await page.getByRole("button", { name: "readonly", exact: true }).click();
  const rtlRoot = page.getByTestId("controlled-number");
  const rtlIcon = await rtlRoot
    .locator('[data-number-status="readonly"]')
    .boundingBox();
  const rtlControls = await rtlRoot
    .locator(".cf-number-controls")
    .boundingBox();
  assert(
    rtlIcon.x > rtlControls.x + rtlControls.width,
    "RTL 읽기 전용 아이콘의 논리 방향",
  );
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  // 미디어 쿼리 변경 이벤트가 전달돼 기존 애니메이션이 취소될 때까지 기다린다.
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-testid="fluid-number-skeleton"]')
        ?.getAnimations({ subtree: true }).length === 0,
  );
  assert(
    (await page
      .getByTestId("fluid-number-skeleton")
      .evaluate((node) => node.getAnimations({ subtree: true }).length)) === 0,
    "동작 줄이기 Skeleton 모션 중단",
  );
  await page.getByRole("button", { name: "neutral", exact: true }).click();
  await page.locator("#controlled-number").focus();
  assert(
    (await page
      .locator("#controlled-number")
      .evaluate((node) => getComputedStyle(node).outlineWidth)) === "2px",
    "고대비 포커스 경계",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    reducedMotion: "passed",
    forcedColors: "passed",
    errors,
  };
}
