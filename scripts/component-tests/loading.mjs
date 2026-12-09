// Playwright CLI의 실제 브라우저에서 실행한다. 예시 페이지의 공개 조작으로 상태를 바꾼다.
export default async function checkLoading(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const results = [];
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=loading",
      );
      await page.setViewportSize({ width, height: 900 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const spinner = page
        .getByTestId("controlled-loading")
        .locator(".cf-loading");
      await spinner.waitFor();
      assert(
        (await spinner.evaluate((node) => getComputedStyle(node).width)) ===
          "88px",
        "기본 로딩 크기",
      );
      assert(
        (await spinner.getAttribute("aria-live")) === "assertive",
        "활성 라이브 영역",
      );
      await page
        .getByRole("button", { name: "크기 전환", exact: true })
        .focus();
      await page.keyboard.press("Space");
      assert(
        (await spinner.evaluate((node) => getComputedStyle(node).width)) ===
          "16px",
        "작은 로딩 크기",
      );
      assert(
        (await spinner.locator("circle").count()) === 2,
        "작은 로딩 배경 원",
      );
      const rotation = await spinner.evaluate((node) =>
        node.getAnimations().map((animation) => animation.effect.getTiming()),
      );
      assert(rotation[0].duration === 690, "원본 회전 주기");
      await page
        .getByRole("button", { name: "활성 전환", exact: true })
        .click();
      assert(
        (await spinner.getAttribute("aria-live")) === "off",
        "종료 라이브 영역",
      );
      const stop = await spinner.evaluate((node) =>
        node.getAnimations().map((animation) => animation.effect.getTiming()),
      );
      assert(
        stop.some(
          (animation) => animation.duration === 700 && animation.delay === 700,
        ),
        "원본 종료 모션 두 번째 단계",
      );
      const delayed = page
        .getByTestId("delayed-loading")
        .locator(".cf-loading");
      assert(
        (await delayed.count()) === 0,
        "지연된 비활성 스피너는 처음부터 표시하지 않음",
      );
      const delayButton = page.getByRole("button", {
        name: "지연 시작·취소",
        exact: true,
      });
      await delayButton.click();
      await delayButton.click();
      await page.waitForTimeout(300);
      assert((await delayed.count()) === 0, "지연 전에 취소된 작업");
      await delayButton.click();
      await delayed.waitFor();
      await delayButton.click();
      await delayed.waitFor({ state: "detached" });
      await page
        .getByRole("button", { name: "오버레이 1.2초 표시", exact: true })
        .click();
      const overlay = page.locator(".cf-loading-overlay");
      await overlay.waitFor();
      const bounds = await overlay.boundingBox();
      assert(
        bounds.width === width && bounds.height === 900,
        "오버레이 화면 전체 크기",
      );
      await overlay.waitFor({ state: "detached" });
      const inline = page
        .getByTestId("controlled-inline")
        .locator(".cf-inline-loading");
      await page.getByRole("button", { name: "error", exact: true }).click();
      assert((await inline.getAttribute("role")) === "alert", "오류 역할");
      assert(
        (await inline.getAttribute("aria-live")) === "assertive",
        "오류 알림",
      );
      await page.getByRole("button", { name: "finished", exact: true }).focus();
      await page.keyboard.press("Enter");
      await page
        .getByTestId("success-count")
        .filter({ hasText: "1회" })
        .waitFor();
      assert((await inline.getAttribute("role")) === "status", "완료 역할");
      await page.getByRole("button", { name: "inactive", exact: true }).click();
      assert(
        (await inline.locator(".cf-loading").getAttribute("aria-live")) ===
          "off",
        "비활성 인라인 로딩",
      );
      await page
        .getByRole("button", { name: "인라인 지연 전환", exact: true })
        .click();
      await page.getByRole("button", { name: "active", exact: true }).click();
      assert((await inline.count()) === 0, "재진입한 active도 지연");
      await inline.waitFor();
      await inline.click();
      assert(
        (await page.getByTestId("pointer-count").textContent()).includes("1회"),
        "네이티브 클릭 전달",
      );
      await page
        .getByRole("button", { name: "마운트 전환", exact: true })
        .click();
      assert((await inline.count()) === 0, "제거 시 타이머·모션 정리");
      await page
        .getByRole("button", { name: "마운트 전환", exact: true })
        .click();
      await inline.waitFor();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      );
      assert(!overflow, "긴 설명·좁은 화면에서 문서 가로 넘침 없음");
      results.push({
        width,
        theme,
        loading: "passed",
        inlineLoading: "passed",
      });
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "활성 전환", exact: true }).click();
  const strokeAnimations = await page
    .locator(".cf-loading circle")
    .evaluateAll((nodes) =>
      nodes.reduce((count, node) => count + node.getAnimations().length, 0),
    );
  assert(strokeAnimations === 0, "동작 줄이기에서는 원본처럼 stroke 모션 중단");
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.emulateMedia({ forcedColors: "active" });
  assert(
    (await page
      .getByTestId("controlled-loading")
      .locator("svg title")
      .textContent()) === "주문 목록 불러오는 중",
    "고대비·RTL에서도 접근성 이름 유지",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  assert(errors.length === 0, errors.join("\n"));
  return { results, reducedMotion: "passed", rtl: "passed", errors };
}
