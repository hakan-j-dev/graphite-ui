// 공용 탭의 선택·등록·패널·키보드·스크롤을 실제 렌더링에서 확인한다.
export default async function checkTabs(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [];
  const warnings = [];
  const results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      warnings.push(message.text());
  });
  const waitFor = async (condition) => {
    try {
      await page.waitForFunction(condition);
    } catch (error) {
      throw new Error(
        `${page.viewportSize().width}px ${condition.toString()}`,
        { cause: error },
      );
    }
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  const read = async (id) =>
    JSON.parse(await page.getByTestId(id).textContent());
  const state = () => read("tabs-state");
  const tab = (id) => page.locator(`#tab-${id}`);
  const css = (locator) =>
    locator.evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        width: node.getBoundingClientRect().width,
        height: node.getBoundingClientRect().height,
        paddingStart: style.paddingInlineStart,
        paddingEnd: style.paddingInlineEnd,
        outline: style.outlineWidth,
        outlineStyle: style.outlineStyle,
        fill: style.fill,
        background: style.backgroundColor,
        shadow: style.boxShadow,
        color: style.color,
        transition: style.transitionProperty,
        display: style.display,
        flexDirection: style.flexDirection,
      };
    });
  const active = (locator) =>
    locator.evaluate((node) => document.activeElement === node);
  const settledScroll = (locator) =>
    locator.evaluate(
      (node) =>
        new Promise((resolve) => {
          let previous = node.scrollLeft;
          let stable = 0;
          function sample() {
            const current = node.scrollLeft;
            if (current === previous) {
              if (++stable === 4) return resolve();
            } else stable = 0;
            previous = current;
            requestAnimationFrame(sample);
          }
          sample();
        }),
    );
  const load = async (width, theme = "white") => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=tabs",
    );
    await page.getByLabel("테마", { exact: true }).selectOption(theme);
    await tab("alpha").waitFor();
    await waitFor(
      () =>
        document.querySelector("#tab-alpha")?.getAttribute("aria-selected") ===
        "true",
    );
  };

  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await load(width, theme);
      const root = page.getByTestId("main-tabs");
      const list = root.getByRole("tablist");
      assert((await state()).selected === 0, "초기 인덱스");
      assert(
        (await read("tabs-changes")).length === 0,
        "초기 선택 이벤트 없음",
      );
      assert(
        (await tab("alpha").getAttribute("tabindex")) === "0" &&
          (await tab("beta").getAttribute("tabindex")) === "-1",
        "단일 탭 정지",
      );
      assert(
        (await tab("gamma").getAttribute("aria-disabled")) === "true" &&
          (await tab("gamma").getAttribute("tabindex")) === "-1",
        "비활성 접근성 상태",
      );
      assert(
        (await tab("alpha").getAttribute("aria-controls")) === "panel-alpha",
        "탭에서 패널 연결",
      );
      assert(
        (await page
          .getByTestId("panel-alpha")
          .getAttribute("aria-labelledby")) === "tab-alpha",
        "패널에서 탭 연결",
      );
      assert(
        (await root.getAttribute("title")) === "탭 네이티브 속성" &&
          (await page.getByTestId("tab-item-alpha").getAttribute("title")) ===
            "항목 alpha",
        "네이티브 속성 위치",
      );
      assert(
        (await page.getByTestId("panel-beta").locator("input").count()) === 0,
        "lazy 초기 미마운트",
      );
      assert(
        (await page.getByTestId("panel-delta").locator("input").count()) === 0,
        "unmountOnHide 초기 미마운트",
      );
      await tab("beta").click();
      assert(
        (await state()).selectedId === "tab-beta" &&
          (await state()).selected === 1,
        "클릭 선택과 두 바인딩",
      );
      assert(
        JSON.stringify(await read("tabs-changes")) === "[1]",
        "change 상세",
      );
      assert(
        (await page
          .getByTestId("tab-label-beta")
          .getAttribute("data-active")) === "true",
        "children selected snippet",
      );
      await page
        .getByLabel("패널 입력 beta", { exact: true })
        .fill("보존된 패널 값");
      await tab("beta").focus();
      await page.keyboard.press("ArrowRight");
      assert(
        (await state()).selected === 3 && (await active(tab("delta"))),
        "방향키 비활성 건너뛰기",
      );
      assert(
        (await page.getByTestId("panel-delta").locator("input").count()) === 1,
        "선택된 임시 패널 마운트",
      );
      await page.keyboard.press("Home");
      assert(
        (await state()).selected === 0 && (await active(tab("alpha"))),
        "Home 이동",
      );
      assert(
        (await page.getByTestId("panel-delta").locator("input").count()) === 0,
        "숨긴 임시 패널 해제",
      );
      assert(
        (await page.getByTestId("panel-beta").locator("input").inputValue()) ===
          "보존된 패널 값",
        "lazy 첫 선택 후 유지",
      );
      await page.keyboard.press("ArrowLeft");
      assert((await state()).selected === 3, "처음에서 끝으로 순환");
      await page.keyboard.press("End");
      assert((await state()).selected === 3, "End 이동");
      await page.keyboard.press("Home");
      await button("활성 방식 전환").click();
      await button("탭 ref 포커스").click();
      assert(await active(tab("alpha")), "anchor ref 바인딩");
      await page.keyboard.press("ArrowRight");
      assert(
        (await state()).selected === 0 && (await active(tab("beta"))),
        "manual 방향키는 포커스만 이동",
      );
      await page.keyboard.press("Space");
      assert((await state()).selected === 1, "manual Space 활성화");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("Enter");
      assert((await state()).selected === 3, "manual Enter 활성화");
      await button("활성 방식 전환").click();
      await button("ID 선택 복원").click();
      await button("순서 뒤집기").click();
      assert(
        (await state()).selectedId === "tab-alpha" &&
          (await state()).selected === 3,
        "DOM 재정렬 후 ID 선택 보존",
      );
      assert(
        (await list.getByRole("tab").first().getAttribute("id")) ===
          "tab-delta",
        "DOM 순서 변경",
      );
      assert(
        (await tab("alpha").getAttribute("aria-controls")) === "panel-alpha",
        "재정렬 후 패널 짝",
      );
      await tab("alpha").focus();
      await page.keyboard.press("ArrowLeft");
      assert(
        (await state()).selectedId === "tab-beta" &&
          (await state()).selected === 2,
        "재정렬 뒤 키보드 인덱스",
      );
      await button("앞에 추가 제거").click();
      assert(
        (await state()).selectedId === "tab-beta" &&
          (await state()).selected === 3,
        "앞에 추가 후 ID 보존",
      );
      await button("앞에 추가 제거").click();
      assert((await state()).selected === 2, "앞 항목 삭제 후 ID 보존");
      await button("인덱스 선택").click();
      assert(
        (await state()).selected === 3 &&
          (await tab("alpha").getAttribute("aria-selected")) === "true",
        "index 모드 전환",
      );
      await button("ID 선택 복원").click();
      await button("닫기 전환").click();
      await tab("alpha").focus();
      await page.keyboard.press("Delete");
      assert(
        (await tab("alpha").count()) === 0 &&
          (await state()).selectedId === "tab-beta",
        "Delete dismiss와 ID 대체 선택",
      );
      assert(await active(tab("beta")), "닫힌 탭의 인접 항목으로 포커스 복원");
      const dismiss = await read("tabs-dismissed");
      assert(
        dismiss[0].id === "tab-alpha" &&
          dismiss[0].index === 3 &&
          dismiss[0].label === "기본 개요",
        "dismiss의 최신 데이터",
      );
      await button("탭 복원").click();
      assert(
        (await state()).selectedId === "tab-alpha",
        "탭 등록과 선택 동시 복원",
      );
      await root
        .getByRole("button", { name: "Dismiss 추가 정보", exact: true })
        .click();
      assert(
        (await tab("beta").count()) === 0 &&
          (await state()).selectedId === "tab-alpha",
        "닫기 버튼 선택 전파 차단",
      );
      await button("탭 복원").click();
      assert(
        (await state()).selectedId === "tab-alpha",
        "탭 등록과 선택 동시 복원",
      );
      await button("닫기 전환").click();
      await button("비활성 전환").click();
      await tab("gamma").click();
      assert((await state()).selectedId === "tab-gamma", "disabled 동적 해제");
      await button("비활성 전환").click();
      await button("외부 beta 선택").click();
      assert((await state()).selected === 1, "외부 ID 선택");
      await button("종류 전환").click();
      assert(
        (await root.getAttribute("data-contained")) === "true" &&
          (await css(tab("beta"))).height === 48,
        "contained 기본 크기",
      );
      const selectedShadow = (await css(tab("beta").locator(".."))).shadow;
      assert(
        selectedShadow.includes("0px 2px 0px 0px inset"),
        "두 번째 contained 탭에도 위쪽 선택선 표시",
      );
      assert(
        (await css(tab("gamma").locator(".."))).shadow === "none" &&
          (await css(tab("delta").locator(".."))).shadow.includes(
            "-1px 0px 0px 0px",
          ),
        "구분선은 선택되지 않은 탭 사이에만 표시",
      );
      for (const id of ["alpha", "delta"]) {
        await tab(id).click();
        assert(
          (await css(tab(id).locator(".."))).shadow === selectedShadow,
          "첫 번째와 마지막 contained 탭의 선택선 일치",
        );
      }
      await tab("beta").click();
      await button("보조 문구 전환").click();
      assert(
        (await page.getByTestId("secondary-snippet").count()) === 1 &&
          (await root.getAttribute("data-tall")) === "true",
        "보조 레이블과 snippet tall",
      );
      await button("탭 아이콘 전환").click();
      assert(
        (await tab("beta").locator("svg").count()) === 1,
        "아이콘 동적 추가",
      );
      await button("패널 Flush 전환").click();
      assert(
        (await css(page.getByTestId("panel-beta"))).paddingStart === "0px",
        "flush 패널",
      );
      await button("전체 너비 전환").click();
      const widths = await list
        .getByRole("tab")
        .evaluateAll((nodes) =>
          nodes.map((node) => node.getBoundingClientRect().width),
        );
      assert(
        Math.max(...widths) - Math.min(...widths) < 2,
        "fullWidth 같은 열 너비",
      );
      await button("전체 너비 전환").click();
      await button("자동 너비 전환").click();
      assert(
        (await css(tab("delta"))).width > (await css(tab("beta"))).width,
        "autoWidth 내용 너비",
      );
      await button("보조 문구 전환").click();
      for (const [expectedSize, height] of [
        ["sm", 32],
        ["md", 40],
        ["lg", 48],
        ["xl", 64],
      ]) {
        await button("탭 크기 순환").click();
        assert(
          (await root.getAttribute("data-size")) === expectedSize &&
            (await css(tab("beta"))).height === height,
          `크기 ${expectedSize}`,
        );
      }
      await button("종류 전환").click();
      assert(
        (await root.getAttribute("data-size")) === "lg" &&
          (await css(tab("beta"))).height === 48,
        "line 크기 상한",
      );
      await tab("beta").focus();
      assert((await css(tab("beta"))).outline === "2px", "탭 포커스 표시");
      assert(
        (await page.getByTestId("tabs-events").textContent()).includes(
          "tab ",
        ) &&
          (await page.getByTestId("tabs-events").textContent()) !==
            "tab 0 / root 0",
        "네이티브 콜백",
      );
      await button("ID 유지 인덱스 변경").click();
      assert(
        (await state()).selected === 1 &&
          (await state()).selectedId === "tab-beta",
        "ID가 인덱스보다 우선",
      );
      await button("없는 ID 선택").click();
      assert(
        (await state()).selected === 1 &&
          (await state()).selectedId === "tab-beta",
        "없는 ID는 기존 위치로 보정",
      );
      await button("전체 탭 제거").click();
      assert(
        (await list.getByRole("tab").count()) === 0 &&
          (await page
            .getByTestId("main-group")
            .getByRole("tabpanel", { includeHidden: true })
            .count()) === 0,
        "빈 목록의 탭과 패널 정리",
      );
      await button("탭 복원").click();
      assert(
        (await state()).selectedId === "tab-alpha",
        "탭 등록과 선택 동시 복원",
      );
      assert(
        (await state()).selected === 0 &&
          (await state()).selectedId === "tab-alpha",
        "빈 목록 이후 재등록",
      );

      const overflow = page.getByTestId("overflow-tabs");
      const overflowList = overflow.getByRole("tablist");
      assert(
        await overflow.locator(".cf-tabs-next").isVisible(),
        "overflow 다음 버튼",
      );
      await overflow.locator(".cf-tabs-next").click();
      await waitFor(
        () =>
          document.querySelector(
            '[data-testid="overflow-tabs"] [role="tablist"]',
          ).scrollLeft > 0,
      );
      await settledScroll(overflowList);
      assert(
        await overflow.locator(".cf-tabs-previous").isVisible(),
        "스크롤 후 이전 버튼",
      );
      await page.locator("#overflow-0").focus();
      await page.keyboard.press("End");
      assert(
        (await page.getByTestId("overflow-state").textContent()) === "11",
        "overflow 끝 키보드 선택",
      );
      assert(
        await page.locator("#overflow-11").evaluate((node) => {
          const rect = node.getBoundingClientRect();
          const parent = node
            .closest('[role="tablist"]')
            .getBoundingClientRect();
          return rect.left >= parent.left - 1 && rect.right <= parent.right + 1;
        }),
        "선택 탭을 가시 영역으로 스크롤",
      );
      await page.keyboard.press("Home");
      await settledScroll(overflowList);
      await waitFor(
        () =>
          document.querySelector(
            '[data-testid="overflow-tabs"] [role="tablist"]',
          ).scrollLeft === 0,
      );
      await overflow.locator(".cf-tabs-previous").waitFor({ state: "hidden" });
      assert(
        (await overflow.locator(".cf-tabs-previous").count()) === 0,
        "시작 끝 버튼 숨김",
      );
      assert(
        (await overflowList.getAttribute("role")) === "tablist",
        "overflow도 탭 의미 유지",
      );

      const icon = page.locator("#icon-search");
      await icon.focus();
      await page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: "찾기" })
        .waitFor();
      assert(
        (await icon.getAttribute("aria-label")) === "찾기",
        "아이콘 접근 이름",
      );
      const tooltips = page.locator(".cf-tooltip-portal-content");
      assert((await tooltips.count()) === 1, "아이콘 툴팁 한 개");
      await page.locator("#icon-add").focus();
      await page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: "추가" })
        .waitFor();
      assert(
        (await page.locator(".cf-tooltip-portal-content").count()) === 1,
        "인접 Tooltip 전환",
      );
      assert(
        (await page.getByTestId("custom-tab-icon").count()) === 1,
        "아이콘 전용 children snippet",
      );
      await button("아이콘 크기 전환").click();
      assert(
        (await css(icon)).width === 48 &&
          (await css(icon.locator("svg"))).width === 20,
        "큰 아이콘 치수",
      );
      await button("아이콘 종류 전환").click();
      assert((await css(icon)).height === 48, "contained 아이콘 탭");
      await icon.hover();
      await page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: "찾기" })
        .waitFor();
      await page.locator("#icon-add").hover();
      await page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: "추가" })
        .waitFor();
      assert(
        (await page.locator(".cf-tooltip-portal-content").count()) === 1,
        "호버 handoff 한 개",
      );
      await page.mouse.move(0, 0);
      await page
        .locator(".cf-tooltip-portal-content")
        .waitFor({ state: "hidden" });

      const vertical = page.getByTestId("vertical-tabs");
      const verticalList = vertical.getByRole("tablist");
      assert(
        (await verticalList.getAttribute("aria-orientation")) ===
          (width < 672 ? "horizontal" : "vertical"),
        "세로 탭 반응형 의미",
      );
      if (width >= 672)
        assert(
          await page.locator("#vertical-delta").evaluate((node) => {
            const anchor = node.getBoundingClientRect();
            const label = node
              .querySelector(".cf-tab-label")
              .getBoundingClientRect();
            const icon = node
              .querySelector(".cf-tab-icon")
              .getBoundingClientRect();
            return (
              label.left >= icon.right &&
              label.right <=
                anchor.right -
                  Number.parseFloat(getComputedStyle(node).paddingInlineEnd) +
                  1
            );
          }),
          "긴 세로 레이블과 앞 아이콘이 너비 안에 배치",
        );
      await page.locator("#vertical-alpha").focus();
      await page.keyboard.press(width < 672 ? "ArrowRight" : "ArrowDown");
      assert((await read("vertical-state")).selected === 1, "세로 탭 방향키");
      assert(
        (
          await css(page.locator("#vertical-beta").locator(".."))
        ).shadow.includes(
          width < 672 ? "0px 2px 0px 0px inset" : "3px 0px 0px 0px inset",
        ),
        "반응형 세로 탭의 두 번째 선택선 표시",
      );
      await page.keyboard.press(width < 672 ? "ArrowRight" : "ArrowDown");
      assert(
        (await read("vertical-state")).selected === 3,
        "세로 비활성 건너뛰기",
      );
      for (const [expectedSize, height] of [
        ["sm", 32],
        ["md", 40],
        ["lg", 48],
        ["xl", width < 672 ? 48 : 64],
      ]) {
        await button("세로 크기 순환").click();
        assert(
          (await read("vertical-state")).size === expectedSize &&
            (await css(page.locator("#vertical-beta").locator(".."))).height ===
              height,
          `세로 크기 ${expectedSize}`,
        );
      }
      await button("세로 외부 선택").click();
      assert(
        (await read("vertical-state")).selectedId === "vertical-delta",
        "세로 외부 ID",
      );
      await page.locator("#link-default").click();
      assert(new URL(page.url()).hash === "", "기본 href는 페이지 이동 방지");
      await page.locator("#link-native").click();
      assert(
        new URL(page.url()).hash === "#tabs-link-target" &&
          (await page.getByTestId("link-state").textContent()) === "1",
        "사용자 href의 네이티브 이동과 선택",
      );
      await page.locator("#link-default").click();
      assert(
        new URL(page.url()).hash === "#tabs-link-target" &&
          (await page.getByTestId("link-state").textContent()) === "0",
        "기본 href 재선택은 기존 위치 유지",
      );
      const skeleton = page.getByTestId("tabs-skeleton");
      assert(
        (await skeleton.locator("li").count()) === 4 &&
          (await page
            .getByTestId("vertical-skeleton")
            .locator("li")
            .count()) === 4,
        "Skeleton 기본 개수",
      );
      assert(
        (await skeleton.getAttribute("title")) === "탭 로딩",
        "Skeleton 네이티브 속성",
      );
      await skeleton.dispatchEvent("click");
      assert(
        (await page.getByTestId("skeleton-events").textContent()) === "1",
        "Skeleton 이벤트",
      );
      await button("Skeleton 개수 전환").click();
      assert(
        (await skeleton.locator("li").count()) === 2 &&
          (await page
            .getByTestId("vertical-skeleton")
            .locator("li")
            .count()) === 2,
        "Skeleton 동적 개수",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "페이지 가로 넘침 없음",
      );
      if (width === 390 && theme === "g100")
        await page
          .getByTestId("main-group")
          .screenshot({ path: "/tmp/careflow-tabs-390-g100.png" });
      results.push({ width, theme, result: "passed" });
    }
  }

  for (const width of [671, 672, 673]) {
    await load(width);
    const list = page.getByTestId("vertical-tabs").getByRole("tablist");
    assert(
      (await list.getAttribute("aria-orientation")) ===
        (width < 672 ? "horizontal" : "vertical"),
      `실제 md 경계 ${width}`,
    );
    assert(
      (await css(list)).flexDirection === (width < 672 ? "row" : "column"),
      `표시 방향과 의미 일치 ${width}`,
    );
    await page.locator("#vertical-alpha").focus();
    await page.keyboard.press(width < 672 ? "ArrowRight" : "ArrowDown");
    assert(
      (await read("vertical-state")).selected === 1,
      `경계 키보드 ${width}`,
    );
  }
  await load(390, "g100");
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await tab("alpha").focus();
  await page.keyboard.press("ArrowLeft");
  assert((await state()).selected === 1, "RTL 시각 방향키");
  await button("종류 전환").click();
  assert(
    (await css(tab("beta").locator(".."))).shadow.includes(
      "0px 2px 0px 0px inset",
    ) &&
      (await css(tab("delta").locator(".."))).shadow.includes(
        " 1px 0px 0px 0px",
      ),
    "RTL 선택선과 반전된 구분선 표시",
  );
  await button("종류 전환").click();
  const rtlOverflow = page.getByTestId("overflow-tabs");
  await rtlOverflow.locator(".cf-tabs-next").click();
  await waitFor(
    () =>
      document.querySelector('[data-testid="overflow-tabs"] [role="tablist"]')
        .scrollLeft < 0,
  );
  await settledScroll(rtlOverflow.getByRole("tablist"));
  assert(
    await rtlOverflow.locator(".cf-tabs-previous").isVisible(),
    "RTL 스크롤 진행",
  );
  await page.locator("#overflow-0").focus();
  await page.keyboard.press("End");
  assert(
    (await page.getByTestId("overflow-state").textContent()) === "11",
    "RTL 끝 이동",
  );
  await page.keyboard.press("Home");
  await waitFor(
    () =>
      document.querySelector('[data-testid="overflow-tabs"] [role="tablist"]')
        .scrollLeft === 0,
  );
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await tab("beta").focus();
  assert((await css(tab("beta"))).outline === "2px", "강제 색상 포커스");
  assert((await css(tab("beta"))).transition === "none", "탭 동작 줄이기");
  await waitFor(() =>
    [...document.querySelectorAll(".cf-tabs-skeleton span")].every(
      (node) => node.getAnimations().length === 0,
    ),
  );
  const cdp = await page.context().newCDPSession(page);
  for (const value of ["more", "less", "custom"]) {
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-contrast", value }],
    });
    await tab("beta").focus();
    assert(
      (await css(tab("beta"))).outlineStyle === "dotted",
      `${value} 대비 포커스`,
    );
  }
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });
  await cdp.detach();
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  await waitFor(
    () =>
      document.querySelector(".cf-tabs-skeleton span span").getAnimations()
        .length === 1,
  );
  assert(errors.length === 0, errors.join("\n"));
  assert(warnings.length === 0, warnings.join("\n"));
  return {
    results,
    boundary: "passed",
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    contrast: "passed",
    errors,
    warnings,
  };
}
