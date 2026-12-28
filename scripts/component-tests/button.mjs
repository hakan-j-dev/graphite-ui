// 원본의 크기·묶음 규칙과 실제 키보드·폼·설명 동작을 Chromium에서 확인한다.
export default async function checkButton(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const onError = (error) => errors.push(error.message);
  const onConsole = (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  };
  page.on("pageerror", onError);
  page.on("console", onConsole);
  const item = (name) => page.getByTestId(`button-${name}`);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const option = (name) => page.getByRole("checkbox", { name, exact: true });
  const css = (locator) =>
    locator.evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        width: node.getBoundingClientRect().width,
        height: node.getBoundingClientRect().height,
        fontSize: style.fontSize,
        background: style.backgroundColor,
        color: style.color,
        direction: style.flexDirection,
        order: style.order,
        position: style.position,
        duration: style.transitionDuration,
        transition: style.transitionProperty,
        shadow: style.boxShadow,
      };
    });
  const sizes = { xs: 24, small: 32, field: 40, default: 48, lg: 64, xl: 80 };
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=button",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await item("main").waitFor();
      for (const [size, height] of Object.entries(sizes)) {
        const text = await css(item(`size-${size}`));
        const icon = await css(item(`icon-${size}`));
        const skeleton = await css(item(`skeleton-${size}`));
        assert(
          text.height === height && text.fontSize === "14px",
          `텍스트 크기 ${size}: ${JSON.stringify(text)}`,
        );
        assert(
          icon.width === height && icon.height === height,
          `아이콘 크기 ${size}: ${JSON.stringify(icon)}`,
        );
        assert(
          skeleton.width === 150 && skeleton.height === height,
          `Skeleton 크기 ${size}: ${JSON.stringify(skeleton)}`,
        );
      }
      assert(
        (await css(item("expressive"))).fontSize === "16px",
        "표현형 글자",
      );
      assert(
        (await css(item("expressive").locator("svg"))).width === 20,
        "표현형 아이콘",
      );
      assert(
        (await css(item("custom-icon"))).width === 16,
        "사용자 아이콘 snippet 속성",
      );
      assert((await css(item("full"))).width === width - 32, "전체 너비");
      assert((await css(item("badged"))).height === 64, "배지의 크기 우선순위");
      assert(
        (await item("badge").textContent()).trim() === "999+",
        "배지 최대 표시",
      );
      assert(
        (await css(item("skeleton-icon"))).width === 48,
        "아이콘 Skeleton 너비",
      );
      assert(
        (await item("skeleton-link").getAttribute("rel")) ===
          "noopener noreferrer",
        "Skeleton 링크 rel",
      );
      assert(
        (await item("result").textContent()).includes("참조 연결됨"),
        "배지 ref",
      );
      await option("비활성").check();
      assert(await item("main").isDisabled(), "네이티브 비활성");
      assert(
        await item("link").evaluate(
          (node) => node.tagName === "BUTTON" && !node.hasAttribute("href"),
        ),
        "비활성 링크가 버튼으로 전환",
      );
      assert(
        (await css(item("kind-primary"))).background !==
          (await css(item("kind-ghost"))).background,
        "비활성 채움과 Ghost 구분",
      );
      await option("비활성").uncheck();
      assert(
        (await item("link").getAttribute("rel")) === "noopener noreferrer",
        "링크 rel",
      );
      const ghostWidth = (await css(item("ghost-loading"))).width;
      await item("main").click();
      assert(
        (await css(item("ghost-loading"))).width === ghostWidth,
        "처리 중 Ghost 너비 유지",
      );
      assert(
        await item("main").evaluate(
          (node) => document.activeElement === node && !node.disabled,
        ),
        "로딩 중 포커스 보존",
      );
      assert(
        (await item("main").getAttribute("aria-busy")) === "true" &&
          (await item("main").getAttribute("aria-disabled")) === "true",
        "로딩 접근성",
      );
      await page.keyboard.press("Enter");
      await page.keyboard.press("Space");
      assert(
        (await item("result").textContent()).startsWith("클릭 1"),
        "로딩 중 중복 실행 차단",
      );
      const beforeLink = page.url();
      assert(
        await item("link").evaluate((node) => {
          const event = new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
          });
          node.dispatchEvent(event);
          return event.defaultPrevented;
        }),
        "로딩 링크의 기본 이동 취소",
      );
      assert(page.url() === beforeLink, "처리 중 링크 이동 차단");
      await option("로딩").uncheck();
      await button("폼 제출").focus();
      await page.keyboard.press("Enter");
      assert(
        (await item("result").textContent()).includes("제출 1"),
        "네이티브 폼 제출",
      );
      await item("selected").click();
      assert(
        (await item("selected").getAttribute("aria-pressed")) === "true",
        "아이콘 선택 상태",
      );
      await button("참조 포커스").click();
      assert(
        await item("main").evaluate((node) => document.activeElement === node),
        "Button ref 포커스",
      );
      assert(
        (await item("events").textContent()).includes("mousedown"),
        "이벤트 전달",
      );
      await item("custom-element").click();
      assert(
        (await item("events").textContent()).includes("custom"),
        "as 사용자 요소",
      );
      assert(
        (await css(item("actions"))).direction === "column",
        "기본 md 3개 쌓기",
      );
      assert(
        (await css(item("actions").getByRole("button").first())).height === 40,
        "ActionSet 크기 문맥",
      );
      await page.getByLabel("행동 수", { exact: true }).selectOption("2");
      assert(
        (await css(item("actions"))).direction === "row",
        "자식 변경 후 가로 전환",
      );
      await page.getByLabel("행동 크기", { exact: true }).selectOption("sm");
      assert(
        (await css(item("actions"))).direction === "column" &&
          (await css(item("actions").getByRole("button").first())).height ===
            32,
        "sm 크기·쌓기",
      );
      await option("쌓기 해제").check();
      assert(
        (await css(item("actions"))).direction === "row",
        "disableStacking",
      );
      await page.getByLabel("행동 크기", { exact: true }).selectOption("lg");
      await option("세로 묶음").check();
      assert((await css(item("set"))).direction === "column", "ButtonSet 세로");
      await page.getByLabel("배지 수", { exact: true }).fill("0");
      assert(
        (await item("badge").textContent()).trim() === "",
        "배지 0은 점 표시",
      );
      const buttonBox = await item("badged").boundingBox();
      const badgeBox = await item("badge").boundingBox();
      assert(
        badgeBox.x >= buttonBox.x &&
          badgeBox.x + badgeBox.width <= buttonBox.x + buttonBox.width,
        "배지 위치",
      );
      assert(await item("fieldset").isDisabled(), "fieldset 비활성 상속");
      await option("하단 고정").check();
      assert(
        (await css(item("actions"))).position === "sticky",
        "ActionSet sticky",
      );
      await option("하단 고정").uncheck();
      await item("main").scrollIntoViewIfNeeded();
      if (
        (width === 1280 && theme === "white") ||
        (width === 390 && theme === "g100")
      )
        await page.screenshot({
          path: `output/playwright/button-${width}-${theme}.png`,
          fullPage: true,
        });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        "화면 가로 넘침",
      );
      results.push({ width, theme, states: "passed" });
    }
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto(
    "http://127.0.0.1:5178/scripts/component-preview.html?component=button",
  );
  for (const [size, height] of Object.entries({
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
    "2xl": 80,
  })) {
    await page.getByLabel("행동 크기", { exact: true }).selectOption(size);
    for (const count of [1, 2, 3, 4]) {
      await page
        .getByLabel("행동 수", { exact: true })
        .selectOption(String(count));
      const stacking = size === "sm" || (size === "md" && count > 2);
      assert(
        (await css(item("actions"))).direction ===
          (stacking ? "column" : "row"),
        `묶음 방향 ${size}/${count}`,
      );
      const primary = item("actions").getByRole("button", {
        name: "주 행동",
        exact: true,
      });
      assert(
        (await css(primary)).height === height &&
          (await css(primary)).order === (stacking ? "1" : "5"),
        `크기·순서 ${size}/${count}`,
      );
      if (count > 1)
        assert(
          (
            await css(
              item("actions").getByRole("button", {
                name: "이전",
                exact: true,
              }),
            )
          ).order === (stacking ? "5" : "1"),
          "Ghost 순서",
        );
      if (size === "md" && count === 2)
        assert(
          (await css(primary)).width === (await css(item("actions"))).width / 2,
          "md 2개 균등 너비",
        );
    }
  }
  await page.getByLabel("행동 크기", { exact: true }).selectOption("sm");
  await option("개별 크기").check();
  assert(
    (
      await css(
        item("actions").getByRole("button", { name: "주 행동", exact: true }),
      )
    ).height === 80,
    "개별 크기가 문맥보다 우선",
  );
  await option("개별 크기").uncheck();
  await button("대화상자 열기").click();
  await item("modal").focus();
  await page
    .locator(".cf-tooltip-portal-content")
    .filter({ hasText: "모달 버튼" })
    .waitFor({ state: "visible" });
  await item("modal-inline").focus();
  assert(
    await item("modal-inline")
      .locator("[data-button-tooltip]")
      .evaluate((node) => getComputedStyle(node).clip === "auto"),
    "Modal 안의 명시적 인라인 설명",
  );
  await item("modal").focus();
  const modalTip = page
    .locator(".cf-tooltip-portal-content")
    .filter({ hasText: "모달 버튼" });
  await modalTip.waitFor();
  await page.keyboard.press("Escape");
  await modalTip.waitFor({ state: "hidden" });
  assert(
    await page.getByRole("dialog").isVisible(),
    "첫 Escape는 버튼 설명만 닫음",
  );
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  assert(
    (await page
      .locator(".cf-tooltip-portal-content")
      .filter({ hasText: "모달 버튼" })
      .count()) === 0,
    "Modal 닫힘의 포털 정리",
  );
  // 포커스 이동으로 화면이 스크롤될 때 다른 버튼의 호버 설명이 Escape를 먼저 받지 않게 한다.
  await page.mouse.move(0, 0);
  await item("explicit-icon").focus();
  await page
    .getByRole("tooltip", { name: "기존 헤더 설명", exact: true })
    .waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await page
    .getByRole("tooltip", { name: "기존 헤더 설명", exact: true })
    .waitFor({ state: "hidden" });
  await item("selected").focus();
  await page.waitForFunction(() => {
    const tooltip = document.querySelector(
      '[data-testid="button-selected"] [data-button-tooltip]',
    );
    return tooltip && getComputedStyle(tooltip).clip === "auto";
  });
  assert(
    await item("selected")
      .locator("[data-button-tooltip]")
      .evaluate((node) => getComputedStyle(node).clip === "auto"),
    "키보드 인라인 설명",
  );
  await item("neighbor").hover();
  assert(
    !(await item("selected")
      .locator("[data-button-tooltip]")
      .evaluate((node) => getComputedStyle(node).clip === "auto")) &&
      (await item("neighbor")
        .locator("[data-button-tooltip]")
        .evaluate((node) => getComputedStyle(node).clip === "auto")),
    "설명 공유 소유권",
  );
  await option("설명 숨김").check();
  assert(
    (await item("selected").locator("[data-button-tooltip]").count()) === 0,
    "hideTooltip",
  );
  assert(
    (await item("selected").getAttribute("aria-pressed")) === "false",
    "초기 선택 상태",
  );
  assert(
    (await item("selected").textContent()).includes("선택 상태"),
    "설명을 숨겨도 읽기 이름 유지",
  );
  await option("설명 숨김").uncheck();
  await option("포털 설명").check();
  for (const direction of ["top", "bottom", "left", "right"])
    for (const alignment of ["start", "center", "end"]) {
      await page
        .getByLabel("설명 방향", { exact: true })
        .selectOption(direction);
      await page
        .getByLabel("설명 정렬", { exact: true })
        .selectOption(alignment);
      await item("selected").focus();
      const tooltip = page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: "선택 상태" });
      await tooltip.waitFor({ state: "visible" });
      assert(
        await tooltip.evaluate((node) => !node.closest("button")),
        `포털 설명 ${direction}/${alignment}`,
      );
    }
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert((await css(item("main"))).transition === "none", "동작 줄이기");
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  assert(
    (await page.evaluate(() => document.documentElement.dir)) === "rtl",
    "RTL 표시",
  );
  page.off("pageerror", onError);
  page.off("console", onConsole);
  assert(errors.length === 0, `브라우저 진단: ${errors.join("\n")}`);
  return { results, tooltipDirections: 12, diagnostics: errors.length };
}
