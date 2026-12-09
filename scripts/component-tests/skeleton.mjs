// 원본의 계산식·접근성 제외·모션 수명과 크기 변경을 실제 Chromium에서 확인한다.
export default async function checkSkeleton(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const results = [],
    errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const dimensions = (locator) =>
    locator.evaluate((node) => ({
      width: node.getBoundingClientRect().width,
      height: node.getBoundingClientRect().height,
    }));
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=skeleton",
      );
      await page.setViewportSize({ width, height: 1000 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const text = page.getByTestId("skeleton-text");
      await text.waitFor();
      assert(
        (await text.getAttribute("aria-hidden")) === "true",
        "장식 텍스트 접근성 제외",
      );
      assert(
        (await text.getAttribute("title")) === "로딩 텍스트",
        "네이티브 속성 전달",
      );
      assert((await dimensions(text)).height === 16, "일반 텍스트 높이");
      assert(
        (await dimensions(text)).width ===
          (await dimensions(page.getByTestId("text-container"))).width,
        "기본 전체 너비",
      );
      await page
        .getByRole("button", { name: "제목 전환", exact: true })
        .click();
      assert((await dimensions(text)).height === 24, "제목 높이");
      await page
        .getByRole("button", { name: "문단 전환", exact: true })
        .click();
      assert((await text.locator("p").count()) === 3, "기본 문단 줄 수");
      const parentWidth = (await dimensions(text)).width;
      const percentWidths = await text
        .locator("p")
        .evaluateAll((nodes) =>
          nodes.map((node) => node.getBoundingClientRect().width),
        );
      assert(
        percentWidths.every(
          (value, index) =>
            Math.abs(value - (parentWidth - [73, 11, 43][index])) < 0.1,
        ),
        "퍼센트 문단 결정적인 너비",
      );
      await page
        .getByRole("button", { name: "너비 전환", exact: true })
        .click();
      const pixelWidths = await text
        .locator("p")
        .evaluateAll((nodes) =>
          nodes.map((node) => node.getBoundingClientRect().width),
        );
      assert(
        JSON.stringify(pixelWidths) === JSON.stringify([238, 176, 208]),
        "px 문단 원본 계산식",
      );
      await page
        .getByRole("button", { name: "줄 수 전환", exact: true })
        .focus();
      await page.keyboard.press("Space");
      assert((await text.locator("p").count()) === 5, "줄 수 동적 변경");
      const animation = await text
        .locator("p span")
        .first()
        .evaluate((node) => node.getAnimations()[0]?.effect.getTiming());
      assert(
        animation.duration === 3000 && animation.iterations === Infinity,
        "원본 Skeleton 모션",
      );
      // 원본 Skeleton은 pointer-events:none이며, 전달된 콜백의 계약은 DOM 이벤트로 확인한다.
      await text.dispatchEvent("click");
      assert(
        (await page.getByTestId("skeleton-events").textContent()).includes(
          "1회",
        ),
        "루트 이벤트 전달",
      );
      await page
        .getByRole("button", { name: "마운트 전환", exact: true })
        .click();
      assert((await text.count()) === 0, "제거 시 모션 요소 제거");
      await page
        .getByRole("button", { name: "마운트 전환", exact: true })
        .click();
      await text.waitFor();
      const placeholder = page.getByTestId("skeleton-placeholder");
      assert(
        JSON.stringify(await dimensions(placeholder)) ===
          JSON.stringify({ width: 100, height: 100 }),
        "Placeholder 원본 기본 크기",
      );
      await page
        .getByRole("button", { name: "기본 크기 전환", exact: true })
        .click();
      assert(
        JSON.stringify(await dimensions(placeholder)) ===
          JSON.stringify({ width: 128, height: 128 }),
        "숫자 size는 px",
      );
      await page
        .getByRole("button", { name: "명시 치수 전환", exact: true })
        .click();
      assert(
        JSON.stringify(await dimensions(placeholder)) ===
          JSON.stringify({ width: 200, height: 64 }),
        "width·height가 각각 size보다 우선",
      );
      assert(
        JSON.stringify(
          await dimensions(page.getByTestId("string-placeholder")),
        ) === JSON.stringify({ width: 64, height: 32 }),
        "문자열 치수",
      );
      assert(
        JSON.stringify(
          await dimensions(page.getByTestId("zero-placeholder")),
        ) === JSON.stringify({ width: 0, height: 0 }),
        "0 크기 보존",
      );
      assert(
        (await dimensions(page.getByTestId("default-skeleton-icon"))).width ===
          16,
        "아이콘 기본 크기",
      );
      for (const size of [20, 24, 32, 18])
        assert(
          (await dimensions(page.getByTestId(`skeleton-icon-${size}`)))
            .width === size,
          "아이콘 공통·사용자 크기",
        );
      assert(
        JSON.stringify(
          await dimensions(page.getByTestId("overridden-skeleton-icon")),
        ) === JSON.stringify({ width: 64, height: 16 }),
        "아이콘 width·height 전달",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "가로 넘침 없음",
      );
      results.push({ width, theme, result: "passed" });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.waitForFunction(() =>
    [
      ...document.querySelectorAll(
        ".cf-skeleton-text span,.cf-skeleton-placeholder span",
      ),
    ].every((node) => node.getAnimations().length === 0),
  );
  const contrast = await page
    .getByTestId("skeleton-placeholder")
    .evaluate((node) => ({
      base: getComputedStyle(node).backgroundColor,
      shimmer: getComputedStyle(node.firstElementChild).backgroundColor,
      adjust: getComputedStyle(node.firstElementChild).forcedColorAdjust,
    }));
  assert(
    contrast.base !== contrast.shimmer && contrast.adjust === "none",
    "고대비 원본 시스템 팔레트",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  await page.waitForFunction(
    () =>
      document.querySelector(".cf-skeleton-placeholder span").getAnimations()
        .length === 1,
  );
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    errors,
  };
}
