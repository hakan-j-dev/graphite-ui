// 공용 표와 서비스 어댑터의 조작을 실제 Chromium에서 확인한다.
export default async function checkDataTable(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const root = page.getByTestId("data-table-main");
  const body = () => root.locator("tbody tr[data-row-id]");
  const ids = () =>
    body().evaluateAll((nodes) =>
      nodes.filter((node) => !node.hidden).map((node) => node.dataset.rowId),
    );
  const selected = async (name) =>
    JSON.parse(await page.getByTestId(name).textContent());
  const result = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=data-table",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await root.getByRole("table").waitFor();
      assert((await ids()).join() === "a,b,c,d", "초기 행 순서");
      assert(
        (await body().first().boundingBox()).height === 40,
        "기본 행 높이",
      );
      for (const [label, height, toolbarHeight] of [
        ["Extra small", 24, 24],
        ["Small", 32, 32],
        ["Extra large", 64, 48],
        ["Large", 48, 48],
        ["Medium", 40, 48],
      ]) {
        await root
          .getByRole("button", { name: "Row height", exact: true })
          .click();
        await page
          .getByRole("menuitemradio", { name: label, exact: true })
          .click();
        assert(
          (await body()
            .first()
            .evaluate((node) => node.getBoundingClientRect().height)) ===
            height,
          `행 높이 메뉴와 표 바인딩 ${label}`,
        );
        const densityButton = root.getByRole("button", {
          name: "Row height",
          exact: true,
        });
        const toolbar = await densityButton.evaluate(
          (node) => node.closest("section").getBoundingClientRect().height,
        );
        assert(
          toolbar === toolbarHeight &&
            (await densityButton.boundingBox()).height === toolbarHeight,
          `행과 도구 막대 조합 ${label}: ${toolbar}`,
        );
      }
      await root
        .getByRole("button", { name: "Column visibility", exact: true })
        .click();
      await page
        .getByRole("menuitemcheckbox", { name: "회사", exact: true })
        .click();
      assert((await root.locator("thead th").count()) === 4, "열 표시 메뉴");
      await page
        .getByRole("menuitemcheckbox", { name: "이름", exact: true })
        .click();
      assert(
        await page
          .getByRole("menuitemcheckbox", { name: "수량", exact: true })
          .isDisabled(),
        "마지막 열 숨김 차단",
      );
      await page
        .getByRole("menuitemcheckbox", { name: "이름", exact: true })
        .click();
      await page
        .getByRole("menuitemcheckbox", { name: "회사", exact: true })
        .click();
      await page.keyboard.press("Escape");
      assert(
        JSON.parse(await page.getByTestId("data-table-settings").textContent())
          .hidden.length === 0,
        "열 설정 이벤트",
      );
      await root.getByRole("button", { name: "표 작업", exact: true }).click();
      await page
        .getByRole("menuitem", { name: "작업 실행", exact: true })
        .click();
      assert(
        (await page.getByTestId("data-table-menu-actions").textContent()) ===
          "1",
        "도구 모음 더보기 행동",
      );
      assert(
        (await root
          .locator("thead th")
          .last()
          .evaluate((node) => getComputedStyle(node).textAlign)) === "end",
        "명시한 머리글 end 정렬",
      );
      assert(
        (await root
          .locator("tbody tr[data-row-id] td")
          .last()
          .evaluate((node) => getComputedStyle(node).textAlign)) === "end",
        "명시한 본문 end 정렬",
      );
      await root
        .locator("thead th")
        .nth(1)
        .click({ position: { x: 2, y: 2 } });
      await root
        .locator('tr[data-row-id="a"] td[data-row-selection]')
        .click({ position: { x: 2, y: 2 } });
      assert(
        (await selected("data-table-selection")).length === 0,
        "공용 원본은 선택 칸의 빈 영역으로 선택을 바꾸지 않음",
      );
      const sortHeader = root.locator("thead th").nth(2);
      await sortHeader.getByRole("button").focus();
      await page.keyboard.press("Space");
      assert((await ids()).join() === "c,b,a,d", "Space 오름차순");
      assert(
        (await sortHeader.getAttribute("aria-sort")) === "ascending",
        "aria-sort 오름차순",
      );
      const sortStyles = await sortHeader
        .getByRole("button")
        .evaluate((node) => ({
          lineHeight: getComputedStyle(node).lineHeight,
          duration: getComputedStyle(node.querySelector("svg"))
            .transitionDuration,
          easing: getComputedStyle(node.querySelector("svg"))
            .transitionTimingFunction,
        }));
      assert(
        sortStyles.lineHeight === "14px" &&
          sortStyles.duration === "0.25s" &&
          sortStyles.easing === "cubic-bezier(0.5, 0, 0.1, 1)",
        `고정 원본의 정렬 글자와 아이콘 모션 ${JSON.stringify(sortStyles)}`,
      );

      await page.keyboard.press("Enter");
      assert((await ids()).join() === "d,a,b,c", "Enter 내림차순");
      await page.keyboard.press("Enter");
      assert((await ids()).join() === "a,b,c,d", "정렬 해제");
      await page.getByLabel("정렬 취소", { exact: true }).check();
      await sortHeader.getByRole("button").click();
      assert((await ids()).join() === "a,b,c,d", "취소한 정렬은 적용되지 않음");
      assert(
        (await page.getByTestId("data-table-events").textContent()).includes(
          "sort:name:ascending:sort",
        ),
        "취소 가능한 sort 이벤트 이름과 값",
      );
      await page.getByLabel("정렬 취소", { exact: true }).uncheck();
      await root.locator('tr[data-row-id="a"] label').click();
      await root
        .locator('tr[data-row-id="c"] label')
        .click({ modifiers: ["Shift"] });
      assert(
        (await selected("data-table-selection")).join() === "a,b,c",
        "Shift 범위 선택",
      );
      assert(
        (await root.locator('tr[data-row-id="d"] input').count()) === 0,
        "선택 제외 행",
      );
      await root.getByRole("button", { name: "Cancel", exact: true }).click();
      assert(
        (await selected("data-table-selection")).length === 0,
        "문맥으로 일괄 선택 취소",
      );
      assert(
        await root
          .getByRole("region", { name: "data table toolbar" })
          .evaluate((node) => node === document.activeElement),
        "취소 뒤 도구모음 포커스",
      );
      await root.locator('tr[data-row-id="a"] label').click();
      const selectAll = root.getByRole("checkbox", {
        name: "Select all rows",
        exact: true,
      });
      assert(
        await selectAll.evaluate((node) => node.indeterminate),
        "전체 선택의 혼합 상태",
      );
      await root.locator("thead label").click();
      assert(
        (await selected("data-table-selection")).length === 0,
        "원본 일부 선택에서 전체 해제",
      );
      await root.locator("thead label").click();
      assert(
        (await selected("data-table-selection")).length === 3,
        "전체 선택의 제외 행 보존",
      );
      await root.getByRole("button", { name: "Cancel", exact: true }).click();
      await page.getByLabel("확장 콜백에서 바꾸기", { exact: true }).check();
      await root
        .getByRole("button", { name: "Expand current row", exact: true })
        .first()
        .click();
      assert(
        (await selected("data-table-expanded")).join() === "b",
        "행 확장 콜백의 쓰기를 보존",
      );
      assert(
        (await page.getByTestId("data-table-events").textContent()).includes(
          'expand:a:true:["a"]',
        ),
        "행 확장 콜백은 갱신한 바인딩을 읽음",
      );
      await root
        .getByRole("button", { name: "Expand all rows", exact: true })
        .click();
      assert(
        (await selected("data-table-expanded")).length === 0,
        "전체 확장 콜백의 쓰기를 보존",
      );
      assert(
        (await page.getByTestId("data-table-events").textContent()).includes(
          'expand-header:true:["b","a","c"]',
        ),
        "전체 확장 콜백은 갱신한 바인딩을 읽음",
      );
      await page.getByLabel("확장 콜백에서 바꾸기", { exact: true }).uncheck();
      await root
        .getByRole("button", { name: "Expand current row", exact: true })
        .first()
        .click();
      assert(
        await root
          .getByRole("link", { name: "다람 확장 내용", exact: true })
          .isVisible(),
        "행 확장 snippet",
      );
      await root
        .getByRole("button", { name: "Expand all rows", exact: true })
        .click();
      assert(
        (await selected("data-table-expanded")).length === 3,
        "전체 확장의 제외 행 보존",
      );
      await root
        .getByRole("button", { name: "Collapse all rows", exact: true })
        .click();
      const search = root.getByRole("searchbox", {
        name: "표 검색",
        exact: true,
      });
      await search.fill("바른");
      assert((await ids()).join() === "a,c", "중첩 키 기본 검색");
      await page
        .getByRole("button", { name: "필터 방식 remove", exact: true })
        .click();
      assert(
        (await body().count()) === 4 && (await ids()).join() === "a,c",
        "hide 전략 DOM 보존",
      );
      await root
        .getByRole("button", { name: "Clear search input", exact: true })
        .click();
      assert((await ids()).length === 4, "검색 지우기");
      await page
        .getByRole("button", { name: "회사 열 표시 전환", exact: true })
        .click();
      await search.fill("바른");
      assert((await ids()).length === 0, "숨긴 열은 기본 검색에서 제외");
      await root
        .getByRole("button", { name: "Clear search input", exact: true })
        .click();
      await page
        .getByRole("button", { name: "회사 열 표시 전환", exact: true })
        .click();
      await page
        .getByRole("button", { name: "쪽 나누기 false", exact: true })
        .click();
      assert((await ids()).join() === "a,b", "첫 쪽");
      await page
        .getByRole("button", { name: "다음 쪽 1", exact: true })
        .click();
      assert((await ids()).join() === "c,d", "둘째 쪽");
      const radio = page
        .getByTestId("data-table-radio")
        .getByRole("radio")
        .first();
      await radio.focus();
      await page.keyboard.press("Space");
      assert(
        (await selected("data-table-radio-selection")).join() === "a",
        "단일 선택",
      );
      await page
        .getByTestId("data-table-radio")
        .locator("label")
        .first()
        .click();
      assert(
        (await selected("data-table-radio-selection")).length === 0,
        "선택한 라디오 다시 해제",
      );
      await page
        .getByRole("button", { name: "가상화 false", exact: true })
        .click();
      const virtualRoot = page.getByTestId("data-table-virtual");
      const scroll = virtualRoot
        .locator(".cf-data-table-container > div")
        .last();
      assert(
        (await virtualRoot.locator("tr[data-row-id]").count()) < 20,
        "가상화 DOM 한정",
      );
      await scroll.evaluate((node) => {
        node.scrollTop = node.scrollHeight;
      });
      await page.waitForFunction(() =>
        document.querySelector(
          '[data-testid="data-table-virtual"] tr[data-row-id="v499"]',
        ),
      );
      assert(
        (await page.getByTestId("data-table-scroll-events").textContent()) ===
          "1",
        "가상 목록 끝 이벤트",
      );
      await page
        .getByRole("button", { name: "고정 머리글 true", exact: true })
        .click();
      await scroll.evaluate((node) => {
        node.scrollTop = 0;
      });
      await page.waitForFunction(() =>
        document.querySelector(
          '[data-testid="data-table-virtual"] tr[data-row-id="v0"]',
        ),
      );
      for (const [size, height] of [
        ["compact", 24],
        ["short", 32],
        ["md", 40],
        ["medium", 40],
        ["lg", 48],
        ["tall", 64],
      ]) {
        const sizeRoot = page.getByTestId(`data-table-size-${size}`);
        assert(
          (await sizeRoot
            .locator("thead th")
            .evaluate((node) => getComputedStyle(node).textAlign)) === "start",
          `기본 머리글 start 정렬 ${size}`,
        );
        const heights = await sizeRoot
          .locator("tr")
          .evaluateAll((nodes) =>
            nodes.map((node) => node.getBoundingClientRect().height),
          );
        assert(
          heights.every((value) => value === height),
          `${size} 행 높이 ${heights}`,
        );
      }
      const rawTable = page.getByTestId("data-table-refresh");
      await rawTable
        .getByRole("button", { name: "행 다시 계산", exact: true })
        .click();
      assert(
        (await rawTable.locator("tbody td").textContent()) === "2",
        "일반 객체 변경 뒤 refreshRow",
      );
      await rawTable
        .getByRole("button", { name: "셀 다시 계산", exact: true })
        .click();
      assert(
        (await rawTable.locator("tbody td").textContent()) === "3",
        "일반 객체 변경 뒤 refreshCells",
      );
      const named = page
        .getByTestId("data-table-standalone")
        .getByRole("table", { name: "조합 표", exact: true });
      assert((await named.count()) === 1, "하위 부품 제목 문맥");
      assert(
        (await named
          .locator("..")
          .evaluate((node) => getComputedStyle(node).maxBlockSize)) === "300px",
        "고정 표의 원본 기본 최대 높이",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      const contextTable = page.getByTestId("data-table-context");
      await contextTable.locator("thead th").nth(1).click();
      let contextCounts = JSON.parse(
        await page.getByTestId("data-table-context-events").textContent(),
      );
      assert(
        contextCounts.header === 0 &&
          contextCounts.cell === 0 &&
          contextCounts.row === 0,
        "빈 머리글은 클릭 이벤트를 내보내지 않음",
      );
      await contextTable
        .getByRole("button", { name: "행 메뉴", exact: true })
        .click();
      await page
        .getByRole("menuitem", { name: "행 작업", exact: true })
        .click();
      contextCounts = JSON.parse(
        await page.getByTestId("data-table-context-events").textContent(),
      );
      assert(
        contextCounts.row === 0 && contextCounts.cell === 0,
        "빈 메뉴 셀 조작은 행 클릭을 내보내지 않음",
      );
      await contextTable
        .getByRole("textbox", { name: "문맥 입력 true", exact: true })
        .click();
      contextCounts = JSON.parse(
        await page.getByTestId("data-table-context-events").textContent(),
      );
      assert(
        contextCounts.cell === 1 &&
          contextCounts.row === 1 &&
          contextCounts.events.join() === "cell,row",
        "일반 입력 셀의 원본 클릭 이벤트와 순서",
      );
      const expectedMetadata = {
        empty: false,
        columnMenu: true,
        columnAlign: "end",
      };
      assert(
        JSON.stringify(
          JSON.parse(
            await contextTable
              .locator("[data-slot-metadata]")
              .getAttribute("data-slot-metadata"),
          ),
        ) === JSON.stringify(expectedMetadata),
        "cell snippet 메타데이터",
      );
      assert(
        JSON.stringify(
          JSON.parse(
            await page.getByTestId("data-table-context-meta").textContent(),
          ),
        ) === JSON.stringify(expectedMetadata),
        "click:cell 메타데이터",
      );
      await contextTable.locator('label[for="context-input-true"]').click();
      contextCounts = JSON.parse(
        await page.getByTestId("data-table-context-events").textContent(),
      );
      assert(
        contextCounts.cell === 3 && contextCounts.row === 3,
        "일반 label과 연결 input 클릭 전달",
      );
      await contextTable
        .getByRole("button", { name: "문맥 행 교체", exact: true })
        .click();
      assert(
        (await contextTable
          .getByRole("textbox", { name: "문맥 입력 false", exact: true })
          .inputValue()) === "문맥 교체",
        "public tableRows.set 쓰기 표시",
      );
      await contextTable
        .getByRole("button", { name: "문맥 행 갱신", exact: true })
        .click();
      assert(
        (await contextTable
          .getByRole("textbox", { name: "문맥 입력 false", exact: true })
          .inputValue()) === "문맥 갱신",
        "public tableRows.update 쓰기 표시",
      );
      await contextTable.locator("tbody td[data-row-selection] label").click();
      assert(
        JSON.stringify(await selected("data-table-context-selected")) ===
          "[false]",
        "boolean ID 선택 값을 보존",
      );
      await contextTable
        .getByRole("button", { name: "문맥 원본 검색", exact: true })
        .click();
      assert(
        (await contextTable
          .getByRole("textbox", { name: "문맥 입력 true", exact: true })
          .inputValue()) === "원래 입력",
        "filterRows는 원본 props 행에서 복원",
      );
      assert(
        JSON.stringify(await selected("data-table-context-selected")) ===
          "[false]",
        "public 행 교체·검색 뒤 목록 밖 ID 보존",
      );
      await root.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `/tmp/careflow-data-table-${width}-${theme}.png`,
        scale: "css",
      });
      result.push({ width, theme });
    }
  assert(errors.length === 0, errors.join("\n"));
  return { checked: result, errors };
}
