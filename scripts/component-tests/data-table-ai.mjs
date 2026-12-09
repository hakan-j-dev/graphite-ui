// 실제 React 전체 스타일에서 보관한 표면과 AI 범위·선택·확장을 실제 Chromium에서 대조한다.
export default async function checkDataTableAI(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const reference = await (
    await page.request.get(
      "http://127.0.0.1:5178/references/carbon-reference/upstream/data-table-ai-react-1.118.0-static.json",
    )
  ).json();
  const select = (name, value) =>
    page.getByRole("combobox", { name, exact: true }).selectOption(value);
  const toggle = (name, value) =>
    page.getByRole("checkbox", { name, exact: true }).setChecked(value);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const current = async () =>
    JSON.parse(await page.getByTestId("table-ai-state").textContent());
  const frame = () => page.getByTestId("table-ai-frame");
  const settle = () =>
    page.evaluate(async () => {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      await Promise.all(
        document
          .getAnimations()
          .filter(
            (animation) =>
              animation.effect?.getTiming().iterations !== Infinity,
          )
          .map((animation) => animation.finished.catch(() => {})),
      );
    });
  const measured = () =>
    frame().evaluate((node) => {
      const css = (element) => {
        if (!element) return null;
        const style = getComputedStyle(element);
        return {
          image: style.backgroundImage,
          attachment: style.backgroundAttachment,
          color: style.color,
          shadow: style.boxShadow,
          padding: style.padding,
          borderTop:
            style.borderTopWidth === "0px" ? null : style.borderTopColor,
          borderBottom:
            style.borderBottomWidth === "0px" ? null : style.borderBottomColor,
          h: element.getBoundingClientRect().height,
        };
      };
      const parent = node.querySelector('[data-testid="table-ai-parent"]'),
        header = node.querySelector("#table-ai-first"),
        label = node.querySelector(".cf-ai-label"),
        trigger = label?.querySelector("button");
      return {
        row: css(parent),
        cells: [...parent.cells].map(css),
        header: css(header),
        headerPlain: css(node.querySelector("#table-ai-second")),
        labelPlain: css(
          node.querySelector("#table-ai-second").firstElementChild,
        ),
        sort: css(header.querySelector("button")),
        child: css(node.querySelector("#table-ai-expanded>td")),
        label: trigger
          ? {
              width: trigger.getBoundingClientRect().width,
              height: trigger.getBoundingClientRect().height,
              inline: trigger.className.includes("button--inline"),
            }
          : null,
        decoratorWidth:
          parent
            .querySelector(
              "td[data-table-ai-row-cell],td[data-table-ai-slug-cell]",
            )
            ?.getBoundingClientRect().width ?? null,
        decoratorText: parent.cells[0].textContent.trim(),
        decoratorVisibility: parent.cells[0].firstElementChild
          ? getComputedStyle(parent.cells[0].firstElementChild).visibility
          : null,
        full: getComputedStyle(node.firstElementChild, "::after")
          .backgroundImage,
      };
    });
  // Tailwind가 앞에 더한 크기 0의 투명 그림자는 실제로 그려지지 않는다.
  const clean = (value) =>
    typeof value === "string"
      ? value.replace(/(?:rgba\(0, 0, 0, 0\) 0px 0px 0px 0px,? ?)+/g, "") ||
        "none"
      : value;
  const compare = (actual, expected, path, item) => {
    if (typeof expected === "number")
      assert(
        Math.abs(actual - expected) <= 1,
        `${path}: ${actual} != ${expected} ${JSON.stringify(item)}`,
      );
    else
      assert(
        clean(actual) === clean(expected),
        `${path}: ${actual} != ${expected} ${JSON.stringify(item)}`,
      );
  };
  const configured = new Map();
  async function configure(item) {
    for (const [name, value] of [
      ["방향", item.dir],
      ["행 조합", item.rowKind],
      ["AI 범위", item.mode],
      ["AI 표 크기", item.size],
      ["AI 표 선택 방식", item.selection],
    ]) {
      if (configured.get(name) !== value) await select(name, value);
      configured.set(name, value);
    }
    for (const [name, value] of [
      ["대상 행을 뒤로", item.parentLast],
      ["일반 장식", item.generic],
      ["문자열 장식", item.slugText],
      ["혼합 장식", item.slugMixed],
      ["이전 slug", item.slug],
      ["표 제목", item.title],
      ["교차 행 색", item.zebra],
    ]) {
      if (configured.get(name) !== value) await toggle(name, value);
      configured.set(name, value);
    }
    const state = await current();
    if (state.selected !== item.selected)
      await button("외부 선택 전환").click();
    if (state.expanded !== item.expanded)
      await button("외부 펼침 전환").click();
    await page.mouse.move(1, 1);
    if (item.hover === "parent")
      await page.getByTestId("table-ai-parent").locator("td").last().hover();
    if (item.hover === "child")
      await page.locator("#table-ai-expanded").hover();
    await settle();
  }
  for (const width of [1280, 390, 768])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=data-table-ai",
      );
      configured.clear();
      await select("테마", theme);
      await frame().waitFor();
      let cases = 0;
      for (const { item, expected } of reference.cases.filter(
        ({ item }) =>
          item.theme === theme && (width === 1280 || item.size === "md"),
      )) {
        await configure(item);
        const actual = await measured();
        for (const key of ["image", "attachment", "shadow"])
          compare(actual.row[key], expected.row[key], `row.${key}`, item);
        assert(
          actual.cells.length === expected.cells.length,
          `확장·장식·선택 셀: ${actual.cells.length} != ${expected.cells.length} ${JSON.stringify(item)}`,
        );
        for (let index = 0; index < expected.cells.length; index++)
          for (const key of [
            "image",
            "color",
            "shadow",
            "padding",
            "borderTop",
            "borderBottom",
            "h",
          ])
            compare(
              actual.cells[index][key],
              expected.cells[index][key],
              `td${index}.${key}`,
              item,
            );
        for (const owner of ["header", "headerPlain", "labelPlain", "sort"])
          for (const key of ["image", "padding", "h"])
            compare(
              actual[owner][key],
              expected[owner][key],
              `${owner}.${key}`,
              item,
            );
        if (item.expanded)
          for (const key of [
            "image",
            "color",
            "shadow",
            "padding",
            "borderTop",
            "borderBottom",
          ])
            compare(
              actual.child[key],
              expected.child[key],
              `child.${key}`,
              item,
            );
        for (const key of ["width", "height", "inline"])
          compare(
            actual.label?.[key],
            expected.label?.[key],
            `label.${key}`,
            item,
          );
        compare(actual.full, expected.full, "full", item);
        if (item.mode === "row" && (item.slugText || item.slugMixed))
          compare(
            actual.decoratorWidth,
            expected.decoratorWidth,
            "긴 문자열의 장식 셀 너비",
            item,
          );
        if (item.slugMixed) {
          compare(
            actual.decoratorText,
            expected.decoratorText,
            "혼합 fragment 텍스트 보존",
            item,
          );
          compare(
            actual.decoratorVisibility,
            expected.decoratorVisibility,
            "혼합 fragment 표시",
            item,
          );
        }
        cases++;
      }
      assert(
        await frame()
          .locator("#table-ai-second")
          .evaluate((node) => getComputedStyle(node).textAlign === "end"),
        "공용 Table에서 명시한 열 끝 정렬",
      );
      const baseline = {
        dir: "ltr",
        mode: "row",
        rowKind: "expand",
        parentLast: false,
        size: "md",
        selection: "checkbox",
        generic: false,
        slugText: false,
        slugMixed: false,
        slug: false,
        title: true,
        zebra: false,
        selected: false,
        expanded: false,
      };
      for (const mode of ["table", "row", "column", "cell"]) {
        await configure({ ...baseline, mode });
        const ai = frame().locator(".cf-ai-label__button").first(),
          content = frame().locator(".cf-ai-label-content").first();
        const before = await current();
        await ai.focus();
        await ai.press("Enter");
        await content.waitFor({ state: "visible" });
        assert(
          (await ai.getAttribute("aria-expanded")) === "true",
          `${mode} AI 키보드 설명 열기`,
        );
        await frame()
          .getByRole("button", { name: "근거 행동", exact: true })
          .click();
        assert(
          (await current()).actions === before.actions + 1,
          "AI 설명 안의 최신 행동",
        );
        const after = await current();
        assert(
          after.expanded === before.expanded &&
            after.selected === before.selected &&
            after.sort === before.sort,
          "AI 설명 행동은 선택·펼침·정렬 상태를 바꾸지 않는다",
        );
        await ai.press("Escape");
        await content.waitFor({ state: "hidden" });
      }
      await configure(baseline);
      const expand = frame().getByRole("button", {
        name: "행 펼침",
        exact: true,
      });
      await expand.focus();
      await expand.press("Space");
      assert(
        (await current()).expanded && (await current()).expandCalls === 1,
        "펼침 버튼의 키보드 콜백",
      );
      const selection = frame().getByRole("checkbox", {
        name: "AI 행 선택",
        exact: true,
      });
      await selection.focus();
      await selection.press("Space");
      await selection.press("Space");
      await frame()
        .locator(`label[for="${await selection.getAttribute("id")}"]`)
        .click();
      assert(
        (await current()).selected && (await current()).expanded,
        "행 선택과 펼침 독립 유지",
      );
      await select("AI 표 선택 방식", "radio");
      assert(
        await frame()
          .getByRole("radio", { name: "AI 행 선택", exact: true })
          .isChecked(),
        "라디오 조합의 선택 상태",
      );
      await select("AI 범위", "column");
      const header = frame().locator("#table-ai-first");
      assert(
        (await header.locator(":scope > button").count()) === 1 &&
          (await header.locator("button button").count()) === 0,
        "AI 설명은 정렬 버튼의 형제",
      );
      await header.locator(":scope > button").click();
      assert((await current()).sort === "ascending", "열 정렬 콜백");
      await select("AI 범위", "table");
      await toggle("표 제목", false);
      assert(
        (await frame().locator(".cf-ai-label__button").count()) === 1 &&
          (await frame().getByRole("heading").count()) === 0,
        "제목 없는 전체 표 장식",
      );
      await page.emulateMedia({
        reducedMotion: "reduce",
        forcedColors: "active",
      });
      await frame().locator(".cf-ai-label__button").press("Enter");
      await frame()
        .locator(".cf-ai-label-content")
        .waitFor({ state: "visible" });
      await frame()
        .getByRole("button", { name: "열린 표 제거", exact: true })
        .click();
      assert(
        (await page.locator(".cf-ai-label-content:visible").count()) === 0,
        "열린 표를 제거한 뒤 설명 정리",
      );
      await toggle("표 표시", true);
      await page.emulateMedia({
        reducedMotion: "no-preference",
        forcedColors: "none",
      });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `/tmp/careflow-data-table-ai-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, staticCases: cases });
    }
  assert(errors.length === 0, errors.join("\n"));
  return { results, errors };
}
