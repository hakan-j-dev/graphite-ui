// 원본 정적 배치 대조와 별도로 실제 네이티브 선택·폼·AI 설명의 독립성을 확인한다.
export default async function checkSelectAI(page) {
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const assert = (value, label) => {
    if (!value) throw new Error(label);
  };
  const control = (name) => page.getByRole("combobox", { name, exact: true });
  const toggle = (name, checked) =>
    page.getByRole("checkbox", { name, exact: true }).setChecked(checked);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const frame = page.getByTestId("select-ai-frame");
  const field = page.locator("#select-ai-contract");
  const current = async () =>
    JSON.parse(await page.getByTestId("select-ai-state").textContent());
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
  const ai = () => frame.locator(".cf-ai-label__button").first();
  const revert = () => frame.locator(".cf-ai-label--revert button").first();
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.reload();
      await field.waitFor();
      await control("테마").selectOption(theme);
      await control("방향").selectOption("ltr");
      await settle();
      await field.evaluate((node) => {
        globalThis.selectAINativeNode = node;
      });
      const sameInput = () =>
        field.evaluate((node) => globalThis.selectAINativeNode === node);
      assert((await field.inputValue()) === "original", "초기 선택");
      await page.getByTestId("select-ai-before").focus();
      await page.keyboard.press("Tab");
      assert(
        await field.evaluate((node) => document.activeElement === node),
        "native select의 Tab 순서",
      );
      await page.keyboard.press("Tab");
      assert(
        await ai().evaluate((node) => document.activeElement === node),
        "설명 버튼의 독립 Tab 순서",
      );
      const beforeAI = await current();
      await ai().press("Enter");
      assert(
        (await ai().getAttribute("aria-expanded")) === "true",
        "키보드 설명 열기",
      );
      await button("선택 설명 행동").click();
      assert(
        (await current()).actions === beforeAI.actions + 1,
        "설명 행동 실행",
      );
      assert(
        (await current()).selected === beforeAI.selected &&
          JSON.stringify((await current()).nativeEvents) ===
            JSON.stringify(beforeAI.nativeEvents),
        "설명은 선택과 native 이벤트를 변경하지 않음",
      );
      await page.keyboard.press("Escape");
      assert(
        (await ai().getAttribute("aria-expanded")) === "false",
        "Escape 설명 닫기",
      );
      assert(
        await ai().evaluate((node) => document.activeElement === node),
        "설명 trigger 포커스 복원",
      );

      await field.selectOption("edited");
      await settle();
      const edited = await current();
      assert(edited.selected === "edited", "네이티브 선택 바인딩");
      assert(
        edited.nativeEvents.includes("input") &&
          edited.nativeEvents.includes("change") &&
          edited.nativeEvents.includes("update"),
        "실제 선택의 native·update 이벤트",
      );
      await control("장식").selectOption("revert");
      await revert().click();
      await settle();
      assert(
        (await current()).selected === "original" &&
          (await current()).reverts === 1,
        "호출자 소유 복원",
      );
      assert(
        JSON.stringify((await current()).nativeEvents) ===
          JSON.stringify(edited.nativeEvents),
        "복원이 native 이벤트를 합성하지 않음",
      );
      assert(await sameInput(), "복원에도 같은 native select 유지");
      await control("장식").selectOption("ai");
      await toggle("수정한 값의 되돌리기 표시", true);
      await field.selectOption("edited");
      await settle();
      assert(await revert().isVisible(), "호출자 수정 상태의 복원 표시");
      await revert().press("Space");
      await settle();
      assert(
        (await current()).selected === "original" && (await ai().isVisible()),
        "복원 뒤 설명 표시로 돌아감",
      );
      await toggle("수정한 값의 되돌리기 표시", false);

      await field.selectOption("edited");
      await button("첫 폼 제출").click();
      assert((await current()).submitted.choice === "edited", "native 폼 제출");
      await control("폼 소유자").selectOption("second");
      await page
        .getByRole("textbox", { name: "필드 이름", exact: true })
        .fill("renamed");
      await button("둘째 폼 제출").click();
      assert(
        (await current()).submitted.renamed === "edited",
        "동적 form·name",
      );
      const beforeReset = await current();
      await button("둘째 폼 초기화").click();
      await settle();
      assert(
        (await field.inputValue()) === "edited",
        "기존 Select의 현재 옵션 reset 계약",
      );
      assert(
        JSON.stringify((await current()).nativeEvents) ===
          JSON.stringify(beforeReset.nativeEvents),
        "reset의 가짜 이벤트 없음",
      );
      assert(await sameInput(), "form·name·reset에도 input 정체성 유지");

      await toggle("읽기 전용", true);
      assert(
        await field.evaluate((node) => {
          const event = new KeyboardEvent("keydown", {
            key: "ArrowDown",
            bubbles: true,
            cancelable: true,
          });
          node.dispatchEvent(event);
          return event.defaultPrevented;
        }),
        "읽기 전용 값 변경 키 차단",
      );
      await ai().click();
      assert(
        (await ai().getAttribute("aria-expanded")) === "true",
        "읽기 전용과 설명은 독립",
      );
      await ai().press("Escape");
      await toggle("입력 비활성", true);
      assert(
        (await field.isDisabled()) && (await ai().isEnabled()),
        "입력 비활성을 AI 자식에 전파하지 않음",
      );
      await ai().click();
      await ai().press("Escape");
      await button("둘째 폼 제출").click();
      assert(
        !Object.hasOwn((await current()).submitted, "renamed"),
        "비활성 입력의 폼 제외",
      );
      await toggle("입력 비활성", false);
      await toggle("읽기 전용", false);
      await toggle("AI 별도 비활성", true);
      assert(
        await ai().isEnabled(),
        "고정 AI 설명형의 disabled span 전달 경로",
      );
      await control("장식").selectOption("revert");
      assert(await revert().isDisabled(), "AI 복원 버튼의 native disabled");
      await toggle("AI 별도 비활성", false);
      await control("장식").selectOption("ai");
      await button("이벤트 지우기").click();
      const stable = (await current()).selected;
      for (const mode of [
        "generic",
        "generic-text",
        "empty",
        "none",
        "slug",
        "both",
        "slug-generic",
        "inline-ai",
      ]) {
        await control("장식").selectOption(mode);
        await settle();
        assert(
          (await current()).selected === stable &&
            (await current()).nativeEvents.length === 0 &&
            (await sameInput()),
          "장식 교체는 값·native 수명과 독립: " + mode,
        );
        if (["slug", "both"].includes(mode)) {
          assert(
            (await ai().getAttribute("data-ai-label-size")) === "mini",
            "이전 slug의 mini 정규화",
          );
          await ai().click();
          assert(
            await page.getByText("이전 설명", { exact: true }).isVisible(),
            "동시에 전달한 decorator보다 이전 slug를 우선",
          );
          await ai().press("Escape");
        }
        if (["generic", "generic-text", "slug-generic"].includes(mode))
          assert(
            (await frame.textContent()).includes("일반 장식"),
            "일반 장식 보존",
          );
      }
      await control("장식").selectOption("ai");
      await toggle("Inline", true);
      assert(
        (await frame.locator(".cf-ai-label").count()) === 0,
        "원본 Inline의 AI 생략",
      );
      await toggle("Inline", false);
      for (const size of ["xs", "sm", "default", "xl"]) {
        await control("크기").selectOption(size);
        const height = await field.evaluate(
          (node) => node.getBoundingClientRect().height,
        );
        assert(
          Math.abs(height - { xs: 24, sm: 32, default: 40, xl: 48 }[size]) <
            0.2,
          "원본 입력 크기: " + size,
        );
      }
      await control("크기").selectOption("default");
      await toggle("Fluid", true);
      await control("상태").selectOption("invalid");
      assert(
        (await field.getAttribute("aria-invalid")) === "true",
        "Fluid 오류 연결",
      );
      assert(
        await field.evaluate(
          (node) =>
            !!document.getElementById(node.getAttribute("aria-describedby")),
        ),
        "실제 오류 메시지 ID",
      );
      await control("상태").selectOption("warn");
      await ai().click();
      await ai().press("Escape");
      await control("상태").selectOption("default");
      await toggle("레이블 없음", true);
      assert(
        (await field.getAttribute("aria-label")) === "AI 선택" &&
          (await ai().isVisible()),
        "레이블 없는 입력의 별도 이름과 AI",
      );
      await toggle("레이블 없음", false);
      await control("방향").selectOption("rtl");
      await settle();
      assert(
        (await ai().isVisible()) && (await sameInput()),
        "RTL의 AI와 native 입력 유지",
      );
      await control("방향").selectOption("ltr");
      await ai().press("Space");
      assert(
        (await ai().getAttribute("aria-expanded")) === "true",
        "제거 직전 실제 열린 상태",
      );
      await button("열린 선택 제거").click();
      await settle();
      assert(
        (await frame.locator("select").count()) === 0 &&
          (await page.locator("[popover]:popover-open").count()) === 0,
        "열린 상태 제거와 native popover 정리",
      );
      await button("마운트 전환").click();
      await field.waitFor();
      assert(
        (await current()).selected === stable,
        "재마운트에서 caller 값 유지",
      );
      assert(
        await field.evaluate((node) => globalThis.selectAINativeNode !== node),
        "재마운트만 새 native 입력 생성",
      );
      await settle();
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth + 1,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/select-ai-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  await toggle("Fluid", false);
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await field.focus();
  assert(
    await field.evaluate(
      (node) => getComputedStyle(node).outlineStyle !== "none",
    ),
    "강제 색상 포커스",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  assert(errors.length === 0, errors.join(" | "));
  return { results, errors };
}
