// 목록의 전체 공개 변형과 중첩 상속, 네이티브 번호·이벤트·키보드를 확인한다.
export default async function checkList(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const capture = (error) => errors.push(error.message);
  page.on("pageerror", capture);
  const results = [];
  const inspect = (locator) =>
    locator.evaluate((node) => {
      const css = getComputedStyle(node);
      const before = getComputedStyle(node, "::before");
      return {
        tag: node.tagName,
        font: css.fontSize,
        lineHeight: css.lineHeight,
        list: css.listStyleType,
        margin: css.marginInlineStart,
        padding: css.paddingInlineStart,
        counter: css.counterReset,
        before: before.content,
        offset: before.insetInlineStart,
        increment: before.counterIncrement,
        color: css.color,
      };
    });
  const toggle = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=list",
      );
      await page.setViewportSize({ width, height: 1000 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const ordered = page.getByTestId("ordered-list");
      const unordered = page.getByTestId("unordered-list");
      await ordered.waitFor();
      let css = await inspect(ordered);
      assert(
        css.tag === "OL" && css.list === "none" && css.padding === "24px",
        "원본 ordered 의미·여백·번호 방식",
      );
      assert(
        css.font === "14px" &&
          css.lineHeight === "20px" &&
          css.counter === "item 0",
        "기본 글자와 counter 초기화",
      );
      css = await inspect(page.getByTestId("ordered-item-1"));
      assert(
        css.before.includes("counter(item)") &&
          css.offset === "-24px" &&
          css.increment === "item 1",
        "직접 자식 번호와 위치",
      );
      css = await inspect(unordered);
      assert(
        css.tag === "UL" && css.margin === "16px" && css.list === "none",
        "unordered 의미·여백",
      );
      css = await inspect(unordered.locator(":scope > li").first());
      assert(
        css.before.includes("–") && css.offset === "-16px",
        "원본 en dash 표식",
      );
      css = await inspect(page.getByTestId("nested-ordered"));
      assert(
        css.list === "lower-latin" && css.margin === "32px",
        "중첩 ordered 문자와 들여쓰기",
      );
      css = await inspect(
        page.getByTestId("nested-unordered").locator("li").first(),
      );
      assert(
        css.before.includes("▪︎") &&
          css.offset === "-12px" &&
          css.padding === "4px",
        "중첩 square와 보정 여백",
      );
      assert(
        (await inspect(page.getByTestId("expressive-nested"))).font === "16px",
        "부모 expressive가 중첩 기본 글자보다 우선",
      );
      assert(
        (await page
          .getByTestId("native-values")
          .locator("li")
          .first()
          .getAttribute("value")) === "15",
        "ListItem value 전달",
      );
      assert(
        (await page.getByTestId("empty-list").locator("li").count()) === 0,
        "빈 children",
      );

      await toggle("표현 글자 전환");
      for (const locator of [
        ordered,
        unordered,
        page.getByTestId("nested-ordered"),
        page.getByTestId("deep-unordered"),
      ]) {
        css = await inspect(locator);
        assert(
          css.font === "16px" && css.lineHeight === "24px",
          "expressive 전체 중첩 글자",
        );
      }
      await toggle("네이티브 번호 전환");
      assert(
        (await inspect(ordered)).list === "decimal",
        "네이티브 decimal 전환",
      );
      assert(
        (await inspect(page.getByTestId("ordered-item-1"))).before === "none",
        "네이티브 번호 중복 표식 없음",
      );
      await toggle("시작 번호 전환");
      await toggle("역순 전환");
      assert(
        (await ordered.getAttribute("start")) === "12" &&
          (await ordered.getAttribute("reversed")) !== null,
        "네이티브 start·reversed 반응성",
      );
      await toggle("항목 수 전환");
      assert(
        (await ordered.locator(":scope > li").count()) === 12,
        "동적 children 추가",
      );
      await toggle("최상위 중첩 전환");
      assert(
        (await inspect(ordered)).list === "lower-latin" &&
          (await inspect(ordered)).margin === "32px",
        "nested는 native와 함께 lower-latin",
      );
      assert(
        (await inspect(unordered)).margin === "32px",
        "unordered nested 전환",
      );
      await toggle("네이티브 번호 전환");
      assert(
        (await inspect(ordered)).list === "lower-latin",
        "기본 ordered의 nested 분기",
      );
      await toggle("최상위 중첩 전환");
      await toggle("시작 번호 전환");
      await toggle("역순 전환");
      await toggle("항목 수 전환");
      await toggle("표현 글자 전환");
      await page.getByTestId("ordered-item-1").click();
      assert(
        (await page.getByTestId("list-events").textContent()).includes(
          "목록 1, 항목 1",
        ),
        "목록과 항목의 네이티브 클릭 전달",
      );
      assert(
        !(await page.getByTestId("list-events").textContent()).includes(
          "진입 0",
        ),
        "항목 mouseenter 전달",
      );
      const link = page.getByRole("link", { name: "첫 항목 링크" });
      await page
        .getByRole("button", { name: "목록 마운트 전환", exact: true })
        .focus();
      await page.keyboard.press("Tab");
      assert(
        await link.evaluate((node) => document.activeElement === node),
        "목록은 별도 탭 정지 없이 내부 링크로 이동",
      );
      await page.keyboard.press("Enter");
      assert(page.url().endsWith("#list-target"), "내부 링크 Enter 이동");
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "긴 본문 가로 넘침 없음",
      );
      results.push({ width, theme, result: "passed" });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  const ordered = page.getByTestId("ordered-list");
  assert((await inspect(ordered)).padding === "24px", "RTL 시작 여백");
  assert(
    (await inspect(page.getByTestId("ordered-item-1"))).offset === "-24px",
    "RTL 표식 시작 위치",
  );
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  const link = page.getByRole("link", { name: "첫 항목 링크" });
  await link.focus();
  assert(
    (await link.evaluate((node) => getComputedStyle(node).outlineStyle)) !==
      "none",
    "고대비 내부 링크 포커스",
  );
  assert(
    (
      await inspect(
        page.getByTestId("unordered-list").locator(":scope > li").first(),
      )
    ).before.includes("–"),
    "고대비에서 목록 표식 유지",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  await toggle("목록 마운트 전환");
  assert((await ordered.count()) === 0, "목록 제거");
  await toggle("목록 마운트 전환");
  await ordered.waitFor();
  assert((await ordered.locator(":scope > li").count()) === 3, "목록 재생성");
  page.off("pageerror", capture);
  assert(errors.length === 0, errors.join("\n"));
  await page.screenshot({
    path: "output/playwright/list-g100-rtl.png",
    fullPage: true,
  });
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    errors,
  };
}
