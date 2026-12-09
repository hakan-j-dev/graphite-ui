export default async function checkChoiceAI(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const select = (name, value) =>
    page.getByRole("combobox", { name, exact: true }).selectOption(value);
  const toggle = (name, value) =>
    page.getByRole("checkbox", { name, exact: true }).setChecked(value);
  const frames = () =>
    page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  const probe = page.getByTestId("choice-ai-probe");
  const current = async () =>
    JSON.parse(await probe.getByTestId("choice-ai-state").textContent());
  const reference = await (
    await page.request.get(
      "http://127.0.0.1:5178/references/carbon-reference/upstream/choice-ai-react-1.118.0-static.json",
    )
  ).json();
  await page.reload();
  await probe.waitFor();
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await select("테마", theme);
      await select("방향", "ltr");
      for (const name of [
        "선택 비활성",
        "선택 읽기 전용",
        "선택 오류",
        "선택 경고",
        "선택 라벨 없음",
        "선택 라벨 숨김",
        "중첩 AI 표시",
      ])
        await toggle(name, false);
      for (const component of [
        "checkbox",
        "checkbox-group",
        "radio",
        "radio-group",
      ]) {
        await select("선택 부품", component);
        await select("선택 배치", "vertical");
        await select("선택 AI 방식", "ai");
        await page
          .getByRole("button", { name: "선택 초기화", exact: true })
          .click();
        const input = probe
          .locator('input[type="checkbox"],input[type="radio"]')
          .first();
        const trigger = probe.locator(".cf-ai-label__button").first();
        await trigger.waitFor();
        assert(!(await input.isChecked()), "초기 선택 없음");
        const before = await current();
        await trigger.click();
        assert(
          (await trigger.getAttribute("aria-expanded")) === "true",
          "설명 열기",
        );
        assert(
          JSON.stringify(await current()) === JSON.stringify(before),
          "AI 설명 클릭은 선택값·이벤트를 바꾸지 않음",
        );
        await trigger.press("Escape");
        assert(
          (await trigger.getAttribute("aria-expanded")) === "false",
          "Escape 설명 닫기",
        );
        assert(
          await trigger.evaluate((node) => document.activeElement === node),
          "설명 닫기 포커스 유지",
        );
        await input.press("Space");
        assert(await input.isChecked(), "네이티브 Space 선택");
        const chosen = await current();
        await trigger.press("Enter");
        await page.getByTestId("choice-ai-after").focus();
        await frames();
        assert(
          (await trigger.getAttribute("aria-expanded")) === "false",
          "외부 포커스로 닫기",
        );
        assert(
          JSON.stringify(await current()) === JSON.stringify(chosen),
          "설명과 선택 이벤트 독립",
        );
        for (const mode of ["ai", "inline-ai", "slug"]) {
          await select("선택 AI 방식", mode);
          await page.mouse.move(0, 0);
          await frames();
          await probe.evaluate(async (node) => {
            await Promise.all(
              node
                .getAnimations({ subtree: true })
                .filter(
                  (animation) =>
                    animation.effect?.getComputedTiming().iterations !==
                    Infinity,
                )
                .map((animation) => animation.finished.catch(() => {})),
            );
          });
          const actual = await probe.evaluate((node) => {
            const button = node.querySelector(".cf-ai-label__button"),
              root = button.closest(".cf-ai-label");
            const owner = node.querySelector(
              ".cf-checkbox,.cf-radio-button-wrapper,.cf-checkbox-group fieldset,.cf-radio-button-group",
            );
            const label = owner.querySelector("legend,label"),
              box = button.getBoundingClientRect(),
              outer = root.getBoundingClientRect(),
              title = label.getBoundingClientRect(),
              css = getComputedStyle(button);
            return {
              w: box.width,
              h: box.height,
              font: css.fontSize,
              weight: css.fontWeight,
              line: css.lineHeight,
              gap: outer.left - title.right,
              dy: outer.top - title.top,
              margin: css.marginTop,
              kind: button.className.includes("button--inline")
                ? "inline"
                : "default",
              background: css.backgroundImage,
              color: css.color,
            };
          });
          const expected = reference.cases.find(
            (item) =>
              item.theme === theme &&
              item.component === component &&
              item.mode === mode,
          ).expected;
          for (const key of Object.keys(expected))
            assert(
              typeof expected[key] === "number"
                ? Math.abs(actual[key] - expected[key]) < 0.05
                : actual[key] === expected[key],
              `${component}/${mode}/${theme}/${key}: ${JSON.stringify({ actual, expected })}`,
            );
        }
        for (const mode of [
          "both",
          "slug-generic",
          "generic",
          "generic-text",
          "empty",
          "none",
        ]) {
          await select("선택 AI 방식", mode);
          if (mode === "both")
            assert(
              (
                await probe.locator(".cf-ai-label__button").innerText()
              ).trim() === "이전 AI",
              "slug 우선",
            );
          else
            assert(
              (await probe.locator(".cf-ai-label").count()) === 0,
              "일반·빈 장식·제거는 새 AI를 만들지 않음",
            );
          if (mode.includes("generic"))
            assert(
              await probe.getByText("일반 장식", { exact: true }).isVisible(),
              "일반 장식 유지",
            );
        }
        await select("선택 AI 방식", "ai");
        await toggle("선택 읽기 전용", true);
        const readOnlyValue = await input.isChecked();
        await input.press("Space");
        assert(
          (await input.isChecked()) === readOnlyValue,
          "읽기 전용 선택 보존",
        );
        await trigger.click();
        assert(
          (await trigger.getAttribute("aria-expanded")) === "true",
          "읽기 전용 AI 설명 가능",
        );
        await trigger.press("Escape");
        await toggle("선택 읽기 전용", false);
        await toggle("선택 비활성", true);
        assert(await input.isDisabled(), "입력 비활성");
        assert(
          (await trigger.isDisabled()) === component.endsWith("group"),
          "fieldset만 그룹 AI 버튼을 비활성화",
        );
        await toggle("선택 비활성", false);
        await toggle("선택 라벨 숨김", true);
        assert(await trigger.isVisible(), "숨긴 라벨에서도 설명 표시 유지");
        await toggle("선택 라벨 숨김", false);
        await toggle("선택 라벨 없음", true);
        assert(
          (await probe.locator(".cf-ai-label").count()) ===
            (component.startsWith("radio") ? 0 : 1),
          "Radio의 라벨 없는 장식 조건",
        );
        await toggle("선택 라벨 없음", false);
        await toggle("선택 오류", true);
        assert(
          (await input.getAttribute("aria-invalid")) ===
            (component.startsWith("radio") ? null : "true"),
          "기존 개별·그룹 오류 계약",
        );
        await toggle("선택 오류", false);
        await toggle("중첩 AI 표시", true);
        await trigger.click();
        const nested = probe.locator(".cf-ai-label__button").nth(1);
        assert(
          await nested.evaluate((node) => node.dataset.aiLabelSize === "xl"),
          "설명 안 중첩 AI 크기 문맥 해제",
        );
        if (component === "radio-group")
          await page.screenshot({
            path: `output/playwright/choice-ai-open-${width}-${theme}.png`,
            fullPage: false,
          });
        await probe
          .getByRole("button", { name: "열린 선택 제거", exact: true })
          .click();
        assert(
          (await probe.locator(".cf-ai-label-content").count()) === 0,
          "열린 설명 unmount 정리",
        );
        await toggle("선택 표시", true);
        await toggle("중첩 AI 표시", false);
        await select("방향", "rtl");
        assert(
          await probe.evaluate(
            (node) => getComputedStyle(node).direction === "rtl",
          ),
          "RTL 상속",
        );
        await select("방향", "ltr");
      }
      await page.screenshot({
        path: `output/playwright/choice-ai-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, errors.join(" | "));
  return { results, staticCases: reference.cases.length, errors };
}
