// 메뉴의 선택·중첩·포커스와 더보기·메뉴 버튼의 전체 계약을 실제 Chromium에서 확인한다.
export default async function checkMenu(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const root = () =>
    page.getByRole("menu", { name: "전체 기능 메뉴", exact: true });
  const item = (name, role = "menuitem") =>
    root().getByRole(role, {
      name: name === "Alpha" ? "Alpha ⌘S" : name,
      exact: true,
    });
  const state = async () =>
    JSON.parse(await page.getByTestId("menu-state").textContent());
  const overflowState = async () =>
    JSON.parse(await page.getByTestId("overflow-state").textContent());
  const menuTrigger = () => button("전체 메뉴 열기");
  const overflowTrigger = () => button("더보기 기능");
  const overflow = () =>
    page.getByRole("menu", { name: "더보기 기능", exact: true });
  const focus = async (locator) =>
    locator.evaluate((node) => document.activeElement === node);
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1200 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=menu",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await menuTrigger().waitFor();
      await menuTrigger().click();
      await root().waitFor();
      assert(await focus(item("Alpha")), "열릴 때 첫 활성 항목 포커스");
      let snapshot = await state();
      assert(
        snapshot.menuRef === "menu-main" &&
          snapshot.itemRef === "Alpha" &&
          snapshot.events[0] === "open",
        "ref와 open 이벤트",
      );
      assert(
        (await root().getAttribute("class")).includes("custom-menu"),
        "네이티브 클래스",
      );
      const widthRange = await root().evaluate(
        (node) => node.getBoundingClientRect().width,
      );
      assert(widthRange >= 160 && widthRange <= 288, "원본 메뉴 너비");
      await page.keyboard.press("ArrowDown");
      assert(
        await focus(item("Beta", "menuitemcheckbox")),
        "화살표 비활성 건너뛰기",
      );
      await page.keyboard.press("End");
      assert(
        await focus(
          item(
            "매우 긴 메뉴 이름이 여러 번 반복되는 전체 이름을 노출하는 항목",
          ),
        ),
        "End",
      );
      await page.keyboard.press("Home");
      assert(await focus(item("Alpha")), "Home");
      await page.keyboard.press("b");
      assert(await focus(item("Beta", "menuitemcheckbox")), "문자 검색");
      await page.keyboard.press("Escape");
      assert(
        (await focus(menuTrigger())) && !(await state()).open,
        "Escape 닫기와 포커스",
      );
      await page.getByLabel("선택 후 유지", { exact: true }).check();
      await menuTrigger().click();
      await item("Beta", "menuitemcheckbox").click();
      snapshot = await state();
      assert(snapshot.checkbox && snapshot.open, "선택 후 닫기 취소");
      await item("Beta", "menuitemcheckbox").click();
      assert(
        !(await state()).checkbox &&
          (await item("Beta", "menuitemcheckbox").getAttribute(
            "aria-checked",
          )) === "false",
        "선택 해제 뒤 checkbox 역할 유지",
      );
      await item("그룹 A", "menuitemcheckbox").click();
      assert(
        (await state()).selectedIds.join(",") === "menu-option-b,menu-option-a",
        "다중 그룹 바인딩",
      );
      await item("그룹 B", "menuitemcheckbox").click();
      assert(
        (await state()).selectedIds.join(",") === "menu-option-a",
        "다중 그룹 해제",
      );
      await item("라디오 B", "menuitemradio").click();
      assert(
        (await state()).selectedId === "menu-radio-b" &&
          (await item("라디오 A", "menuitemradio").getAttribute(
            "aria-checked",
          )) === "false",
        "라디오 그룹 바인딩",
      );
      await page.keyboard.press("Escape");
      await menuTrigger().click();
      assert(
        (await item("그룹 A", "menuitemcheckbox").getAttribute(
          "aria-checked",
        )) === "true" &&
          (await item("라디오 B", "menuitemradio").getAttribute(
            "aria-checked",
          )) === "true",
        "메뉴 재생성 후 선택 유지",
      );
      await item("하위 메뉴").focus();
      await page.keyboard.press("ArrowRight");
      const sub = page.getByRole("menu", { name: "하위 메뉴", exact: true });
      await sub.waitFor();
      assert(
        await focus(
          sub.getByRole("menuitem", { name: "Sub Alpha", exact: true }),
        ),
        "하위 메뉴 첫 포커스",
      );
      await page.keyboard.press("ArrowDown");
      assert(
        await focus(
          sub.getByRole("menuitem", { name: "Sub Beta", exact: true }),
        ),
        "하위 메뉴 비활성 건너뛰기",
      );
      await page.keyboard.press("ArrowLeft");
      assert(
        (await focus(item("하위 메뉴"))) && !(await sub.count()),
        "하위 메뉴 닫기와 부모 복귀",
      );
      await page.keyboard.press("Enter");
      await sub.waitFor();
      await sub
        .getByRole("menuitem", { name: "Sub Beta", exact: true })
        .click();
      assert(
        !(await state()).open && (await state()).events.includes("sub-beta"),
        "하위 실행 후 전체 메뉴 닫기",
      );
      await page.getByLabel("최대 높이", { exact: true }).check();
      await menuTrigger().click();
      const scrollBefore = await page.evaluate(() => scrollY);
      await page.keyboard.press("End");
      assert(
        await root().evaluate(
          (node) => node.clientHeight === 160 && node.scrollTop > 0,
        ),
        "메뉴 내부 스크롤",
      );
      assert(
        (await page.evaluate(() => scrollY)) === scrollBefore,
        "문서 위치 유지",
      );
      await page.keyboard.press("Tab");
      await root().waitFor({ state: "detached" });
      assert(
        !(await focus(menuTrigger())) && !(await state()).open,
        "Tab으로 메뉴를 닫고 순차 포커스 이동",
      );
      await menuTrigger().click();
      await root().waitFor();
      await page.keyboard.press("Shift+Tab");
      await root().waitFor({ state: "detached" });
      assert(
        !(await focus(menuTrigger())) && !(await state()).open,
        "Shift+Tab으로 메뉴를 닫고 역순 포커스 이동",
      );
      await overflowTrigger().click();
      await overflow().waitFor();
      assert(
        await focus(
          overflow().getByRole("menuitem", {
            name: "Alpha overflow",
            exact: true,
          }),
        ),
        "더보기 첫 포커스",
      );
      const external = overflow().getByRole("menuitem", {
        name: "External link",
        exact: true,
      });
      assert(
        (await external.getAttribute("target")) === "_blank" &&
          (await external.getAttribute("rel")) === "noopener noreferrer",
        "외부 링크 rel",
      );
      await page.keyboard.press("ArrowDown");
      assert(
        await focus(
          overflow().getByRole("menuitem", {
            name: "Beta overflow",
            exact: true,
          }),
        ),
        "더보기 비활성 건너뛰기",
      );
      await page.keyboard.press("Escape");
      assert(
        (await focus(overflowTrigger())) &&
          !(await overflowState()).overflowOpen,
        "더보기 Escape",
      );
      await page.getByLabel("마지막 항목 첫 포커스", { exact: true }).check();
      await overflowTrigger().click();
      await overflow().waitFor();
      assert(
        await focus(
          overflow().getByRole("menuitem", {
            name: "Beta overflow",
            exact: true,
          }),
        ),
        "primaryFocus",
      );
      await overflow()
        .getByRole("menuitem", { name: "Beta overflow", exact: true })
        .click();
      assert((await overflowState()).overflowOpen, "더보기 항목 click 취소");
      await page.keyboard.press("Escape");
      await page.getByLabel("더보기 닫기 취소", { exact: true }).check();
      await overflowTrigger().click();
      await overflow().waitFor();
      await page.keyboard.press("Escape");
      assert((await overflowState()).overflowOpen, "더보기 close 이벤트 취소");
      await page.getByLabel("더보기 닫기 취소", { exact: true }).uncheck();
      await overflowTrigger().click();
      await page.getByLabel("더보기 포털", { exact: true }).check();
      await page.getByLabel("더보기 뒤집기", { exact: true }).check();
      await overflowTrigger().click();
      await overflow().waitFor();
      assert(
        !(await overflow().evaluate((node) =>
          node.closest('[data-testid="overflow-container"]'),
        )),
        "더보기 포털",
      );
      await page.keyboard.press("Escape");
      const buttons = page.getByTestId("menu-buttons");
      for (const [size, height] of [
        ["xs", 24],
        ["sm", 32],
        ["md", 40],
        ["lg", 48],
      ]) {
        await page.getByLabel("메뉴 크기", { exact: true }).selectOption(size);
        await buttons
          .getByRole("button", { name: "작업 메뉴", exact: true })
          .click();
        const action = page
          .getByRole("menu", { name: "작업 메뉴", exact: true })
          .getByRole("menuitem", { name: "실행", exact: true });
        await action.waitFor();
        assert(
          (await action.evaluate(
            (node) => node.getBoundingClientRect().height,
          )) === height,
          "메뉴 버튼 크기별 항목 높이",
        );
        await page.keyboard.press("Escape");
        await buttons
          .getByRole("button", { name: "아이콘 메뉴", exact: true })
          .click();
        await page
          .getByRole("menu", { name: "아이콘 메뉴", exact: true })
          .waitFor();
        await page.keyboard.press("Escape");
      }
      await page.getByLabel("콤보 처리 중", { exact: true }).check();
      await buttons
        .getByRole("button", { name: "Additional actions", exact: true })
        .click();
      const comboMenu = page.getByRole("menu", { name: "저장", exact: true });
      await comboMenu.waitFor();
      assert(
        (await state()).events.includes("combo-trigger"),
        "주 동작 처리 중에도 콤보 트리거 실행",
      );
      await page.keyboard.press("Escape");
      await page.getByLabel("콤보 처리 중", { exact: true }).uncheck();
      await buttons.getByRole("button", { name: "저장", exact: true }).click();
      assert((await state()).events.includes("combo"), "콤보 주 동작");
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await menuTrigger().click();
      await item("하위 메뉴").focus();
      await page.keyboard.press("ArrowRight");
      await sub.waitFor();
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("Escape");
      await page.waitForFunction(
        () => document.documentElement.scrollWidth <= innerWidth,
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `RTL 문서 넘침 없음 ${width} ${theme}`,
      );
      results.push({ width, theme });
    }
  assert(!errors.length, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return results;
}
