// 실제 키보드 조작과 합성 조합 이벤트를 나누어 검증한다.
export default async function checkComposition(page) {
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const check = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  const focused = (node) =>
    node.evaluate((n) => n === n.ownerDocument.activeElement);
  const composing = async (target, key = "Enter", legacy = false) =>
    target.evaluate(
      (node, { key, legacy }) => {
        const event = new globalThis.KeyboardEvent("keydown", {
          key,
          bubbles: true,
          cancelable: true,
          isComposing: !legacy,
          keyCode: legacy ? 229 : 0,
        });
        node.dispatchEvent(event);
        return !event.defaultPrevented;
      },
      { key, legacy },
    );
  const widths = [390, 768, 1280];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const name of ["일반 입력", "기본 대화상자"]) {
      await page.reload();
      const dialog = page.getByRole("dialog");
      const actions = page.getByTestId("actions");
      await button(name).click();
      await dialog.waitFor();
      const search = dialog.getByRole("searchbox");
      await search.fill("나무");
      check(
        (await composing(search)) && (await composing(search, "Enter", true)),
        "조합 확정 취소",
      );
      check(
        (await actions.textContent()) === "0/0",
        "조합 중 검색 또는 모달 제출",
      );
      await search.press("Enter");
      check(
        (await actions.textContent()) === "1/0",
        "검색 1회에 모달 제출 없음",
      );
      await search.press("Escape");
      check(
        (await search.inputValue()) === "" && (await dialog.isVisible()),
        "검색 지우기",
      );
      for (const label of ["단일 선택", "검색 선택", "다중 선택"]) {
        const field = dialog.getByRole("combobox", { name: label });
        await field.focus();
        await field.press("ArrowDown");
        await page.getByRole("listbox").getByRole("option").first().waitFor();
        check(
          (await composing(field)) && (await composing(field, "Escape")),
          label + " 조합 취소",
        );
        check(
          (await field.getAttribute("aria-expanded")) === "true",
          label + " 조합 중 닫힘",
        );
        await field.press("Escape");
        await page
          .getByRole("listbox")
          .getByRole("option")
          .first()
          .waitFor({ state: "hidden" });
        check(
          (await dialog.isVisible()) && (await focused(field)),
          label + "만 닫고 포커스 복귀",
        );
      }
      const day = dialog.getByRole("textbox", { name: "날짜" });
      await day.click();
      const calendar = page.locator(".flatpickr-calendar.open");
      await calendar.waitFor();
      await page.keyboard.press("Escape");
      await calendar.waitFor({ state: "hidden" });
      check(
        (await dialog.isVisible()) && (await focused(day)),
        "달력만 닫고 날짜로 복귀",
      );
      const tip = button("자세히");
      await tip.click();
      const help = page.getByRole("link", { name: "도움말" });
      await help.focus();
      await page.keyboard.press("Escape");
      await help.waitFor({ state: "hidden" });
      check(await focused(tip), "설명만 닫고 포커스 복귀");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      check(await focused(button(name)), "모달 종료 후 포커스 복귀");
    }
    const input = page.getByLabel("항목 입력");
    await input.press("Enter");
    await input.waitFor({ state: "hidden" });
    await page.waitForFunction(
      () =>
        globalThis.document.activeElement?.textContent?.trim() === "첫 항목",
    );
    check(await focused(button("첫 항목")), "닫힌 본문에서 초점 복귀");
    const track = page.locator("[data-toggle-track]");
    const before = await track.boundingBox();
    await track.click();
    check(
      (await track.boundingBox()).x === before.x,
      "긴 레이블의 스위치 이동",
    );
    const bar = page.getByRole("progressbar");
    check(!(await bar.getAttribute("aria-valuenow")), "미확정 진행률");
    await button("진행률 표시").click();
    check((await bar.getAttribute("aria-valuenow")) === "40", "진행률 갱신");
    await button("다시 시작").click();
    await page.waitForTimeout(200);
    check(
      (await page.getByTestId("completed").textContent()) === "0",
      "이전 완료 알림",
    );
    const reset = async () => {
      const title = page.getByLabel("제목", { exact: true });
      const region = page.getByLabel("지역", { exact: true });
      check(
        (await title.inputValue()) === "가람" &&
          (await region.inputValue()) === "동부",
        "폼의 첫 표시",
      );
      await title.fill("수정");
      await region.selectOption("서부");
      await button("초기화").click();
      return [await title.inputValue(), await region.inputValue()];
    };
    const url = page.url();
    const actual = await reset();
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=original-reset",
    );
    const original = await reset();
    check(
      actual[0] === original[0] && actual[1] === original[1],
      "고정 Svelte의 폼 초기화 결과 " + JSON.stringify({ original, actual }),
    );
    await page.goto(url);
  }
  check(errors.length === 0, errors.join(" | "));
  return widths;
}
