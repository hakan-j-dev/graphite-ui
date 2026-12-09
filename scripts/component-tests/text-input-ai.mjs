// AI 장식만 바뀔 때 값·네이티브 입력·폼·업무와 독립적인 설명 동작을 확인한다.
export default async function checkTextInputAI(page) {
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
  const state = async () =>
    JSON.parse(await page.getByTestId("input-ai-state").textContent());
  const check = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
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
    field.evaluate((node) => getComputedStyle(node).backgroundImage);
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=text-input-ai",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const input = page.getByRole("textbox", { name: "AI 제목", exact: true });
      const area = page.getByRole("textbox", { name: "AI 설명", exact: true });
      const inputRegion = page.getByRole("region", {
        name: "한 줄 AI 입력",
        exact: true,
      });
      const areaRegion = page.getByRole("region", {
        name: "여러 줄 AI 입력",
        exact: true,
      });
      const inputAI = inputRegion.locator(".cf-ai-label");
      const areaAI = areaRegion.locator(".cf-ai-label");
      await input.waitFor();
      await settle();
      const inputNode = await input.elementHandle(),
        areaNode = await area.elementHandle();
      assert(
        (await state()).inputRef && (await state()).areaRef,
        "두 공개 DOM ref",
      );
      for (const ai of [inputAI, areaAI]) {
        assert(
          await ai
            .locator("button")
            .first()
            .evaluate((node) => node.getBoundingClientRect().width === 16),
          "큰 자식 크기를 mini로 정규화",
        );
      }
      assert(
        (await gradient(input)).includes("linear-gradient") &&
          (await gradient(area)).includes("linear-gradient"),
        "두 입력 AI 그라데이션",
      );
      await check("AI 장식 표시").uncheck();
      assert(
        await input.evaluate((node, original) => node === original, inputNode),
        "장식 해제 후 같은 input",
      );
      assert(
        await area.evaluate((node, original) => node === original, areaNode),
        "장식 해제 후 같은 textarea",
      );
      assert(
        (await gradient(input)) === "none" && (await gradient(area)) === "none",
        "장식 없는 입력은 AI 표면 없음",
      );
      await check("AI 장식 표시").check();

      const explain = inputRegion.getByRole("button", {
        name: "AI 제목 생성 근거",
        exact: true,
      });
      await explain.focus();
      await explain.press("Enter");
      await inputRegion
        .locator(".cf-ai-label-content")
        .waitFor({ state: "visible" });
      await button("제목 제안 확인").click();
      assert(
        (await state()).actions === 1 &&
          (await state()).value === "AI 제안 이름",
        "AI 설명 작업과 입력값 분리",
      );
      await explain.press("Escape");
      assert(
        await explain.evaluate((node) => node === document.activeElement),
        "AI Escape 후 트리거 포커스",
      );
      await input.fill("직접 수정한 이름");
      assert(
        (await state()).inputEdited &&
          (await state()).inputLog.at(-1).detail === (await state()).value &&
          (await state()).inputLog.at(-1).bound === (await state()).value,
        "input CustomEvent와 갱신한 바인딩",
      );
      assert(
        (await gradient(input)) === "none",
        "호출자가 수정 표시를 보내면 AI 그라데이션 해제",
      );
      await input.blur();
      const eventsBeforeRevert = (await state()).inputEvents;
      const changesBeforeRevert = (await state()).inputChanges;
      await inputRegion
        .getByRole("button", { name: "AI 제목 복원", exact: true })
        .press("Enter");
      assert(
        (await state()).value === "AI 제안 이름" &&
          (await state()).inputReverts === 1,
        "호출자의 AI 기준값 복원",
      );
      assert(
        (await state()).inputEvents === eventsBeforeRevert &&
          (await state()).inputChanges === changesBeforeRevert,
        "되돌리기는 가짜 input·change를 만들지 않음",
      );
      assert(
        await input.evaluate((node, original) => node === original, inputNode),
        "되돌린 뒤 입력 DOM 유지",
      );
      await area.fill("사용자가 수정한 설명\n다음 줄");
      await area.blur();
      const areaBefore = await state();
      await areaRegion
        .getByRole("button", { name: "AI 설명 복원", exact: true })
        .press("Space");
      assert(
        (await state()).area === "AI 제안 설명\n둘째 줄" &&
          (await state()).areaReverts === 1,
        "여러 줄 AI 기준값 복원",
      );
      assert(
        (await state()).areaEvents === areaBefore.areaEvents &&
          (await state()).areaChanges === areaBefore.areaChanges,
        "textarea 되돌리기도 네이티브 이벤트를 합성하지 않음",
      );

      await button("외부 값 지정").click();
      await check("되돌리기 onclick 재지정").check();
      await inputRegion
        .getByRole("button", { name: "AI 제목 복원", exact: true })
        .click();
      assert(
        (await state()).overrides === 1 &&
          (await state()).inputReverts === 1 &&
          (await state()).value === "외부 값",
        "AILabel의 onclick이 onrevertclick을 재지정하는 원본 우선권",
      );
      await check("되돌리기 onclick 재지정").uncheck();
      await button("AI 기준값 지정").click();
      await check("입력 비활성").check();
      assert(
        (await input.isDisabled()) &&
          (await area.isDisabled()) &&
          (await explain.isEnabled()),
        "입력 비활성이 AI 자식에 자동 전파되지 않음",
      );
      await check("AI disabled 전달").check();
      assert(
        (await explain.isEnabled()) &&
          (await inputAI
            .locator(".cf-ai-label-toggletip")
            .getAttribute("disabled")) !== null,
        "일반 AI의 disabled는 원본처럼 Toggletip span에만 전달",
      );
      await button("외부 값 지정").click();
      assert(
        (await inputRegion
          .getByRole("button", { name: "AI 제목 복원", exact: true })
          .isDisabled()) &&
          (await areaRegion
            .getByRole("button", { name: "AI 설명 복원", exact: true })
            .isDisabled()),
        "되돌리기 AI의 disabled는 native button에 적용",
      );
      await check("AI disabled 전달").uncheck();
      await button("AI 기준값 지정").click();
      await check("입력 비활성").uncheck();
      await check("입력 읽기 전용").check();
      await input.focus();
      await input.pressSequentially("입력 차단");
      assert(
        (await input.inputValue()) === "AI 제안 이름" &&
          (await explain.isEnabled()),
        "읽기 전용 값과 독립 AI 설명",
      );
      await check("입력 읽기 전용").uncheck();

      for (const [size, height] of [
        ["xs", 24],
        ["sm", 32],
        ["default", 40],
        ["xl", 48],
      ]) {
        await page
          .getByLabel("AI 입력 크기", { exact: true })
          .selectOption(size);
        assert(
          await input.evaluate(
            (node, expected) =>
              node.getBoundingClientRect().height === expected,
            height,
          ),
          "원본 입력 크기 유지",
        );
        assert(
          await explain.evaluate(
            (node) => node.getBoundingClientRect().width === 16,
          ),
          "부모 크기와 독립적인 mini",
        );
      }
      await check("입력 오류").check();
      await check("입력 경고").check();
      assert(
        (await input.getAttribute("aria-invalid")) === "true" &&
          (await area.getAttribute("aria-invalid")) === "true",
        "오류 우선과 원래 ARIA",
      );
      assert(
        await inputAI.evaluate(
          (node) => getComputedStyle(node).insetInlineEnd === "16px",
        ),
        "한 줄 상태 아이콘 옆 AI",
      );
      assert(
        await areaAI.evaluate(
          (node) => getComputedStyle(node).insetInlineEnd === "40px",
        ),
        "여러 줄 상태 아이콘 옆 AI",
      );
      await check("입력 Fluid").check();
      assert(
        await inputAI.evaluate((node) => getComputedStyle(node).top === "42px"),
        "Fluid AI의 원본 수직 위치",
      );
      assert(
        await areaAI.evaluate(
          (node) => getComputedStyle(node).insetInlineEnd === "16px",
        ),
        "Fluid TextArea 상태 AI 위치",
      );
      await check("한 줄 Inline").check();
      assert(
        await inputRegion
          .locator(".cf-text-input-wrapper")
          .evaluate(
            (node) =>
              !node.hasAttribute("data-fluid") &&
              node.hasAttribute("data-inline"),
          ),
        "고정 Svelte의 Inline 우선권 유지",
      );
      await check("한 줄 Inline").uncheck();
      await check("입력 Fluid").uncheck();
      await check("입력 오류").uncheck();
      await check("입력 경고").uncheck();

      await page
        .getByLabel("AI 소유 폼", { exact: true })
        .selectOption("input-ai-form-b");
      await page
        .getByLabel("AI 입력 이름", { exact: true })
        .selectOption("renamed-title");
      await button("외부 값 지정").click();
      await button("A 폼 초기화").click();
      assert(
        (await state()).value === "외부 값" &&
          (await state()).area === "외부 설명",
        "다른 폼의 reset은 동적 소유 입력에 영향 없음",
      );
      await button("AI 폼 값 확인").click();
      assert(
        (await state()).serialized.some(
          ([name, value]) => name === "renamed-title" && value === "외부 값",
        ) && !(await state()).serialized.some(([name]) => name === "ai-title"),
        "변경한 name과 실제 owning form의 FormData",
      );
      const beforeReset = await state();
      await button("B 폼 초기화").click();
      await page.waitForFunction(() => {
        const state = JSON.parse(
          document.querySelector('[data-testid="input-ai-state"]').textContent,
        );
        return state.value === "" && state.area === "";
      });
      assert(
        (await state()).inputEvents === beforeReset.inputEvents &&
          (await state()).areaEvents === beforeReset.areaEvents,
        "소유 폼 reset 후 두 바인딩 동기화와 이벤트 보존",
      );
      assert(
        (await state()).inputEdited && (await state()).areaEdited,
        "AI 수정 표시는 호출자 비교가 소유",
      );
      await inputRegion
        .getByRole("button", { name: "AI 제목 복원", exact: true })
        .click();
      await areaRegion
        .getByRole("button", { name: "AI 설명 복원", exact: true })
        .click();
      assert(
        await input.evaluate((node, original) => node === original, inputNode),
        "동적 폼·이름·reset에도 input 재생성 없음",
      );

      for (const component of ["input", "area"]) {
        await page
          .getByLabel("AI 원본 입력", { exact: true })
          .selectOption(component);
        const probe = page.getByTestId("input-ai-probe");
        for (const [mode, label] of [
          ["ai", "AI 설명"],
          ["slug", "이전 AI 이전 설명"],
          ["both", "이전 AI 이전 설명"],
        ]) {
          await page
            .getByLabel("AI 장식 방식", { exact: true })
            .selectOption(mode);
          assert(
            (await probe
              .getByRole("button", { name: label, exact: true })
              .count()) === 1,
            "slug 우선과 장식 복원",
          );
        }
        for (const mode of [
          "generic",
          "generic-text",
          "slug-generic",
          "empty",
          "none",
        ]) {
          await page
            .getByLabel("AI 장식 방식", { exact: true })
            .selectOption(mode);
          assert(
            (await probe.locator(".cf-ai-label").count()) === 0,
            "일반·빈 장식에 AI 표시 없음",
          );
          assert(
            await probe
              .locator("input,textarea")
              .evaluate(
                (node) => getComputedStyle(node).backgroundImage === "none",
              ),
            "일반 장식은 그라데이션 없음",
          );
          if (mode.startsWith("generic") || mode === "slug-generic")
            assert(
              (await probe.textContent()).includes("일반 장식"),
              "일반 element와 텍스트 장식을 보존",
            );
        }
        await page
          .getByLabel("AI 장식 방식", { exact: true })
          .selectOption("wrapped");
        assert(
          await probe
            .locator(".cf-ai-label__button")
            .evaluate((node) => node.getBoundingClientRect().width === 16),
          "snippet 문맥은 감싼 AI에도 mini를 적용하는 문서화한 차이",
        );
        await page
          .getByLabel("AI 장식 방식", { exact: true })
          .selectOption("inline-ai");
        assert(
          (await probe
            .locator(".cf-ai-label__button")
            .getAttribute("data-ai-label-kind")) === "inline",
          "종류는 호출자 inline 유지",
        );
      }
      await page.getByLabel("AI 장식 방식", { exact: true }).selectOption("ai");
      await check("설명 속 중첩 AI").check();
      const nestedProbe = page.getByTestId("input-ai-probe");
      await nestedProbe
        .getByRole("button", { name: "AI 설명", exact: true })
        .click();
      assert(
        await nestedProbe
          .getByRole("button", { name: "AI 중첩 설명", exact: true })
          .evaluate((node) => node.getBoundingClientRect().width === 40),
        "설명 속 중첩 AI는 강제 크기 문맥을 이어받지 않음",
      );
      await nestedProbe
        .getByRole("button", { name: "AI 설명", exact: true })
        .press("Escape");
      await check("설명 속 중첩 AI").uncheck();

      for (const [testId, label] of [
        ["fluid-input-help", "한 줄 추가 안내"],
        ["fluid-area-help", "여러 줄 추가 안내"],
      ]) {
        const group = page.getByTestId(testId),
          trigger = group.getByRole("button", { name: label, exact: true });
        assert(
          await trigger.evaluate((node) => !node.closest("label")),
          "도움말 행동은 native label 밖의 형제",
        );
        await trigger.focus();
        await trigger.press("Enter");
        assert(
          (await trigger.getAttribute("aria-expanded")) === "true",
          "Fluid 도움말 키보드 열기",
        );
        await trigger.press("Escape");
        assert(
          (await trigger.getAttribute("aria-expanded")) === "false" &&
            (await trigger.evaluate((node) => node === document.activeElement)),
          "Fluid 도움말 Escape와 포커스",
        );
        const field = group.locator("input,textarea");
        const fieldId = await field.getAttribute("id");
        await group.locator('label[for="' + fieldId + '"]').click();
        assert(
          await field.evaluate((node) => node === document.activeElement),
          "도움말과 분리한 label의 입력 연결",
        );
      }
      await explain.click();
      await check("입력 표시").uncheck();
      assert(
        (await inputRegion.count()) === 0 &&
          !(await state()).inputRef &&
          !(await state()).areaRef,
        "열린 설명과 입력 제거 수명",
      );
      await check("입력 표시").check();
      assert(
        (await input.inputValue()) === "AI 제안 이름" &&
          (await area.inputValue()) === "AI 제안 설명\n둘째 줄",
        "다시 마운트한 입력은 호출자 값을 유지",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await settle();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "RTL 가로 넘침 없음",
      );
      await inputRegion.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: "output/playwright/text-input-ai-" + width + "-" + theme + ".png",
        fullPage: false,
      });
      await page.emulateMedia({
        forcedColors: "active",
        reducedMotion: "reduce",
      });
      await input.focus();
      assert(
        await input.evaluate(
          (node) => getComputedStyle(node).outlineStyle !== "none",
        ),
        "강제 색상에서도 native 입력 포커스 표시",
      );
      await page.emulateMedia({
        forcedColors: "none",
        reducedMotion: "no-preference",
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, "오류·경고: " + errors.join(" | "));
  return { results, errors };
}
