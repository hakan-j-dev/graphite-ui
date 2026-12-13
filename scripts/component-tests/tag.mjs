// 공용 Tag의 공개 계약을 Chromium의 여섯 화면 조건에서 확인한다.
export default async function checkTag(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [],
    apiRequests = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  await page.route("**/api/**", (route) => {
    apiRequests.push(route.request().url());
    return route.abort();
  });
  const state = async () =>
    JSON.parse(await page.getByTestId("tag-state").textContent());
  const events = async () =>
    JSON.parse(await page.getByTestId("tag-events").textContent());
  const check = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=tag",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await page.getByTestId("filter-tag").waitFor();
      assert(
        (await page.getByTestId("tag-colors").locator(".cf-tag").count()) ===
          12,
        "12색 표시",
      );
      for (const [size, height] of [
        ["sm", 18],
        ["default", 24],
        ["lg", 32],
      ]) {
        assert(
          Math.abs(
            (await page.getByTestId(`size-${size}`).boundingBox()).height -
              height,
          ) < 1,
          `Tag ${size} 높이`,
        );
        assert(
          Math.abs(
            (await page.getByTestId(`skeleton-${size}`).boundingBox()).height -
              height,
          ) < 1,
          `Skeleton ${size} 높이`,
        );
      }
      assert(
        (
          await page.getByTestId("skeleton-branch").getAttribute("class")
        ).includes("cf-tag-skeleton"),
        "skeleton 분기",
      );
      assert((await state()).tagRef === "BUTTON", "Tag ref 바인딩");
      await page.getByTestId("plain-tag").click();
      assert((await state()).plainClicks === 0, "일반 Tag는 click 전달 없음");
      await page.getByTestId("button-tag").press("Enter");
      assert(
        (await events()).some((event) => event.type === "interactive"),
        "버튼 Tag Enter",
      );
      assert(
        (await page.getByTestId("link-tag").getAttribute("rel")) ===
          "noopener noreferrer" &&
          (await page.getByTestId("rel-tag").getAttribute("rel")) ===
            "external",
        "링크 rel 기본과 재정의",
      );
      assert(
        (await page.getByTestId("disabled-link").getAttribute("href")) ===
          null &&
          (await page
            .getByTestId("disabled-link")
            .getAttribute("aria-disabled")) === "true",
        "비활성 링크",
      );
      const disabledLink = page.getByTestId("disabled-link");
      const bubbled = await disabledLink.evaluate((n) => {
        let reached = false;
        const listener = () => {
          reached = true;
        };
        n.ownerDocument.addEventListener("click", listener);
        n.click();
        n.ownerDocument.removeEventListener("click", listener);
        return reached;
      });
      assert(
        !bubbled && !(await events()).some((e) => e.type === "disabled-link"),
        "비활성 링크의 클릭과 전파 차단",
      );
      for (const id of ["icon-small", "selectable-small"])
        assert(
          (await page.getByTestId(id).locator("svg").count()) === 0,
          "작은 태그 장식 생략",
        );
      assert(
        (await page.getByTestId("selectable-large").boundingBox()).height ===
          32,
        "큰 선택 태그 높이",
      );
      assert(await page.getByTestId("slot-icon").isVisible(), "아이콘 snippet");
      const filter = page.getByTestId("filter-tag"),
        close = filter.getByRole("button");
      await page.getByTestId("filter-slot-class").click();
      assert(
        (await state()).labelClicks === 1 && (await state()).closeCount === 0,
        "필터 라벨 click과 close 분리",
      );
      assert(
        (await page
          .getByTestId("filter-slot-class")
          .getAttribute("data-class")) === "bx--tag__label",
        "필터 슬롯 props",
      );
      await close.focus();
      await close.press("Space");
      await close.press("Enter");
      assert(
        (await state()).closeCount === 2 && (await state()).labelClicks === 1,
        "필터 Enter·Space close 전파 억제",
      );
      assert(
        await close.evaluate(
          (node) => getComputedStyle(node).boxShadow !== "none",
        ),
        "닫기 내부 포커스",
      );
      await check("필터 비활성").check();
      assert(await close.isDisabled(), "필터 비활성");
      const truncated = page.getByTestId("truncated-tag").getByRole("button");
      await truncated.focus();
      await page
        .getByRole("tooltip", {
          name: "아주 긴 읽기 전용 태그 전체 문구를 확인합니다",
          exact: true,
        })
        .waitFor({ state: "visible" });
      assert(
        (
          await page.getByTestId("truncated-button").getAttribute("title")
        ).includes("아주 긴 버튼"),
        "버튼 잘림 native title",
      );
      assert(
        (await page
          .getByTestId("truncated-button")
          .getByRole("button")
          .count()) === 0,
        "버튼 중첩 방지",
      );
      await page.keyboard.press("Escape");
      const selectable = page.getByTestId("selectable-tag");
      await selectable.press("Enter");
      assert(
        (await state()).selected &&
          (await selectable.getAttribute("aria-pressed")) === "true",
        "선택 Enter와 바인딩",
      );
      assert(
        (await events()).some(
          (event) =>
            event.type === "selectable-click" && event.detail === false,
        ),
        "원본 click 후 change 순서",
      );
      assert(
        await selectable.evaluate(
          (node) => getComputedStyle(node).borderTopWidth === "1px",
        ),
        "선택 테두리",
      );
      await selectable.press("Space");
      assert(!(await state()).selected, "선택 Space 토글");
      await check("선택 비활성").check();
      assert(await selectable.isDisabled(), "선택 비활성");
      const group = page.getByTestId("tag-set");
      await page.waitForFunction(
        () =>
          JSON.parse(
            document.querySelector('[data-testid="tag-set-items"]').textContent,
          ).length === 5,
      );
      assert(
        (await group.locator('[data-overflow="true"]').count()) === 3,
        "그룹 최대 표시와 초과 항목",
      );
      const overflow = group
        .locator(".cf-tag-set-overflow")
        .getByRole("button");
      assert((await overflow.innerText()) === "+3", "초과 표시 개수");
      assert(
        await overflow.evaluate(
          (node) => getComputedStyle(node).borderBottomWidth === "0px",
        ),
        "초과 표시의 정의용 점선 경계 제거",
      );
      await overflow.focus();
      assert(await group.getByRole("tooltip").isVisible(), "초과 설명 키보드");
      assert(
        (await group.getByRole("tooltip").innerText()).includes("셋째 태그"),
        "숨겨진 라벨 설명",
      );
      await overflow.press("Enter");
      assert(
        (await events()).some(
          (event) =>
            event.type === "click:overflow" && event.detail.count === 3,
        ),
        "초과 클릭 CustomEvent",
      );
      await page.getByLabel("그룹 크기", { exact: true }).selectOption("lg");
      assert(
        Math.abs(
          (await group.locator('[data-label="첫 태그"]').boundingBox()).height -
            32,
        ) < 1,
        "그룹 크기 갱신",
      );
      assert(
        Math.abs(
          (await group
            .locator('[data-label="개별 크기"]')
            .evaluate((node) => node.getBoundingClientRect().height)) - 18,
        ) < 1,
        "개별 크기 우선",
      );
      await group
        .locator('[data-label="첫 태그"]')
        .getByRole("button")
        .press("Enter");
      assert(
        (await events()).some(
          (event) =>
            event.type === "close:tag" &&
            event.detail.label === "첫 태그" &&
            event.detail.index === 0 &&
            event.detail.size === "lg",
        ),
        "그룹 close의 항목·인덱스·갱신 크기",
      );
      await check("그룹 첫 항목 비활성").check();
      assert(
        JSON.parse(await page.getByTestId("tag-set-items").textContent())[0]
          .disabled,
        "그룹 속성 갱신",
      );
      await button("첫 태그 제거").click();
      await page.waitForFunction(
        () =>
          JSON.parse(
            document.querySelector('[data-testid="tag-set-items"]').textContent,
          ).length === 4,
      );
      assert(
        (await group.locator(".cf-tag-set-overflow-trigger").innerText()) ===
          "+2",
        "그룹 해제와 초과 갱신",
      );
      await button("태그 추가").click();
      await page.waitForFunction(
        () =>
          JSON.parse(
            document.querySelector('[data-testid="tag-set-items"]').textContent,
          ).length === 5,
      );
      await check("그룹 표시").uncheck();
      await check("그룹 표시").check();
      await page.waitForFunction(
        () =>
          JSON.parse(
            document.querySelector('[data-testid="tag-set-items"]').textContent,
          ).length === 5,
      );
      await check("초과 설명 snippet").check();
      await group.locator(".cf-tag-set-overflow").getByRole("button").focus();
      assert(
        (await group.getByRole("tooltip").innerText()).includes("숨김 3:"),
        "초과 설명 snippet",
      );
      await check("여러 줄").uncheck();
      await page.getByLabel("최대 표시", { exact: true }).fill("");
      await page.getByLabel("그룹 너비", { exact: true }).selectOption("12rem");
      await page.waitForTimeout(80);
      assert(
        (await group.locator('[data-overflow="true"]').count()) > 0,
        "가용 너비 측정",
      );
      await page.getByLabel("측정 제외 너비", { exact: true }).fill("180");
      await button("태그 추가").click();
      await page.waitForTimeout(80);
      assert(
        (await group.locator('[data-overflow="true"]').count()) === 6,
        "측정 제외 너비와 등록 갱신",
      );
      await page.getByLabel("그룹 간격", { exact: true }).selectOption("1rem");
      assert(
        await group
          .locator(".cf-tag-set-space")
          .evaluate((node) => getComputedStyle(node).gap === "16px"),
        "문자열 gap",
      );
      const definition = page.getByTestId("definition"),
        definitionTrigger = definition.getByRole("button");
      assert(
        (await definitionTrigger.getAttribute("aria-describedby")) ===
          "definition-preview",
        "설명 연결",
      );
      assert(
        (await page.locator("#definition-preview").count()) === 1,
        "닫힌 비포털 설명 DOM",
      );
      await definitionTrigger.focus();
      assert((await state()).open, "포커스로 즉시 열기");
      for (const direction of ["top", "bottom"])
        for (const align of ["start", "center", "end"]) {
          await page
            .getByLabel("설명 방향", { exact: true })
            .selectOption(direction);
          await page
            .getByLabel("설명 정렬", { exact: true })
            .selectOption(align);
          await definitionTrigger.focus();
          assert(
            await page.locator("#definition-preview").isVisible(),
            "방향·정렬 표시",
          );
        }
      await definitionTrigger.press("Escape");
      assert(!(await state()).open, "Escape 닫기");
      await button("외부 열림 전환").click();
      assert((await state()).open, "외부 open 바인딩");
      await check("포털").check();
      await definitionTrigger.focus();
      await page
        .locator('[data-tooltip-type="definition"]')
        .filter({ has: page.locator("#definition-preview") })
        .waitFor({ state: "visible" });
      assert(
        !(await definition.locator("#definition-preview").count()),
        "포털 이동",
      );
      await definitionTrigger.press("Escape");
      await check("클릭 열기").check();
      await definitionTrigger.focus();
      assert(!(await state()).open, "클릭 모드는 포커스로 열지 않음");
      await definitionTrigger.press("Enter");
      assert((await state()).open, "클릭 모드 Enter");
      await definitionTrigger.press("Space");
      assert(!(await state()).open, "클릭 모드 Space");
      await check("클릭 열기").uncheck();
      await definitionTrigger.hover();
      await page.waitForTimeout(120);
      assert((await state()).open, "마우스 진입 지연");
      await page
        .getByRole("heading", { name: "Tag 전체 계약", exact: true })
        .hover();
      await page.waitForTimeout(140);
      assert(!(await state()).open, "마우스 이탈 지연");
      await button("설명 대화상자").click();
      const dialog = page.getByRole("dialog");
      await dialog
        .getByRole("button", { name: "대화상자 용어", exact: true })
        .focus();
      await dialog
        .getByRole("tooltip", { name: "대화상자 자동 포털", exact: true })
        .waitFor({ state: "visible" });
      assert(
        (await dialog.locator("[data-floating-portal]").count()) === 1,
        "Modal 문맥 자동 포털",
      );
      await dialog
        .getByRole("button", { name: "대화상자 닫기", exact: true })
        .click();
      assert(
        (await page
          .getByRole("tooltip", { name: "대화상자 자동 포털", exact: true })
          .count()) === 0,
        "대화상자 닫힘 포털 정리",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        (await selectable.evaluate(
          (node) => getComputedStyle(node).direction,
        )) === "rtl",
        "RTL",
      );
      await page.screenshot({
        path: `output/playwright/tag-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, `오류·경고: ${errors.join(" | ")}`);
  assert(apiRequests.length === 0, `API 호출: ${apiRequests.join(" | ")}`);
  return { results, errors, apiRequests };
}
