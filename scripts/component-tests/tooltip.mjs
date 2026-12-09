// 기존 아이콘 설명의 회귀와 전체 상호작용 Tooltip 계약을 실제 Chromium에서 확인한다.
export default async function checkTooltip(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const error = (value) => errors.push(value.message);
  const consoleError = (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  };
  page.on("pageerror", error);
  page.on("console", consoleError);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const control = () =>
    page.getByTestId("full-tooltip").locator('[role="button"]');
  const content = page.locator("#full-tooltip-content");
  const outside = page.getByTestId("tooltip-outside");
  const isOpen = async (value) => {
    await page.waitForFunction(
      (expected) =>
        document
          .querySelector('[data-testid="tooltip-state"]')
          ?.textContent.includes(`열림 ${expected}`),
      value,
    );
    assert(
      (await control().getAttribute("aria-expanded")) === String(value),
      "열림 바인딩과 ARIA 일치",
    );
    await content.waitFor({ state: value ? "visible" : "detached" });
  };
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=tooltip",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await control().waitFor();
      assert(
        (await page.getByTestId("tooltip-events").textContent()) === "",
        "초기에는 open/close 이벤트 없음",
      );
      assert(
        (await page.getByTestId("tooltip-state").textContent()).includes(
          "DIV/DIV/없음",
        ),
        "초기 참조 바인딩",
      );
      assert(
        (await control().getAttribute("aria-describedby")) ===
          "full-tooltip-content",
        "원본의 설명 ID 연결",
      );
      await control().hover();
      await isOpen(true);
      assert(
        !(await content.evaluate((node) =>
          node.contains(document.activeElement),
        )),
        "hover는 설명으로 포커스를 옮기지 않음",
      );
      const css = await content.evaluate((node) => {
        const css = getComputedStyle(node);
        return {
          position: css.position,
          padding: css.padding,
          min: css.minWidth,
          max: css.maxWidth,
          background: css.backgroundColor,
          color: css.color,
        };
      });
      assert(
        css.position === "absolute" &&
          css.padding === "16px" &&
          css.min === "208px" &&
          css.max === "288px",
        `Tooltip 원본 치수 ${JSON.stringify(css)}`,
      );
      assert(
        (await content
          .locator('[role="dialog"]')
          .getAttribute("aria-labelledby")) === "full-tooltip-trigger",
        "설명 대화상자 이름",
      );
      await page.getByTestId("tooltip-link").click();
      assert(
        (await page.getByTestId("tooltip-state").textContent()).includes(
          "조작 1, 루트 클릭 0",
        ),
        "설명 클릭은 실행하고 바깥으로 전파하지 않음",
      );
      await outside.focus();
      await isOpen(false);
      await control().focus();
      await isOpen(true);
      assert(
        await page
          .getByTestId("tooltip-link")
          .evaluate((node) => document.activeElement === node),
        "키보드 열기는 Footer 첫 조작으로 포커스",
      );
      await page.keyboard.press("Tab");
      assert(
        await button("설명 확인").evaluate(
          (node) => document.activeElement === node,
        ),
        "Footer 다음 조작으로 Tab",
      );
      await page.keyboard.press("Tab");
      await isOpen(false);
      assert(
        await outside.evaluate((node) => document.activeElement === node),
        "내용을 벗어나면 닫고 다음 조작 유지",
      );
      await button("주 포커스 전환").click();
      await control().focus();
      await isOpen(true);
      assert(
        await button("설명 확인").evaluate(
          (node) => document.activeElement === node,
        ),
        "selectorPrimaryFocus 재정의",
      );
      await page.keyboard.press("Escape");
      await isOpen(false);
      assert(
        await control().evaluate((node) => document.activeElement === node),
        "Escape 트리거 복귀",
      );
      await button("아이콘 숨김 전환").click();
      await control().focus();
      await isOpen(true);
      await page.keyboard.press("Escape");
      await isOpen(false);
      assert(
        await control().evaluate((node) => document.activeElement === node),
        "hideIcon Escape도 텍스트 트리거 복귀",
      );
      await button("아이콘 숨김 전환").click();
      await button("스니펫 전환").click();
      assert(
        (await page.getByTestId("custom-tooltip-icon").count()) === 1 &&
          (await page.locator("#full-tooltip-trigger").textContent()).includes(
            "사용자 지정 설명",
          ),
        "아이콘과 레이블 스니펫",
      );
      for (const direction of ["bottom", "top", "left", "right"])
        for (const align of ["center", "start", "end"]) {
          await outside.focus();
          await page
            .getByLabel("Tooltip 방향", { exact: true })
            .selectOption(direction);
          await page
            .getByLabel("Tooltip 정렬", { exact: true })
            .selectOption(align);
          await control().focus();
          await isOpen(true);
          assert(
            (await content.getAttribute("data-floating-menu-direction")) ===
              direction,
            "인라인 방향 유지",
          );
          const geometry = await content.evaluate((node) => {
            const rect = node.getBoundingClientRect();
            const css = getComputedStyle(node);
            return [
              rect.width,
              rect.height,
              parseFloat(node.style.left),
              parseFloat(node.style.marginTop),
              css.transform,
            ];
          });
          assert(
            geometry.slice(0, 4).every(Number.isFinite) &&
              geometry[0] >= 208 &&
              geometry[1] > 0,
            `방향·정렬 배치 ${direction}/${align}`,
          );
          await page.keyboard.press("Escape");
          await isOpen(false);
        }
      await page
        .getByLabel("Tooltip 방향", { exact: true })
        .selectOption("bottom");
      await page
        .getByLabel("Tooltip 정렬", { exact: true })
        .selectOption("center");
      await button("포털 전환").click();
      await control().focus();
      await isOpen(true);
      assert(
        await content.evaluate(
          (node) =>
            !!node.closest("[data-floating-portal]") &&
            !document
              .querySelector('[data-testid="full-tooltip"]')
              .contains(node),
        ),
        "포털을 트리거 바깥에 배치",
      );
      assert(
        (await content
          .locator('[role="dialog"]')
          .getAttribute("aria-labelledby")) === "full-tooltip-trigger",
        "포털 내용에도 이름 연결",
      );
      await outside.focus();
      await isOpen(false);
      await button("외부 열기 전환").click();
      await isOpen(true);
      await page.screenshot({
        path: `output/playwright/tooltip-${width}-${theme}.png`,
        fullPage: true,
      });
      await button("마운트 전환").click();
      assert(
        (await page.locator("#full-tooltip-content").count()) === 0 &&
          !(await page.getByTestId("tooltip-state").textContent()).includes(
            "DIV",
          ),
        "unmount는 포털과 참조 해제",
      );
      await button("외부 열기 전환").click();
      await button("마운트 전환").click();
      // 기본 지연과 Escape가 취소하는 대기 타이머를 확인한다.
      await control().hover();
      await isOpen(true);
      await page.mouse.move(0, 0);
      await isOpen(false);
      await control().focus();
      await isOpen(true);
      await page.keyboard.press("Escape");
      await isOpen(false);
      await page.waitForTimeout(180);
      assert(
        (await content.count()) === 0,
        "Escape 후 지연 열림이 다시 실행되지 않음",
      );
      // 기존 서비스에서 사용하던 두 설명 소비자는 이름·조작·키보드를 유지한다.
      const icon = button("기존 아이콘 설명");
      await icon.focus();
      const oldTooltip = page
        .getByRole("tooltip")
        .filter({ hasText: "기존 아이콘 설명" });
      await oldTooltip.waitFor({ state: "visible" });
      await page.keyboard.press("Escape");
      await oldTooltip.waitFor({ state: "hidden" });
      await icon.press("Enter");
      assert(
        (await page.getByTestId("icon-actions").textContent()).includes("1"),
        "아이콘 버튼 실행 유지",
      );
      await button("비밀번호 표시").click();
      assert(
        (await page.locator("#tooltip-password").getAttribute("type")) ===
          "text",
        "비밀번호 보이기 유지",
      );
      await button("비밀번호 숨기기").click();
      assert(
        (await page.locator("#tooltip-password").getAttribute("type")) ===
          "password",
        "비밀번호 숨기기 유지",
      );
      await button("대화상자 열기").click();
      await page.locator("#modal-tooltip-trigger").focus();
      await page
        .locator("#modal-tooltip-content")
        .waitFor({ state: "visible" });
      assert(
        await page
          .locator("#modal-tooltip-content")
          .evaluate((node) => !!node.closest("dialog [data-floating-portal]")),
        "Modal 문맥은 대화상자 내부 포털",
      );
      await page.keyboard.press("Escape");
      assert(
        await page.locator("dialog").evaluate((node) => node.open),
        "설명 Escape는 대화상자를 닫지 않음",
      );
      await button("대화상자 닫기").focus();
      await page.locator("#modal-tooltip-trigger").focus();
      await page
        .locator("#modal-tooltip-content")
        .waitFor({ state: "visible" });
      await button("대화상자 닫기").click();
      await page
        .locator("#modal-tooltip-content")
        .waitFor({ state: "detached" });
      await page.waitForFunction(() =>
        document
          .querySelector('[data-testid="modal-tooltip-state"]')
          .textContent.includes("대화상자 false, 설명 false"),
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "닫힌 설명에서 문서 가로 넘침 없음",
      );
      await page.waitForFunction(() => !document.querySelector("dialog").open);
      results.push({ width, theme, status: "passed" });
    }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await control().focus();
  await isOpen(true);
  assert(
    await page
      .locator(".cf-tooltip-icon-trigger")
      .first()
      .evaluate((node) => getComputedStyle(node).marginLeft === "8px"),
    "Svelte 아이콘의 physical margin-left 유지",
  );
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await outside.focus();
  await control().focus();
  await isOpen(true);
  await page.keyboard.press("Escape");
  assert(
    await control().evaluate(
      (node) => getComputedStyle(node).outlineStyle !== "none",
    ),
    "강제 색상 트리거 포커스",
  );
  await page.screenshot({
    path: "output/playwright/tooltip-rtl-forced.png",
    fullPage: true,
  });
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  const cdp = await page.context().newCDPSession(page);
  for (const contrast of ["more", "less", "custom"]) {
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-contrast", value: contrast }],
    });
    await outside.focus();
    await control().focus();
    await page.keyboard.press("Escape");
    assert(
      await control().evaluate(
        (node) => getComputedStyle(node).outlineStyle === "dotted",
      ),
      `대비 ${contrast} 점선 포커스`,
    );
  }
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });
  await cdp.detach();
  page.off("pageerror", error);
  page.off("console", consoleError);
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    contrast: "passed",
    errors,
  };
}
