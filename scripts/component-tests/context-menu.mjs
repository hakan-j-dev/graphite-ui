// 대상 연결·좌표·선택 문맥·중첩·취소와 포커스 복귀를 확인한다.
export default async function checkContextMenu(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const capture = (error) => errors.push(error.message);
  page.on("pageerror", capture);
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=context-menu",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const target = page.getByTestId("context-target-a"),
        menu = page.getByTestId("context-menu");
      await target.focus();
      await target.click({ button: "right" });
      await menu.waitFor({ state: "visible" });
      assert(
        (await menu.getAttribute("aria-label")) === "문맥 작업",
        "문맥 메뉴 이름",
      );
      assert(
        (await menu.evaluate((node) => getComputedStyle(node).outlineWidth)) ===
          "1px",
        "루트 메뉴의 원본 포커스 테두리",
      );
      await page.keyboard.press("ArrowUp");
      const danger = menu.getByRole("menuitem", { name: "삭제", exact: true });
      assert(
        await danger.evaluate((node) => document.activeElement === node),
        "첫 ArrowUp은 마지막 항목",
      );
      await page.keyboard.press("PageUp");
      assert(
        await danger.evaluate((node) => document.activeElement === node),
        "PageUp은 원본처럼 위치 유지",
      );
      await menu.focus();
      await page.keyboard.press("ArrowDown");
      assert(
        await page
          .getByTestId("context-alpha")
          .evaluate((node) => document.activeElement === node),
        "첫 항목 이동",
      );
      await page.keyboard.press("ArrowDown");
      assert(
        await page
          .getByTestId("context-beta")
          .evaluate((node) => document.activeElement === node),
        "비활성 건너뛰기",
      );
      await page.keyboard.press("Home");
      await page.keyboard.press("b");
      assert(
        await page
          .getByTestId("context-beta")
          .evaluate((node) => document.activeElement === node),
        "문자 탐색",
      );
      await page.keyboard.press("Escape");
      assert(
        await target.evaluate((node) => document.activeElement === node),
        "Escape 원래 대상 포커스 복귀",
      );
      await target.click({ button: "right" });
      await page.getByTestId("context-check-b").click();
      assert(
        (await page.getByTestId("context-checks").textContent()).includes(
          "check-b",
        ),
        "다중 선택 바인딩",
      );
      assert(await menu.isVisible(), "취소해도 선택 변경 유지");
      await page.getByTestId("context-radio-b").click();
      assert(
        (await page.getByTestId("context-radio").textContent()) === "radio-b",
        "라디오 선택",
      );
      const sub = page.getByTestId("context-submenu");
      await sub.focus();
      await page.keyboard.press("ArrowRight");
      await page.getByTestId("context-sub-first").waitFor({ state: "visible" });
      assert(
        await page
          .getByTestId("context-sub-disabled")
          .evaluate((node) => document.activeElement === node),
        "원본 하위 첫 비활성 항목 포커스",
      );
      await page.keyboard.press("ArrowDown");
      assert(
        await page
          .getByTestId("context-sub-first")
          .evaluate((node) => document.activeElement === node),
        "하위 첫 포커스",
      );
      await page.keyboard.press("End");
      await page.keyboard.press("ArrowDown");
      assert(
        await page
          .getByTestId("context-sub-disabled")
          .evaluate((node) => document.activeElement === node),
        "하위 메뉴의 원본 순환",
      );
      await page.keyboard.press("ArrowLeft");
      assert(
        await sub.evaluate((node) => document.activeElement === node),
        "왼쪽 키로 하위 닫기",
      );
      await page.keyboard.press("Escape");
      await page.getByTestId("context-target-b").click({ button: "right" });
      await menu.waitFor({ state: "visible" });
      await page.getByTestId("context-alpha").click();
      assert(!(await menu.isVisible()), "일반 항목 선택 닫기");
      await page
        .getByRole("button", { name: "좌표로 열기", exact: true })
        .click();
      await menu.waitFor({ state: "visible" });
      assert(
        (await menu.evaluate((node) => getComputedStyle(node).left)) === "80px",
        "외부 좌표 바인딩",
      );
      await page.keyboard.press("Tab");
      assert(!(await menu.isVisible()), "Tab 닫기");
      results.push({ width, theme, result: "passed" });
    }
  await page
    .getByRole("button", { name: "윈도 대상 전환", exact: true })
    .click();
  await page.mouse.click(1270, 990, { button: "right" });
  const menu = page.getByTestId("context-menu");
  await menu.waitFor({ state: "visible" });
  assert(
    await menu.evaluate((node) => {
      const bounds = node.getBoundingClientRect();
      return (
        bounds.left >= 0 &&
        bounds.right <= innerWidth &&
        bounds.top >= 0 &&
        bounds.bottom <= innerHeight
      );
    }),
    "화면 끝 문맥 메뉴의 실제 치수에 따른 위치 전환",
  );
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "윈도 대상 전환", exact: true })
    .click();
  await page
    .getByRole("button", { name: "단일 대상 전환", exact: true })
    .click();
  await page
    .getByTestId("context-target-b")
    .dispatchEvent("contextmenu", { clientX: 100, clientY: 240, button: 2 });
  assert(!(await menu.isVisible()), "대상 변경 후 이전 대상 리스너 해제");
  await page.getByTestId("context-target-a").click({ button: "right" });
  await menu.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.getByTestId("context-target-a").click({ button: "right" });
  await menu.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "외부 선택 설정", exact: true })
    .click();
  assert(
    (await page.getByTestId("context-checks").textContent()).includes(
      "external-check",
    ),
    "마운트 후 selected의 그룹 반영",
  );
  assert(
    (await page.getByTestId("context-radio").textContent()) ===
      "external-radio",
    "마운트 후 selected의 라디오 반영",
  );
  await page.getByTestId("context-target-icon").click({ button: "right" });
  await menu.waitFor({ state: "visible" });
  assert(
    ["svg", "path"].includes(
      (await page.getByTestId("context-detail").textContent()).toLowerCase(),
    ),
    "SVG 이벤트 대상 유지",
  );
  await page.getByTestId("context-alpha").focus();
  await page.keyboard.press("Enter");
  assert(
    (await page.getByTestId("context-keys").textContent()).includes("Enter"),
    "항목 키 이벤트를 메뉴 콜백으로 전달",
  );
  await page.getByTestId("context-target-a").click({ button: "right" });
  page.off("pageerror", capture);
  assert(errors.length === 0, errors.join("\n"));
  await page.screenshot({
    path: "output/playwright/context-menu-g100.png",
    fullPage: true,
  });
  return { results, errors };
}
