// Playwright CLI의 실제 브라우저에서 경로·사용자 링크·Skeleton 공개 계약을 확인한다.
export default async function checkBreadcrumb(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const captureError = (error) => errors.push(error.message);
  page.on("pageerror", captureError);
  const results = [];
  const controlled = page.getByTestId("controlled-breadcrumb");
  const homeItem = controlled.getByTestId("breadcrumb-home-item");
  const currentItem = controlled.getByTestId("breadcrumb-current-item");
  const custom = controlled.getByTestId("breadcrumb-custom-link");
  const root = controlled.locator(".cf-breadcrumb");
  const select = (name, value) =>
    page.getByLabel(name, { exact: true }).selectOption(value);
  const events = async () =>
    JSON.parse(await page.getByTestId("breadcrumb-events").textContent());
  const after = (locator) =>
    locator.evaluate((node) => getComputedStyle(node, "::after").content);
  const color = (locator) =>
    locator.evaluate((node) => getComputedStyle(node).color);
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=breadcrumb",
      );
      await page.setViewportSize({ width, height: 1000 });
      await select("테마", theme);
      await controlled
        .getByRole("navigation", { name: "현재 탐색 경로" })
        .waitFor();
      const nav = controlled.getByRole("navigation");
      assert(
        (await nav.locator("ol > li").count()) === 3,
        "이름 있는 탐색 영역과 순서 목록",
      );
      assert(
        (await nav.getAttribute("data-custom")) === "breadcrumb-root" &&
          (await nav.getAttribute("class")).includes("breadcrumb-native-class"),
        "nav 네이티브 속성·클래스",
      );
      assert(
        (await nav.evaluate((node) =>
          getComputedStyle(node)
            .getPropertyValue("--breadcrumb-preview-marker")
            .trim(),
        )) === "ready",
        "nav 사용자 스타일",
      );
      assert(
        (await homeItem.getAttribute("data-custom")) === "breadcrumb-item" &&
          (await homeItem.getAttribute("class")).includes(
            "breadcrumb-item-native-class",
          ),
        "항목 네이티브 속성·클래스",
      );
      assert(
        (await after(homeItem)) === '"/"' &&
          (await after(currentItem)) === '"/"',
        "기본 CSS 구분자와 마지막 구분자",
      );
      assert(
        (await root.evaluate((node) => getComputedStyle(node).display)) ===
          (width < 672 ? "inline" : "flex"),
        "기본 md 경계 배치",
      );
      const home = homeItem.getByRole("link", { name: "홈", exact: true });
      assert(
        (await home.evaluate((node) => getComputedStyle(node).fontSize)) ===
          "14px",
        "md 글자 크기",
      );
      await home.focus();
      assert(
        (await home.evaluate((node) => getComputedStyle(node).outlineStyle)) ===
          "solid",
        "네이티브 링크 포커스",
      );
      await page.keyboard.press("Tab");
      assert(
        await custom.evaluate((node) => node === document.activeElement),
        "사용자 링크 Tab 이동",
      );
      assert(
        (await custom.evaluate(
          (node) => getComputedStyle(node).outlineStyle,
        )) === "solid",
        "사용자 링크 포커스",
      );
      await page.keyboard.press("Tab");
      assert(
        await currentItem
          .getByRole("link")
          .evaluate((node) => node === document.activeElement),
        "원본의 현재 페이지 링크 Tab 이동",
      );
      assert(
        (await currentItem.getByRole("link").getAttribute("aria-current")) ===
          "page",
        "현재 페이지 속성",
      );
      const textColor = await page
        .locator("main")
        .evaluate((node) => getComputedStyle(node).color);
      await page.waitForFunction(
        (expected) =>
          getComputedStyle(
            document.querySelector('[data-testid="breadcrumb-current-item"] a'),
          ).color === expected,
        textColor,
        { timeout: 1000 },
      );
      assert(
        (await color(currentItem.getByRole("link"))) === textColor,
        "현재 페이지 기본색",
      );
      await currentItem.getByRole("link").hover();
      assert(
        (await color(currentItem.getByRole("link"))) === textColor,
        "현재 페이지 hover 색 유지",
      );
      assert(
        (await currentItem
          .getByRole("link")
          .evaluate((node) => getComputedStyle(node).textDecorationLine)) ===
          "none",
        "현재 페이지 hover 밑줄 없음",
      );
      assert(
        (await currentItem
          .getByRole("link")
          .evaluate((node) => getComputedStyle(node).cursor)) === "auto",
        "현재 위치 기본 커서",
      );
      const childCurrent = page
        .getByTestId("breadcrumb-child-current")
        .getByRole("link");
      await childCurrent.hover();
      await page.waitForFunction(
        (expected) => {
          const node = document.querySelector(
            '[data-testid="breadcrumb-child-current"] a',
          );
          return (
            getComputedStyle(node).color === expected &&
            node.getAnimations().length === 0
          );
        },
        textColor,
        { timeout: 1000 },
      );
      assert(
        (await color(childCurrent)) === textColor &&
          (await childCurrent.evaluate(
            (node) => getComputedStyle(node).cursor,
          )) === "auto" &&
          (await childCurrent.evaluate(
            (node) => getComputedStyle(node).textDecorationLine,
          )) === "none",
        "사용자 요소의 aria-current 후손 선택자",
      );
      await home.focus();
      await page.keyboard.press("Enter");
      assert(page.url().endsWith("#breadcrumb-home"), "Enter 링크 이동");
      assert(
        (await events()).navClicks === 1 && (await events()).itemClicks === 1,
        "키보드 클릭의 항목·탐색 이벤트 전달",
      );
      await custom.click();
      assert(
        page.url().endsWith("#breadcrumb-reports") &&
          (await events()).navClicks === 2,
        "사용자 링크 포인터 이동",
      );
      await home.hover();
      await page.mouse.down();
      await page.waitForFunction(
        (expected) =>
          getComputedStyle(
            document.querySelector('[data-testid="breadcrumb-home-item"] a'),
          ).color === expected,
        textColor,
        { timeout: 1000 },
      );
      assert(
        (await color(home)) === textColor,
        "일반 링크 active의 Breadcrumb 전용 색상",
      );
      await page.mouse.up();
      await page
        .getByRole("heading", { name: "Breadcrumb 전체 계약", exact: true })
        .hover();
      const pointer = await events();
      assert(
        pointer.hoverCount > 0 &&
          pointer.enterCount > 0 &&
          pointer.leaveCount > 0,
        "마우스 진입·이동·이탈 이벤트",
      );
      await page.getByLabel("마지막 구분자 숨김", { exact: true }).check();
      assert(
        (await after(homeItem)) === '"/"' &&
          (await after(currentItem)) === '""',
        "마지막 문자열 구분자만 숨김",
      );
      await select("경로 구분자", "arrow");
      assert((await after(homeItem)) === '"›"', "실행 중 문자열 구분자 변경");
      await select("경로 구분자", "icon");
      assert(
        (await controlled.locator(".cf-breadcrumb-item__separator").count()) ===
          3,
        "컴포넌트 구분자 생성",
      );
      assert(
        (await homeItem
          .locator(".cf-breadcrumb-item__separator")
          .getAttribute("aria-hidden")) === "true",
        "컴포넌트 구분자 접근성 숨김",
      );
      assert(
        (await homeItem
          .locator(".cf-breadcrumb-item__separator")
          .evaluate((node) => getComputedStyle(node).display)) === "flex",
        "중간 아이콘 구분자 표시",
      );
      assert(
        (await currentItem
          .locator(".cf-breadcrumb-item__separator")
          .evaluate((node) => getComputedStyle(node).display)) === "none",
        "마지막 아이콘 구분자만 숨김",
      );
      assert(
        (await homeItem.evaluate(
          (node) => getComputedStyle(node, "::after").display,
        )) === "none",
        "아이콘 구분자에서 CSS 문자 생략",
      );
      await select("경로 아이콘", "component");
      assert(
        (await controlled.locator(".cf-breadcrumb-item__icon").count()) === 2,
        "네이티브·사용자 링크의 선행 아이콘",
      );
      await select("경로 크기", "sm");
      assert(
        (await home.evaluate((node) => getComputedStyle(node).fontSize)) ===
          "12px",
        "sm 글자 크기",
      );
      assert(
        (await homeItem
          .locator(".cf-breadcrumb-item__icon svg")
          .evaluate((node) => getComputedStyle(node).width)) === "14px",
        "sm 아이콘 고정 원본 크기",
      );
      assert(
        (await homeItem.evaluate(
          (node) => getComputedStyle(node).marginInlineEnd,
        )) === "2px",
        "sm 아이콘 구분자 간격",
      );
      await select("경로 아이콘", "snippet");
      assert(
        (await page.getByTestId("breadcrumb-icon-snippet").count()) === 1 &&
          (await page.getByTestId("breadcrumb-custom-icon-snippet").count()) ===
            1,
        "두 링크 경로의 아이콘 snippet",
      );
      await page.getByLabel("현재 페이지 링크", { exact: true }).uncheck();
      assert(
        (await currentItem.getByRole("link").count()) === 0 &&
          (await page
            .getByTestId("breadcrumb-current-text")
            .getAttribute("aria-current")) === "page",
        "링크 없는 현재 위치와 사용자 props",
      );
      await select("현재 위치 속성", "step");
      assert(
        (await page
          .getByTestId("breadcrumb-current-text")
          .getAttribute("aria-current")) === "step",
        "명시적 aria-current 우선",
      );
      await page.getByLabel("현재 페이지", { exact: true }).uncheck();
      await select("현재 위치 속성", "page");
      assert(
        (await currentItem.getAttribute("data-current")) === "true",
        "명시적 page의 현재 위치 외형",
      );
      await select("현재 위치 속성", "false");
      assert(
        (await currentItem.getAttribute("data-current")) === null,
        "현재 위치 해제",
      );
      await select("경로 배치", "horizontal");
      assert(
        (await root.evaluate((node) => getComputedStyle(node).display)) ===
          "flex" &&
          (await root.evaluate(
            (node) => getComputedStyle(node).flexDirection,
          )) === "row",
        "고정 가로 방향",
      );
      await select("경로 배치", "vertical");
      assert(
        (await root.evaluate(
          (node) => getComputedStyle(node).flexDirection,
        )) === "column",
        "고정 세로 방향",
      );
      await page
        .getByRole("button", { name: "탐색 이름 전환", exact: true })
        .click();
      await controlled
        .getByRole("navigation", { name: "다른 탐색 경로" })
        .waitFor();
      await page.getByLabel("Skeleton 전환", { exact: true }).check();
      assert(
        (await controlled.getByRole("navigation").count()) === 0 &&
          (await root.getAttribute("aria-hidden")) === "true",
        "Skeleton 탐색 의미 제거",
      );
      assert(
        (await root.locator(".cf-breadcrumb-item").count()) === 3,
        "기본 Skeleton 개수",
      );
      assert(
        (await root.locator(".cf-breadcrumb-item__separator").count()) === 0,
        "Skeleton 컴포넌트 구분자 생략",
      );
      const skeletonBar = root.locator(".cf-breadcrumb-skeleton__bar").first();
      assert(
        (await skeletonBar.evaluate((node) => getComputedStyle(node).width)) ===
          "100px" &&
          (await skeletonBar.evaluate(
            (node) => getComputedStyle(node).height,
          )) === "16px",
        "Skeleton 원본 치수",
      );
      await page.getByLabel("경로 Skeleton 개수", { exact: true }).fill("5");
      assert(
        (await root.locator(".cf-breadcrumb-item").count()) === 5 &&
          (await page
            .getByTestId("standalone-breadcrumb-skeleton")
            .locator(".cf-breadcrumb-item")
            .count()) === 5,
        "두 Skeleton 경로의 사용자 개수",
      );
      await select("경로 구분자", "pipe");
      assert(
        (await after(root.locator(".cf-breadcrumb-item").first())) === '"|"' &&
          (await after(root.locator(".cf-breadcrumb-item").last())) === '""',
        "Skeleton 문자열 구분자",
      );
      assert(
        (await root.getAttribute("data-custom")) === "breadcrumb-root",
        "Skeleton 전환 후 네이티브 속성 유지",
      );
      const before = (await events()).navClicks;
      await root.locator(".cf-breadcrumb-item").first().click();
      assert(
        (await events()).navClicks === before + 1,
        "Skeleton 클릭 이벤트 전달",
      );
      await select("경로 배치", "horizontal");
      assert(
        (await root.evaluate(
          (node) => getComputedStyle(node).flexDirection,
        )) === "row",
        "Skeleton 고정 가로 방향",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "긴 경로 줄바꿈과 가로 넘침 없음",
      );
      results.push({ width, theme, result: "passed" });
    }
  }
  for (const width of [671, 672]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.getByLabel("Skeleton 전환", { exact: true }).uncheck();
    await select("경로 배치", "auto");
    assert(
      (await root.evaluate((node) => getComputedStyle(node).display)) ===
        (width < 672 ? "inline" : "flex"),
      "md 직전·경계 자동 배치",
    );
    await homeItem.getByRole("link").focus();
    await page.keyboard.press("Enter");
    assert(page.url().endsWith("#breadcrumb-home"), "md 직전·경계 키보드 조작");
    await page.getByLabel("Skeleton 전환", { exact: true }).check();
    assert(
      (await root.evaluate((node) => getComputedStyle(node).display)) ===
        (width < 672 ? "inline" : "flex"),
      "Skeleton md 직전·경계",
    );
  }
  await page.getByLabel("경로 Skeleton 개수", { exact: true }).fill("0");
  assert(
    (await root.locator(".cf-breadcrumb-item").count()) === 0,
    "빈 Skeleton 개수",
  );
  await page.getByLabel("경로 Skeleton 개수", { exact: true }).fill("3");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".cf-breadcrumb-skeleton__bar > span")].every(
      (node) => node.getAnimations().length === 0,
    ),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".cf-breadcrumb-skeleton__bar > span")].every(
      (node) => node.getAnimations().length === 1,
    ),
  );
  const animation = await root
    .locator(".cf-breadcrumb-skeleton__bar > span")
    .first()
    .evaluate((node) => node.getAnimations()[0].effect.getTiming());
  assert(animation.duration === 3000, "Skeleton 원본 반복 모션");
  await page.getByLabel("Skeleton 전환", { exact: true }).uncheck();
  for (const [mode, text] of [
    ["quote", '"'],
    ["backslash", "\\"],
    ["empty", ""],
  ]) {
    await select("경로 구분자", mode);
    assert(
      (await after(homeItem)) === JSON.stringify(text),
      "특수문자 CSS 구분자 안전한 인코딩",
    );
  }
  await select("방향", "rtl");
  await select("경로 배치", "horizontal");
  await select("경로 구분자", "slash");
  const boxes = await root
    .locator(".cf-breadcrumb-item")
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().x),
    );
  assert(boxes[0] > boxes[1], "RTL의 읽기 방향");
  await page.emulateMedia({ forcedColors: "active" });
  await homeItem.getByRole("link").focus();
  assert(
    (await homeItem
      .getByRole("link")
      .evaluate((node) => getComputedStyle(node).outlineStyle)) !== "none",
    "고대비 키보드 포커스",
  );
  await page.emulateMedia({ forcedColors: "none" });
  await page
    .getByRole("button", { name: "경로 마운트 전환", exact: true })
    .click();
  assert((await root.count()) === 0, "문맥과 자식 제거");
  await page
    .getByRole("button", { name: "경로 마운트 전환", exact: true })
    .click();
  await controlled.getByRole("navigation").waitFor();
  page.off("pageerror", captureError);
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    breakpoint: "671/672 passed",
    rtl: "passed",
    reducedMotion: "passed",
    forcedColors: "passed",
    errors,
  };
}
