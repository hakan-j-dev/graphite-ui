// 원본의 조작 조합과 별도 열 필터를 함께 사용할 때 이벤트와 초점이 섞이지 않아야 한다.
export default async function tableActions(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(3500);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const check = (ok, label) => {
    if (!ok) throw new Error(label);
  };
  const table = page.getByRole("table", { name: "목록" });
  const cell = (name) => table.getByRole("cell", { name, exact: true });
  const filter = button("그룹 필터");
  const header = table.getByRole("columnheader").nth(3);
  const item = (name) => page.getByRole("menuitem", { name, exact: true });
  const out = page.getByTestId("action-result");
  const widths = [390, 768, 1280];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 850 });
    await page.reload();
    await table.waitFor();
    check(
      await table.evaluate((node) => {
        const cell = node.querySelector("tbody td[data-cell-index]");
        const previous = node.getAttribute("data-layer");
        const match = [1, 2, 3].every((level) => {
          node.dataset.layer = String(level);
          const style = globalThis.getComputedStyle(cell);
          const probe = node.ownerDocument.createElement("span");
          probe.style.color = "var(--cds-border-subtle-0" + level + ")";
          cell.append(probe);
          const equal =
            style.borderBottomColor ===
            globalThis.getComputedStyle(probe).color;
          probe.remove();
          return equal;
        });
        if (previous === null) node.removeAttribute("data-layer");
        else node.setAttribute("data-layer", previous);
        return match;
      }),
      "표 레이어별 행 구분선",
    );
    check(
      (await table.getByRole("row").count()) === 3,
      "접힌 내용의 빈 행은 접근성 트리에서 제외",
    );
    check((await table.locator("button button").count()) === 0, "버튼 중첩");
    check(
      await table.evaluate(
        (t) =>
          t.ownerDocument.documentElement.scrollWidth <=
            globalThis.innerWidth &&
          [...t.querySelectorAll("tr")].every((row) => {
            const cells = [...row.querySelectorAll("button, label")]
              .map((n) => n.getBoundingClientRect())
              .filter((r) => r.width)
              .sort((a, b) => a.left - b.left);
            return cells.every(
              (r, i) => !i || r.left >= cells[i - 1].right - 0.5,
            );
          }),
      ),
      width + "px 조작 영역 겹침 또는 문서 넘침",
    );
    await button("다음 페이지").click();
    await cell("라온").waitFor();
    await filter.click();
    await item("동부").waitFor();
    await page.keyboard.press("Escape");
    check(
      await filter.evaluate((n) => n === n.ownerDocument.activeElement),
      "닫은 뒤 필터 포커스",
    );
    await filter.press("Enter");
    await item("동부").waitFor();
    await page.keyboard.press("ArrowDown");
    check(
      await item("동부").evaluate((n) => n === n.ownerDocument.activeElement),
      "열 필터 항목 키보드 이동",
    );
    await page.keyboard.press("Enter");
    await button("그룹 필터, 동부").waitFor();
    await page.evaluate(
      () =>
        new Promise((r) =>
          globalThis.requestAnimationFrame(() =>
            globalThis.requestAnimationFrame(r),
          ),
        ),
    );
    check(
      await button("그룹 필터, 동부").evaluate(
        (n) => n === n.ownerDocument.activeElement,
      ),
      "열 필터 적용 후 키보드 포커스 복귀",
    );
    await cell("나무").waitFor();
    check(
      !(await cell("다람").count()) &&
        (await header.getAttribute("aria-sort")) === "none",
      "필터 적용과 페이지 초기화",
    );
    await header.getByRole("button").first().click();
    check((await header.getAttribute("aria-sort")) === "ascending", "정렬");
    await button("그룹 필터, 동부").click();
    await item("필터 해제").click();
    check(
      (await header.getAttribute("aria-sort")) === "ascending",
      "필터와 정렬 독립",
    );
    const sort = header.getByRole("button").first();
    await sort.press("Enter");
    check(
      (await header.getAttribute("aria-sort")) === "descending" &&
        (await sort.getAttribute("title")) ===
          "Clear sorting for this column" &&
        (await header
          .getByRole("button", { name: /Clear sorting for this column/ })
          .count()) === 1,
      "내림차순 다음은 정렬 해제",
    );
    await sort.press("Enter");
    check(
      (await header.getAttribute("aria-sort")) === "none",
      "세 번째 정렬은 순서를 복원",
    );
    const always = table.getByRole("columnheader").nth(4);
    const countSort = always.getByRole("button").first();
    await countSort.press("Enter");
    await countSort.press("Enter");
    check(
      (await always.getAttribute("aria-sort")) === "descending" &&
        (await countSort.getAttribute("title")) ===
          "Sort rows by this header in ascending order",
      "고정 순환은 오름차순을 안내",
    );
    await countSort.press("Enter");
    check(
      (await always.getAttribute("aria-sort")) === "ascending",
      "고정 순환의 다음 동작",
    );
    await sort.press("Enter");
    await button("나무 편집").click();
    check((await out.textContent()) === "나무 편집", "행 클릭 전파");
    await button("나무 더보기").click();
    await item("내보내기").click();
    check((await out.textContent()) === "나무 내보내기", "행 작업");
    await button("Expand current row").first().click();
    check(
      (await table
        .locator("[data-child-row]:not([inert]):visible td")
        .getAttribute("colspan")) === "6",
      "확장 열 수",
    );
    await table.locator("tbody label").first().click();
    await button("취소").waitFor();
    check(
      (await table.locator("[data-table-row-actions] [inert]").count()) === 2 &&
        !(await button("추가").isVisible()),
      "일괄 작업 중 행 작업 비활성",
    );
    await button("내보내기").click();
    check((await out.textContent()) === "1개 내보내기", "선택 행 개수");
    await button("다음 페이지").click();
    await cell("라온").waitFor();
    await table.locator("tbody label").first().click();
    await button("내보내기").click();
    check(
      (await out.textContent()) === "2개 내보내기",
      "페이지 이동 후 선택 누적",
    );
    await button("이전 페이지").click();
    await cell("나무").waitFor();
    check(
      await table.locator("tbody input[type=checkbox]").first().isChecked(),
      "이전 페이지 선택 복원",
    );
    await button("취소").click();
    await button("나무 편집").waitFor();
    const search = page.getByPlaceholder("이름 검색");
    await button("이름 검색").click();
    await search.fill("없음");
    await page.getByText("검색 결과가 없습니다.").waitFor();
    await search.fill("다람");
    await cell("다람").waitFor();
    check(
      (await table.locator("tbody tr[data-row-index]").count()) === 1,
      "검색 초기화",
    );
  }
  await page.goto(page.url() + "&custom-sort");
  const translated = header.getByRole("button").first();
  for (const [direction, label] of [
    ["none", "오름차순 정렬"],
    ["ascending", "내림차순 정렬"],
    ["descending", "정렬 해제"],
  ]) {
    check(
      (await header.getAttribute("aria-sort")) === direction &&
        (await translated.getAttribute("title")) === label &&
        (await header
          .getByRole("button", { name: new RegExp(label) })
          .isVisible()),
      "현재 상태와 다음 정렬 동작의 번역 " + direction,
    );
    await translated.press("Enter");
  }
  check(
    (await header.getAttribute("aria-sort")) === "none",
    "번역한 해제 동작",
  );
  check(!errors.length, errors.join(" | "));
  return widths;
}
