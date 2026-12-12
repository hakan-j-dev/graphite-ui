// 실제 선택 입력·정렬·문맥·폼과 원본의 배치 분기를 세 화면 구간에서 확인한다.
export default async function checkStructuredList(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [];
  const warnings = [];
  const results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "warning" || message.type() === "error")
      warnings.push(message.text());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const text = (name) => page.getByTestId(name).textContent();
  const state = () => text("selection-state");
  const events = async () => JSON.parse(await text("selection-events"));
  const css = (locator) =>
    locator.evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        padding: style.padding,
        paddingStart: style.paddingInlineStart,
        paddingEnd: style.paddingInlineEnd,
        borderStart: style.borderBlockStartWidth,
        borderEnd: style.borderBlockEndWidth,
        display: style.display,
        color: style.color,
        background: style.backgroundColor,
        outline: style.outlineWidth,
        outlineStyle: style.outlineStyle,
        whiteSpace: style.whiteSpace,
        transition: style.transitionProperty,
      };
    });

  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=structured-list",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const list = page.getByTestId("controlled-list");
      const body = page.getByTestId("controlled-body");
      const alpha = page.getByTestId("input-alpha");
      const beta = page.getByTestId("input-beta");
      const gamma = page.getByTestId("input-gamma");
      const alphaRow = page.getByTestId("row-alpha");
      const betaRow = page.getByTestId("row-beta");
      const alphaCell = page.getByTestId("cell-alpha");
      const sortCell = page.getByTestId("sort-cell");
      const sort = sortCell.locator("button");
      await alpha.waitFor();
      for (const target of [list, page.getByTestId("basic-list")]) {
        assert(
          await target.evaluate((node) => {
            const outer = node.parentElement;
            const previous = outer.style.inlineSize;
            try {
              return [499, 500].every((size) => {
                outer.style.inlineSize = size + "px";
                return (
                  node.offsetWidth === 500 &&
                  outer.scrollWidth === 500 &&
                  getComputedStyle(outer).overflowX === "auto" &&
                  outer.clientWidth <= size
                );
              });
            } finally {
              outer.style.inlineSize = previous;
            }
          }),
          "기본·선택형 최소 500px와 내부 가로 스크롤",
        );
      }
      assert((await state()) === '"alpha"', "초기 선택 바인딩");
      assert(
        (await events()).length === 0,
        "초기 선택은 change를 내보내지 않음",
      );
      assert((await text("checked-binding")) === "true", "입력 checked 바인딩");
      assert(
        (await text("instance-exports")) === "0 / columnSortAscending",
        "원본 인스턴스 export",
      );
      assert(
        (await list.getAttribute("role")) === null,
        "선택형 wrapper는 table 역할 제외",
      );
      assert(
        (await body.getAttribute("role")) === "radiogroup",
        "단일 선택 그룹",
      );
      assert(
        (await list.getAttribute("title")) === "선택 목록 속성",
        "wrapper 네이티브 속성",
      );
      assert(
        (await alphaRow.getAttribute("tabindex")) === null,
        "행 자체를 탭 정지로 만들지 않음",
      );
      const names = await list
        .locator("input")
        .evaluateAll((nodes) => nodes.map((node) => node.name));
      assert(
        names[0] && names.every((name) => name === names[0]),
        "자동 radio 그룹 이름",
      );
      assert(
        await page.getByTestId("prechecked-input").isChecked(),
        "자식 checked 초기 선택",
      );
      assert(
        (await text("prechecked-state")) === '"initial"',
        "checked 초기값을 wrapper 바인딩에 반영",
      );
      assert(
        (await css(alphaCell)).padding === "16px 16px 24px",
        "선택형 기본 셀 간격",
      );
      assert(
        (await css(page.getByTestId("header-row"))).borderStart === "0px",
        "머리글 행의 테두리 제외",
      );
      const selectedFill = await alphaRow
        .locator(".cf-structured-list-svg")
        .evaluate((node) => getComputedStyle(node).fill);
      const unselectedFill = await betaRow
        .locator(".cf-structured-list-svg")
        .evaluate((node) => getComputedStyle(node).fill);
      assert(
        selectedFill !== "rgba(0, 0, 0, 0)" &&
          unselectedFill === "rgba(0, 0, 0, 0)",
        "체크 문맥과 선택 아이콘",
      );
      if (width === 390 && theme === "g100")
        await list.screenshot({
          path: "/tmp/careflow-structured-list-390-g100.png",
        });

      await page.getByTestId("cell-beta").click();
      assert(
        (await state()) === '"beta"' && (await beta.isChecked()),
        "행 클릭으로 네이티브 radio 선택",
      );
      assert(
        (await text("checked-binding")) === "false",
        "다른 행 선택 시 checked 바인딩 변경",
      );
      assert(
        JSON.stringify(await events()) === '["beta"]',
        "사용자 선택 CustomEvent 상세",
      );
      await page.getByTestId("cell-beta").click();
      assert(
        (await events()).length === 1 &&
          (await state()) === "undefined" &&
          !(await beta.isChecked()) &&
          (await text("selection-cleared")) === "1",
        "선택한 행을 다시 누르면 단일 선택 해제",
      );
      await page.getByTestId("cell-gamma").click({ force: true });
      assert(
        (await gamma.isDisabled()) && (await state()) === "undefined",
        "비활성 input의 label 선택 차단",
      );
      await button("입력 ref 포커스").click();
      assert(
        await alpha.evaluate((node) => document.activeElement === node),
        "입력 ref 포커스",
      );
      assert(
        (await css(alphaRow)).outline === "2px",
        "행 focus-within 포커스 표시",
      );
      await page.keyboard.press("Space");
      assert((await state()) === '"alpha"', "Space 선택");
      const beforeEnter = (await events()).length;
      await page.keyboard.press("Enter");
      assert(
        (await events()).length === beforeEnter &&
          (await state()) === "undefined" &&
          (await text("selection-cleared")) === "2",
        "Enter로 단일 선택 해제",
      );
      for (const [key, target] of [
        ["Tab", beta],
        ["Shift+Tab", alpha],
        ["ArrowDown", beta],
        ["ArrowDown", alpha],
        ["ArrowUp", beta],
      ]) {
        await page.keyboard.press(key);
        assert(
          (await target.evaluate((node) => document.activeElement === node)) &&
            (await state()) === "undefined",
          "선택 변경 없이 활성 행으로 포커스 이동 " + key,
        );
      }
      await page.keyboard.press("Space");
      assert((await state()) === '"beta"', "이동 후 Space 선택");
      assert(
        (await text("native-events")).includes("keydown 9"),
        "네이티브 키보드 콜백",
      );

      const beforeExternal = (await events()).length;
      await button("외부 값 beta").click();
      await button("외부 값 지우기").click();
      assert(
        (await state()) === "undefined" &&
          !(await alpha.isChecked()) &&
          !(await beta.isChecked()),
        "외부 선택 해제",
      );
      await button("다중 선택 전환").click();
      assert(
        (await state()) === "[]" &&
          (await body.getAttribute("role")) === "group",
        "빈 단일 값의 다중 모드 변환",
      );
      assert(
        (await alpha.getAttribute("type")) === "checkbox" &&
          (await alpha.getAttribute("name")) === "",
        "다중 입력은 기본 이름 없는 checkbox",
      );
      assert(
        (await events()).length === beforeExternal,
        "부모 값과 모드 변경은 change 미발행",
      );
      await alpha.focus();
      await page.keyboard.press("Enter");
      await page.getByTestId("cell-beta").click();
      assert(
        (await state()) === '["alpha","beta"]',
        "Enter와 클릭으로 다중 선택",
      );
      await page.getByTestId("cell-alpha").click();
      assert(
        (await state()) === '["beta"]' && !(await alpha.isChecked()),
        "다중 선택 해제",
      );
      const beforeCoerce = (await events()).length;
      await button("다중 선택 전환").click();
      assert(
        (await state()) === '"beta"' &&
          (await beta.getAttribute("type")) === "radio",
        "다중 배열의 첫 항목을 단일 값으로 변환",
      );
      assert(
        (await events()).length === beforeCoerce,
        "모드 변환은 선택 이벤트 없음",
      );

      await button("명시 이름 전환").click();
      await button("폼 제출").click();
      assert(
        (await text("form-data")) === '["plan=beta"]',
        "명시 name의 네이티브 form 데이터",
      );
      await button("다중 선택 전환").click();
      await page.getByTestId("cell-alpha").click();
      await button("폼 제출").click();
      assert(
        (await text("form-data")) === '["plan=alpha","plan=beta"]',
        "checkbox 다중 FormData",
      );
      await button("다중 선택 전환").click();
      await button("외부 값 지우기").click();
      await button("필수 전환").click();
      assert(
        !(await page
          .getByTestId("selection-form")
          .evaluate((form) => form.checkValidity())),
        "required 네이티브 검증",
      );
      await page.getByTestId("cell-alpha").click();
      assert(
        await page
          .getByTestId("selection-form")
          .evaluate((form) => form.checkValidity()),
        "radio 그룹 선택으로 required 충족",
      );
      await button("필수 전환").click();
      // 고정 원본은 reset을 바인딩에 연결하지 않는다. DOM의 네이티브 초기화만 보존한다.
      const beforeReset = (await events()).length;
      await button("폼 초기화").click();
      assert(
        !(await alpha.isChecked()) && (await state()) === '"alpha"',
        "원본 네이티브 reset과 selected의 별도 수명",
      );
      assert(
        (await events()).length === beforeReset,
        "폼 reset은 change 미발행",
      );
      await button("외부 값 beta").click();
      assert(await beta.isChecked(), "reset 뒤 새 외부 선택 반영");

      await button("행 추가 제거").click();
      assert(
        (await state()) === '"delta"',
        "동적으로 추가한 checked 입력의 초기 선택",
      );
      await page.getByTestId("cell-delta").click();
      assert((await state()) === "undefined", "동적 행 재클릭 선택 해제");
      await page.getByTestId("cell-delta").click();
      assert((await state()) === '"delta"', "동적 행 재선택");
      await button("행 추가 제거").click();
      assert(
        (await state()) === '"delta"' &&
          (await page.getByTestId("row-delta").count()) === 0,
        "행 제거는 호출자 선택 값을 지우지 않음",
      );
      await button("외부 값 beta").click();
      await button("beta 제거 복원").click();
      await button("beta 제거 복원").click();
      assert(
        (await beta.isChecked()) &&
          (await betaRow.getAttribute("data-selected")) === "true",
        "동적 복원 행의 선택 문맥",
      );
      const oldIcon = await betaRow
        .locator(".cf-structured-list-svg path")
        .first()
        .getAttribute("d");
      await button("아이콘 전환").click();
      assert(
        (await betaRow
          .locator(".cf-structured-list-svg path")
          .first()
          .getAttribute("d")) !== oldIcon,
        "선택 아이콘의 동적 교체",
      );
      await button("비활성 전환").click();
      await page.getByTestId("cell-gamma").click();
      assert(
        (await state()) === '"gamma"' && !(await gamma.isDisabled()),
        "disabled 동적 해제",
      );

      await button("좁은 간격 전환").click();
      assert(
        (await css(alphaCell)).padding === "8px 16px",
        "condensed 첫 열 간격",
      );
      assert(
        (await css(sort)).padding === "8px 16px",
        "Svelte sortable condensed 간격",
      );
      await button("Flush 전환").click();
      assert(
        (await css(alphaCell)).padding === "8px 16px 8px 0px",
        "flush가 첫 열 간격보다 우선",
      );
      assert(
        (await css(sort)).padding === "8px 16px 8px 0px",
        "sortable flush 간격",
      );
      await button("줄바꿈 전환").click();
      assert((await css(alphaCell)).whiteSpace === "nowrap", "noWrap 전달");
      await button("줄바꿈 전환").click();
      await sort.focus();
      assert((await css(sort)).outline === "2px", "정렬 버튼 포커스");
      await page.keyboard.press("Enter");
      await page.keyboard.press("Space");
      await sort.click();
      assert(
        (await text("sort-events")) === '["ascending","descending","none"]',
        "정렬 세 상태와 Enter·Space",
      );
      assert(
        (await sortCell.getAttribute("aria-sort")) === null,
        "선택형 정렬 셀은 표 역할 제외",
      );
      await button("정렬 순환 전환").click();
      await sort.click();
      await sort.click();
      await sort.click();
      assert(
        (await text("sort-events")).endsWith(
          '"ascending","descending","ascending"]',
        ),
        "sortAlways 두 상태 순환",
      );
      await button("번역 전환").click();
      assert(
        (await sort
          .locator(".cf-structured-list-sort-icon")
          .getAttribute("aria-label")) === "내림차순 정렬",
        "다음 정렬 방향의 번역",
      );
      await button("선택 의미 전환").click();
      assert(
        (await list.getAttribute("role")) === "table" &&
          (await body.getAttribute("role")) === "rowgroup",
        "선택 문맥의 동적 table 전환",
      );
      assert(
        (await sortCell.getAttribute("role")) === "columnheader" &&
          (await sortCell.getAttribute("aria-sort")) === "ascending",
        "표 정렬 접근성 상태",
      );
      assert(
        (await list.locator(".cf-structured-list-svg").count()) === 0,
        "선택 해제 시 선택 열 아이콘 제거",
      );
      await button("선택 의미 전환").click();

      assert(
        (await page.getByTestId("basic-list").getAttribute("role")) === "table",
        "기본 표 역할",
      );
      assert(
        (await page.getByTestId("standalone-body").getAttribute("role")) ===
          "rowgroup",
        "독립 Body 기본 문맥",
      );
      assert(
        (await page.getByTestId("standalone-head").getAttribute("role")) ===
          "rowgroup",
        "독립 Head 기본 문맥",
      );
      assert(
        (await page.getByTestId("standalone-row").getAttribute("role")) ===
          "row" &&
          (await page.getByTestId("standalone-cell").getAttribute("role")) ===
            "cell",
        "독립 Row·Cell 역할",
      );
      await button("독립 ref 포커스").click();
      await page.keyboard.press("Space");
      assert(
        (await text("standalone-state")) === "true",
        "독립 입력 checked·ref 계약",
      );
      const skeleton = page.getByTestId("list-skeleton");
      assert(
        (await skeleton
          .locator(".cf-structured-list-tbody>.cf-structured-list-row")
          .count()) === 5 &&
          (await skeleton.locator(".cf-structured-list-th").count()) === 3,
        "Skeleton 기본 행·열",
      );
      assert(
        (await skeleton.getAttribute("title")) === "목록 로딩",
        "Skeleton 네이티브 속성",
      );
      await skeleton.dispatchEvent("click");
      assert(
        (await text("skeleton-events")) === "1",
        "Skeleton 네이티브 이벤트",
      );
      await button("스켈레톤 크기 전환").click();
      assert(
        (await skeleton
          .locator(".cf-structured-list-tbody>.cf-structured-list-row")
          .count()) === 2 &&
          (await skeleton.locator(".cf-structured-list-th").count()) === 4,
        "Skeleton 행·열 변경",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "페이지 가로 넘침 없음",
      );
      results.push({ width, theme, result: "passed" });
    }
  }

  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  const rtlCell = page.getByTestId("cell-alpha");
  assert(
    (await css(rtlCell)).paddingStart === "0px" &&
      (await css(rtlCell)).paddingEnd === "16px",
    "RTL 논리 간격",
  );
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.getByTestId("input-gamma").focus();
  assert(
    (await css(page.getByTestId("row-gamma"))).outline === "2px",
    "고대비 선택 포커스",
  );
  const fill = await page
    .getByTestId("row-gamma")
    .locator(".cf-structured-list-svg")
    .evaluate((node) => getComputedStyle(node).fill);
  assert(fill !== "rgba(0, 0, 0, 0)", "고대비 선택 아이콘");
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".cf-structured-list-skeleton span")].every(
      (node) => node.getAnimations().length === 0,
    ),
  );
  assert(
    (await css(page.getByTestId("row-gamma"))).transition === "none",
    "선택 행 모션 줄이기",
  );
  const cdp = await page.context().newCDPSession(page);
  for (const contrast of ["more", "less", "custom"]) {
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-contrast", value: contrast }],
    });
    await page.getByTestId("input-gamma").focus();
    assert(
      (await css(page.getByTestId("row-gamma"))).outlineStyle === "dotted",
      `${contrast} 선택 포커스 원본 분기`,
    );
    await page.getByTestId("sort-cell").locator("button").focus();
    assert(
      (await css(page.getByTestId("sort-cell").locator("button")))
        .outlineStyle === "dotted",
      `${contrast} 정렬 포커스 원본 분기`,
    );
  }
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });
  await cdp.detach();
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  await page.waitForFunction(
    () =>
      document
        .querySelector(
          ".cf-structured-list-skeleton .cf-structured-list-th span span",
        )
        .getAnimations().length === 1,
  );
  assert(errors.length === 0, errors.join("\n"));
  assert(warnings.length === 0, warnings.join("\n"));
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    contrast: "passed",
    errors,
    warnings,
  };
}
