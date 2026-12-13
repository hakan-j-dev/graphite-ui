// 고정 원본 탐색의 공개 조작과 기존 실제 Shell의 탐색 회귀를 확인한다.
export default async function checkUiShellNav(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const results = [],
    errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const state = async () =>
    JSON.parse(await page.getByTestId("ui-shell-nav-state").textContent());
  const events = async () =>
    JSON.parse(await page.getByTestId("ui-shell-nav-events").textContent());
  const control = (name) => page.getByRole("button", { name, exact: true });
  const toggle = (name) => page.getByRole("checkbox", { name, exact: true });
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=ui-shell-nav",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await page.getByTestId("side-trigger").waitFor();
      const mobile = width < 1056,
        prefix = mobile ? "mobile" : "header",
        trigger = page.getByTestId(`${prefix}-trigger`),
        alpha = page.getByTestId(`${prefix}-alpha`),
        beta = page.getByTestId(`${prefix}-beta`),
        gamma = page.getByTestId(`${prefix}-gamma`),
        side = page.getByTestId("side-trigger"),
        nested = page.getByTestId("nested-trigger");
      assert(
        (await page.getByTestId("header-nav").isVisible()) === !mobile,
        "헤더 탐색의 원본 lg 전환",
      );
      assert(
        (await page.getByTestId("mobile-header-nav").isVisible()) === mobile,
        "왼쪽 헤더 탐색의 원본 lg 전환",
      );
      assert(
        (await state()).sideExpanded,
        "선택한 하위가 있으면 최초 왼쪽 묶음 펼침",
      );
      assert(
        (await state()).headerRef === "A" &&
          (await state()).sideRef === "BUTTON" &&
          (await state()).linkRef === "A",
        "공개 ref 바인딩",
      );
      assert(
        (await page.getByTestId("side-top").getAttribute("rel")) ===
          "noopener noreferrer",
        "최상위 새 창 rel 기본값",
      );
      assert(
        (await page.getByTestId("detached-child").getAttribute("rel")) === null,
        "하위 링크는 원본처럼 rel을 자동 추가하지 않음",
      );
      assert(
        (await page.getByTestId("side-no-href").getAttribute("href")) === null,
        "선택적인 href",
      );
      assert(
        (await page
          .getByTestId("side-current")
          .getAttribute("aria-current")) === "page",
        "isSelected와 aria-current",
      );
      assert(
        await trigger.evaluate(
          (node) =>
            getComputedStyle(node.parentElement, "::after")
              .borderBottomWidth === "3px",
        ),
        "Svelte 전용 현재 하위 묶음 표시선",
      );
      await trigger.click();
      assert(
        (await state())[mobile ? "mobileExpanded" : "expanded"] &&
          (await events()).some(
            (event) =>
              event.type === `${prefix}-click` && event.detail === true,
          ),
        "트리거 클릭은 네이티브 기본 이동을 막은 뒤 전달",
      );
      await trigger.click();
      await trigger.focus();
      await trigger.press("ArrowDown");
      assert(
        await alpha.evaluate((node) => node === document.activeElement),
        "아래 방향키는 첫 항목으로 진입",
      );
      await alpha.press("ArrowDown");
      assert(
        await beta.evaluate((node) => node === document.activeElement),
        "다음 항목",
      );
      await beta.press("ArrowUp");
      await alpha.press("ArrowUp");
      assert(
        await gamma.evaluate((node) => node === document.activeElement),
        "위 방향키 순환",
      );
      await gamma.press("Home");
      assert(
        await alpha.evaluate((node) => node === document.activeElement),
        "Home",
      );
      await alpha.press("End");
      assert(
        await gamma.evaluate((node) => node === document.activeElement),
        "End",
      );
      await gamma.press("Escape");
      assert(
        await trigger.evaluate((node) => node === document.activeElement),
        "Escape 뒤 트리거 포커스",
      );
      assert(
        (await events()).some(
          (event) =>
            event.type === `${prefix}-close` &&
            event.detail.trigger === "escape-key",
        ),
        "Escape close detail",
      );
      await trigger.press("Space");
      assert(
        await alpha.evaluate((node) => node === document.activeElement),
        "Space로 열고 첫 항목 포커스",
      );
      await beta.click();
      assert(
        (await state()).selected === "beta" &&
          !(await state())[mobile ? "mobileExpanded" : "expanded"],
        "항목 클릭과 선택·접기",
      );
      await trigger.press("ArrowUp");
      assert(
        await gamma.evaluate((node) => node === document.activeElement),
        "위 방향키로 열고 마지막 항목 포커스",
      );
      await gamma.press("Tab");
      assert(
        (await events()).some(
          (event) =>
            event.type === `${prefix}-close` && event.detail.trigger === "blur",
        ),
        "마지막 항목 이탈 close detail",
      );
      await trigger.press("ArrowDown");
      await alpha.press("Enter");
      assert(
        (await trigger.getAttribute("aria-expanded")) === "false",
        "하위 링크 Enter는 메뉴 닫기",
      );
      await trigger.press("Enter");
      assert(
        await alpha.evaluate((node) => node === document.activeElement),
        "Enter로 열고 첫 항목 포커스",
      );
      await page.getByTestId("outside").click();
      assert(
        (await events()).some(
          (event) =>
            event.type === `${prefix}-close` &&
            event.detail.trigger === "outside-click",
        ),
        "바깥 클릭 close detail",
      );
      await trigger.press("ArrowDown");
      await control("첫 항목 제거").focus();
      await control("첫 항목 제거").press("Enter");
      await control("항목 재정렬").click();
      await trigger.press("ArrowDown");
      assert(
        await gamma.evaluate((node) => node === document.activeElement),
        "재정렬 후 화면 첫 항목에 포커스",
      );
      assert(
        await trigger.evaluate(
          (node) => !node.closest("li").hasAttribute("data-current-submenu"),
        ),
        "제거한 항목의 현재 표시 해제",
      );
      await gamma.press("Escape");
      await control("항목 추가").click();
      await trigger.press("ArrowUp");
      assert(
        (await page.evaluate(() =>
          document.activeElement?.getAttribute("data-testid"),
        )) === `${prefix}-added-2`,
        "추가 항목을 registry 끝에 등록",
      );
      await page.keyboard.press("Escape");
      await side.click();
      assert(!(await state()).sideExpanded, "왼쪽 묶음 포인터 접기");
      assert(
        (await events()).some(
          (event) => event.type === "side-click" && event.detail === true,
        ),
        "원본 click 콜백 뒤 내부 토글",
      );
      await side.press("Space");
      assert((await state()).sideExpanded, "왼쪽 Space 펼침");
      await nested.click();
      assert((await state()).nestedExpanded, "중첩 메뉴 펼침");
      assert(
        (await page
          .getByTestId("side-current")
          .evaluate((node) => getComputedStyle(node).paddingInlineStart)) ===
          "72px",
        "아이콘이 있는 첫 메뉴의 들여쓰기",
      );
      assert(
        (await page
          .getByTestId("side-nested")
          .evaluate((node) => getComputedStyle(node).paddingInlineStart)) ===
          "128px",
        "중첩 깊이와 아이콘 깊이의 들여쓰기",
      );
      assert(
        (await page
          .getByTestId("side-second")
          .evaluate((node) => getComputedStyle(node).fontWeight)) === "400",
        "일반 하위 글자 굵기",
      );
      assert(
        (await page
          .getByTestId("side-current")
          .evaluate((node) => getComputedStyle(node).fontWeight)) === "600",
        "현재 하위 글자 굵기",
      );
      await toggle("큰 행").check();
      for (const target of [
        side,
        nested,
        page.getByTestId("side-current"),
        page.getByTestId("side-top"),
      ])
        assert(
          (await target.evaluate(
            (node) => node.getBoundingClientRect().height,
          )) === 48,
          "큰 메뉴의 후손 큰 행 원본 상속",
        );
      await toggle("아이콘 snippet").check();
      assert(
        (await page.getByTestId("custom-nav-icon").count()) >= 3,
        "아이콘 snippet 우선순위",
      );
      assert(
        await page
          .getByTestId("nav-badge")
          .first()
          .evaluate(
            (node) =>
              getComputedStyle(node).position === "static" &&
              getComputedStyle(node).marginTop === "0px",
          ),
        "탐색 배지는 원본 인라인 배치",
      );
      await toggle("문구 snippet").check();
      await trigger.press("ArrowDown");
      assert(
        await page
          .getByTestId(`${prefix}-gamma`)
          .locator("[data-custom-label]")
          .isVisible(),
        "항목 내용 snippet",
      );
      await page.keyboard.press("Escape");
      await toggle("아이콘 snippet").uncheck();
      await toggle("아이콘").uncheck();
      assert(
        (await page
          .getByTestId("side-current")
          .evaluate((node) => getComputedStyle(node).paddingInlineStart)) ===
          "32px",
        "아이콘 제거 뒤 들여쓰기",
      );
      assert(
        (await page
          .getByTestId("side-nested")
          .evaluate((node) => getComputedStyle(node).paddingInlineStart)) ===
          "48px",
        "아이콘 없는 중첩 깊이",
      );
      await toggle("레일").check();
      await toggle("접힌 레일").check();
      assert(
        !(await state()).sideExpanded && !(await state()).nestedExpanded,
        "접힌 레일의 메뉴 상태 동기화",
      );
      assert(
        await page
          .getByTestId("side-current")
          .evaluate((node) => !!node.closest("[inert]")),
        "접힌 메뉴의 inert",
      );
      await toggle("접힌 레일").uncheck();
      assert(
        !(await state()).sideExpanded,
        "레일을 펴도 메뉴를 임의로 복원하지 않음",
      );
      await toggle("탐색 표시").uncheck();
      assert(
        !(await state()).headerRef && !(await state()).sideRef,
        "제거 시 ref 정리",
      );
      await toggle("탐색 표시").check();
      assert(
        (await state()).sideExpanded,
        "다시 만들면 현재 하위의 최초 펼침 복원",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        (await page
          .getByTestId("side-top")
          .evaluate((node) => getComputedStyle(node).direction)) === "rtl",
        "RTL",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/ui-shell-nav-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  for (const width of [1055, 1056]) {
    await page.setViewportSize({ width, height: 1000 });
    assert(
      (await page.getByTestId("header-nav").isVisible()) === width >= 1056,
      "원본 lg 경계 " + width,
    );
  }
  assert(errors.length === 0, "브라우저 오류·경고: " + errors.join(" | "));
  return { results, errors };
}
