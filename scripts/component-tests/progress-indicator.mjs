// 실제 브라우저에서 고정 원본의 선택·등록·키보드·슬롯과 세 가지 배치를 확인한다.
export default async function checkProgressIndicator(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [];
  const captureError = (error) => errors.push(error.message);
  page.on("pageerror", captureError);
  const root = page.getByTestId("controlled-progress-indicator");
  const item = (id) => root.locator(`[data-step-id="${id}"]`);
  const button = (id) => item(id).locator("button");
  const label = (id) => item(id).locator(".cf-progress-label");
  const state = async () =>
    JSON.parse(
      await page.getByTestId("progress-indicator-state").textContent(),
    );
  const waitState = (expected) =>
    page.waitForFunction((expected) => {
      const actual = JSON.parse(
        document.querySelector('[data-testid="progress-indicator-state"]')
          .textContent,
      );
      return Object.entries(expected).every(
        ([key, value]) => JSON.stringify(actual[key]) === JSON.stringify(value),
      );
    }, expected);
  const active = () =>
    page.evaluate(() =>
      document.activeElement
        ?.closest("[data-step-id]")
        ?.getAttribute("data-step-id"),
    );
  const checkbox = (name) => page.getByLabel(name, { exact: true });
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const select = (name, value) =>
    page.getByLabel(name, { exact: true }).selectOption(value);
  const waitColor = (id, expected) =>
    page.waitForFunction(
      ({ id, expected }) => {
        const node = document.querySelector(
          `[data-step-id="${id}"] .cf-progress-label`,
        );
        return (
          getComputedStyle(node).color === expected &&
          node.getAnimations().length === 0
        );
      },
      { id, expected },
    );
  const results = [];

  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=progress-indicator",
      );
      await page.setViewportSize({ width, height: 1000 });
      await select("테마", theme);
      await waitState({
        currentIndex: 1,
        selectedId: null,
        currentIds: ["step-b"],
      });
      const textColor =
        theme === "white" ? "rgb(22, 22, 22)" : "rgb(244, 244, 244)";
      const focusColor =
        theme === "white" ? "rgb(15, 98, 254)" : "rgb(255, 255, 255)";
      const hoverColor =
        theme === "white" ? "rgb(0, 67, 206)" : "rgb(166, 200, 255)";
      const errorColor =
        theme === "white" ? "rgb(218, 30, 40)" : "rgb(250, 77, 86)";
      assert((await root.locator(":scope > li").count()) === 4, "기본 단계 수");
      assert(
        (await root.getAttribute("aria-label")) === "검증용 단계",
        "목록 접근성 이름",
      );
      assert(
        (await root.getAttribute("data-custom")) === "indicator-native" &&
          (await root.getAttribute("class")).includes(
            "progress-indicator-native-class",
          ),
        "루트 속성과 클래스 전달",
      );
      assert(
        (await root.evaluate((node) =>
          getComputedStyle(node)
            .getPropertyValue("--progress-indicator-preview-marker")
            .trim(),
        )) === "ready",
        "루트 스타일 전달",
      );
      assert(
        (await item("step-a").getAttribute("data-custom")) === "step-native" &&
          (await item("step-a").getAttribute("class")).includes(
            "progress-step-native-class",
          ),
        "단계 li 속성 전달",
      );
      assert(
        (await item("step-a").evaluate((node) =>
          getComputedStyle(node)
            .getPropertyValue("--progress-step-preview-marker")
            .trim(),
        )) === "ready",
        "단계 스타일 전달",
      );
      assert(
        (await button("step-b").getAttribute("aria-current")) === "step",
        "현재 단계 ARIA",
      );
      assert(
        (await button("step-d").getAttribute("disabled")) !== null &&
          (await button("step-d").getAttribute("aria-disabled")) === "true" &&
          (await button("step-d").getAttribute("tabindex")) === "-1",
        "비활성 단계 의미와 탭 제외",
      );
      assert(
        (await root.locator('button[tabindex="0"]').count()) === 3,
        "원본의 모든 활성 단계 탭 정지",
      );
      const geometry = await item("step-a").evaluate((node) => {
        const label = node.querySelector(".cf-progress-label");
        const icon = node.querySelector("svg");
        const line = node.querySelector(".cf-progress-line");
        return {
          width: node.getBoundingClientRect().width,
          min: getComputedStyle(node).minInlineSize,
          labelMax: getComputedStyle(label).maxInlineSize,
          lineHeight: getComputedStyle(label).lineHeight,
          iconMargin: getComputedStyle(icon).marginTop,
          lineWidth: line.getBoundingClientRect().width,
          lineHeightPx: line.getBoundingClientRect().height,
        };
      });
      assert(
        geometry.width >= 112 &&
          geometry.width <= 128 &&
          geometry.min === "112px",
        "원본 고정 너비와 최소 너비",
      );
      assert(
        geometry.labelMax === "88px" &&
          geometry.lineHeight === "20.3px" &&
          geometry.iconMargin === "10px",
        "라벨·아이콘의 원본 고유 규격",
      );
      assert(
        geometry.lineWidth === 128 && geometry.lineHeightPx === 2,
        "Styles 원본 진행선 치수",
      );
      assert(
        (await item("step-c")
          .locator(".cf-progress-warning path")
          .first()
          .evaluate((node) => getComputedStyle(node).fill)) === errorColor,
        "오류 아이콘 색상",
      );
      assert(
        (await button("step-c").textContent()).includes(", invalid") &&
          (await button("step-a").textContent()).includes(", complete"),
        "원본 상태 낭독 접미사",
      );
      assert(
        (await item("step-a").locator("svg title").textContent()) ===
          "step-a 상태 설명",
        "아이콘 설명 전달",
      );
      const currentIconPaths = await item("step-b")
        .locator("svg path")
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("d")));

      await button("step-a").focus();
      await page.keyboard.press("Tab");
      assert((await active()) === "step-b", "Tab 다음 단계");
      await page.keyboard.press("Shift+Tab");
      assert((await active()) === "step-a", "Shift Tab 이전 단계");
      await waitColor("step-a", focusColor);
      const focus = await label("step-a").evaluate((node) => ({
        width: getComputedStyle(node).outlineWidth,
        style: getComputedStyle(node).outlineStyle,
      }));
      assert(
        focus.width === "1px" && focus.style === "solid",
        "Styles 원본 focus-visible 라벨 테두리",
      );
      await page.keyboard.press("ArrowRight");
      assert((await active()) === "step-b", "오른쪽 포커스 이동");
      await page.keyboard.press("ArrowRight");
      assert((await active()) === "step-c", "미완료 단계도 포커스 허용");
      await page.keyboard.press("ArrowRight");
      assert((await active()) === "step-a", "비활성을 건너뛰고 순환");
      await page.keyboard.press("ArrowLeft");
      assert((await active()) === "step-c", "역방향 순환");
      await page.keyboard.press("Home");
      assert((await active()) === "step-a", "Home 첫 활성 단계");
      await page.keyboard.press("End");
      assert((await active()) === "step-c", "End 마지막 활성 단계");
      await page.keyboard.press("ArrowDown");
      assert((await active()) === "step-c", "가로에서 세로 방향키 제외");
      assert(
        (await state()).currentIndex === 1 &&
          (await state()).changes.length === 0,
        "포커스 이동만으로 선택하지 않음",
      );
      await page.keyboard.press("Enter");
      assert(
        (await state()).currentIndex === 1 &&
          (await state()).changes.length === 0,
        "미완료 Enter는 선택하지 않음",
      );
      await button("step-a").focus();
      await page.keyboard.press("Enter");
      await waitState({
        currentIndex: 0,
        currentIds: ["step-a"],
        changes: [0],
      });
      await page.keyboard.press("Space");
      await waitState({ changes: [0, 0] });
      assert(
        (await state()).stepClicks.length === 3 &&
          (await state()).rootClicks === 3,
        "단계 버튼과 루트 네이티브 클릭 전달",
      );
      await checkbox("클릭 선택 방지").check();
      await button("step-b").click();
      await waitState({ currentIndex: 0, changes: [0, 0] });
      assert(
        (await state()).stepClicks.length === 4,
        "선택 방지에서도 네이티브 이벤트 전달",
      );
      await checkbox("클릭 선택 방지").uncheck();
      await button("step-b").hover();
      await waitColor("step-b", hoverColor);
      assert(
        (await label("step-b").evaluate(
          (node) => getComputedStyle(node).boxShadow,
        )) !== "none",
        "완료 단계 호버 밑줄",
      );
      await button("step-a").hover();
      await waitColor("step-a", textColor);
      assert(
        await label("step-a").evaluate((node) => {
          const shadow = getComputedStyle(node).boxShadow;
          const colors = shadow.match(/rgba?\([^)]+\)/g) ?? [];
          return (
            shadow === "none" ||
            (colors.length > 0 &&
              colors.every((color) => color.endsWith(", 0)")))
          );
        }),
        "현재 단계 비상호작용 호버",
      );
      await checkbox("step-c 완료").check();
      await button("step-c").click();
      await waitState({
        currentIndex: 2,
        currentIds: ["step-c"],
        changes: [0, 0, 2],
      });
      assert(
        (await button("step-c").textContent()).includes(", invalid") &&
          !(await button("step-c").textContent()).includes(", complete"),
        "완료·현재보다 오류 아이콘과 접미사 우선",
      );
      await checkbox("step-c 오류").uncheck();
      assert(
        (await item("step-c").locator(".cf-progress-warning").count()) === 0 &&
          JSON.stringify(
            await item("step-c")
              .locator("svg path")
              .evaluateAll((nodes) =>
                nodes.map((node) => node.getAttribute("d")),
              ),
          ) === JSON.stringify(currentIconPaths) &&
          (await button("step-c").textContent()).includes(", complete"),
        "오류 해제 시 현재 아이콘과 완료 접미사 복원",
      );
      await checkbox("step-c 오류").check();
      await checkbox("step-b 비활성").check();
      await button("step-a").focus();
      await page.keyboard.press("ArrowRight");
      assert((await active()) === "step-c", "실행 중 비활성 변경 반영");

      await checkbox("단계 사용자 콘텐츠").check();
      const customLabel = page.getByTestId("progress-custom-label");
      const customIcon = page.getByTestId("progress-custom-icon");
      assert(
        (await customLabel.textContent()) === "사용자 단계 이름" &&
          (await customLabel.getAttribute("class")).includes(
            "cf-progress-label",
          ),
        "기본 라벨 snippet과 전달 props",
      );
      assert(
        (await customIcon.getAttribute("data-complete")) === "true" &&
          (await customIcon.getAttribute("data-current")) === "false" &&
          (await customIcon.locator("title").textContent()) ===
            "step-b 상태 설명",
        "아이콘 snippet 상태와 설명",
      );
      await page.getByLabel("단계 현재 인덱스", { exact: true }).fill("1");
      await waitState({
        currentIndex: 1,
        currentIds: ["step-b"],
        changes: [0, 0, 2],
      });
      assert(
        (await customIcon.getAttribute("data-current")) === "true",
        "외부 선택의 아이콘 snippet 갱신",
      );
      await checkbox("step-b 오류").check();
      assert(
        (await customIcon.getAttribute("data-invalid")) === "true",
        "아이콘 snippet의 오류 상태 갱신",
      );
      await checkbox("step-b 오류").uncheck();
      const forwarded = await state();
      assert(
        forwarded.keydowns > 0 &&
          forwarded.focuses > 0 &&
          forwarded.blurs > 0 &&
          forwarded.enters > 0 &&
          forwarded.leaves > 0 &&
          forwarded.overs > 0,
        "단계 키보드·포커스·마우스 이벤트 전달",
      );
      await checkbox("동일 간격 단계").check();
      const equalWidths = await root
        .locator(":scope > li")
        .evaluateAll((nodes) =>
          nodes.map((node) => ({
            width: node.getBoundingClientRect().width,
            min: getComputedStyle(node).minInlineSize,
            line: node
              .querySelector(".cf-progress-line")
              .getBoundingClientRect().width,
          })),
        );
      assert(
        equalWidths.every(
          (entry) =>
            entry.width >= 128 &&
            entry.min === "128px" &&
            Math.abs(entry.line - entry.width) < 0.5,
        ),
        "동일 간격의 고정판 최소 너비와 선",
      );
      assert(
        equalWidths.every(
          (entry) => Math.abs(entry.width - equalWidths[0].width) < 0.5,
        ),
        "남은 너비의 균등 배분",
      );
      await checkbox("세로 단계").check();
      assert(
        (await root.getAttribute("data-space-equally")) === null,
        "세로에서 동일 간격 설정 제외",
      );
      const verticalGeometry = await item("step-a").evaluate((node) => ({
        height: node.getBoundingClientRect().height,
        labelMax: getComputedStyle(node.querySelector(".cf-progress-label"))
          .maxInlineSize,
        iconMargin: getComputedStyle(node.querySelector("svg")).marginTop,
        line: node.querySelector(".cf-progress-line").getBoundingClientRect()
          .width,
      }));
      assert(
        verticalGeometry.height >= 58 &&
          verticalGeometry.labelMax === "160px" &&
          verticalGeometry.iconMargin === "1px" &&
          verticalGeometry.line === 2,
        "세로의 원본 최소 높이·라벨·아이콘·선 테두리",
      );
      assert(
        (await item("step-c")
          .locator(".cf-progress-optional")
          .evaluate((node) => getComputedStyle(node).position)) === "static",
        "세로 보조 라벨 문서 흐름",
      );
      await button("step-a").focus();
      await page.keyboard.press("ArrowDown");
      assert((await active()) === "step-c", "세로 키보드와 비활성 건너뛰기");
      await page.keyboard.press("ArrowUp");
      assert((await active()) === "step-a", "세로 위쪽 이동");
      await page.keyboard.press("ArrowRight");
      assert((await active()) === "step-a", "세로에서 가로 방향키 제외");
      await checkbox("모든 단계 비활성").check();
      await root.focus();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Home");
      assert(
        await root.evaluate((node) => node === document.activeElement),
        "모두 비활성일 때 목록 포커스 유지",
      );
      await checkbox("모든 단계 비활성").uncheck();

      await click("단계 초기화");
      await waitState({ currentIndex: 1, currentIds: ["step-b"] });
      await page.getByLabel("선택할 단계 ID", { exact: true }).fill("step-b");
      await click("ID로 단계 선택");
      await waitState({ selectedId: "step-b", currentIndex: 1 });
      await click("첫 단계 제거");
      await waitState({
        selectedId: "step-b",
        currentIndex: 0,
        currentIds: ["step-b"],
      });
      await click("맨 앞에 단계 추가");
      await waitState({
        selectedId: "step-b",
        currentIndex: 0,
        currentIds: ["step-b"],
      });
      const extra = (await state()).order[0];
      assert(extra.startsWith("step-extra-"), "새 단계 DOM 앞 삽입");
      await button(extra).click();
      await waitState({
        selectedId: extra,
        currentIndex: 3,
        currentIds: [extra],
        changes: [3],
      });
      await click("단계 순서 반전");
      await waitState({
        selectedId: extra,
        currentIndex: 3,
        currentIds: [extra],
      });
      assert(
        (await state()).order.at(-1) === extra,
        "keyed 재정렬과 등록 인덱스 보존",
      );
      await button(extra).focus();
      await page.keyboard.press("ArrowLeft");
      assert(
        (await active()) === "step-b",
        "재정렬 뒤 키보드는 실제 DOM 순서 사용",
      );
      await click("선택 단계 제거");
      await waitState({
        selectedId: "step-d",
        currentIndex: 2,
        currentIds: ["step-d"],
        changes: [3],
      });
      await page
        .getByLabel("선택할 단계 ID", { exact: true })
        .fill("not-present");
      await click("ID로 단계 선택");
      await waitState({ selectedId: "step-d", currentIndex: 2 });
      await page.getByLabel("단계 현재 인덱스", { exact: true }).fill("99");
      await waitState({ selectedId: "step-d", currentIndex: 2 });
      await click("모든 단계 제거");
      await waitState({
        selectedId: "step-d",
        currentIndex: 2,
        currentIds: [],
      });
      assert((await root.locator("button").count()) === 0, "빈 단계 목록");
      await click("맨 앞에 단계 추가");
      const restored = (await state()).order[0];
      await waitState({
        selectedId: restored,
        currentIndex: 0,
        currentIds: [restored],
        changes: [3],
      });
      await click("단계 마운트 전환");
      assert((await root.count()) === 0, "단계와 문맥 제거");
      await click("단계 마운트 전환");
      await waitState({
        selectedId: restored,
        currentIndex: 0,
        currentIds: [restored],
      });

      const skeleton = page.getByTestId("controlled-progress-skeleton");
      assert(
        (await page
          .getByTestId("default-progress-skeleton")
          .locator(":scope > li")
          .count()) === 4,
        "Skeleton 기본 개수",
      );
      assert(
        (await skeleton.getAttribute("data-custom")) === "skeleton-native" &&
          (await skeleton.getAttribute("class")).includes(
            "progress-skeleton-native-class",
          ),
        "Skeleton 네이티브 전달",
      );
      const skeletonLabel = skeleton.locator(".cf-progress-label").first();
      const skeletonGeometry = await skeletonLabel.evaluate((node) => ({
        width: node.getBoundingClientRect().width,
        height: node.getBoundingClientRect().height,
        margin: getComputedStyle(node).marginTop,
      }));
      assert(
        skeletonGeometry.width === 40 &&
          skeletonGeometry.height === 14 &&
          skeletonGeometry.margin === "10px",
        "Skeleton 원본 치수",
      );
      await skeleton.locator("svg").first().click();
      assert(
        (await page.getByTestId("progress-skeleton-clicks").textContent()) ===
          "1",
        "Skeleton 클릭 전달",
      );
      await checkbox("세로 단계").check();
      assert(
        (await skeletonLabel.evaluate(
          (node) => getComputedStyle(node).marginTop,
        )) === "1px",
        "세로 Skeleton 라벨 시작점",
      );
      await page.getByLabel("Skeleton 단계 수", { exact: true }).fill("6");
      assert(
        (await skeleton.locator(":scope > li").count()) === 6,
        "Skeleton 동적 개수",
      );
      await page.getByLabel("Skeleton 단계 수", { exact: true }).fill("0");
      assert(
        (await skeleton.locator(":scope > li").count()) === 0,
        "빈 Skeleton",
      );
      await page.getByLabel("Skeleton 단계 수", { exact: true }).fill("4");
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "검증 화면 가로 넘침 없음",
      );
      results.push({
        width,
        theme,
        selection: "passed",
        dynamic: "passed",
        layout: "passed",
        skeleton: "passed",
      });
    }
  }

  await click("단계 초기화");
  await waitState({ currentIndex: 1, currentIds: ["step-b"] });
  for (const index of [-1, 99]) {
    await page
      .getByLabel("단계 현재 인덱스", { exact: true })
      .fill(String(index));
    await waitState({ currentIndex: index, currentIds: [], changes: [] });
  }
  await page.getByLabel("선택할 단계 ID", { exact: true }).fill("missing");
  await click("ID로 단계 선택");
  await waitState({
    currentIndex: 3,
    selectedId: "step-d",
    currentIds: ["step-d"],
    changes: [],
  });
  await click("인덱스 선택으로 전환");
  await page.getByLabel("단계 현재 인덱스", { exact: true }).fill("-4");
  await click("ID로 단계 선택");
  await waitState({
    currentIndex: 0,
    selectedId: "step-a",
    currentIds: ["step-a"],
  });
  const standalone = page.locator("#standalone-step > button");
  await standalone.click();
  assert(
    JSON.parse(
      await page.getByTestId("standalone-progress-state").textContent(),
    ).current === true,
    "독립 단계는 부모 선택을 요구하지 않음",
  );
  await click("독립 현재 상태 전환");
  assert(
    (await standalone.getAttribute("aria-current")) === null,
    "독립 단계 외부 current 반영",
  );
  assert(
    (await page.locator("#standalone-invalid > button").textContent()).includes(
      ", invalid",
    ),
    "독립 오류 상태",
  );
  assert(
    (await page
      .locator("#standalone-empty svg")
      .getAttribute("aria-hidden")) === "true",
    "빈 아이콘 설명 숨김",
  );
  await select("방향", "rtl");
  const positions = await root
    .locator(":scope > li")
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().x),
    );
  assert(positions[0] > positions[1], "RTL 단계 읽기 방향");
  await button("step-a").focus();
  await page.keyboard.press("ArrowLeft");
  assert((await active()) === "step-b", "RTL에서 왼쪽으로 다음 단계 이동");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() =>
    [
      ...document.querySelectorAll(
        ".cf-progress-skeleton .cf-progress-label > span",
      ),
    ].every((node) => node.getAnimations().length === 0),
  );
  assert(
    (await label("step-b").evaluate(
      (node) => getComputedStyle(node).transitionProperty,
    )) === "none",
    "동작 줄이기 라벨 전환 중단",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForFunction(() =>
    [
      ...document.querySelectorAll(
        ".cf-progress-skeleton .cf-progress-label > span",
      ),
    ].every((node) => node.getAnimations().length === 1),
  );
  const duration = await page
    .getByTestId("controlled-progress-skeleton")
    .locator(".cf-progress-label > span")
    .first()
    .evaluate((node) => node.getAnimations()[0].effect.getTiming().duration);
  assert(duration === 3000, "Skeleton 원본 반복 시간");
  await page.emulateMedia({ forcedColors: "active" });
  await button("step-a").focus();
  await page.keyboard.press("Tab");
  const forced = await label("step-b").evaluate((node) => ({
    width: getComputedStyle(node).outlineWidth,
    style: getComputedStyle(node).outlineStyle,
  }));
  assert(
    forced.width === "1px" && forced.style === "solid",
    "고대비 라벨 포커스",
  );
  await page.emulateMedia({ forcedColors: "none" });
  page.off("pageerror", captureError);
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    bounds: "passed",
    rtl: "passed",
    reducedMotion: "passed",
    forcedColors: "passed",
    errors,
  };
}
