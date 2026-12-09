// 공개 선택 계약과 패널 수명, 서비스 필터 조합을 실제 Chromium에서 확인한다.
export default async function checkContentSwitcher(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const root = page.getByTestId("switcher-main");
  const main = root.getByRole("tablist");
  const tab = (id) => root.locator(`#switch-${id}`);
  const panel = (id) => root.locator(`#switch-${id}-panel`);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("switcher-state").textContent());
  const selected = async (id) =>
    (await tab(id).getAttribute("aria-selected")) === "true";
  const assertCenteredLabels = async () => {
    const offsets = await main.getByRole("tab").evaluateAll((tabs) =>
      tabs.map((tab) => {
        const label = tab.querySelector(":scope > span");
        const tabRect = tab.getBoundingClientRect();
        const labelRect = label.getBoundingClientRect();
        return Math.abs(
          (tabRect.left + tabRect.right - labelRect.left - labelRect.right) / 2,
        );
      }),
    );
    assert(
      offsets.length > 0 && offsets.every((offset) => offset < 1),
      `텍스트 선택지 가운데 정렬 ${JSON.stringify(offsets)}`,
    );
  };
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=content-switcher",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await main.waitFor();
      await assertCenteredLabels();
      assert(await selected("all"), "초기 선택");
      assert((await state()).events.length === 0, "초기 change 미발행");
      assert(
        (await main.getAttribute("data-native")) === "switcher" &&
          (await state()).ref === "switcher",
        "루트 네이티브 속성과 ref",
      );
      assert(
        (await tab("all").getAttribute("data-native")) === "switch" &&
          (await tab("all").getAttribute("class")).includes("custom-switch"),
        "버튼 속성·클래스",
      );
      assert(
        (await tab("all").getAttribute("aria-controls")) ===
          "switch-all-panel" &&
          (await panel("all").getAttribute("aria-labelledby")) === "switch-all",
        "패널 양방향 연결",
      );
      assert(
        (await panel("unread").locator("input").count()) === 0 &&
          (await panel("read").locator("input").count()) === 0,
        "lazy와 unmount 초기 생성 지연",
      );
      await tab("unread").click();
      assert(
        (await selected("unread")) && (await panel("unread").isVisible()),
        "클릭 선택과 패널 표시",
      );
      assert(
        (await state()).events.join(",") === "1" &&
          (await state()).clicked === 1,
        "change 상세와 click 전달",
      );
      await panel("unread").locator("input").fill("기억한 내용");
      await tab("read").click();
      assert(
        (await selected("read")) && (await panel("read").isVisible()),
        "세 번째 패널",
      );
      assert(
        (await panel("unread").locator("input").inputValue()) === "기억한 내용",
        "lazy 최초 표시 뒤 유지",
      );
      await panel("read").locator("input").fill("제거할 내용");
      await tab("all").click();
      assert(
        (await panel("read").locator("input").count()) === 0,
        "unmountOnHide 내용 제거",
      );
      await tab("read").click();
      assert(
        (await panel("read").locator("input").inputValue()) === "switch-read",
        "unmountOnHide 다시 생성",
      );
      await page.getByLabel("중간 항목 비활성", { exact: true }).check();
      await assertCenteredLabels();
      await tab("all").click();
      await page.keyboard.press("ArrowRight");
      assert(
        (await selected("read")) &&
          (await tab("read").evaluate(
            (node) => node === document.activeElement,
          )),
        "비활성 건너뛰기",
      );
      await page.keyboard.press("ArrowRight");
      assert(await selected("all"), "오른쪽 끝 순환");
      await page.keyboard.press("ArrowLeft");
      assert(await selected("read"), "왼쪽 끝 순환");
      await page.keyboard.press("Home");
      assert(await selected("all"), "Home 첫 활성");
      await page.keyboard.press("End");
      assert(await selected("read"), "End 마지막 활성");
      await page
        .getByLabel("선택 방식", { exact: true })
        .selectOption("manual");
      await tab("all").click();
      await page.keyboard.press("ArrowRight");
      assert(
        (await selected("all")) &&
          (await tab("read").evaluate(
            (node) => node === document.activeElement,
          )),
        "수동 화살표는 포커스만 이동",
      );
      await page.keyboard.press("Enter");
      assert(await selected("read"), "수동 Enter 선택");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("Space");
      assert(await selected("all"), "수동 Space 선택");
      await page.getByLabel("중간 항목 비활성", { exact: true }).uncheck();
      await button("ID로 선택").click();
      assert(
        (await selected("unread")) &&
          (await state()).selectedId === "switch-unread",
        "selectedId 바인딩",
      );
      await page.getByLabel("항목 추가", { exact: true }).check();
      await page.getByLabel("순서 반전", { exact: true }).check();
      assert(
        (await selected("unread")) && (await state()).selectedIndex === 2,
        "ID 선택의 추가·재정렬 보존",
      );
      assert(
        (await tab("unread").getAttribute("aria-controls")) ===
          "switch-unread-panel",
        "패널 재정렬 연결",
      );
      await button("없는 ID 선택").click();
      assert(
        (await selected("unread")) &&
          (await state()).selectedId === "switch-unread",
        "없는 ID의 현재 위치 복구",
      );
      await button("첫 항목 선택").click();
      await page.getByLabel("순서 반전", { exact: true }).uncheck();
      assert(
        (await selected("added")) && (await state()).selectedIndex === 3,
        "인덱스 모드 재정렬의 논리 선택 보존",
      );
      await page.getByLabel("항목 추가", { exact: true }).uncheck();
      assert(
        (await selected("read")) && (await state()).selectedIndex === 2,
        "선택 항목 제거 시 가까운 항목",
      );
      await button("범위 밖 선택").click();
      assert(
        (await selected("read")) && (await state()).selectedIndex === 2,
        "범위 밖 인덱스 보정",
      );
      await button("ID로 선택").click();
      await page.getByLabel("중간 항목 비활성", { exact: true }).check();
      assert(
        (await selected("unread")) &&
          (await tab("all").getAttribute("tabindex")) === "0",
        "비활성 선택 외형과 활성 키보드 진입점",
      );
      await page
        .getByLabel("선택 방식", { exact: true })
        .selectOption("automatic");
      await tab("all").focus();
      await page.keyboard.press("ArrowRight");
      assert(await selected("read"), "비활성 선택에서 진입점 기준 이동");
      await page.getByLabel("중간 항목 비활성", { exact: true }).uncheck();
      await button("첫 항목 선택").click();
      for (const [size, height] of [
        ["undefined", 40],
        ["sm", 32],
        ["xl", 48],
      ]) {
        await page
          .getByLabel("전환기 크기", { exact: true })
          .selectOption(size === "undefined" ? { label: "기본" } : size);
        const rects = await main.evaluate((node) =>
          Array.from(node.querySelectorAll("button"), (tab) => ({
            width: tab.getBoundingClientRect().width,
            height: tab.getBoundingClientRect().height,
          })),
        );
        assert(
          rects.every((rect) => rect.height === height) &&
            Math.max(...rects.map((rect) => rect.width)) -
              Math.min(...rects.map((rect) => rect.width)) <
              1,
          "모든 크기와 같은 너비",
        );
        await assertCenteredLabels();
        const icons = page.getByTestId("switcher-icons").getByRole("tablist");
        const squares = await icons.getByRole("tab").evaluateAll((nodes) =>
          nodes.map((node) => ({
            width: node.getBoundingClientRect().width,
            height: node.getBoundingClientRect().height,
          })),
        );
        assert(
          squares.every(
            (rect) => rect.width === height && rect.height === height,
          ),
          `아이콘 정사각형 ${JSON.stringify(squares)}`,
        );
      }
      const svgDimensions = await page
        .getByTestId("switcher-icons")
        .locator("svg")
        .evaluateAll((nodes) =>
          nodes.map((node) => ({
            width: node.getBoundingClientRect().width,
            height: node.getBoundingClientRect().height,
          })),
        );
      assert(
        svgDimensions.every((rect) => rect.width === 20 && rect.height === 20),
        "큰 크기의 아이콘 규격과 축소 방지",
      );
      await page.getByLabel("낮은 대비", { exact: true }).check();
      await assertCenteredLabels();
      const low = await tab("all").evaluate((node) => ({
        weight: getComputedStyle(node).fontWeight,
        text: getComputedStyle(node).color,
        primary: getComputedStyle(node)
          .getPropertyValue("--cds-text-primary")
          .trim(),
        background: getComputedStyle(node, "::after").backgroundColor,
        token: getComputedStyle(node)
          .getPropertyValue("--cds-content-switcher-selected")
          .trim(),
      }));
      assert(
        low.weight === "600",
        `낮은 대비 선택 글자 ${JSON.stringify(low)}`,
      );
      const colors = await tab("all").evaluate((node) => {
        const probe = document.createElement("span");
        node.append(probe);
        probe.style.color = "var(--cds-text-primary)";
        probe.style.backgroundColor = "var(--cds-content-switcher-selected)";
        const result = {
          text: getComputedStyle(probe).color,
          background: getComputedStyle(probe).backgroundColor,
        };
        probe.remove();
        return result;
      });
      assert(
        low.text === colors.text && low.background === colors.background,
        `낮은 대비 색상 ${JSON.stringify({ low, colors })}`,
      );
      await tab("unread").focus();
      const focusBackground = await tab("unread").evaluate((node) => ({
        surface: getComputedStyle(node, "::after").backgroundColor,
        root: getComputedStyle(node.parentElement).backgroundColor,
        shadow: getComputedStyle(node, "::after").boxShadow,
      }));
      assert(
        focusBackground.surface === focusBackground.root &&
          focusBackground.shadow.includes("2px"),
        "낮은 대비 미선택 포커스의 배경·테두리",
      );
      await button("하위 항목 선택").click();
      assert(
        (await page
          .getByTestId("switcher-selected")
          .getByRole("tab", { name: "둘째 항목" })
          .getAttribute("aria-selected")) === "true",
        "하위 selected 바인딩 선택",
      );
      await button("선택 해제 시도").click();
      assert(
        (await page.getByTestId("switcher-selected-state").textContent()) ===
          "true",
        "마지막 선택 해제 방지",
      );
      await button("스위치 ref 포커스").click();
      const icon = page
        .getByTestId("switcher-icons")
        .getByRole("tab", { name: "목록", exact: true });
      assert(
        await icon.evaluate((node) => document.activeElement === node),
        "Switch ref",
      );
      await page
        .locator('[data-tooltip-type="icon"]')
        .filter({ hasText: "목록" })
        .waitFor();
      const portal = page
        .locator('[data-tooltip-type="icon"]')
        .filter({ hasText: "목록" });
      assert(
        !(await portal.evaluate((node) =>
          node.closest('[data-testid="switcher-icons"]'),
        )),
        "툴팁 포털로 잘림 회피",
      );
      await button("패널 ref 포커스").click();
      assert(
        await page
          .getByTestId("switcher-icons")
          .getByRole("tabpanel", { name: "목록", exact: true })
          .evaluate((node) => document.activeElement === node),
        "SwitchPanel ref",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      results.push({ width, theme });
    }
  assert(errors.length === 0, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return results;
}
