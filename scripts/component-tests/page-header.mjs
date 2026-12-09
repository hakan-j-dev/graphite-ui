// 헤더의 표시 상태와 본문 Tabs 연결을 실제 원본·이식본에서 함께 확인한다.
export default async function checkPageHeader(page) {
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const label = (name) => page.getByRole("combobox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("page-header-state").textContent());
  const settle = () =>
    page.evaluate(async () => {
      await document.fonts.ready;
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
  const open = async (original, width, theme, comparison = false) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=" +
        (original ? "original-page-header" : "page-header") +
        (comparison ? "&comparison" : ""),
    );
    await label("테마").selectOption(theme);
    await page
      .getByRole("navigation", { name: "페이지 본문", exact: true })
      .getByRole("tablist")
      .waitFor();
    await page.waitForFunction(
      () =>
        document
          .getElementById("page-header-tab-alpha")
          ?.getAttribute("aria-selected") === "true",
    );
    await settle();
  };
  const read = () =>
    page.getByTestId("page-header-instance").evaluate((header) => {
      const body = header.nextElementSibling,
        parent = header.parentElement;
      const origin = parent.getBoundingClientRect();
      const rect = (node) => {
        const box = node.getBoundingClientRect();
        return {
          x: box.x - origin.x,
          y: box.y - origin.y,
          w: box.width,
          h: box.height,
        };
      };
      const css = getComputedStyle(header),
        heading = header.querySelector("h1,h2,h3,h4,h5,h6"),
        headingCss = getComputedStyle(heading);
      return {
        header: {
          ...rect(header),
          paddingTop: css.paddingTop,
          paddingRight: css.paddingRight,
          paddingBottom: css.paddingBottom,
          paddingLeft: css.paddingLeft,
          background: css.backgroundColor,
          border: css.borderBottomWidth,
          borderColor:
            css.borderBottomWidth === "0px" ? null : css.borderBottomColor,
          position: css.position,
          top: css.top,
        },
        title: {
          tag: heading.tagName,
          rect: rect(heading),
          fontSize: headingCss.fontSize,
          fontWeight: headingCss.fontWeight,
          lineHeight: headingCss.lineHeight,
        },
        body: {
          rect: rect(body),
          paddingLeft: getComputedStyle(body).paddingLeft,
          paddingRight: getComputedStyle(body).paddingRight,
          maxWidth: getComputedStyle(body).maxWidth,
        },
        slots: [...header.querySelectorAll("[data-header-slot]")].map(
          (node) => ({ name: node.dataset.headerSlot, rect: rect(node) }),
        ),
        actions: [
          ...header.querySelectorAll("[data-header-slot=actions] button"),
        ].map((node) => ({
          rect: rect(node),
          flex: getComputedStyle(node).flex,
        })),
        panels: [...body.querySelectorAll(":scope>[role=tabpanel]")].map(
          (node) => ({
            id: node.id,
            labelledBy: node.getAttribute("aria-labelledby"),
            hidden: node.hidden,
            paddingLeft: getComputedStyle(node).paddingLeft,
            paddingRight: getComputedStyle(node).paddingRight,
            background: getComputedStyle(node).backgroundColor,
          }),
        ),
        selected: [...header.querySelectorAll("[role=tab]")].map((node) => ({
          id: node.id,
          selected: node.getAttribute("aria-selected"),
          disabled: node.getAttribute("aria-disabled"),
          controls: node.getAttribute("aria-controls"),
          background:
            node.getAttribute("aria-disabled") === "true"
              ? null
              : getComputedStyle(node.parentElement).backgroundColor,
        })),
      };
    });
  const compare = (expected, actual, path = "PageHeader") => {
    if (typeof expected === "number" && typeof actual === "number")
      assert(
        Math.abs(expected - actual) < 0.2,
        `${path}: ${expected} != ${actual}`,
      );
    else if (
      expected &&
      actual &&
      typeof expected === "object" &&
      typeof actual === "object"
    ) {
      assert(
        Object.keys(expected).join() === Object.keys(actual).join(),
        path + " 구조",
      );
      for (const key of Object.keys(expected))
        compare(expected[key], actual[key], path + "." + key);
    } else
      assert(
        expected === actual,
        `${path}: ${JSON.stringify(expected)} != ${JSON.stringify(actual)}`,
      );
  };
  const set = async (settings) => {
    for (const [name, value] of Object.entries(settings)) {
      if (typeof value === "boolean")
        await page
          .getByRole("checkbox", { name, exact: true })
          .setChecked(value);
      else await label(name).selectOption(value);
    }
    await settle();
  };
  const variations = [
    {},
    { "탭 종류": "container" },
    { "탭 종류": "container", "헤더 배경": "layer-01" },
    { "탭 종류": "container", "헤더 배경": "layer-02", "헤더 그리드": "none" },
    {
      "탭 종류": "default",
      "헤더 배경": "background",
      "헤더 그리드": "full-width",
      "제목 크기": "sm",
    },
    { "헤더 그리드": "grid", "긴 제목": true },
    { "긴 제목": false, "호출자 간격": true, "구분선 숨기기": true },
    {
      "호출자 간격": false,
      "구분선 숨기기": false,
      "제목 크기": "default",
      "제목 고정": true,
      "고정 위치": "3",
    },
  ];
  let staticCases = 0;
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      const expected = [];
      await open(true, width, theme, true);
      for (const settings of variations) {
        await set(settings);
        expected.push(await read());
      }
      await open(false, width, theme, true);
      for (let index = 0; index < variations.length; index++) {
        await set(variations[index]);
        compare(
          expected[index],
          await read(),
          JSON.stringify({ width, theme, index }),
        );
        staticCases++;
        if ((await label("탭 종류").inputValue()) === "container")
          assert(
            await page
              .getByRole("tab", { name: "잠긴 탭", exact: true })
              .evaluate((node) => {
                const probe = document.createElement("span");
                probe.style.backgroundColor = "var(--cds-button-disabled)";
                node.parentElement.append(probe);
                const expected = getComputedStyle(probe).backgroundColor;
                probe.remove();
                return (
                  getComputedStyle(node.parentElement).backgroundColor ===
                  expected
                );
              }),
            "PageHeader는 v11 비활성 탭 표면을 덮어쓰지 않음",
          );
      }
      // 자식 Button의 v10/v11 고유 치수는 분리하고 실제 조합은 현재 공용 ButtonSet으로 조작한다.
      await open(false, width, theme);
      const actionButtons = page.locator(
        "[data-header-slot=actions] [data-carbon-button]",
      );
      for (const action of await actionButtons.all())
        assert(
          await action.evaluate(
            (node) =>
              getComputedStyle(node).flex === "0 1 auto" &&
              node.getBoundingClientRect().width <
                node.parentElement.getBoundingClientRect().width,
          ),
          "PageHeader의 공용 ButtonSet은 각 버튼의 고유 너비를 유지",
        );
      const outer = page
        .getByRole("navigation", { name: "페이지 본문", exact: true })
        .getByRole("tablist");
      const alpha = outer.getByRole("tab", { name: "업무 개요", exact: true });
      const beta = outer.getByRole("tab", { name: "추가 정보", exact: true });
      await alpha.focus();
      await page.keyboard.press("ArrowRight");
      await settle();
      assert(
        (await state()).selectedId === "page-header-tab-beta",
        "헤더 방향키 선택",
      );
      assert(
        (await beta.getAttribute("aria-controls")) === "page-header-panel-beta",
        "헤더와 본문 양방향 연결",
      );
      assert(
        await page.locator("#page-header-panel-beta").isVisible(),
        "연결한 본문 표시",
      );
      const beforeActions = await state();
      await button("주요 행동").click();
      await settle();
      assert(
        (await state()).actions === beforeActions.actions + 1 &&
          (await state()).selectedId === beforeActions.selectedId,
        "헤더 행동은 탭 선택과 독립",
      );
      await alpha.click();
      await settle();
      const inner = page
        .getByRole("navigation", { name: "본문 안 별도 탭", exact: true })
        .getByRole("tablist");
      await inner.getByRole("tab", { name: "내부 첫 탭", exact: true }).focus();
      await page.keyboard.press("ArrowRight");
      await settle();
      assert(
        (await state()).nestedSelected === 1 &&
          (await state()).selectedId === "page-header-tab-alpha",
        "본문의 중첩 탭 문맥 분리",
      );
      await button("외부 탭 선택").click();
      await settle();
      assert(
        (await state()).selectedId === "page-header-tab-delta" &&
          (await page.locator("#page-header-panel-delta").isVisible()),
        "외부 ID 선택은 본문에 반영",
      );
      await button("탭과 본문 순서 변경").click();
      await settle();
      assert(
        (await state()).selectedId === "page-header-tab-delta" &&
          (await state()).selected === 0,
        "본문 DOM 순서 변경 후 논리 ID 유지",
      );
      assert(
        (await outer
          .getByRole("tab", { name: "상세 설정", exact: true })
          .getAttribute("aria-controls")) === "page-header-panel-delta",
        "순서 변경 후 본문 관계",
      );
      await button("탭과 본문 순서 변경").click();
      await alpha.click();
      await settle();
      await set({ "제목 고정": true, "고정 위치": "3rem", "제목 크기": "sm" });
      const scroller = page.getByTestId("page-header-scroll");
      await scroller.evaluate((node) => {
        node.scrollTop = 180;
      });
      await settle();
      assert(
        await scroller.evaluate((node) => {
          const header = document.getElementById("page-header-instance");
          return (
            Math.abs(
              header.getBoundingClientRect().top -
                node.getBoundingClientRect().top -
                node.clientTop -
                48,
            ) < 1
          );
        }),
        "가까운 스크롤 영역에서 sticky 문자열 위치",
      );
      await scroller.evaluate((node) => {
        node.scrollTop = 0;
      });
      await settle();
      await label("방향").selectOption("rtl");
      await settle();
      await alpha.focus();
      await page.keyboard.press("ArrowLeft");
      await settle();
      assert(
        (await state()).selectedId === "page-header-tab-beta",
        "RTL 헤더 키보드",
      );
      await label("방향").selectOption("ltr");
      await button("헤더 마운트 전환").click();
      await settle();
      assert(
        (await page.getByTestId("page-header-instance").count()) === 0 &&
          !(await state()).connected,
        "헤더·본문·ref 해제",
      );
      await button("헤더 마운트 전환").click();
      await settle();
      assert(
        (await state()).ref === "HEADER" && (await state()).connected,
        "헤더 재마운트 ref",
      );
      await page.screenshot({
        path: `output/playwright/page-header-${width}-${theme}.png`,
        fullPage: true,
      });
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth + 1,
        ),
        "페이지 가로 넘침 없음",
      );
      results.push({ width, theme });
    }
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await button("주요 행동").focus();
  assert(
    await button("주요 행동").evaluate(
      (node) => getComputedStyle(node).outlineStyle !== "none",
    ),
    "고대비 헤더 행동 포커스",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  assert(errors.length === 0, errors.join(" | "));
  return { staticCases, results, errors };
}
