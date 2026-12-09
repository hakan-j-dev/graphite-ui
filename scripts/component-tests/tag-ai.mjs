// Tag가 강제하는 AI 크기·종류·색상과 필터 이벤트를 실제 Chromium에서 확인한다.
export default async function checkTagAI(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const state = async () =>
    JSON.parse(await page.getByTestId("tag-ai-state").textContent());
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
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=tag-ai",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const colors = page.getByTestId("ai-tag-colors");
      await colors.locator(".cf-tag").first().waitFor();
      await settle();
      const tags = colors.locator(".cf-tag");
      assert((await tags.count()) === 12, "12색 AI Tag");
      for (const tag of await tags.all()) {
        const trigger = tag.locator(".cf-ai-label__button");
        await trigger.hover();
        await settle();
        const paint = await tag.evaluate((node) => {
          const button = node.querySelector(".cf-ai-label__button"),
            text = node.querySelector(".cf-ai-label__text");
          return {
            color: getComputedStyle(node).color,
            buttonColor: getComputedStyle(button).color,
            border: getComputedStyle(button).borderTopColor,
            dot: getComputedStyle(text, "::before").backgroundColor,
            font: getComputedStyle(button).fontSize,
            inline: button.classList.contains("cf-ai-label__button--inline"),
          };
        });
        assert(
          paint.inline && paint.font === "12px",
          "xl을 작은 inline 표시로 정규화",
        );
        assert(
          paint.color === paint.buttonColor &&
            paint.color === paint.dot &&
            paint.color === paint.border,
          `Tag ${await tag.getAttribute("data-color")} 색상 상속 ${JSON.stringify(paint)}`,
        );
      }
      const filter = page.getByTestId("filter-ai-tag"),
        ai = filter.locator(".cf-ai-label__button"),
        close = filter.getByRole("button", {
          name: "AI 분류 해제",
          exact: true,
        });
      assert(
        await filter
          .locator(".cf-ai-label")
          .evaluate(
            (node) => Math.abs(node.getBoundingClientRect().width - 32.14) < 1,
          ),
        "필터 AI 최소 너비",
      );
      await ai.focus();
      await ai.press("Enter");
      await filter
        .locator(".cf-ai-label-content")
        .waitFor({ state: "visible" });
      assert((await state()).closeCount === 0, "AI 설명 열기는 필터 제거 없음");
      await filter
        .getByRole("button", { name: "분류 확인", exact: true })
        .click();
      assert((await state()).applyCount === 1, "AI 설명의 실제 작업");
      await ai.press("Escape");
      assert(
        await ai.evaluate((node) => node === document.activeElement),
        "Escape는 AI 트리거 포커스",
      );
      const beforeClose = (await state()).labelClicks;
      await close.press("Enter");
      assert(
        (await state()).closeCount === 1 &&
          (await state()).labelClicks === beforeClose,
        "필터 닫기와 라벨 이벤트 분리",
      );
      await page
        .getByRole("checkbox", { name: "필터 비활성", exact: true })
        .check();
      assert(
        (await close.isDisabled()) && (await ai.isEnabled()),
        "원본 disabled Tag의 닫기만 비활성",
      );
      for (const size of ["sm", "default", "lg"]) {
        await page
          .getByLabel("Tag AI 크기", { exact: true })
          .selectOption(size);
        assert(
          await ai.evaluate(
            (node) => getComputedStyle(node).fontSize === "12px",
          ),
          "부모 크기에 관계없이 작은 inline AI",
        );
      }
      const probe = page.getByTestId("ai-probe");
      for (const [mode, expected] of [
        ["decorator", "AI 생성"],
        ["slug", "이전 AI"],
        ["both", "이전 AI"],
      ]) {
        await page
          .getByLabel("Tag AI 방식", { exact: true })
          .selectOption(mode);
        const trigger = probe.locator(".cf-ai-label__button").first();
        assert(
          (await trigger.innerText()).replace(/\s+/g, " ").trim() === expected,
          "slug 우선과 decorator 복원",
        );
      }
      for (const mode of ["generic", "wrapped"]) {
        await page
          .getByLabel("Tag AI 방식", { exact: true })
          .selectOption(mode);
        assert(
          !(await probe
            .locator(
              `[data-testid="${mode === "generic" ? "generic" : "wrapped"}-tag-decoration"]`,
            )
            .isVisible()),
          "직접 AILabel이 아닌 장식은 표시하지 않음",
        );
      }
      await page
        .getByLabel("Tag AI 방식", { exact: true })
        .selectOption("generic-text");
      assert(
        !(await probe
          .getByText("일반 텍스트 장식", { exact: true })
          .isVisible()),
        "텍스트만 있는 장식도 표시하지 않음",
      );
      await page
        .getByLabel("Tag AI 방식", { exact: true })
        .selectOption("none");
      assert(
        (await probe.locator(".cf-ai-label").count()) === 0,
        "decorator 제거",
      );
      await page
        .getByLabel("Tag AI 방식", { exact: true })
        .selectOption("decorator");
      const first = probe.locator(".cf-ai-label__button").first();
      await first.press("Space");
      const nested = probe.locator(".cf-ai-label__button").nth(1);
      assert(
        await probe
          .locator(".cf-ai-label-content p")
          .evaluate(
            (node) =>
              getComputedStyle(node).textAlign ===
              getComputedStyle(node.closest(".cf-tag")).textAlign,
          ),
        "AI 설명에는 일반 빈 장식의 가운데 정렬을 적용하지 않음",
      );
      assert(
        await nested.evaluate(
          (node) =>
            !node.classList.contains("cf-ai-label__button--inline") &&
            node.dataset.aiLabelSize === "md" &&
            getComputedStyle(node).width === "40px",
        ),
        "설명 속 중첩 AI는 자신의 md 기본 표시 유지",
      );
      await page.screenshot({
        path: `output/playwright/tag-ai-open-${width}-${theme}.png`,
        fullPage: false,
      });
      await page.getByRole("checkbox", { name: "표시", exact: true }).uncheck();
      assert(
        (await probe.locator(".cf-ai-label-content").count()) === 0,
        "열린 설명 unmount 정리",
      );
      assert(
        (await page
          .getByTestId("interactive-ai-tags")
          .locator(".cf-ai-label")
          .count()) === 0,
        "버튼·링크·Skeleton·선택형에는 AI 없음",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        await filter.evaluate(
          (node) => getComputedStyle(node).direction === "rtl",
        ),
        "RTL 상속",
      );
      await page.screenshot({
        path: `output/playwright/tag-ai-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, `오류·경고: ${errors.join(" | ")}`);
  return { results, errors };
}
