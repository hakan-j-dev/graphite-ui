// 고정 Svelte의 페이지 값·이벤트와 실제 조작을 각 화면 구간에서 대조한다.
export default async function checkPagination(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const results = [],
    errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("pagination-state").textContent());
  const instance = () => page.getByTestId("pagination-instance");
  const open = async (
    scenario = {},
    original = false,
    width = 768,
    theme = "white",
  ) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=" +
        (original ? "original-pagination" : "pagination") +
        "&paginationCase=" +
        encodeURIComponent(JSON.stringify(scenario)),
    );
    await page.getByLabel("테마", { exact: true }).selectOption(theme);
    await instance().waitFor();
    await page.evaluate(() => document.fonts.ready);
  };
  const read = async () =>
    instance().evaluate((root) => {
      const visible = (node) =>
        getComputedStyle(node).display !== "none" &&
        node.getClientRects().length > 0;
      const rect = (node) => ({
        width: node.getBoundingClientRect().width,
        height: node.getBoundingClientRect().height,
      });
      return {
        height: rect(root).height,
        selects: [...root.querySelectorAll("select")].map((node) => ({
          value: node.value,
          disabled: node.disabled,
          visible: visible(node),
          options: [...node.options].map((item) => item.value),
        })),
        buttons: [...root.querySelectorAll("button")].map((node) => ({
          name:
            node.getAttribute("aria-label") ??
            node.textContent.trim().replace(/\s+/g, " "),
          disabled: node.disabled,
          current: node.getAttribute("aria-current"),
          ...rect(node),
        })),
        announcement:
          root
            .querySelector("[aria-live]")
            ?.textContent.trim()
            .replace(/\s+/g, " ") ?? null,
      };
    });
  const eventShape = (value) => ({
    page: value.page,
    pageSize: value.pageSize,
    events: value.events.map(({ type, detail }) => ({ type, detail })),
  });
  const capture = async () => ({
    ...eventShape(await state()),
    selects: (await read()).selects.map(({ value, disabled, options }) => ({
      value,
      disabled,
      options,
    })),
  });
  // 대표 너비와 두 테마에서 실제 버튼·키보드·선택·동적 목록을 조작한다.
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await open({ totalItems: 102 }, false, width, theme);
      assert(
        (await state()).events.length === 0,
        "정상 초기화는 update를 만들지 않음",
      );
      assert(
        (await instance().getAttribute("data-native")) === "pagination",
        "네이티브 div 속성",
      );
      assert(
        (await read()).buttons.every((item) => item.height === 40),
        "기본 Pagination 조작 높이",
      );
      await instance().screenshot({
        path: `output/playwright/pagination-main-${width}-${theme}.png`,
      });
      const previous = instance().getByRole("button", {
        name: "Previous page",
        exact: true,
      });
      const next = instance().getByRole("button", {
        name: "Next page",
        exact: true,
      });
      assert(await previous.isDisabled(), "첫 쪽 이전 비활성");
      await next.focus();
      await page.keyboard.press("Enter");
      let value = await state();
      assert(
        value.page === 2 &&
          value.events.map((item) => item.type).join(",") ===
            "click:button--next,change,update",
        "다음 Enter 값과 이벤트 순서",
      );
      await previous.focus();
      await page.keyboard.press("Space");
      value = await state();
      assert(
        value.page === 1 &&
          (await next.evaluate((node) => document.activeElement === node)),
        "끝에서 비활성된 화살표의 포커스 인계",
      );
      if (width >= 672) {
        await instance().locator("select").nth(1).selectOption("4");
        await instance().locator("select").nth(0).selectOption("20");
        value = await state();
        assert(
          value.page === 2 &&
            value.pageSize === 20 &&
            typeof value.page === "number",
          "항목 시작 위치를 보존하는 숫자 pageSize 선택",
        );
        await button("선택 크기 제거").click();
        value = await state();
        assert(
          value.page === 1 && value.pageSize === 10,
          "동적 목록에서 현재 크기 제거 복구",
        );
      } else
        assert(
          (await read()).selects.every((item) => !item.visible),
          "모바일의 두 select 숨김",
        );
      await button("외부 쪽 변경").click();
      assert((await state()).page === 3, "외부 page 바인딩");
      await button("전체 항목 줄이기").click();
      assert((await state()).page === 1, "알려진 전체 쪽 상한 보정");
      await page
        .getByLabel("이전 수동 상태", { exact: true })
        .selectOption("false");
      await page.getByLabel("전체 비활성", { exact: true }).check();
      assert(
        !(await previous.isDisabled()) && (await next.isDisabled()),
        "명시 false가 기본 비활성식을 대체",
      );
      await page.getByLabel("전체 비활성", { exact: true }).uncheck();
      await page
        .getByLabel("이전 수동 상태", { exact: true })
        .selectOption("auto");
      await page.getByLabel("간단 표시", { exact: true }).check();
      assert(
        (await read()).selects.length === 0 &&
          (await instance()
            .textContent()
            .then((text) => text.includes("page 1"))),
        "simple은 select 없이 현재 쪽 표시",
      );
      await page.getByLabel("전체 쪽 미확인", { exact: true }).check();
      await next.click();
      await next.click();
      assert(
        (await state()).page === 3 && !(await next.isDisabled()),
        "pagesUnknown은 상한 없이 이동",
      );
      await page.getByLabel("페이지 변형", { exact: true }).selectOption("nav");
      await page.getByLabel("현재 쪽", { exact: true }).fill("1");
      await page.getByLabel("현재 쪽", { exact: true }).press("Tab");
      assert(
        await instance()
          .locator("button:disabled svg")
          .evaluate(
            (node) =>
              getComputedStyle(node).fill.replaceAll(" ", "") ===
              getComputedStyle(node)
                .getPropertyValue("--cds-icon-disabled")
                .trim()
                .replaceAll(" ", ""),
          ),
        "Nav 비활성 화살표의 공식 icon-disabled 역할",
      );
      await page.getByLabel("순환", { exact: true }).check();
      const navBack = instance().getByRole("button", {
        name: "Previous page",
        exact: true,
      });
      await navBack.click();
      assert(
        (await state()).page === 20 &&
          (await read()).announcement === "Page 20 of 20",
        "Nav loop 이전과 live 안내",
      );
      const active = instance().locator('button[aria-current="page"]');
      const eventCount = (await state()).events.length;
      await active.focus();
      await page.keyboard.press("Space");
      assert(
        (await state()).events.length === eventCount + 1,
        "활성 쪽도 네이티브 Space로 change",
      );
      const overflow = instance().locator("select").first();
      await overflow.waitFor();
      {
        const previous = (await state()).page;
        for (const key of ["ArrowDown", "ArrowUp", "Space"]) {
          // headless의 네이티브 선택 창은 :open이 비동기로 바뀐다. 방향키로 실제 showPicker 호출이 성공했는지 기록한다.
          if (key !== "Space")
            await overflow.evaluate((node) => {
              delete node.dataset.opened;
              const show = node.showPicker.bind(node);
              node.showPicker = () => {
                delete node.showPicker;
                show();
                node.dataset.opened = "true";
              };
            });
          await overflow.press(key);
          if (key !== "Space")
            assert(
              (await overflow.getAttribute("data-opened")) === "true",
              key + "로 생략 목록 열기",
            );
          await page.keyboard.press("Escape");
          assert(
            (await overflow.evaluate((n) => document.activeElement === n)) &&
              (await state()).page === previous,
            key + "와 Escape 뒤 페이지와 포커스 유지",
          );
        }
        const option = await overflow
          .locator("option[data-page]")
          .first()
          .getAttribute("value");
        await overflow.selectOption(option);
        assert(
          (await state()).page === Number(option),
          "Nav 생략 목록에서 쪽 선택",
        );
      }
      for (const [size, height] of [
        ["sm", 32],
        ["md", 40],
        ["lg", 48],
      ]) {
        await page.getByLabel("Nav 크기", { exact: true }).selectOption(size);
        assert(
          (await read()).buttons.every((item) => item.height === height),
          "Nav 전체 조작의 " + size + " 크기",
        );
      }
      await instance().screenshot({
        path: `output/playwright/pagination-nav-${width}-${theme}.png`,
      });
      await page
        .getByLabel("페이지 변형", { exact: true })
        .selectOption("skeleton");
      for (const [size, height] of [
        ["xs", 24],
        ["sm", 32],
        ["md", 40],
        ["lg", 48],
      ]) {
        await page
          .getByLabel("페이지 크기", { exact: true })
          .selectOption(size);
        assert((await read()).height === height, "Skeleton " + size + " 높이");
        assert(
          (await instance().locator("button,select,input").count()) === 0,
          "Skeleton 입력 탭 정지 없음",
        );
      }
      await instance().screenshot({
        path: `output/playwright/pagination-skeleton-${width}-${theme}.png`,
      });
      await instance().click();
      assert((await state()).nativeClicks > 0, "Skeleton 네이티브 click");
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await open({ kind: "nav", page: 20, total: 20 }, false, width, theme);
      const jump = instance().locator("select").first();
      await jump.focus();
      await page.keyboard.press("3");
      await page.keyboard.press("Enter");
      assert(
        (await state()).page === 3 &&
          (await instance()
            .locator('button[aria-current="page"]')
            .getAttribute("data-page")) === "3",
        "생략 목록에서 숫자 키로 3쪽 선택",
      );
      results.push({ width, theme });
    }
  // 고정 원본과 같은 부모 조작을 실행해 초기 보정·숨김·숫자 변환·이벤트를 대조한다.
  const comparisons = [
    { totalItems: 102, page: 99 },
    { totalItems: 102, page: 4, pageSizes: [10, 15, 20] },
    { totalItems: 9, dynamicPageSizes: true, pageSizes: [5, 10, 15] },
    { pagesUnknown: true, page: 5, totalItems: 0 },
    { totalItems: 102, pageSize: 10, pageSizes: [5, 15] },
    { kind: "nav", total: 20, shown: 5, page: 10 },
    { kind: "nav", total: 10, shown: 4, page: 2, loop: true },
  ];
  for (const scenario of comparisons) {
    const snapshots = [];
    for (const original of [true, false]) {
      await open(scenario, original);
      const states = [await capture()];
      if (scenario.kind === "nav") {
        await instance()
          .getByRole("button", { name: "Next page", exact: true })
          .click();
        states.push(await capture());
        await button("전체 쪽 줄이기").click();
        states.push(await capture());
      } else {
        await button("외부 쪽 변경").click();
        states.push(await capture());
        await button("크기 배열 교체").click();
        states.push(await capture());
        await button("선택 크기 제거").click();
        states.push(await capture());
      }
      snapshots.push(states);
    }
    assert(
      JSON.stringify(snapshots[0]) === JSON.stringify(snapshots[1]),
      "고정 원본 값·이벤트 대조 " +
        JSON.stringify(scenario) +
        " " +
        JSON.stringify(snapshots),
    );
  }
  for (const width of [671, 672, 673]) {
    const metrics = [];
    for (const original of [true, false]) {
      await open({}, original, width);
      metrics.push(await read());
    }
    assert(
      metrics[0].selects.every(
        (item, index) => item.visible === metrics[1].selects[index].visible,
      ),
      "md 경계의 고정 viewport 표시 " + width,
    );
  }
  for (const original of [true, false]) {
    await open({ customPageSelect: true }, original, 390);
    assert(
      !(await instance().locator('input[type="number"]').isVisible()),
      "모바일 custom pageSelect 원본 숨김",
    );
  }
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await open({ longText: true }, false, width, theme);
      await instance()
        .getByRole("button", { name: "Next page", exact: true })
        .click();
      assert((await state()).page === 2, "긴 번역문에서 이동");
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        "긴 번역문의 가로 넘침은 예시 프레임 안에서 처리",
      );
    }
  await open({ kind: "nav", total: 1, shown: 1 });
  assert(
    (await read()).buttons.filter((item) => item.disabled).length === 2,
    "한 쪽 Nav의 양 끝 비활성",
  );
  await open({ kind: "nav", total: 3, shown: 1, page: 2 });
  assert(
    (await read()).selects.length === 0,
    "작은 Nav 목록은 생략 없이 번호 표시",
  );
  for (const direction of ["top", "right", "bottom", "left"]) {
    await open({ page: 2 });
    await page
      .getByLabel("Main 도구팁", { exact: true })
      .selectOption(direction);
    const next = instance().getByRole("button", {
      name: "Next page",
      exact: true,
    });
    await next.focus();
    const tooltip = page
      .locator('[data-tooltip-type="icon"]')
      .filter({ hasText: "Next page" });
    await tooltip.waitFor();
    assert(
      !(await tooltip.evaluate((node) => node.closest(".cf-pagination"))),
      "Main 툴팁 포털",
    );
    assert(
      [
        direction,
        { top: "bottom", bottom: "top", left: "right", right: "left" }[
          direction
        ],
      ].includes(await tooltip.getAttribute("data-direction")),
      "Main 툴팁 네 방향과 화면 여백 보정",
    );
  }
  await open({ kind: "nav", page: 2 });
  for (const [position, start, end] of [
    ["inside", "right", "left"],
    ["outside", "left", "right"],
  ]) {
    await page.getByLabel("Nav 도구팁", { exact: true }).selectOption(position);
    for (const [name, expected] of [
      ["Previous page", start],
      ["Next page", end],
    ]) {
      const edge = instance().getByRole("button", { name, exact: true });
      await edge.focus();
      const actual = await edge.evaluate((node) => {
        const tooltip = node.querySelector("[data-button-tooltip]");
        const button = node.getBoundingClientRect(),
          rect = tooltip.getBoundingClientRect();
        return {
          direction:
            rect.right <= button.left
              ? "left"
              : rect.left >= button.right
                ? "right"
                : "overlap",
          clip: getComputedStyle(tooltip).clip,
        };
      });
      assert(
        actual.direction === expected && actual.clip === "auto",
        "Nav " + name + " 툴팁 " + position,
      );
    }
  }
  for (const original of [true, false]) {
    await open({}, original, 1280);
    await page.getByTestId("pagination-frame").evaluate((node) => {
      node.style.inlineSize = "320px";
    });
    assert(
      (await read()).selects.every((item) => item.visible),
      "넓은 viewport의 좁은 칸에서도 select 표시 유지",
    );
    await instance()
      .getByRole("button", { name: "Next page", exact: true })
      .click();
    assert(
      (await state()).page === 2,
      "좁은 칸의 가로 스크롤 안에서 다음 이동",
    );
  }
  await open({ totalItems: 100000000, page: 25000, pageWindow: 5 });
  assert(
    (await instance().locator("select").nth(1).locator("option").count()) === 5,
    "큰 전체 수의 option 창 상한",
  );
  await open({ customPageSelect: true, page: 2, totalItems: 31 });
  assert(
    (await page.getByTestId("pagination-custom-page").inputValue()) === "2",
    "pageSelect snippet 인자",
  );
  await page.getByTestId("pagination-custom-page").fill("3");
  await page.getByTestId("pagination-custom-page").press("Tab");
  assert((await state()).page === 3, "pageSelect snippet의 부모 바인딩");
  await open({ composeTable: true, page: 2, pageSize: 10 });
  assert(
    (await page.getByTestId("pagination-table").locator("tbody tr").count()) ===
      10,
    "DataTable 페이지 slice 조합",
  );
  assert(
    (await instance().evaluate(
      (node) => getComputedStyle(node).borderTopWidth,
    )) === "0px",
    "표와 인접한 상단 경계 제거",
  );
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  assert(
    await instance()
      .getByRole("button", { name: "Next page", exact: true })
      .locator("svg")
      .evaluate(
        (node) =>
          getComputedStyle(node).rotate === "180deg" ||
          getComputedStyle(node).transform.includes("-1"),
      ),
    "RTL 방향 아이콘",
  );
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await instance()
    .getByRole("button", { name: "Next page", exact: true })
    .focus();
  assert(
    (await instance()
      .getByRole("button", { name: "Next page", exact: true })
      .evaluate((node) => getComputedStyle(node).transitionProperty)) ===
      "none",
    "동작 줄이기의 화살표 전환 제거",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  await button("부품 제거").click();
  assert((await instance().count()) === 0, "제거");
  await button("부품 다시 생성").click();
  await instance().waitFor();
  assert(errors.length === 0, "브라우저 오류·경고 " + errors.join(" | "));
  return {
    combinations: results,
    referenceComparisons: comparisons.length,
    boundaries: [671, 672, 673],
  };
}
