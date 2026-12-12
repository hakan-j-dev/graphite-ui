// 고정 원본의 일반 결과와 rich menu, 문맥·수명·부모 포털 조합을 여섯 조건에서 조작한다.
export default async function checkHeaderSearch(page) {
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
  const checkbox = (name) => page.getByRole("checkbox", { name, exact: true }),
    button = (name) => page.getByRole("button", { name, exact: true });
  const state = async () =>
      JSON.parse(await page.getByTestId("header-search-state").textContent()),
    events = async () =>
      JSON.parse(await page.getByTestId("header-search-events").textContent());
  const open = async (name) => {
    const frame = page.getByTestId(`${name}-frame`);
    const trigger = frame.getByRole("button", {
      name: name === "basic" ? "일반 헤더 검색" : "rich 헤더 검색",
      exact: true,
    });
    if ((await trigger.getAttribute("aria-expanded")) === "false")
      await trigger.click();
  };
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=header-search",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const basic = page.getByTestId("basic-input"),
        rich = page.getByTestId("rich-input"),
        basicFrame = page.getByTestId("basic-frame"),
        richFrame = page.getByTestId("rich-frame");
      await basic.waitFor({ state: "attached" });
      assert(
        Math.abs(
          (await basicFrame.locator(".cf-header-search").boundingBox()).width -
            48,
        ) < 1,
        "접힌 검색 너비",
      );
      assert(
        (await basic.getAttribute("tabindex")) === "-1" &&
          (await basic.getAttribute("title")) === "네이티브 입력" &&
          (await basic.getAttribute("class")).includes("preview-header-input"),
        "네이티브 입력 속성·class와 접힌 탭",
      );
      await open("basic");
      assert(
        await basic.evaluate((node) => node === document.activeElement),
        "활성 바인딩과 입력 포커스",
      );
      await basic.fill("Alpha");
      assert((await state()).value === "Alpha", "입력 즉시 바인딩");
      assert(
        await basicFrame
          .getByRole("menuitem")
          .first()
          .evaluate((node) => {
            const style = getComputedStyle(node),
              input = node.closest("[data-testid]").querySelector("input");
            return style.color === getComputedStyle(input).color;
          }),
        "선택 결과는 원본 기본 글자색",
      );
      assert(
        (await basicFrame.getByRole("menuitem").count()) === 3,
        "일반 results",
      );
      await basic.press("ArrowDown");
      assert(
        (await state()).selectedResultIndex === 1 &&
          (await basic.getAttribute("aria-activedescendant")).endsWith("-0"),
        "일반 방향키와 숫자 ID",
      );
      await basic.press("Enter");
      assert(
        !(await state()).active &&
          (await state()).value === "" &&
          (await state()).selectedResultIndex === 0,
        "일반 선택 뒤 초기화",
      );
      assert(
        (await events()).some(
          (event) =>
            event.type === "basic-select" &&
            event.detail.selectedResult.text === "Beta result",
        ),
        "일반 select detail",
      );
      await open("basic");
      await basic.fill("지울 값");
      await basic.press("Escape");
      assert(
        (await state()).active && (await state()).value === "",
        "일반 첫 Escape는 값만 지움",
      );
      await basic.press("Escape");
      assert(!(await state()).active, "일반 빈 값 Escape 비활성");
      await open("basic");
      await basicFrame
        .getByRole("button", { name: "Clear search input", exact: true })
        .press("Space");
      assert(
        (await events()).filter((event) => event.type === "basic-clear")
          .length === 1,
        "clear는 지우기 버튼만",
      );
      await page.getByLabel("검색 지연", { exact: true }).selectOption("100");
      await button("이벤트 비우기").click();
      await open("basic");
      await basic.fill("지연 검색");
      await page.waitForTimeout(140);
      assert(
        (await events()).some(
          (event) =>
            event.type === "basic-search" && event.detail === "지연 검색",
        ),
        "지연 search detail",
      );
      await button("이벤트 비우기").click();
      await open("basic");
      await basic.fill("취소할 검색");
      await basic.press("Enter");
      await page.waitForTimeout(140);
      assert(
        !(await events()).some((event) => event.type === "basic-search"),
        "선택 때 검색 예약 취소",
      );
      await button("일반 외부 값").click();
      await button("폼 값 확인").click();
      assert(
        (await state()).formValue === '[["query","외부 값"]]',
        "외부 바인딩과 네이티브 FormData",
      );
      await checkbox("전체 선택").check();
      await open("basic");
      assert(
        await basic.evaluate(
          (node) =>
            node.selectionStart === 0 &&
            node.selectionEnd === node.value.length,
        ),
        "전체 선택",
      );
      await checkbox("일반 결과 snippet").check();
      await open("basic");
      assert(
        (
          await basicFrame.locator('[data-result-index="2"]').innerText()
        ).includes("Gamma result"),
        "일반 결과 snippet의 result/index",
      );
      await basic.fill("초기화");
      await button("네이티브 초기화").focus();
      await button("네이티브 초기화").press("Enter");
      await page.waitForFunction(
        () =>
          JSON.parse(
            document.querySelector('[data-testid="header-search-state"]')
              .textContent,
          ).value === "",
      );
      await button("이벤트 비우기").click();
      await open("basic");
      await basic.fill("제거할 예약");
      await checkbox("검색 표시").uncheck();
      await page.waitForTimeout(140);
      assert(
        !(await events()).some((event) => event.type === "basic-search"),
        "unmount 검색 예약 정리",
      );
      assert(!(await state()).ref, "unmount ref 정리");
      await checkbox("검색 표시").check();
      await page.getByLabel("검색 지연", { exact: true }).selectOption("0");
      await open("rich");
      assert(
        (await page
          .getByRole("listbox", { name: "rich 헤더 검색", exact: true })
          .isVisible()) &&
          (await rich.getAttribute("role")) === "combobox" &&
          (await rich.getAttribute("aria-expanded")) === "true",
        "rich combobox와 목록 연결",
      );
      await rich.fill("A");
      assert(
        (await page
          .getByTestId("rich-alpha")
          .locator(".cf-search-menu-item-label")
          .textContent()) === "Alpha & <one>",
        "강조의 문구·공백·문자 escape 보존",
      );
      assert(
        (await page
          .getByTestId("rich-alpha")
          .locator("strong")
          .textContent()) === "A",
        "부분 강조",
      );
      await rich.press("ArrowDown");
      assert(
        (await rich.getAttribute("aria-activedescendant")) === "rich-alpha",
        "rich 첫 방향키",
      );
      await rich.press("ArrowDown");
      assert(
        (await rich.getAttribute("aria-activedescendant")) === "rich-gamma",
        "비활성 건너뛰기",
      );
      await rich.press("End");
      assert(
        (await rich.getAttribute("aria-activedescendant")) ===
          "persistent-action",
        "End",
      );
      await rich.press("Home");
      assert(
        (await rich.getAttribute("aria-activedescendant")) === "rich-alpha",
        "Home",
      );
      await rich.press("Enter");
      assert(
        !(await state()).richActive && (await state()).richValue === "",
        "rich 선택은 입력까지 초기화",
      );
      assert(
        (await events()).some(
          (event) =>
            event.type === "rich-select" && event.detail.value === "alpha",
        ),
        "rich select detail",
      );
      await open("rich");
      await rich.fill("Alpha");
      await richFrame
        .getByRole("button", { name: "그룹 행동", exact: true })
        .click();
      assert(
        (await state()).richActive &&
          (await events()).some((event) => event.type === "group-action"),
        "그룹 행동은 메뉴 유지",
      );
      await page.getByTestId("rich-alpha").click();
      assert(
        (await events()).some(
          (event) => event.type === "item-mousedown" && event.detail === true,
        ),
        "항목 mousedown은 먼저 preventDefault",
      );
      await checkbox("고정 항목 표시").uncheck();
      await open("rich");
      await rich.fill("ZZZ");
      await page.getByTestId("no-results").waitFor({ state: "visible" });
      assert(
        await page.getByTestId("rich-alpha").isHidden(),
        "fuzzy 필터와 noResults",
      );
      await rich.press("ArrowDown");
      assert(
        !(await rich.getAttribute("aria-activedescendant")),
        "결과가 없으면 숨은 항목을 활성화하지 않음",
      );
      await rich.press("Escape");
      assert(
        (await state()).richActive &&
          (await state()).richValue === "ZZZ" &&
          (await rich.getAttribute("aria-expanded")) === "false",
        "rich 첫 Escape는 메뉴만 닫기",
      );
      await rich.press("Escape");
      assert(
        (await state()).richActive && (await state()).richValue === "",
        "다음 Escape 값 지우기",
      );
      await rich.press("Escape");
      assert(!(await state()).richActive, "마지막 Escape 비활성");
      await page.getByLabel("그룹 필터", { exact: true }).selectOption("false");
      await open("rich");
      await rich.fill("ZZZ");
      assert(
        await page.getByTestId("rich-alpha").isVisible(),
        "그룹 filter가 전역보다 우선",
      );
      await page.getByLabel("항목 필터", { exact: true }).selectOption("true");
      await open("rich");
      await page.getByTestId("no-results").waitFor({ state: "visible" });
      assert(
        await page.getByTestId("rich-alpha").isHidden(),
        "개별 filter가 그룹보다 우선",
      );
      await page
        .getByLabel("항목 필터", { exact: true })
        .selectOption("inherit");
      await page
        .getByLabel("그룹 필터", { exact: true })
        .selectOption("inherit");
      await checkbox("전체 필터").uncheck();
      await open("rich");
      assert(
        await page.getByTestId("rich-alpha").isVisible(),
        "전역 filter 갱신",
      );
      await checkbox("전체 필터").check();
      await checkbox("일치 함수 교체").check();
      await checkbox("항목 snippet").check();
      await open("rich");
      await rich.fill("Alpha & <one>");
      const slot = JSON.parse(
        await page.getByTestId("slot-rich-alpha").textContent(),
      );
      assert(
        slot.query === "Alpha & <one>" &&
          slot.matched &&
          slot.indices.length === 13 &&
          slot.segments[0].match,
        "사용자 match와 항목 snippet",
      );
      await checkbox("일치 함수 교체").uncheck();
      await checkbox("항목 snippet").uncheck();
      await open("rich");
      await rich.fill("");
      await button("항목 추가").click();
      await open("rich");
      assert((await richFrame.getByRole("option").count()) === 4, "동적 등록");
      await button("첫 항목 제거").click();
      await open("rich");
      assert((await richFrame.getByRole("option").count()) === 3, "동적 해제");
      await button("항목 재정렬").click();
      await open("rich");
      await rich.press("ArrowDown");
      assert(
        (await rich.getAttribute("aria-activedescendant")).startsWith("added-"),
        "동적 DOM 순서 탐색",
      );
      for (const [size, height] of [
        ["sm", 32],
        ["lg", 40],
        ["xl", 48],
      ]) {
        await page.getByLabel("행 크기", { exact: true }).selectOption(size);
        await open("rich");
        assert(
          (await richFrame
            .getByRole("option")
            .first()
            .evaluate((node) => getComputedStyle(node).minHeight)) ===
            `${height}px`,
          `${size} 행 높이`,
        );
      }
      await checkbox("로딩").check();
      await open("rich");
      assert(
        (await richFrame.locator(".cf-skeleton-text").count()) === 4 &&
          (await richFrame.getByRole("listbox").getAttribute("aria-busy")) ===
            "true",
        "로딩 Skeleton과 busy",
      );
      await rich.fill("로딩 중 입력");
      await page.getByLabel("Skeleton 수", { exact: true }).fill("2");
      await open("rich");
      assert(
        (await richFrame.locator(".cf-skeleton-text").count()) === 2,
        "Skeleton 수 갱신",
      );
      await checkbox("로딩 snippet").check();
      await open("rich");
      assert(
        await page.getByTestId("custom-loading").isVisible(),
        "로딩 snippet",
      );
      await checkbox("로딩").uncheck();
      await open("rich");
      await rich.fill("제출");
      await rich.press("Enter");
      assert(
        (await events()).some(
          (event) =>
            event.type === "rich-submit" && event.detail.value === "제출",
        ),
        "강조 없는 Enter submit",
      );
      await richFrame
        .getByRole("button", { name: "Clear search input", exact: true })
        .click();
      await page.keyboard.press("Escape");
      await button("상위 대화상자 열기").click();
      const dialog = page.getByRole("dialog");
      await dialog
        .getByRole("button", { name: "대화상자 헤더 검색", exact: true })
        .click();
      await page.getByTestId("dialog-search").fill("대화상자");
      assert(
        (await dialog.getByRole("menu").count()) === 1,
        "대화상자에서도 메뉴는 입력의 인라인 자식",
      );
      const closeDialog = dialog.getByRole("button", {
        name: "상위 대화상자 닫기",
        exact: true,
      });
      await closeDialog.focus();
      await closeDialog.press("Enter");
      await button("상위 포털 열기").focus();
      await button("상위 포털 열기").press("Enter");
      const portal = page
        .locator("[data-floating-portal]")
        .filter({ has: page.getByTestId("portal-search") });
      await portal
        .getByRole("button", { name: "포털 안 헤더 검색", exact: true })
        .click();
      await page.getByTestId("portal-search").fill("포털");
      assert(
        (await portal.getByRole("menu").count()) === 1,
        "상위 포털 안에서도 자식 메뉴의 수명 유지",
      );
      await button("상위 포털 열기").focus();
      await button("상위 포털 열기").press("Enter");
      assert(
        (await page.getByTestId("portal-search").count()) === 0,
        "상위 포털 제거 시 입력 참조·타이머 정리",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        (await rich.evaluate((node) => getComputedStyle(node).direction)) ===
          "rtl",
        "RTL",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/header-search-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, `브라우저 오류·경고: ${errors.join(" | ")}`);
  return { results, errors };
}
