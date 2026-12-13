// 원본 공개 계약과 페이지 검색 조합을 실제 Chromium에서 반복 확인한다.
export default async function checkSearch(page) {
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
  const checkbox = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const events = async () =>
    JSON.parse(await page.getByTestId("search-events").textContent());
  const state = async () =>
    JSON.parse(await page.getByTestId("search-state").textContent());
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=search",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const input = page.getByTestId("search-input"),
        root = page.getByTestId("search-root");
      await input.waitFor();
      assert(
        (await input.evaluate(
          (node) => node.getBoundingClientRect().height,
        )) === 40,
        "기본 검색 높이",
      );
      assert(
        (await input.getAttribute("title")) === "네이티브 검색 속성" &&
          (await input.getAttribute("class")).includes("preview-search-input"),
        "네이티브 속성과 입력 class 전달",
      );
      assert(
        (await root.locator("[role=search]").getAttribute("class")).includes(
          "preview-search-wrapper",
        ),
        "외곽 searchClass 전달",
      );
      for (const [size, height] of [
        ["xs", 24],
        ["sm", 32],
        ["lg", 40],
        ["xl", 48],
      ]) {
        await page.getByLabel("검색 크기", { exact: true }).selectOption(size);
        assert(
          Math.abs(
            (await input.evaluate((n) => n.getBoundingClientRect().height)) -
              height,
          ) < 1,
          `원본 크기 ${size}`,
        );
        assert(
          Math.abs(
            (await page
              .getByTestId(`skeleton-${size}`)
              .evaluate((n) => n.getBoundingClientRect().height)) - height,
          ) < 1,
          `Skeleton 크기 ${size}`,
        );
      }
      assert(
        (await input.getAttribute("aria-describedby")) === "helper-search-main",
        "도움말 연결",
      );
      await input.fill("고객 이름");
      assert(
        (await state()).value === "고객 이름" &&
          (await events()).some((e) => e.type === "input" && e.native),
        "즉시 바인딩과 native input",
      );
      assert(
        !(await events()).some((e) => e.type === "search"),
        "기본은 입력 때 search를 보내지 않음",
      );
      await input.press("Enter");
      assert(
        (await events()).some(
          (e) => e.type === "search" && e.detail === "고객 이름",
        ),
        "Enter CustomEvent detail",
      );
      await input.press("Tab");
      assert(
        await root
          .getByRole("button", { name: "Clear search input" })
          .evaluate((n) => n === document.activeElement),
        "지우기가 다음 Tab 대상",
      );
      await page.keyboard.press("Space");
      assert(
        (await input.inputValue()) === "" &&
          (await input.evaluate((n) => n === document.activeElement)),
        "Space 지우기와 입력 포커스",
      );
      await input.fill("지울 검색어");
      await input.press("Escape");
      assert(
        (await input.inputValue()) === "" &&
          (await events()).some((e) => e.type === "clear" && e.detail === null),
        "Escape clear 이벤트",
      );
      await page.getByLabel("검색 지연", { exact: true }).selectOption("100");
      await button("이벤트 비우기").click();
      await input.fill("연속 검색");
      await page.waitForFunction(() =>
        JSON.parse(
          document.querySelector('[data-testid="search-events"]').textContent,
        ).some((e) => e.type === "search" && e.detail === "연속 검색"),
      );
      await button("이벤트 비우기").click();
      await input.fill("취소 검색");
      await input.press("Escape");
      await page.waitForTimeout(150);
      assert(
        !(await events()).some((e) => e.type === "search"),
        "지우기로 예약한 search 취소",
      );
      await button("외부 값 변경").click();
      await button("폼 값 확인").click();
      assert(
        (await state()).formValues === '[["query","외부 검색어"]]',
        "외부 바인딩과 FormData",
      );
      await checkbox("읽기 전용").check();
      await input.focus();
      await input.press("Escape");
      assert(
        (await input.inputValue()) === "외부 검색어" &&
          (await root
            .getByRole("button", { name: "Clear search input" })
            .isHidden()),
        "읽기 전용 지우기 차단",
      );
      await checkbox("오류").check();
      await checkbox("경고").check();
      assert(
        (await input.getAttribute("aria-invalid")) === null,
        "읽기 전용은 검증 표시 억제",
      );
      await checkbox("읽기 전용").uncheck();
      assert(
        (await input.getAttribute("aria-errormessage")) ===
          "error-search-main" && (await root.getByRole("alert").isVisible()),
        "오류 우선과 접근성 ID",
      );
      assert(
        (await input.evaluate((n) =>
          parseFloat(getComputedStyle(n).paddingInlineEnd),
        )) === 72,
        "검증 아이콘을 위한 입력 여백",
      );
      await checkbox("오류").uncheck();
      assert(
        (await input.getAttribute("aria-describedby")) === "warn-search-main",
        "경고 설명 연결",
      );
      assert(
        (await root
          .locator('[data-icon-path="inner-path"]')
          .evaluate((n) => getComputedStyle(n).fill)) === "rgb(0, 0, 0)",
        "경고 아이콘 내부 대비",
      );
      await checkbox("비활성").check();
      assert(
        (await input.isDisabled()) &&
          (await input.getAttribute("aria-describedby")) ===
            "helper-search-main",
        "비활성 입력과 오류·경고 억제",
      );
      await checkbox("비활성").uncheck();
      await checkbox("경고").uncheck();
      await checkbox("로딩").check();
      assert(
        (await input.getAttribute("aria-busy")) === "true" &&
          (await root.locator(".cf-loading").isVisible()),
        "로딩 아이콘과 aria-busy",
      );
      await input.fill("로딩 중 입력");
      await checkbox("로딩").uncheck();
      await checkbox("전체 선택").check();
      await button("입력 포커스").click();
      assert(
        await input.evaluate(
          (n) => n.selectionStart === 0 && n.selectionEnd === n.value.length,
        ),
        "selectTextOnFocus",
      );
      await button("선택 없이 포커스").click();
      assert(
        await input.evaluate(
          (n) =>
            n === document.activeElement && n.selectionStart === n.selectionEnd,
        ),
        "focusWithoutSelect 메서드",
      );
      await checkbox("Fluid").check();
      assert(
        Math.abs(
          (await input.evaluate((n) => n.getBoundingClientRect().height)) - 64,
        ) < 1 && (await root.locator("label").isVisible()),
        "Fluid 64px와 라벨",
      );
      await input.focus();
      assert(
        (await root
          .getByRole("button", { name: "Clear search input" })
          .evaluate(
            (n) => getComputedStyle(n, "::after").borderBottomWidth,
          )) === "2px",
        "Fluid 포커스 하단 경계",
      );
      assert(
        (await input.getAttribute("aria-describedby")) === null,
        "Fluid 도움말 aria 연결 원본 계약",
      );
      assert(
        Math.abs(
          (await page
            .getByTestId("fluid-context-input")
            .evaluate((n) => n.getBoundingClientRect().height)) - 64,
        ) < 1,
        "FluidForm 문맥",
      );
      await checkbox("레이블 snippet").check();
      assert(
        (await root.locator("label strong").textContent()) ===
          "사용자 검색 레이블",
        "labelChildren snippet",
      );
      await checkbox("Fluid").uncheck();
      await button("폼 초기화").click();
      assert((await input.inputValue()) === "", "네이티브 폼 기본값 복원");
      await input.fill("유지할 검색어");
      await checkbox("초기화 취소").check();
      await button("폼 초기화").click();
      assert(
        (await input.inputValue()) === "유지할 검색어" &&
          (await state()).value === "유지할 검색어",
        "취소한 reset은 입력과 바인딩을 모두 보존",
      );
      await checkbox("Skeleton").check();
      assert(
        (await root.locator(".cf-search-skeleton").isVisible()) &&
          (await root.locator("input").count()) === 0,
        "skeleton 전환",
      );
      await checkbox("Skeleton").uncheck();
      const expandable = page.getByTestId("expandable-input");
      assert(
        (await expandable.getAttribute("inert")) !== null &&
          (await expandable.getAttribute("tabindex")) === "-1",
        "접힌 입력 inert와 탭 제외",
      );
      await button("펼침 검색").click();
      assert(
        (await state()).expanded &&
          (await expandable.evaluate((n) => n === document.activeElement)),
        "펼침 바인딩과 포커스",
      );
      await expandable.fill("펼친 값");
      await expandable.press("Escape");
      assert(
        (await state()).expanded && (await expandable.inputValue()) === "",
        "첫 Escape는 값 지우기",
      );
      await expandable.press("Escape");
      assert(!(await state()).expanded, "빈 입력 Escape 접기");
      const toggle = button("펼침 검색");
      assert(
        await toggle.evaluate((n) => n === document.activeElement),
        "접힌 검색의 돋보기로 포커스 복귀",
      );
      const id = await expandable.getAttribute("id");
      assert(
        id &&
          (await toggle.getAttribute("aria-controls")) === id &&
          (await toggle.getAttribute("aria-expanded")) === "false",
        "접힌 돋보기와 검색 입력 연결",
      );
      assert(
        (await events()).some((e) => e.type === "expand") &&
          (await events()).some((e) => e.type === "collapse"),
        "expand/collapse 이벤트",
      );
      const contained = page.getByTestId("contained-search");
      assert(
        await contained.evaluate((n) => {
          const css = getComputedStyle(n.closest(".cf-search"));
          return css.position === "sticky" && css.top === "48px";
        }),
        "ContainedList의 헤더 아래 고정 검색",
      );
      assert(
        await contained.evaluate(
          (n) =>
            getComputedStyle(n).backgroundColor ===
              getComputedStyle(document.querySelector("main"))
                .backgroundColor &&
            getComputedStyle(n).borderBottomWidth === "1px",
        ),
        "ContainedList 검색 배경과 경계",
      );
      await contained.focus();
      const containedClear = contained
        .locator("..")
        .getByRole("button", { name: "Clear search input" });
      await containedClear.hover();
      assert(
        await containedClear.evaluate((n) => {
          const css = getComputedStyle(n);
          return (
            css.borderInlineEndWidth === "2px" &&
            css.borderInlineStartWidth === "0px"
          );
        }),
        "ContainedList 검색 포커스 중 지우기 호버 경계",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        (await input.evaluate((n) => getComputedStyle(n).direction)) === "rtl",
        "RTL 입력",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "페이지 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/search-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, `브라우저 오류·경고: ${errors.join(" | ")}`);
  return { results, errors };
}
