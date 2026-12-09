// 자동 패널 조합의 원본 바인딩·이벤트·슬롯·수명을 여섯 조건에서 확인한다.
export default async function checkHeaderAction(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const state = async () =>
    JSON.parse(await page.getByTestId("header-action-state").textContent());
  const checkbox = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=header-action",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const action = page.getByTestId("source-action"),
        region = page.getByRole("region", { name: "작업 전환", exact: true });
      await action.waitFor();
      assert(
        (await region.count()) === 0 &&
          (await action.getAttribute("aria-expanded")) === "false",
        "초기 미마운트",
      );
      assert(
        (await action.getAttribute("aria-haspopup")) === "true" &&
          (await action.getAttribute("data-native")) === "preserved",
        "네이티브 버튼 속성",
      );
      assert(
        await action.evaluate(
          (node) =>
            getComputedStyle(node)
              .getPropertyValue("--header-caller-value")
              .trim() === "preserved",
        ),
        "사용자 style",
      );
      await action.press("Enter");
      await region.waitFor();
      await page.evaluate(
        () => new Promise((resolve) => setTimeout(resolve, 0)),
      );
      let current = await state();
      assert(
        current.open &&
          current.events[0].type === "click" &&
          current.events[0].open === false &&
          current.events[1].type === "open" &&
          current.events[1].trigger === "toggle" &&
          current.events[1].open,
        "click 전후 open 이벤트 순서",
      );
      assert(
        (await region.getAttribute("aria-labelledby")) ===
          "preview-source-action",
        "영역 이름 연결",
      );
      const panel = await region.boundingBox();
      assert(
        panel.width === 256 &&
          panel.x + panel.width === width &&
          panel.y === 48 &&
          panel.height === 952,
        "원본 고정 패널 배치",
      );
      await page.getByRole("link", { name: "패널 링크", exact: true }).click();
      assert(
        (await state()).open && (await state()).panelClicks === 1,
        "패널 내부 클릭 유지",
      );
      await page.keyboard.press("Escape");
      await region.waitFor({ state: "detached" });
      current = await state();
      assert(
        !current.open &&
          current.events.at(-1)?.trigger === "escape-key" &&
          (await action.evaluate((node) => node === document.activeElement)),
        "Escape와 포커스 복귀",
      );
      await action.press("Space");
      await region.waitFor();
      await page.evaluate(
        () => new Promise((resolve) => setTimeout(resolve, 0)),
      );
      await page.getByTestId("source-action-outside").click();
      await region.waitFor({ state: "detached" });
      assert(
        (await state()).events.at(-1)?.trigger === "outside-click",
        "바깥 클릭 닫기",
      );
      await checkbox("바깥 닫기 차단").check();
      await action.click();
      await region.waitFor();
      await page.evaluate(
        () => new Promise((resolve) => setTimeout(resolve, 0)),
      );
      await page.getByTestId("source-action-outside").click();
      assert((await state()).open, "바깥 클릭 차단");
      await action.click();
      await region.waitFor({ state: "detached" });
      assert(
        (await state()).events.at(-1)?.trigger === "toggle",
        "트리거 재선택",
      );
      await checkbox("바깥 닫기 차단").uncheck();
      const count = (await state()).events.length;
      await button("외부에서 열기").click();
      await region.waitFor();
      await page.evaluate(
        () => new Promise((resolve) => setTimeout(resolve, 0)),
      );
      assert(
        (await state()).events.length === count,
        "외부 바인딩은 이벤트 합성 없음",
      );
      await page.keyboard.press("Escape");
      await region.waitFor({ state: "detached" });
      await checkbox("아이콘과 문구 snippet").check();
      assert(
        (await page.getByTestId("action-custom-icon").count()) === 1 &&
          (await page.getByTestId("action-custom-text").count()) === 1,
        "닫힌 icon/text snippet",
      );
      await action.click();
      await page.getByTestId("action-custom-close").waitFor();
      assert(
        (await page.getByTestId("action-custom-icon").count()) === 0,
        "열린 closeIcon snippet",
      );
      await page.keyboard.press("Escape");
      await checkbox("아이콘과 문구 snippet").uncheck();
      await checkbox("텍스트 행동").check();
      assert(
        (await action.boundingBox()).width > 48 &&
          !(await action.locator(".cf-password-tooltip").count()),
        "text의 가변 너비와 설명 숨김",
      );
      await checkbox("텍스트 행동").uncheck();
      await checkbox("패널 slide").check();
      await action.press("Enter");
      await region.waitFor();
      await page.evaluate(
        () => new Promise((resolve) => setTimeout(resolve, 0)),
      );
      await region.evaluate((node) =>
        Promise.all(
          node
            .getAnimations()
            .map((animation) => animation.finished.catch(() => {})),
        ),
      );
      await page.keyboard.press("Escape");
      await region.waitFor({ state: "detached" });
      await checkbox("패널 slide").uncheck();
      await checkbox("바깥 닫기 차단").check();
      await action.press("Enter");
      await region.waitFor();
      await page.evaluate(
        () => new Promise((resolve) => setTimeout(resolve, 0)),
      );
      await checkbox("행동 표시").uncheck();
      await region.waitFor({ state: "detached" });
      assert(!(await state()).ref, "unmount ref와 패널 정리");
      await page.keyboard.press("Escape");
      assert((await state()).open, "unmount 전역 리스너 정리");
      await checkbox("행동 표시").check();
      await page
        .locator('[role="region"][aria-labelledby="preview-source-action"]')
        .waitFor();
      await page.evaluate(
        () => new Promise((resolve) => setTimeout(resolve, 0)),
      );
      await page.keyboard.press("Escape");
      await page
        .locator('[role="region"][aria-labelledby="preview-source-action"]')
        .waitFor({ state: "detached" });
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "페이지 가로 넘침",
      );
      await page.screenshot({
        path: `output/playwright/header-action-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, passed: true });
    }
  assert(errors.length === 0, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return { results, errors };
}
