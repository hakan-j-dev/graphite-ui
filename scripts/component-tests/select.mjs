// 네이티브 select의 선택 API, 실제 포커스·키 이벤트와 공개 상태 조작을 검증한다.
export default async function checkSelect(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  const events = async () =>
    JSON.parse(await page.getByTestId("events").textContent());
  const selected = async () =>
    JSON.parse(await page.getByTestId("selected").textContent());
  const errors = [];
  const results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=select",
      );
      await page.setViewportSize({ width, height: 900 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const field = page.getByTestId("controlled-select");
      await field.waitFor();
      assert((await field.inputValue()) === "20", "명시적 초기 선택");
      assert(
        (await selected()).type === "number" &&
          (await events()).updateCount === 0,
        "초기 숫자 타입과 무음 초기화",
      );
      assert(
        (await field.getAttribute("aria-describedby")) ===
          "helper-controlled-select",
        "도움말 연결",
      );
      assert(
        (await field.getAttribute("data-custom")) === "native-select",
        "네이티브 속성 전달",
      );
      assert(
        (await field.locator("option[hidden][disabled]").count()) === 1,
        "숨긴 비활성 자리표시자",
      );
      assert(
        (await field.locator(".number-option").textContent()) === "열 개",
        "항목의 text·class 전달",
      );
      assert(
        (await field
          .locator(".number-option")
          .evaluate((node) => node.style.textDecoration)) === "underline",
        "항목 style 전달",
      );
      assert(
        (await field.locator("optgroup").count()) === 2,
        "원본 옵션 그룹 구조",
      );
      await field.selectOption("alpha");
      let value = await selected();
      let state = await events();
      assert(
        value.selected === "alpha" && value.type === "string",
        "문자열 선택 바인딩",
      );
      assert(
        state.updateCount === 1 &&
          state.lastUpdate === "alpha" &&
          state.updateType === "string",
        "문자열 update 이벤트",
      );
      assert(
        state.changeCount === 1 && state.inputCount === 1,
        "네이티브 input·change 전달",
      );
      await field.selectOption("10");
      value = await selected();
      state = await events();
      assert(
        value.selected === 10 &&
          value.type === "number" &&
          state.lastUpdate === 10 &&
          state.updateType === "number",
        "숫자 option 타입 복원",
      );
      await button("폼 값 확인").click();
      assert(
        (await page.getByTestId("select-form-data").textContent()) ===
          '[["choice","10"]]',
        "네이티브 폼 제출 값",
      );
      await button("폼 초기화").click();
      assert(
        (await field.inputValue()) === "10",
        "폼 reset이 현재 defaultSelected 유지",
      );
      assert(
        (await events()).updateCount === 2,
        "reset에서 update 중복 발생하지 않음",
      );
      await button("외부 문자 선택").click();
      assert(
        (await field.inputValue()) === "alpha" &&
          (await events()).updateCount === 2,
        "외부 선택에 update 이벤트 없음",
      );
      await button("옵션 그룹 비활성 전환").click();
      assert(
        await field
          .locator('option[value="alpha"]')
          .evaluate((node) => node.matches(":disabled")),
        "그룹 비활성 상속",
      );
      await button("옵션 그룹 비활성 전환").click();
      await button("외부 숫자 선택").click();
      await button("참조로 포커스").click();
      assert(
        await field.evaluate((node) => document.activeElement === node),
        "ref로 네이티브 포커스",
      );
      await page.keyboard.press("Tab");
      assert(
        await button("폼 값 확인").evaluate(
          (node) => document.activeElement === node,
        ),
        "한 개의 기본 탭 정지",
      );

      await button("경고 전환").click();
      assert(
        (await field.getAttribute("aria-describedby")) ===
          "warn-controlled-select",
        "경고 설명 연결",
      );
      await button("오류 전환").click();
      assert(
        (await field.getAttribute("aria-invalid")) === "true" &&
          (await field.getAttribute("aria-describedby")) ===
            "error-controlled-select",
        "오류 우선과 설명 연결",
      );
      assert(
        (await page.locator("#warn-controlled-select").count()) === 0,
        "오류에서 경고 메시지 숨김",
      );
      await field.focus();
      await field.evaluate(async (node) => {
        await Promise.all(
          node.getAnimations().map((animation) => animation.finished),
        );
      });
      assert(
        await field.evaluate((node) => {
          const color = document.createElement("span");
          color.style.color = "var(--cds-focus)";
          node.parentElement.append(color);
          const expected = getComputedStyle(color).color;
          color.remove();
          return getComputedStyle(node).outlineColor === expected;
        }),
        "오류에서도 포커스 경계 유지",
      );
      await button("비활성 전환").click();
      assert(await field.isDisabled(), "비활성 native select");
      assert(
        (await field.getAttribute("aria-invalid")) === null,
        "비활성 오류·경고 억제",
      );
      await button("폼 값 확인").click();
      assert(
        (await page.getByTestId("select-form-data").textContent()) === "[]",
        "비활성 폼 제출 제외",
      );
      await button("비활성 전환").click();
      await button("읽기 전용 전환").click();
      assert(
        (await field.getAttribute("aria-readonly")) === "true" &&
          !(await field.isDisabled()),
        "읽기 전용은 포커스 가능한 native select",
      );
      assert(
        (await field.getAttribute("aria-invalid")) === null,
        "읽기 전용 오류·경고 억제",
      );
      assert(
        (await field.getAttribute("aria-describedby")).includes(
          "readonly-controlled-select",
        ),
        "읽기 전용 보조 설명",
      );
      assert(
        (await page.locator("#readonly-controlled-select").textContent()) ===
          "선택값을 변경할 수 없습니다.",
        "읽기 전용 번역 문구",
      );
      await field.click();
      assert(
        (await events()).mouseBlocked &&
          (await field.evaluate((node) => document.activeElement === node)),
        "읽기 전용 포인터 열기 차단과 포커스",
      );
      for (const key of ["ArrowDown", "ArrowUp", "Home", "End", "Space", "b"]) {
        await page.keyboard.press(key);
        assert((await events()).keyBlocked, `읽기 전용 ${key} 값 변경 차단`);
      }
      await page.keyboard.press("Control+c");
      assert(!(await events()).keyBlocked, "읽기 전용 Ctrl 단축키 허용");
      await page.keyboard.press("Tab");
      assert(
        !(await events()).keyBlocked &&
          (await button("폼 값 확인").evaluate(
            (node) => document.activeElement === node,
          )),
        "읽기 전용 Tab 이동 허용",
      );
      assert((await field.inputValue()) === "10", "읽기 전용 선택 유지");
      await button("폼 값 확인").click();
      assert(
        (await page.getByTestId("select-form-data").textContent()) ===
          '[["choice","10"]]',
        "읽기 전용 폼 값 보존",
      );
      await button("읽기 전용 전환").click();

      await button("Fluid 전환").click();
      assert((await field.boundingBox()).height === 64, "Fluid 기본 높이");
      assert(
        await field
          .locator("..")
          .locator("#error-controlled-select")
          .isVisible(),
        "Fluid 오류를 필드 안에 표시",
      );
      await field.focus();
      assert(
        (await field
          .locator("..")
          .evaluate((node) => getComputedStyle(node).outlineWidth)) === "2px",
        "Fluid 외곽 포커스",
      );
      await button("Inline 전환").click();
      assert(
        (await field.boundingBox()).height === 40,
        "Inline에서 Fluid를 사용하지 않음",
      );
      assert(
        (await field.locator("xpath=ancestor::*[@data-fluid]").count()) === 0,
        "Inline·Fluid 배타 규칙",
      );
      await button("오류 전환").click();
      await button("경고 전환").click();
      assert(
        await page.locator("#helper-controlled-select").isVisible(),
        "Inline 기본 도움말",
      );
      await button("Inline 전환").click();
      assert(
        (await page.locator("#helper-controlled-select").count()) === 0,
        "Fluid 도움말 숨김",
      );
      await button("기본 선택 복구").click();
      assert(
        (await field.inputValue()) === "" && (await selected()).selected === "",
        "undefined는 첫 SelectItem 값으로 복구",
      );
      assert(
        !(await field.evaluate((node) => node.checkValidity())),
        "빈 placeholder required 검증",
      );

      const defaults = page.locator("#default-select");
      assert((await defaults.inputValue()) === "first", "첫 항목 자동 선택");
      assert(
        JSON.parse(await page.getByTestId("default-selected").textContent())
          .defaultUpdates === 0,
        "첫 항목 기본값의 초기 update 생략",
      );
      await defaults.selectOption("second");
      await button("첫 항목 값 변경").click();
      assert(
        (await defaults.inputValue()) === "renamed",
        "원본의 첫 항목 값 변경 동기화",
      );
      assert(
        JSON.parse(await page.getByTestId("default-selected").textContent())
          .defaultUpdates === 2,
        "변경된 첫 항목 update 알림",
      );
      assert(
        (await page
          .locator("#late-select")
          .evaluate((node) => node.selectedIndex)) === -1,
        "선택값만 있고 항목이 없는 상태",
      );
      await button("지연 항목 전환").click();
      assert(
        (await page.locator("#late-select").inputValue()) === "late",
        "나중에 추가된 항목 선택 동기화",
      );
      await button("지연 항목 전환").click();
      assert(
        (await page
          .locator("#late-select")
          .evaluate((node) => node.selectedIndex)) === -1,
        "선택된 항목 제거",
      );
      await button("지연 항목 전환").click();
      assert(
        (await page.locator("#late-select").inputValue()) === "late",
        "항목 재마운트 시 선택 복구",
      );
      assert(
        (await page
          .locator("#empty-select")
          .evaluate((node) => node.selectedIndex)) === -1,
        "실제 빈 값 option 없는 빈 선택",
      );
      await button("빈 값 항목 전환").click();
      assert(
        (await page
          .locator("#empty-select")
          .evaluate((node) => node.selectedIndex)) === 1,
        "빈 값 option을 추가하면 실제 항목 선택",
      );

      for (const [size, height] of [
        ["xs", 24],
        ["sm", 32],
        ["md", 40],
        ["xl", 48],
      ]) {
        assert(
          (await page.locator(`#size-select-${size}`).boundingBox()).height ===
            height,
          `${size} 원본 높이`,
        );
      }
      assert(
        (await page
          .getByRole("combobox", { name: "숨긴 선택 레이블", exact: true })
          .count()) === 1,
        "hideLabel 접근성 이름",
      );
      assert(
        (await page.locator('label[for="nolabel-select"]').count()) === 0,
        "noLabel은 label을 만들지 않음",
      );
      assert(
        (await page
          .getByRole("combobox", { name: "별도의 접근성 이름", exact: true })
          .count()) === 1,
        "aria-label 네이티브 전달",
      );
      assert(
        (await page
          .getByRole("combobox", { name: "직접 만든 선택 레이블", exact: true })
          .count()) === 1,
        "레이블 snippet",
      );
      assert(
        (await page
          .locator("#custom-select optgroup")
          .getAttribute("label")) === "Provide label",
        "SelectItemGroup 기본 레이블",
      );
      assert(
        (await page
          .locator("#context-select")
          .locator("xpath=ancestor::*[@data-fluid]")
          .count()) === 1,
        "FluidForm 문맥 상속",
      );
      assert(
        (await page
          .locator("#context-inline-select")
          .locator("xpath=ancestor::*[@data-fluid]")
          .count()) === 0,
        "Inline은 FluidForm 문맥보다 우선",
      );
      const skeleton = page.getByTestId("select-skeleton");
      assert(
        (await skeleton.locator(":scope > div").boundingBox()).height === 40,
        "기본 Skeleton 높이",
      );
      assert(
        (await page.getByTestId("fluid-select-skeleton").boundingBox())
          .height === 64,
        "Fluid Skeleton 높이",
      );
      assert(
        (await page
          .getByTestId("select-skeleton-hidden")
          .locator(":scope > span")
          .count()) === 0,
        "Skeleton 레이블 숨김",
      );
      await skeleton.click();
      await page.getByTestId("fluid-select-skeleton").click();
      assert(
        (await page.getByTestId("skeleton-events").textContent()) === "2",
        "Skeleton native 이벤트 전달",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "긴 항목·오류·Inline 가로 넘침 없음",
      );
      results.push({
        width,
        theme,
        select: "passed",
        binding: "passed",
        readonly: "passed",
        fluid: "passed",
        skeleton: "passed",
      });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  const rtl = await page.locator("#fluid-select").evaluate((node) => {
    const wrapper = node.closest(".cf-select");
    return (
      wrapper.querySelector("label").getBoundingClientRect().x >
      wrapper.querySelector("svg").getBoundingClientRect().x
    );
  });
  assert(rtl, "RTL의 레이블·화살표 배치");
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.locator("#fluid-select").focus();
  assert(
    await page
      .locator("#fluid-select")
      .evaluate((node) => document.activeElement === node),
    "강제 색상에서 포커스 유지",
  );
  const animations = await page
    .locator(".cf-select-skeleton span, .cf-fluid-select-skeleton span")
    .evaluateAll((nodes) =>
      nodes.reduce((count, node) => count + node.getAnimations().length, 0),
    );
  assert(animations === 0, "동작 줄이기에서 Skeleton 모션 정지");
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    reducedMotion: "passed",
    nativePopupKeyboard:
      "OS popup selection is not exposed by this Chromium automation environment",
    errors,
  };
}
