// 단일·범위·세로 슬라이더의 실제 포인터, 키보드, 폼과 접근성 계약을 확인합니다.
export default async function checkSlider(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const results = [];
  const button = (name) => page.getByRole("button", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("slider-state").textContent());
  const events = async () =>
    (await page.getByTestId("slider-events").textContent())
      .split("\n")
      .filter(Boolean);
  const dragTrack = async (root, from, to, vertical = false) => {
    const track = root.locator("[data-slider-track]");
    await track.scrollIntoViewIfNeeded();
    const box = await track.boundingBox();
    const point = (ratio) =>
      vertical
        ? { x: box.x + box.width / 2, y: box.y + box.height * (1 - ratio) }
        : { x: box.x + box.width * ratio, y: box.y + box.height / 2 };
    const start = point(from);
    const end = point(to);
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(end.x, end.y, { steps: 5 });
    await page.mouse.up();
  };

  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=slider",
      );
      await page.setViewportSize({ width, height: 1000 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const single = page.getByTestId("slider-basic");
      const range = page.getByTestId("range-basic");
      const thumb = single.getByRole("slider");
      const lower = range.getByRole("slider", {
        name: "범위 최솟값",
        exact: true,
      });
      const upper = range.getByRole("slider", {
        name: "범위 최댓값",
        exact: true,
      });
      const number = single.locator("input");
      await thumb.waitFor();
      assert(
        (await thumb.getAttribute("aria-valuenow")) === "20",
        "단일 초기값",
      );
      assert(
        (await thumb.getAttribute("aria-orientation")) === "horizontal",
        "단일 기본 방향",
      );
      assert(
        (await single.locator("label").getAttribute("for")) ===
          (await number.getAttribute("id")),
        "레이블과 입력 연결",
      );
      assert(
        (await single.locator("[data-slider-track]").boundingBox()).height ===
          2,
        "고정 v11 트랙 두께",
      );
      assert(
        (await thumb.evaluate((node) => getComputedStyle(node).width)) ===
          "14px",
        "단일 원본 핸들 크기",
      );
      assert(
        (await number.evaluate((node) => getComputedStyle(node).height)) ===
          "40px",
        "고정 숫자 입력 높이",
      );
      assert(
        (await thumb.getAttribute("aria-describedby")) ===
          "helper-slider-basic",
        "도움말 연결",
      );

      await button("단일 ref 포커스").click();
      assert(
        await thumb.evaluate((node) => node === document.activeElement),
        "단일 ref는 트랙 요소",
      );
      await button("이벤트 비우기").click();
      await thumb.focus();
      await thumb.press("ArrowRight");
      assert((await state()).value === 21, "방향키 한 단계");
      assert(
        JSON.stringify(await events()) ===
          JSON.stringify(["input:21", "change:21"]),
        "방향키 input/change 각 한 번",
      );
      await thumb.press("Shift+ArrowRight");
      assert((await state()).value === 31, "Shift는 기본 열 단계");
      await thumb.press("PageDown");
      assert((await state()).value === 21, "PageDown 큰 단계");
      await thumb.press("Home");
      assert((await state()).value === 0, "Home은 최솟값");
      await thumb.press("End");
      assert((await state()).value === 100, "End는 최댓값");
      await thumb.press("Tab");
      assert(
        await number.evaluate((node) => node === document.activeElement),
        "단일 탭은 핸들 다음 숫자 입력",
      );
      await number.fill("200");
      await number.press("Tab");
      assert(
        (await state()).value === 100 && (await number.inputValue()) === "100",
        "숫자 입력 상한 보정",
      );
      await number.fill("-10");
      await number.press("Tab");
      assert((await state()).value === 0, "숫자 입력 하한 보정");
      await button("이벤트 비우기").click();
      await button("외부 값 변경").click();
      assert(
        (await state()).value === 60 && (await number.inputValue()) === "60",
        "외부 바인딩을 숫자 입력에 반영",
      );
      assert(
        (await events()).length === 0,
        "외부 값 변경은 사용자 이벤트를 만들지 않음",
      );
      await button("폼 초기화").click();
      assert(
        (await number.inputValue()) === "60" && (await state()).value === 60,
        "폼 초기화는 최근 단일 값 유지",
      );
      await button("폼 값 확인").click();
      assert(
        (await page.getByTestId("slider-form").textContent()) ===
          '[["single","60"],["lower","30"],["upper","90"]]',
        "세 네이티브 폼 값",
      );

      await button("범위 ref 포커스").click();
      assert(
        await upper.evaluate((node) => node === document.activeElement),
        "범위 ref는 두 핸들을 가진 트랙",
      );
      await lower.focus();
      await lower.press("End");
      assert((await state()).lower === 80, "하한은 상한에서 minGap을 남김");
      assert(
        (await lower.getAttribute("aria-valuemax")) === "80",
        "하한 ARIA 허용 범위",
      );
      await upper.focus();
      await upper.press("Home");
      assert((await state()).upper === 90, "상한은 하한에서 minGap을 남김");
      assert(
        (await upper.getAttribute("aria-valuemin")) === "90",
        "상한 ARIA 허용 범위",
      );
      await button("기본값 복구").click();
      await button("이벤트 비우기").click();
      await lower.focus();
      await lower.press("ArrowUp");
      assert((await state()).lower === 21, "범위 방향키");
      assert(
        JSON.stringify(await events()) ===
          JSON.stringify(["range-input:21,80", "range-change:21,80"]),
        "범위 input/change 상세 값",
      );
      const lowerInput = range.getByRole("spinbutton", {
        name: "범위 최솟값",
        exact: true,
      });
      const upperInput = range.getByRole("spinbutton", {
        name: "범위 최댓값",
        exact: true,
      });
      await lowerInput.focus();
      await lowerInput.press("Tab");
      assert(
        await lower.evaluate((node) => node === document.activeElement),
        "범위 탭: 하한 입력 다음 하한 핸들",
      );
      await lower.press("Tab");
      assert(
        await upper.evaluate((node) => node === document.activeElement),
        "범위 탭: 하한 다음 상한 핸들",
      );
      await upper.press("Tab");
      assert(
        await upperInput.evaluate((node) => node === document.activeElement),
        "범위 탭: 상한 핸들 다음 상한 입력",
      );
      await lowerInput.fill("95");
      await lowerInput.press("Tab");
      assert(
        (await state()).lower === 70 &&
          (await lowerInput.inputValue()) === "70",
        "하한 입력도 간격 제한",
      );
      assert(
        (await page.locator("#warn-range-basic").textContent()).includes(
          "가장 가까운 값",
        ),
        "범위 역전 보정 안내",
      );
      await upperInput.fill("30");
      await upperInput.press("Tab");
      assert((await state()).upper === 80, "상한 입력도 간격 제한");
      assert(
        (await events()).some((line) => line.startsWith("range-focus:lower:")),
        "하한 입력 focus 상세",
      );
      assert(
        (await events()).some((line) => line.startsWith("range-blur:upper:")),
        "상한 입력 blur 상세",
      );
      await button("간격을 범위보다 크게").click();
      assert(
        (await state()).lower === 0 && (await state()).upper === 100,
        "범위를 넘는 간격이 값을 범위 밖으로 밀지 않음",
      );
      await button("기본값 복구").click();
      await button("범위 축소").click();
      assert(
        (await state()).value === 35 &&
          (await state()).lower === 35 &&
          (await state()).upper === 65,
        "동적 min/max 정규화",
      );
      await button("기본값 복구").click();

      await button("이벤트 비우기").click();
      await dragTrack(single, 0.3, 0.7);
      assert((await state()).value === 70, "마우스 트랙 드래그");
      assert(
        (await events()).filter((line) => line.startsWith("input:")).length >=
          2,
        "드래그 중 input 반복",
      );
      assert(
        (await events()).filter((line) => line.startsWith("change:")).length ===
          1,
        "드래그 종료 change 한 번",
      );
      await single.locator("label").click();
      assert(
        Number(await page.getByTestId("slider-wrapper-events").textContent()) >
          0,
        "네이티브 래퍼 클릭 전달",
      );
      await button("기본값 복구").click();
      await lower.scrollIntoViewIfNeeded();
      const lowerBox = await lower.boundingBox();
      const rangeTrack = await range
        .locator("[data-slider-track]")
        .boundingBox();
      await page.mouse.move(
        lowerBox.x + lowerBox.width / 2,
        lowerBox.y + lowerBox.height / 2,
      );
      await page.mouse.down();
      assert(
        (await state()).lower === 20,
        "핸들의 가장자리 잡기에서 값 점프 없음",
      );
      await page.mouse.move(
        lowerBox.x + lowerBox.width / 2 + rangeTrack.width * 0.1,
        lowerBox.y + lowerBox.height / 2,
        { steps: 4 },
      );
      await page.mouse.up();
      assert(
        (await state()).lower === 30,
        "RangeSlider 잡은 위치를 유지하며 드래그",
      );
      await dragTrack(range, 0.7, 0.6);
      assert((await state()).upper === 60, "트랙에서 가까운 상한 핸들 선택");
      await lower.focus();
      await lower.press("End");
      assert((await state()).lower === 50, "드래그 후에도 minGap 유지");

      await button("오류 우선 전환").click();
      assert(
        (await thumb.getAttribute("aria-invalid")) === "true",
        "오류 ARIA",
      );
      assert(
        (await thumb.getAttribute("aria-describedby")) === "error-slider-basic",
        "오류가 경고보다 우선",
      );
      assert(
        (await single.locator("#warn-slider-basic").count()) === 0,
        "오류 중 경고 미표시",
      );
      assert(
        (await number.evaluate((node) => getComputedStyle(node).width)) ===
          "96px",
        "상태 아이콘 입력 너비",
      );
      await button("읽기 전용 전환").click();
      assert(
        (await thumb.getAttribute("tabindex")) === null &&
          (await thumb.getAttribute("aria-readonly")) === "true",
        "읽기 전용 핸들은 탭에서 제외",
      );
      assert(
        (await thumb.getAttribute("aria-invalid")) === null &&
          (await single.locator("#error-slider-basic").count()) === 0,
        "읽기 전용은 오류 숨김",
      );
      assert(
        (await thumb.getAttribute("aria-describedby")).includes(
          "readonly-slider-basic",
        ),
        "읽기 전용 설명 연결",
      );
      const locked = (await state()).value;
      await dragTrack(single, 0.2, 0.4);
      assert((await state()).value === locked, "읽기 전용 드래그 차단");
      await button("읽기 전용 전환").click();
      await button("비활성 전환").click();
      assert(
        (await number.isDisabled()) && (await lowerInput.isDisabled()),
        "비활성 네이티브 입력",
      );
      assert(
        (await thumb.getAttribute("tabindex")) === null,
        "비활성 핸들은 탭에서 제외",
      );
      await button("폼 값 확인").click();
      assert(
        (await page.getByTestId("slider-form").textContent()) === "[]",
        "비활성 입력은 폼에서 제외",
      );
      await button("비활성 전환").click();
      await button("오류 우선 전환").click();
      await button("경고 전환").click();
      assert(
        (await thumb.getAttribute("aria-describedby")) === "warn-slider-basic",
        "경고 설명 연결",
      );
      await button("경고 전환").click();
      await button("숫자 입력 숨김").click();
      assert(
        (await number.getAttribute("type")) === "hidden",
        "단일 숨긴 입력",
      );
      assert(
        (await range.locator('input[type="hidden"]').count()) === 2,
        "범위 숨긴 두 입력",
      );
      await button("폼 값 확인").click();
      assert(
        JSON.parse(await page.getByTestId("slider-form").textContent())
          .length === 3,
        "숨긴 입력의 폼 값 유지",
      );
      await button("숫자 입력 숨김").click();
      await button("전체 너비 전환").click();
      assert(
        (await single.locator("[data-slider-track]").boundingBox()).width <=
          640.01,
        "기본 최대 트랙 너비",
      );
      await button("전체 너비 전환").click();
      if (width === 1280)
        assert(
          (await single.locator("[data-slider-track]").boundingBox()).width >
            640,
          "fullWidth 최대 너비 해제",
        );

      const snap = page.getByTestId("slider-snap");
      const snapThumb = snap.getByRole("slider");
      assert(
        (await snap.locator(".cf-slider-mark").count()) === 4,
        "범위 밖 눈금 필터",
      );
      const markTrack = await snap.locator("[data-slider-track]").boundingBox();
      const firstMark = await snap
        .locator(".cf-slider-mark")
        .first()
        .boundingBox();
      assert(
        Math.abs(
          markTrack.y +
            markTrack.height / 2 -
            firstMark.y -
            firstMark.height / 2,
        ) < 1,
        "레이블 공간이 늘어나도 눈금은 트랙 중심과 일치",
      );
      await snapThumb.focus();
      await snapThumb.press("ArrowRight");
      assert(
        (await snapThumb.getAttribute("aria-valuenow")) === "70",
        "정렬되지 않은 눈금의 다음 스냅",
      );
      await snapThumb.press("Shift+ArrowLeft");
      assert(
        (await snapThumb.getAttribute("aria-valuenow")) === "0",
        "큰 눈금 단계는 stepMultiplier 개수",
      );
      await snapThumb.press("End");
      assert(
        (await snapThumb.getAttribute("aria-valuenow")) === "100",
        "눈금 스냅 End",
      );
      await dragTrack(snap, 0.57, 0.57);
      assert(
        (await snapThumb.getAttribute("aria-valuenow")) === "70",
        "가장 가까운 눈금으로 드래그 스냅",
      );
      await snap.locator("input").focus();
      await page.waitForFunction(() => {
        const input = document.querySelector(
          '[data-testid="slider-snap"] input',
        );
        return (
          input.selectionStart === 0 &&
          input.selectionEnd === input.value.length
        );
      });
      await button("눈금 동적 변경").click();
      assert(
        (await snap.locator(".cf-slider-mark").count()) === 3,
        "눈금 동적 변경 반영",
      );
      assert(
        (await snapThumb.getAttribute("aria-valuenow")) === "70",
        "눈금 변경 자체는 값을 스냅하지 않음",
      );
      await snapThumb.focus();
      await snapThumb.press("ArrowRight");
      assert(
        (await snapThumb.getAttribute("aria-valuenow")) === "100",
        "새 눈금의 키보드 스냅",
      );
      assert(
        (await page
          .getByTestId("slider-every-mark")
          .locator(".cf-slider-mark")
          .count()) === 6,
        "모든 step 눈금 생성",
      );
      const decimal = page.getByTestId("slider-decimal").getByRole("slider");
      await decimal.focus();
      await decimal.press("ArrowRight");
      assert(
        Math.abs(Number(await decimal.getAttribute("aria-valuenow")) - 0.3) <
          0.00001,
        "소수 단계",
      );
      const origin = page.getByTestId("slider-step-origin");
      await origin.getByRole("slider").focus();
      await origin.getByRole("slider").press("ArrowRight");
      assert(
        (await origin.getByRole("slider").getAttribute("aria-valuenow")) ===
          "6",
        "고정 원본 키보드의 0 기준 단계 반올림",
      );
      await dragTrack(origin, 0.55, 0.55);
      assert(
        (await origin.getByRole("slider").getAttribute("aria-valuenow")) ===
          "9",
        "고정 원본 포인터의 min 기준 단계 반올림",
      );
      const formatted = page.getByTestId("slider-format");
      assert(
        (await formatted.getByRole("slider").getAttribute("aria-valuetext")) ===
          "40%",
        "formatValue 접근성 값",
      );
      assert(
        (await formatted.textContent()).includes("최소") &&
          (await formatted.textContent()).includes("100%"),
        "명시적 범위 레이블과 표시 형식",
      );
      assert(
        (await formatted.locator("input").inputValue()) === "40",
        "formatValue는 숫자 입력 모델을 바꾸지 않음",
      );
      const rangeFormat = page.getByTestId("range-format");
      assert(
        (await rangeFormat
          .getByRole("slider", { name: "형식 상한" })
          .getAttribute("aria-valuetext")) === "70개",
        "범위 상한 표시 형식",
      );
      await rangeFormat
        .getByRole("textbox", { name: "형식 하한", exact: true })
        .focus();
      await page.waitForFunction(() => {
        const input = document.querySelector(
          '[data-testid="range-format"] input',
        );
        return (
          input.selectionStart === 0 &&
          input.selectionEnd === input.value.length
        );
      });
      assert(
        (await page
          .getByTestId("slider-hidden-label")
          .getByRole("slider", { name: "숨긴 레이블" })
          .count()) === 1,
        "숨긴 레이블의 접근성 이름",
      );
      assert(
        (await page
          .getByTestId("slider-label-snippet")
          .getByRole("slider", { name: "사용자 레이블 스니펫" })
          .count()) === 1,
        "레이블 snippet",
      );

      const vertical = page.getByTestId("slider-vertical");
      assert(
        (await vertical.locator("[data-slider-track]").boundingBox()).height ===
          200,
        "Svelte 전용 세로 트랙 높이",
      );
      await dragTrack(vertical, 0.3, 0.75, true);
      assert(
        (await vertical.getByRole("slider").getAttribute("aria-valuenow")) ===
          "75",
        "세로 포인터는 아래에서 위로 증가",
      );
      await vertical.getByRole("slider").focus();
      await vertical.getByRole("slider").press("ArrowUp");
      assert(
        (await vertical.getByRole("slider").getAttribute("aria-valuenow")) ===
          "76",
        "세로 키보드 증가",
      );
      const verticalRange = page.getByTestId("range-vertical");
      await dragTrack(verticalRange, 0.85, 0.9, true);
      assert(
        (await verticalRange
          .getByRole("slider", { name: "세로 상한", exact: true })
          .getAttribute("aria-valuenow")) === "90",
        "세로 범위 상한 드래그",
      );
      await verticalRange
        .getByRole("slider", { name: "세로 하한", exact: true })
        .focus();
      await verticalRange
        .getByRole("slider", { name: "세로 하한", exact: true })
        .press("End");
      assert(
        (await verticalRange
          .getByRole("slider", { name: "세로 하한", exact: true })
          .getAttribute("aria-valuenow")) === "80",
        "세로 범위 최소 간격",
      );
      assert(
        (await page
          .getByTestId("slider-equal")
          .getByRole("slider")
          .getAttribute("aria-valuenow")) === "7",
        "동일 min/max",
      );
      assert(
        !(
          await page
            .getByTestId("slider-equal")
            .locator("[data-slider-filled-track]")
            .getAttribute("style")
        ).includes("NaN"),
        "동일 min/max에서 0 나눗셈 방지",
      );
      assert(
        (await page
          .getByTestId("slider-skeleton")
          .locator(".cf-slider-skeleton-thumb")
          .count()) === 1,
        "단일 skeleton 핸들",
      );
      assert(
        (await page
          .getByTestId("range-skeleton")
          .locator(".cf-slider-skeleton-thumb")
          .count()) === 2,
        "범위 skeleton 두 핸들",
      );
      assert(
        (await page
          .getByTestId("slider-skeleton-hidden")
          .locator(":scope > span")
          .count()) === 0,
        "Skeleton hideLabel",
      );
      assert(
        (await page
          .getByTestId("range-skeleton-hidden")
          .locator(":scope > span")
          .count()) === 0,
        "범위 Skeleton hideLabel",
      );
      await page.getByTestId("slider-skeleton").click();
      await page.getByTestId("range-skeleton").click();
      assert(
        (await page.getByTestId("slider-skeleton-events").textContent()) ===
          "2",
        "두 Skeleton 래퍼 이벤트",
      );
      assert(
        (await page
          .locator(
            ".cf-slider-skeleton [tabindex], .cf-range-slider-skeleton [tabindex]",
          )
          .count()) === 0,
        "Skeleton 탭 정지 없음",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "최소 트랙은 독립 스크롤 영역 안에 유지",
      );
      await button("기본값 복구").click();
      await single.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `output/playwright/slider-${width}-${theme}.png`,
      });
      results.push({
        width,
        theme,
        keyboard: "passed",
        pointer: "passed",
        form: "passed",
        variants: "passed",
      });
    }
  }

  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  const rtlSingle = page.getByTestId("slider-basic");
  const rtlRange = page.getByTestId("range-basic");
  await dragTrack(rtlSingle, 0.7, 0.6);
  assert((await state()).value === 40, "RTL은 오른쪽 최솟값에서 포인터 증가");
  const rtlThumb = rtlSingle.getByRole("slider");
  await rtlThumb.focus();
  await rtlThumb.press("ArrowLeft");
  assert((await state()).value === 41, "RTL 왼쪽 방향키와 포인터 축 일치");
  await rtlThumb.press("ArrowRight");
  assert((await state()).value === 40, "RTL 오른쪽 방향키 감소");
  await dragTrack(rtlRange, 0.3, 0.4);
  assert((await state()).upper === 60, "RTL 범위의 가까운 상한 드래그");
  const trackBox = await rtlRange.locator("[data-slider-track]").boundingBox();
  const fillBox = await rtlRange
    .locator("[data-slider-filled-track]")
    .boundingBox();
  assert(
    Math.abs(fillBox.x - (trackBox.x + trackBox.width * 0.4)) < 1 &&
      Math.abs(fillBox.width - trackBox.width * 0.4) < 1,
    "RTL 채운 트랙과 두 값 일치",
  );
  const lowerBox = await rtlRange
    .getByRole("slider", { name: "범위 최솟값", exact: true })
    .boundingBox();
  assert(
    Math.abs(lowerBox.x - (trackBox.x + trackBox.width * 0.8)) < 1,
    "RTL 하한 핸들의 실제 기준 위치",
  );
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.waitForFunction(
    () =>
      Array.from(
        document.querySelectorAll(
          ".cf-slider-skeleton span, .cf-range-slider-skeleton span",
        ),
      ).every((node) => node.getAnimations().length === 0),
    undefined,
    { timeout: 2000 },
  );
  await rtlThumb.focus();
  await rtlThumb.press("Home");
  assert((await state()).value === 0, "강제 색상 키보드 선택");
  assert(
    (await rtlThumb.evaluate(
      (node) => getComputedStyle(node).transitionProperty,
    )) === "none",
    "동작 줄이기에서 핸들 전환 정지",
  );
  assert(
    (await rtlThumb.evaluate((node) => getComputedStyle(node).outlineStyle)) !==
      "none",
    "강제 색상 포커스 외곽선",
  );
  await page.screenshot({
    path: "output/playwright/slider-rtl-forced-colors.png",
  });
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  await button("이벤트 비우기").click();
  await rtlSingle.locator("[data-slider-track]").evaluate((track) => {
    const rect = track.getBoundingClientRect();
    const touch = (ratio) =>
      new Touch({
        identifier: 1,
        target: track,
        clientX: rect.left + rect.width * ratio,
        clientY: rect.top + rect.height / 2,
      });
    const start = touch(0.8);
    track.dispatchEvent(
      new TouchEvent("touchstart", {
        bubbles: true,
        touches: [start],
        changedTouches: [start],
      }),
    );
    const end = touch(0.4);
    document.dispatchEvent(
      new TouchEvent("touchmove", {
        bubbles: true,
        touches: [end],
        changedTouches: [end],
      }),
    );
    document.dispatchEvent(
      new TouchEvent("touchcancel", {
        bubbles: true,
        touches: [],
        changedTouches: [end],
      }),
    );
  });
  assert((await state()).value === 60, "터치 이벤트 경로의 이동 값");
  assert(
    (await events()).filter((line) => line.startsWith("change:")).length === 1,
    "터치 취소도 원본처럼 마지막 값을 한 번 확정",
  );
  const cdp = await page.context().newCDPSession(page);
  for (const contrast of ["more", "less", "custom"]) {
    await cdp.send("Emulation.setEmulatedMedia", {
      media: "screen",
      features: [{ name: "prefers-contrast", value: contrast }],
    });
    for (const input of [
      rtlSingle.locator("input"),
      rtlRange.locator("input").first(),
    ]) {
      await input.focus();
      assert(
        (await input.evaluate(
          (node) => getComputedStyle(node).outlineStyle,
        )) === "dotted",
        `${contrast} 대비에서 숫자 입력의 점선 포커스`,
      );
    }
  }
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });
  await cdp.detach();
  await button("이벤트 비우기").click();
  await rtlThumb.hover();
  await page.waitForFunction(
    () =>
      Number.parseFloat(
        getComputedStyle(
          document.querySelector(
            '[data-testid="slider-basic"] [role="slider"]',
          ),
        ).scale,
      ) > 1.42,
  );
  const lowerRtl = rtlRange.getByRole("slider", {
    name: "범위 최솟값",
    exact: true,
  });
  await lowerRtl.hover();
  const secondary = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--cds-text-secondary)";
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  assert(
    (await lowerRtl
      .locator("svg")
      .first()
      .evaluate((node) => getComputedStyle(node).fill)) === secondary,
    "범위 핸들 그룹의 실제 호버 색상",
  );
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    reducedMotion: "passed",
    forcedColors: "passed",
    prefersContrast: "more, less, custom passed",
    hover: "passed",
    errors,
  };
}
