// AI 설명과 호출자 소유 선택·검색어·복원을 실제 목록 조작과 분리해 확인한다.
export default async function checkDropdownAI(page) {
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
  const check = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("dropdown-ai-state").textContent());
  const activate = async (target) => {
    await target.focus();
    await target.press("Enter");
  };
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
  const gradient = (field) =>
    field
      .locator("xpath=ancestor::*[@data-list-box][1]")
      .evaluate((node) => getComputedStyle(node).backgroundImage);
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=dropdown-ai",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const dropdown = page.getByRole("combobox", {
        name: "AI 담당자 선택",
        exact: true,
      });
      const combo = page.getByRole("combobox", {
        name: "AI 담당자 검색",
        exact: true,
      });
      const single = page.getByRole("region", {
        name: "AI 단일 선택",
        exact: true,
      });
      const search = page.getByRole("region", {
        name: "AI 검색 선택",
        exact: true,
      });
      await dropdown.waitFor();
      await settle();
      const dropdownNode = await dropdown.elementHandle(),
        comboNode = await combo.elementHandle();
      assert(
        (await state()).dropdownRef && (await state()).comboRef,
        "두 공개 ref",
      );
      for (const region of [single, search])
        assert(
          await region
            .locator(".cf-ai-label__button")
            .evaluate((node) => node.getBoundingClientRect().width === 16),
          "자식 lg를 mini로 정규화",
        );
      assert(
        (await gradient(dropdown)).includes("linear-gradient") &&
          (await gradient(combo)).includes("linear-gradient"),
        "선택과 검색의 AI 표면",
      );
      await check("AI 장식 표시").uncheck();
      assert(
        (await dropdown.evaluate(
          (node, saved) => node === saved,
          dropdownNode,
        )) &&
          (await combo.evaluate((node, saved) => node === saved, comboNode)),
        "장식 변경에도 실제 필드 유지",
      );
      assert(
        (await gradient(dropdown)) === "none" &&
          (await gradient(combo)) === "none",
        "장식 제거 후 일반 표면",
      );
      await check("AI 장식 표시").check();

      const explain = single.getByRole("button", {
        name: "AI 담당자 제안 근거",
        exact: true,
      });
      await activate(explain);
      await single
        .locator(".cf-ai-label-content")
        .waitFor({ state: "visible" });
      await button("담당자 근거 확인").click();
      assert(
        (await state()).actions === 1 &&
          (await state()).selected === "original" &&
          (await dropdown.getAttribute("aria-expanded")) === "false",
        "AI 설명 행동은 목록 선택·열림을 변경하지 않음",
      );
      await explain.press("Escape");
      assert(
        await explain.evaluate((node) => node === document.activeElement),
        "AI Escape의 자식 포커스 처리",
      );
      await dropdown.click();
      await page
        .getByRole("listbox", { name: "AI 담당자 선택", exact: true })
        .getByRole("option", { name: "직접 선택", exact: true })
        .click();
      assert(
        (await state()).dropdownEdited && (await gradient(dropdown)) === "none",
        "호출자의 선택 비교가 수정 상태를 소유",
      );
      await activate(button("목록 이벤트 비우기"));
      await activate(
        single.getByRole("button", { name: "AI 담당자 복원", exact: true }),
      );
      assert(
        (await state()).selected === "original" &&
          (await state()).dropdownReverts === 1 &&
          (await state()).events.length === 0,
        "호출자의 ID 복원은 새 선택 이벤트를 만들지 않음",
      );
      await combo.fill("직접 입력");
      await combo.press("Escape");
      await combo.blur();
      assert((await state()).comboEdited, "자유 검색어의 수정 비교");
      await activate(button("목록 이벤트 비우기"));
      await activate(
        search.getByRole("button", { name: "AI 검색값 복원", exact: true }),
      );
      await settle();
      assert(
        (await state()).value === "AI 제안" &&
          (await state()).comboSelected === "original" &&
          (await state()).comboReverts === 1,
        "호출자가 ID와 검색어를 함께 복원",
      );
      assert(
        !(await state()).events.some((event) =>
          /:(input|change|clear|close)/.test(event),
        ),
        "복원에서 입력·변경·해제·닫기 이벤트를 합성하지 않음",
      );
      assert(
        await combo.evaluate((node, saved) => node === saved, comboNode),
        "복원 뒤 같은 네이티브 input",
      );
      await activate(button("AI 목록 폼 값"));
      assert(
        JSON.stringify((await state()).serialized) ===
          '[["driver","original"],["driverSearch","AI 제안"]]',
        "Dropdown ID와 ComboBox 검색어의 실제 FormData",
      );

      await check("목록 비활성").check();
      assert(
        (await dropdown.isDisabled()) &&
          (await combo.isDisabled()) &&
          (await explain.isEnabled()),
        "입력 disabled는 AI 자식에 자동 전파되지 않음",
      );
      await check("AI disabled 전달").check();
      await activate(button("외부 선택 지정"));
      assert(
        (await single
          .getByRole("button", { name: "AI 담당자 복원", exact: true })
          .isDisabled()) &&
          (await search
            .getByRole("button", { name: "AI 검색값 복원", exact: true })
            .isDisabled()),
        "되돌리기의 native disabled",
      );
      await check("AI disabled 전달").uncheck();
      await activate(button("AI 기준값 지정"));
      await check("목록 비활성").uncheck();
      await check("목록 읽기 전용").check();
      await dropdown.click();
      await combo.focus();
      await combo.pressSequentially("blocked");
      assert(
        (await dropdown.getAttribute("aria-expanded")) === "false" &&
          (await combo.inputValue()) === "AI 제안" &&
          (await explain.isEnabled()),
        "읽기 전용 선택·검색과 독립적인 AI 설명",
      );
      await check("목록 읽기 전용").uncheck();
      await check("목록 오류").check();
      await check("목록 경고").check();
      assert(
        (await dropdown.getAttribute("aria-invalid")) === "true" &&
          (await combo.getAttribute("aria-errormessage")) ===
            "error-interactive-combo-ai",
        "오류 우선과 실제 오류 ID",
      );
      await check("Fluid 목록").check();
      await settle();
      assert(
        (await dropdown.boundingBox()).height === 64 &&
          (
            await combo
              .locator("xpath=ancestor::*[@data-list-box][1]")
              .boundingBox()
          ).height === 64,
        "AI Fluid의 원래 높이",
      );
      await check("Fluid 목록").uncheck();
      await check("목록 오류").uncheck();
      await check("목록 경고").uncheck();
      for (const region of [single, search]) {
        const ai = await region
          .locator(".cf-ai-label button")
          .first()
          .boundingBox();
        const clear = await region
          .getByRole("button", { name: "Clear selected item", exact: true })
          .boundingBox();
        assert(
          ai.x + ai.width <= clear.x || clear.x + clear.width <= ai.x,
          "AI와 선택 해제의 조작 영역이 겹치지 않음",
        );
      }
      await activate(button("긴 AI 선택 지정"));
      const longText = await dropdown
        .locator(":scope > span")
        .first()
        .boundingBox();
      const longAI = await single
        .locator(".cf-ai-label button")
        .first()
        .boundingBox();
      assert(
        longText.x + longText.width <= longAI.x,
        "긴 선택 표시가 AI와 해제 공간을 침범하지 않음",
      );
      await activate(button("AI 기준값 지정"));
      for (const current of ["dropdown", "combo"]) {
        await page
          .getByLabel("AI 목록 원본", { exact: true })
          .selectOption(current);
        const probe = page.getByTestId("dropdown-ai-probe");
        for (const mode of ["ai", "slug", "both"]) {
          await page
            .getByLabel("목록 장식 방식", { exact: true })
            .selectOption(mode);
          assert(
            (await probe.locator(".cf-ai-label").count()) === 1 &&
              (await probe
                .getByRole("button", {
                  name: "AI Show information",
                  exact: true,
                })
                .count()) === 1,
            "slug 우선권과 단일 AI",
          );
        }
        for (const mode of [
          "generic",
          "generic-text",
          "generic-button",
          "slug-generic",
          "empty",
          "none",
        ]) {
          await page
            .getByLabel("목록 장식 방식", { exact: true })
            .selectOption(mode);
          assert(
            (await probe.locator(".cf-ai-label").count()) === 0,
            "일반·빈 장식은 AI 아님",
          );
          if (mode === "generic-button") {
            const generic = probe.getByRole("button", {
              name: "일반 장식",
              exact: true,
            });
            await activate(generic);
            assert(
              (await probe
                .getByRole("combobox")
                .getAttribute("aria-expanded")) === "false",
              "일반 장식 버튼은 필드 버튼과 중첩되지 않음",
            );
          }
        }
        await page
          .getByLabel("목록 장식 방식", { exact: true })
          .selectOption("wrapped");
        assert(
          await probe
            .locator(".cf-ai-label__button")
            .evaluate((node) => node.getBoundingClientRect().width === 16),
          "문서화한 snippet 하위 크기 문맥",
        );
        await page
          .getByLabel("목록 장식 방식", { exact: true })
          .selectOption("inline-ai");
        assert(
          (await probe
            .locator(".cf-ai-label__button")
            .getAttribute("data-ai-label-kind")) === "inline",
          "호출자의 AI 종류 보존",
        );
      }
      await page
        .getByLabel("목록 장식 방식", { exact: true })
        .selectOption("ai");
      await activate(explain);
      await check("목록 표시").uncheck();
      assert(
        (await single.count()) === 0 &&
          !(await state()).dropdownRef &&
          !(await state()).comboRef,
        "열린 AI와 필드의 제거 수명",
      );
      await check("목록 표시").check();
      assert(
        (await combo.inputValue()) === "AI 제안",
        "재표시가 호출자 검색값 보존",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await settle();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "AI 목록 RTL 가로 넘침 없음",
      );
      await single.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `output/playwright/dropdown-ai-${width}-${theme}.png`,
        fullPage: false,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, "오류·경고: " + errors.join(" | "));
  return { results, errors };
}
