// AI 설명·되돌리기와 다중 선택·검색어·폼값의 소유권을 실제 조작으로 확인한다.
export default async function checkMultiSelectAI(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const state = async () =>
    JSON.parse(await page.getByTestId("multi-ai-state").textContent());
  const frame = () => page.getByTestId("multi-ai-frame"),
    field = () => page.locator("#multi-select-ai-contract");
  const ai = () =>
    frame().getByRole("button", { name: "AI Show information", exact: true });
  const choose = async (id) => page.locator("#multi-ai-" + id).click();
  const set = async (id, value = true) =>
    page.locator("#multi-ai-" + id).setChecked(value);
  const mode = async (value) =>
    page.locator("#multi-ai-mode").selectOption(value);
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
  const activate = async (target) => {
    await target.focus();
    await target.press("Enter");
  };
  const gradient = () =>
    field().evaluate(
      (node) =>
        getComputedStyle(node.closest("[data-list-box]")).backgroundImage,
    );
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=multi-select-ai",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await field().waitFor();
      for (const component of ["multi", "filterable"]) {
        await page.locator("#multi-ai-component").selectOption(component);
        await mode("ai");
        const handle = await field().elementHandle();
        const original = JSON.stringify((await state()).selectedIds);
        await activate(ai());
        assert(
          await page
            .getByRole("button", { name: "설명 행동", exact: true })
            .isVisible(),
          "AI popup",
        );
        assert(
          (await field().getAttribute("aria-expanded")) === "false",
          "AI 클릭은 목록 열기 아님",
        );
        await page
          .getByRole("button", { name: "설명 행동", exact: true })
          .click();
        assert((await state()).actions > 0, "AI 행동");
        await page.keyboard.press("Escape");
        assert(
          await ai().evaluate((node) => node === document.activeElement),
          "AI Escape 포커스 복원",
        );
        assert(
          JSON.stringify((await state()).selectedIds) === original,
          "AI 동작은 선택값 유지",
        );
        await choose("events-reset");
        await choose("external");
        assert((await state()).events.length === 0, "외부 선택 이벤트 억제");
        await mode("revert");
        const revert = frame().getByRole("button", {
          name: "Revert to AI input",
          exact: true,
        });
        await revert.click();
        assert(
          (await state()).reverts > 0 &&
            JSON.stringify((await state()).selectedIds) === '["original"]',
          "호출자가 선택값 복원",
        );
        assert(
          await field().evaluate(
            (node, originalNode) => node === originalNode,
            handle,
          ),
          "장식 변경은 native 필드 유지",
        );
        await mode("ai");
        await field().click();
        await page.locator("#multi-select-ai-contract-edited").click();
        assert(
          (await state()).selectedIds.includes("edited") &&
            (await state()).events.includes("select"),
          "AI 다중 선택",
        );
        await field().press("Escape");
        await choose("submit");
        assert(
          JSON.parse((await state()).formData).some(
            ([name, value]) => name === "ai-choices" && value === "edited",
          ),
          "AI native 폼",
        );
        await set("readonly");
        await field().click();
        const before = JSON.stringify((await state()).selectedIds);
        await page.locator("#multi-select-ai-contract-original").click();
        assert(
          JSON.stringify((await state()).selectedIds) === before,
          "readonly AI 선택 보존",
        );
        await field().press("Escape");
        await set("readonly", false);
        await set("disabled");
        assert(await field().isDisabled(), "입력 비활성");
        assert(await ai().isEnabled(), "AI 독립 활성");
        await activate(ai());
        await page.keyboard.press("Escape");
        await choose("submit");
        assert(
          JSON.parse((await state()).formData).length === 0,
          "disabled AI 폼 제외",
        );
        await set("disabled", false);
        await set("ai-disabled");
        assert(
          (await ai().isEnabled()) &&
            (await field().isEnabled()) &&
            (await frame()
              .locator(".cf-ai-label-toggletip[disabled]")
              .count()) === 1,
          "설명형 disabled는 원본처럼 바깥 요소에 전달",
        );
        await mode("revert");
        assert(
          (await frame()
            .getByRole("button", { name: "Revert to AI input", exact: true })
            .isDisabled()) && (await field().isEnabled()),
          "되돌리기 버튼의 독립 비활성",
        );
        await set("ai-disabled", false);
        await mode("ai");
        for (const size of ["default", "xs", "sm", "xl"]) {
          await page.locator("#multi-ai-size").selectOption(size);
          await settle();
          const height = await field().evaluate(
            (node) =>
              node.closest("[data-list-box]").getBoundingClientRect().height,
          );
          assert(
            height === { default: 40, xs: 24, sm: 32, xl: 48 }[size],
            "모든 원본 크기 " + size,
          );
        }
        await page.locator("#multi-ai-size").selectOption("default");
        await mode("both");
        assert(
          (await ai().getAttribute("data-ai-label-size")) === "mini",
          "이전 slug의 mini 정규화",
        );
        await activate(ai());
        assert(
          await page.getByText("이전 설명", { exact: true }).isVisible(),
          "동시에 전달한 decorator보다 이전 slug 우선",
        );
        await page.keyboard.press("Escape");
        await mode("empty");
        assert(
          (await frame().locator(".cf-ai-label").count()) === 0,
          "빈 장식",
        );
        await mode("generic-button");
        await frame()
          .getByRole("button", { name: "일반 장식", exact: true })
          .click();
        assert(
          JSON.stringify((await state()).selectedIds) === before,
          "일반 장식 값 보존",
        );
        await field().press("Escape");
        await mode("ai");
        await set("inline");
        assert(await ai().isVisible(), "inline에서도 원본처럼 AI 표시");
        await activate(ai());
        assert(
          await page
            .getByRole("button", { name: "설명 행동", exact: true })
            .isVisible(),
          "inline AI 설명 조작",
        );
        await page.keyboard.press("Escape");
        await set("inline", false);
        await set("fluid");
        await page.locator("#multi-ai-status").selectOption("invalid");
        assert(
          await page
            .getByText("긴 선택 오류 문구를 확인합니다", { exact: true })
            .isVisible(),
          "Fluid 오류",
        );
        await mode("revert");
        assert(
          await frame()
            .getByRole("button", { name: "Revert to AI input", exact: true })
            .isVisible(),
          "Fluid revert",
        );
        await page.locator("#multi-ai-status").selectOption("warn");
        assert(
          await page
            .getByText("선택을 다시 확인하세요", { exact: true })
            .isVisible(),
          "Fluid 경고",
        );
        await page.locator("#multi-ai-status").selectOption("default");
        await set("fluid", false);
        await mode("ai");
        if (component === "filterable") {
          await field().fill("직접");
          assert(
            (await state()).value === "직접" &&
              (await state()).events.includes("input"),
            "검색어 이벤트",
          );
          await field().press("Escape");
          assert(
            (await state()).value === "",
            "목록 닫기는 원본처럼 검색어 해제",
          );
          await choose("external-query");
          const queryBeforeAI = (await state()).value;
          await activate(ai());
          assert(
            queryBeforeAI === "직접" && (await state()).value === queryBeforeAI,
            "AI 설명은 닫힌 필드의 외부 검색어 보존",
          );
          await page.keyboard.press("Escape");
          await field().fill("");
          await field().press("Escape");
        }
        await page.getByLabel("방향", { exact: true }).selectOption("rtl");
        await activate(ai());
        assert(
          await page
            .getByRole("button", { name: "설명 행동", exact: true })
            .isVisible(),
          "RTL popup",
        );
        await page.keyboard.press("Escape");
        await page.getByLabel("방향", { exact: true }).selectOption("ltr");
        await activate(ai());
        await page
          .getByRole("button", { name: "열린 다중 선택 제거", exact: true })
          .click();
        assert(
          !(await state()).mounted &&
            (await page
              .getByRole("button", { name: "설명 행동", exact: true })
              .count()) === 0,
          "열린 popup 수명 정리",
        );
        await choose("mount");
        assert((await field().count()) === 1, "재장착");
        assert((await gradient()).includes("gradient"), "AI gradient 복원");
        await page.screenshot({
          path: `/private/tmp/careflow-multi-select-ai-${component}-${width}-${theme}.png`,
          fullPage: true,
        });
        results.push({ width, theme, component });
      }
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "가로 넘침 없음",
      );
    }
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await field().focus();
  assert(
    await field().evaluate(
      (node) =>
        getComputedStyle(node).outlineStyle !== "none" ||
        getComputedStyle(node.closest("[data-list-box]")).outlineStyle !==
          "none",
    ),
    "강제 색상 포커스",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  assert(errors.length === 0, "브라우저 오류·경고 " + errors.join(" | "));
  return results;
}
