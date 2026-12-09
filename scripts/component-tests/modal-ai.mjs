// 공용 Modal과 ComposedModal의 AI 범위·설명 조작·중첩·Escape를 확인한다.
export default async function checkModalAI(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    checked = [],
    variants = [],
    scopes = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const url =
    "http://127.0.0.1:5178/scripts/component-preview.html?component=modal-ai";
  const root = page.locator("[data-modal-root]"),
    surface = page.locator("[data-modal-container]");
  const button = (name) => page.getByRole("button", { name, exact: true });
  const setting = (name) => page.getByLabel(name, { exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("modal-ai-state").textContent());
  const label = (text = "AI") =>
    root.getByRole("button", { name: `${text} 생성 정보`, exact: true });
  const active = (locator) =>
    locator.evaluate((node) => document.activeElement === node);
  async function settled() {
    await page.waitForFunction(() => {
      const root = document.querySelector("[data-modal-root]"),
        surface = root?.querySelector("[data-modal-container]");
      return (
        root?.dataset.visible === "true" &&
        surface &&
        getComputedStyle(root).opacity === "1" &&
        getComputedStyle(surface).opacity === "1" &&
        ![...root.getAnimations(), ...surface.getAnimations()].some(
          (animation) => animation.playState === "running",
        )
      );
    });
  }
  async function closed() {
    await page.waitForFunction(() => {
      const root = document.querySelector("[data-modal-root]"),
        surface = root?.querySelector("[data-modal-container]");
      return (
        root &&
        !root.hasAttribute("data-present") &&
        (!surface ||
          ![...root.getAnimations(), ...surface.getAnimations()].some(
            (animation) => animation.playState === "running",
          ))
      );
    });
  }
  async function open() {
    await button("AI 모달 열기").click();
    await settled();
  }
  async function close() {
    if ((await state()).open) await root.locator("[data-modal-close]").click();
    await closed();
  }
  async function scene(component, mode) {
    await close();
    await setting("모달 구성").selectOption(component);
    await setting("모달 장식").selectOption(mode);
    await open();
  }
  async function styled(expected, footer = true) {
    const actual = await surface.evaluate((node) => ({
      background: getComputedStyle(node).backgroundImage,
      shadow: getComputedStyle(node).boxShadow,
      border: getComputedStyle(node).borderTopColor,
      color: getComputedStyle(node).backgroundColor,
    }));
    assert(
      expected
        ? actual.background.includes("linear-gradient")
        : actual.background === "none",
      `AI 표면 ${JSON.stringify(actual)}`,
    );
    if (expected) {
      assert(actual.border === "rgba(0, 0, 0, 0)", "AI 투명 경계");
      assert(
        actual.shadow.includes(footer ? "-160px" : "-80px"),
        "푸터 유무의 AI 그림자",
      );
      if (!footer)
        assert(!actual.shadow.includes("-160px"), "푸터 없는 시작 위치");
    }
    return actual;
  }
  async function escapeExplanation(trigger) {
    await trigger.press("Escape");
    assert(
      (await trigger.getAttribute("aria-expanded")) === "false" &&
        (await state()).open,
      "첫 Escape는 설명만 닫고 모달 유지",
    );
    assert(await active(trigger), "설명 닫기 후 AI 조작 포커스");
    await trigger.press("Escape");
    await closed();
    assert(
      !(await state()).open && (await active(button("AI 모달 열기"))),
      "둘째 Escape는 모달 닫기와 복귀",
    );
  }
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(url);
      await setting("테마").selectOption(theme);
      for (const component of ["modal", "composed"]) {
        await scene(component, "ai");
        await styled(true);
        assert(
          (await label().boundingBox()).height === 32,
          "decorator의 명시 xl을 sm 32px로 정규화",
        );
        const position = await root
          .locator(".cf-ai-label")
          .first()
          .evaluate((node) => ({
            top: getComputedStyle(node).top,
            end: getComputedStyle(node).insetInlineEnd,
          }));
        assert(
          position.top === "10px" && position.end === "48px",
          "AI 조작의 원본 위치",
        );
        const overlay = await surface.evaluate((node) => {
          const probe = document.createElement("span");
          probe.style.backgroundColor = "var(--cds-ai-overlay)";
          node.append(probe);
          const expected = getComputedStyle(probe).backgroundColor;
          probe.remove();
          return {
            expected,
            actual: getComputedStyle(node.closest("[data-modal-root]"))
              .backgroundColor,
          };
        });
        assert(overlay.actual === overlay.expected, "AI 덮개 역할");
        await label().click();
        await root
          .getByText("설명 본문", { exact: true })
          .waitFor({ state: "visible" });
        const bounds = await root
          .locator(".cf-ai-label-content")
          .first()
          .boundingBox();
        assert(
          bounds.x >= -1 &&
            bounds.y >= -1 &&
            bounds.x + bounds.width <= width + 1,
          "설명 자동 배치와 viewport",
        );
        await root
          .getByRole("button", { name: "설명 행동", exact: true })
          .click();
        assert(
          (await state()).events.includes("explanation-action") &&
            !(await state()).events.includes("submit"),
          "설명 행동은 모달 제출을 호출하지 않음",
        );
        const action = root.getByRole("button", {
          name: "설명 행동",
          exact: true,
        });
        await action.focus();
        await action.press("Escape");
        assert(
          (await state()).open &&
            (await label().getAttribute("aria-expanded")) === "false" &&
            (await active(label())),
          "설명 행동 포커스의 Escape 소비",
        );
        await label().click();
        await root
          .getByText("설명 본문", { exact: true })
          .waitFor({ state: "visible" });
        await page.screenshot({
          path: `output/playwright/modal-ai-${component}-${width}-${theme}.png`,
          fullPage: true,
        });
        await escapeExplanation(label());
        for (const mode of ["generic", "body"]) {
          await scene(component, mode);
          await styled(false);
          if (mode === "generic") {
            await root
              .getByRole("button", { name: "일반 장식", exact: true })
              .click();
            assert(
              (await state()).events.includes("generic"),
              "일반 decorator 조작",
            );
          } else
            assert(
              (await label().boundingBox()).height === 64,
              "본문 AI는 decorator 크기를 상속하지 않음",
            );
          await close();
        }
        checked.push({ width, theme, component });
      }
    }
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto(url);
  for (const component of ["modal", "composed"]) {
    const modes = [
      "none",
      "slug-ai",
      "slug-generic",
      "both",
      "nested",
      "inline",
      "revert",
      "wrapper",
    ];
    for (const mode of modes) {
      await scene(component, mode);
      await styled(mode !== "none");
      if (mode === "nested") {
        await label().click();
        const nested = root.getByRole("button", {
          name: "N 중첩 정보",
          exact: true,
        });
        await nested.waitFor({ state: "visible" });
        assert(
          (await nested.boundingBox()).height === 48,
          "AI 설명 안 중첩 lg 유지",
        );
        await nested.click();
        await root
          .getByText("중첩 설명", { exact: true })
          .waitFor({ state: "visible" });
        await nested.press("Escape");
        assert(
          (await state()).open &&
            (await label().getAttribute("aria-expanded")) === "true" &&
            (await nested.getAttribute("aria-expanded")) === "false",
          "첫 중첩 Escape의 설명 순서",
        );
        await nested.press("Escape");
        assert(
          (await state()).open &&
            (await label().getAttribute("aria-expanded")) === "false",
          "둘째 중첩 Escape는 바깥 설명만 닫기",
        );
      } else if (mode === "revert") {
        await root
          .getByRole("button", { name: "AI 입력 복원", exact: true })
          .click();
        assert(
          (await state()).events.includes("revert") &&
            (await state()).open &&
            (await label().boundingBox()).height === 32,
          "되돌리기 콜백과 정상 표시 복원",
        );
      } else if (mode === "both") {
        assert(
          (await label("DECORATOR").count()) === 0 &&
            (await label("SLUG").boundingBox()).height === 32,
          "이전 slug의 우선순위와 크기",
        );
      } else if (mode === "inline")
        assert(
          (await label().evaluate(
            (node) => getComputedStyle(node).fontSize,
          )) === "12px",
          "inline도 sm의 작은 글자 역할",
        );
      else if (["slug-ai", "wrapper"].includes(mode))
        assert(
          (await label(mode === "slug-ai" ? "SLUG" : "AI").boundingBox())
            .height === 32,
          "이전 API와 snippet 문맥 크기",
        );
      await close();
      variants.push({ component, mode });
    }
    await setting("모달 장식").selectOption("ai");
    if (component === "composed") await setting("조합 푸터").uncheck();
    else await setting("수동형 AI 모달").check();
    await open();
    await styled(true, false);
    await close();
    if (component === "composed") await setting("조합 푸터").check();
    else await setting("수동형 AI 모달").uncheck();
  }
  await setting("모달 구성").selectOption("modal");
  for (const size of ["default", "xs", "sm", "md", "lg"]) {
    await setting("AI 모달 크기").selectOption(size);
    await open();
    await styled(true);
    assert(
      (await label().boundingBox()).height === 32,
      "모든 모달 크기의 AI 조작",
    );
    await close();
  }
  await setting("긴 AI 본문").check();
  await setting("스크롤 AI 본문").check();
  await open();
  assert(
    (await root.locator("[data-modal-body]").getAttribute("role")) ===
      "region" &&
      !(await root.locator(".cf-modal__overflow-indicator").isVisible()),
    "AI 스크롤 region과 중복 indicator 제외",
  );
  await root.locator("[data-modal-body]").focus();
  await page.keyboard.press("End");
  assert(
    (await root
      .locator("[data-modal-body]")
      .evaluate((node) => node.scrollTop)) > 0,
    "AI 본문 스크롤",
  );
  await close();
  await setting("긴 AI 본문").uncheck();
  await setting("스크롤 AI 본문").uncheck();
  await setting("방향").selectOption("rtl");
  await open();
  await styled(true);
  await label().click();
  await root
    .getByText("설명 본문", { exact: true })
    .waitFor({ state: "visible" });
  assert(
    (await surface.evaluate((node) => getComputedStyle(node).direction)) ===
      "rtl",
    "AI 모달 RTL",
  );
  await label().press("Escape");
  await close();
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await open();
  assert(
    (await surface.evaluate((node) => getComputedStyle(node).outlineWidth)) ===
      "3px" &&
      (await surface.evaluate(
        (node) => getComputedStyle(node).transitionDuration,
      )) === "0s",
    "AI 고대비와 동작 줄이기",
  );
  await close();
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  await setting("방향").selectOption("ltr");
  await setting("모달 장식").selectOption("scope");
  for (const component of ["modal", "composed"]) {
    await setting("모달 구성").selectOption(component);
    await button("AI 모달 열기").click();
    const nestedRoot = page
      .getByTestId("modal-ai-scope-target")
      .locator("[data-modal-root]");
    const nestedSurface = nestedRoot.locator(
      "[data-modal-container][data-visible]",
    );
    await nestedSurface.waitFor({ state: "visible" });
    const background = await nestedSurface.evaluate(
      (node) => getComputedStyle(node).backgroundImage,
    );
    assert(
      background === "none",
      `서로 다른 조상의 AI와 decorator 조건을 결합하지 않음 ${background}`,
    );
    await nestedRoot.locator("[data-modal-close]").click();
    await page.waitForFunction(
      () => !document.querySelector("[data-modal-root][data-present]"),
    );
    scopes.push(component);
  }
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "AI 모달 가로 넘침 없음",
  );
  assert(errors.length === 0, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return { checked, variants, scopes, errors };
}
