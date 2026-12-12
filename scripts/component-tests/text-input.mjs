// 실제 입력 이벤트와 폼 초기화는 고정 원본에서 직접 재현한 결과와 대조한다.
export default async function checkTextInput(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  const state = () =>
    page.getByTestId("input-state").textContent().then(JSON.parse);
  const errors = [];
  const results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(`${message.type()}: ${message.text()}`);
  });
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=text-input",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const text = page.getByTestId("text-input");
      const password = page.getByTestId("password-input");
      const toggle = page.getByTestId("password-group").locator("button");
      await text.waitFor();
      for (const [field, id] of [
        [text, "full-text"],
        [password, "full-password"],
      ]) {
        assert(
          await field.evaluate(
            (node) => Math.abs(node.getBoundingClientRect().height - 40) < 1,
          ),
          "기본 높이 40px",
        );
        assert(
          (await field.getAttribute("aria-describedby")) === `helper-${id}` &&
            (await page.locator(`#helper-${id}`).isVisible()),
          "도움말 ID와 실제 요소 연결",
        );
      }
      assert(
        (await text.getAttribute("title")) === "텍스트 네이티브 속성" &&
          (await text.getAttribute("class")).includes("preview-text-field"),
        "네이티브 속성과 class 전달",
      );
      await text.fill("changed");
      await password.fill("changed password");
      await text.focus();
      const events = JSON.parse(
        await page.getByTestId("input-events").textContent(),
      );
      assert(
        events.some(
          (event) =>
            event.source === "text" &&
            event.type === "input" &&
            event.detail === "changed" &&
            event.bound === "changed",
        ),
        "텍스트 CustomEvent detail과 바인딩 순서",
      );
      assert(
        events.some(
          (event) =>
            event.source === "text" &&
            event.type === "change" &&
            event.detail === "changed",
        ),
        "텍스트 change detail",
      );
      assert(
        events.some(
          (event) =>
            event.source === "password" &&
            event.type === "input" &&
            event.native &&
            event.bound === "Initial password" &&
            event.dom === "changed password",
        ),
        "비밀번호 native InputEvent와 원본 바인딩 순서",
      );
      assert(
        events.some(
          (event) =>
            event.source === "password" &&
            event.type === "change" &&
            event.native &&
            event.bound === "changed password",
        ),
        "비밀번호 native change",
      );
      await button("외부 값 변경").click();
      assert(
        (await text.inputValue()) === "외부 변경" &&
          (await password.inputValue()) === "External password",
        "외부 value 바인딩",
      );
      await button("포커스 선택 전환").click();
      for (const [field, label] of [
        [text, "텍스트 ref 포커스"],
        [password, "비밀번호 ref 포커스"],
      ]) {
        await button(label).click();
        assert(
          await field.evaluate(
            (node) =>
              document.activeElement === node &&
              node.selectionStart === 0 &&
              node.selectionEnd === node.value.length,
          ),
          "ref와 선택 옵션",
        );
      }
      await button("초기화 취소 전환").click();
      await button("네이티브 초기화").click();
      await page.waitForTimeout(20);
      assert(
        (await state()).value === "외부 변경" &&
          (await text.inputValue()) === "외부 변경" &&
          (await state()).password === "External password" &&
          (await password.inputValue()) === "External password",
        "취소한 reset은 일반 입력과 비밀번호 모두 유지",
      );
      await button("초기화 취소 전환").click();
      await button("네이티브 초기화").click();
      await page.waitForTimeout(20);
      assert(
        (await state()).value === "" &&
          (await state()).password === "" &&
          (await text.inputValue()) === "" &&
          (await password.inputValue()) === "",
        "네이티브 reset과 두 바인딩 동기화",
      );
      await button("숫자 타입 전환").click();
      await text.fill("");
      assert((await state()).value === null, "빈 숫자 입력은 null");
      await text.fill("7");
      assert(
        (await state()).value === 7 && (await state()).valueType === "number",
        "숫자 입력의 값 형식",
      );
      await button("숫자 타입 전환").click();
      await button("글자 제한 전환").click();
      await text.fill("😀");
      await text.pressSequentially("a");
      assert(
        (await text.inputValue()) === "😀" &&
          (
            await page
              .getByTestId("text-group")
              .locator(".cf-text-input-counter")
              .textContent()
          ).trim() === "1/2",
        "네이티브 UTF-16 제한과 grapheme 표시",
      );
      await button("글자 제한 전환").click();
      await button("경고 전환").click();
      assert(
        (await text.getAttribute("aria-describedby")) === "warn-full-text",
        "경고 설명 연결",
      );
      await button("오류 전환").click();
      assert(
        (await text.getAttribute("aria-invalid")) === "true" &&
          (await text.getAttribute("aria-errormessage")) ===
            "error-full-text" &&
          (await text.getAttribute("aria-describedby")) === null,
        "오류 ARIA 계약",
      );
      assert(
        (await page.locator("#warn-full-text").count()) === 0,
        "오류 우선순위",
      );
      await text.focus();
      // 실제 포커스 전환이 끝난 뒤 오류 색과 비교한다.
      await text.evaluate(async (node) => {
        await Promise.all(
          node.getAnimations().map((animation) => animation.finished),
        );
      });
      assert(
        await text.evaluate((node) => {
          const sample = document.createElement("span");
          sample.style.color = "var(--cds-focus)";
          node.parentElement.append(sample);
          const color = getComputedStyle(sample).color;
          sample.remove();
          return getComputedStyle(node).outlineColor === color;
        }),
        "오류보다 포커스 outline 우선",
      );
      await button("비활성 전환").click();
      assert(
        (await text.isDisabled()) &&
          (await password.isDisabled()) &&
          (await toggle.isDisabled()) &&
          (await text.getAttribute("aria-invalid")) === null,
        "비활성 입력·보기 버튼과 오류 억제",
      );
      assert(
        await text.evaluate((node) => !new FormData(node.form).has(node.name)),
        "비활성 입력은 폼 전송에서 제외",
      );
      await button("비활성 전환").click();
      await button("읽기 전용 전환").click();
      assert(
        (await text.getAttribute("readonly")) !== null &&
          (await text.getAttribute("aria-invalid")) === null,
        "읽기 전용과 오류 억제",
      );
      await toggle.focus();
      await toggle.press("Space");
      assert(
        (await password.getAttribute("type")) === "text" &&
          (await state()).passwordType === "text",
        "읽기 전용에서도 키보드로 보기와 type 바인딩",
      );
      await toggle.press("Enter");
      assert(
        (await password.getAttribute("type")) === "password",
        "Enter로 비밀번호 숨기기",
      );
      await button("Fluid 전환").click();
      assert(
        await password.evaluate(
          (node) => Math.abs(node.getBoundingClientRect().height - 64) < 1,
        ),
        "Fluid 읽기 전용 높이",
      );
      assert(
        await password.evaluate((node) => {
          const icon = node.parentElement.querySelector(
            "[data-text-input-status]",
          );
          const box = node.getBoundingClientRect();
          const iconBox = icon.getBoundingClientRect();
          return Math.abs(box.right - iconBox.right - 40) < 1;
        }),
        "Fluid 비밀번호 읽기 전용 아이콘 위치",
      );
      await button("읽기 전용 전환").click();
      assert(
        await text.locator("..").locator("#error-full-text").isVisible(),
        "Fluid 내부 오류",
      );
      await button("오류 전환").click();
      assert(
        await text.locator("..").locator("#warn-full-text").isVisible(),
        "Fluid 내부 경고",
      );
      await button("경고 전환").click();
      assert(
        (await page.locator("#helper-full-text").count()) === 0,
        "Fluid 도움말 숨김",
      );
      await button("Inline 전환").click();
      assert(
        (await text.evaluate((node) => !node.closest("[data-fluid]"))) &&
          (await page.locator("#helper-full-text").isVisible()),
        "Inline이 Fluid보다 우선하고 도움말 연결",
      );
      await button("레이블 snippet 전환").click();
      assert(
        (await page.getByTestId("text-label-slot").isVisible()) &&
          (await page.getByTestId("password-label-slot").isVisible()),
        "두 입력의 레이블 snippet",
      );
      await button("레이블 숨김 전환").click();
      assert(
        await page
          .getByTestId("text-label-slot")
          .evaluate((node) =>
            node.closest("label").classList.contains("sr-only"),
          ),
        "레이블 숨김에서도 연결 보존",
      );
      await button("레이블 숨김 전환").click();
      await button("레이블 snippet 전환").click();
      await button("Inline 전환").click();
      await button("Fluid 전환").click();
      for (const height of [24, 32, 48, 40]) {
        await button("입력 크기 순환").click();
        assert(
          await text.evaluate(
            (node, expected) =>
              Math.abs(node.getBoundingClientRect().height - expected) < 1,
            height,
          ),
          `원본 크기 ${height}px`,
        );
      }
      await button("Light 전환").click();
      assert(
        await text.evaluate((node) => node.closest("[data-light]") !== null),
        "Light 상태",
      );
      for (const id of ["inherited-text", "inherited-password"])
        assert(
          await page
            .locator(`#${id}`)
            .evaluate((node) => !!node.closest("[data-fluid]")),
          "FluidForm 문맥",
        );
      assert(
        await page
          .locator("#inherited-inline")
          .evaluate((node) => !node.closest("[data-fluid]")),
        "Form 문맥보다 Inline 우선",
      );
      assert(
        (await page
          .locator("#override-aria")
          .getAttribute("aria-describedby")) === "custom-description",
        "사용자 ARIA 속성 우선",
      );
      const skeleton = page.getByTestId("text-skeleton");
      await skeleton.click();
      assert(
        (await page.getByTestId("input-skeleton-events").textContent()) === "1",
        "Skeleton native 이벤트",
      );
      assert(
        await skeleton
          .locator(":scope > div")
          .evaluate(
            (node) => Math.abs(node.getBoundingClientRect().height - 40) < 1,
          ),
        "TextInput Skeleton 높이",
      );
      assert(
        await page
          .getByTestId("fluid-text-skeleton")
          .evaluate(
            (node) => Math.abs(node.getBoundingClientRect().height - 64) < 1,
          ),
        "Fluid Skeleton 높이",
      );
      await button("레이블 숨김 전환").click();
      assert(
        (await skeleton.locator(":scope > span").count()) === 0 &&
          (await page
            .getByTestId("password-skeleton")
            .locator(":scope > span")
            .count()) === 0,
        "두 일반 Skeleton hideLabel",
      );
      await button("레이블 숨김 전환").click();
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        await toggle.evaluate(
          (node) =>
            Math.abs(
              node.getBoundingClientRect().left -
                node.parentElement.getBoundingClientRect().left,
            ) < 1,
        ),
        "RTL 보기 버튼의 논리 위치",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("ltr");
      await page.mouse.move(0, 0);
      await text.focus();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
        "화면 가로 넘침 없음",
      );
      results.push({ width, theme });
    }

  // 툴팁은 고정판의 네 방향·정렬과 포털의 top/bottom 매핑을 각각 확인한다.
  await page.goto(
    "http://127.0.0.1:5178/scripts/component-preview.html?component=text-input",
  );
  const toggle = page.getByTestId("password-group").locator("button");
  for (const direction of ["top", "bottom", "left", "right"])
    for (const align of ["start", "center", "end"]) {
      await page
        .getByLabel("툴팁 방향", { exact: true })
        .selectOption(direction);
      await page.getByLabel("툴팁 정렬", { exact: true }).selectOption(align);
      await toggle.focus();
      const tip = toggle.locator(".cf-password-tooltip");
      await page.waitForTimeout(130);
      assert(
        await tip.evaluate((node) => getComputedStyle(node).clip === "auto"),
        "인라인 Tooltip 포커스 표시",
      );
      const a = await toggle.boundingBox(),
        b = await tip.boundingBox();
      assert(
        direction === "top"
          ? b.y + b.height <= a.y
          : direction === "bottom"
            ? b.y >= a.y + a.height
            : direction === "left"
              ? b.x + b.width <= a.x
              : b.x >= a.x + a.width,
        "Tooltip 네 방향 위치",
      );
    }
  await button("Portal 전환").click();
  for (const direction of ["top", "bottom", "left", "right"]) {
    await page.getByLabel("툴팁 방향", { exact: true }).selectOption(direction);
    await toggle.focus();
    await page.waitForTimeout(30);
    assert(
      (await page
        .locator(".cf-tooltip-portal:visible")
        .last()
        .getAttribute("data-direction")) ===
        (direction === "top" ? "top" : "bottom"),
      "고정판 포털 방향 매핑",
    );
  }
  await page.getByTestId("text-input").focus();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(30);
  assert(
    (await page.locator(".cf-tooltip-portal:visible").count()) === 0,
    "포털 blur와 mouseleave 닫기",
  );
  await button("입력 대화상자 열기").click();
  const dialog = page.getByRole("dialog");
  const modalToggle = dialog.locator(".cf-password-toggle");
  assert(
    (await modalToggle.getAttribute("data-portal-tooltip")) === "true",
    "Modal 문맥 자동 포털",
  );
  await modalToggle.focus();
  await page.waitForTimeout(30);
  assert(
    (await dialog.locator(".cf-tooltip-portal:visible").count()) === 1,
    "Tooltip은 실제 dialog 안에 포털",
  );
  await page.keyboard.press("Escape");
  await dialog
    .locator(".cf-tooltip-portal:visible")
    .waitFor({ state: "hidden" });
  assert(await dialog.isVisible(), "첫 Escape는 비밀번호 설명만 닫음");
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  await page.waitForTimeout(30);
  assert(
    !(await dialog.isVisible()) &&
      (await page.locator(".cf-tooltip-portal:visible").count()) === 0,
    "Modal 닫기와 Tooltip 수명",
  );
  await page.emulateMedia({
    reducedMotion: "reduce",
    forcedColors: "active",
    contrast: "more",
  });
  await page.waitForFunction(() => {
    const skeleton = document.querySelector('[data-testid="text-skeleton"]');
    return (
      matchMedia("(prefers-reduced-motion: reduce)").matches &&
      skeleton
        .getAnimations({ subtree: true })
        .every((animation) => animation.playState !== "running")
    );
  });
  const text = page.getByTestId("text-input");
  await text.focus();
  assert(
    await text.evaluate(
      (node) =>
        getComputedStyle(node).outlineStyle === "dotted" &&
        getComputedStyle(node).transitionProperty === "none",
    ),
    "대비와 동작 줄이기",
  );
  assert(
    await page
      .getByTestId("text-skeleton")
      .evaluate((node) =>
        node
          .getAnimations({ subtree: true })
          .every((animation) => animation.playState !== "running"),
      ),
    "Skeleton 동작 줄이기",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
    contrast: "no-preference",
  });
  await page.getByTestId("text-group").evaluate((group) => {
    const fieldset = document.createElement("fieldset");
    fieldset.disabled = true;
    fieldset.id = "native-disabled-fieldset";
    group.before(fieldset);
    fieldset.append(group);
  });
  assert(await text.isDisabled(), "네이티브 fieldset 비활성");
  assert(
    await text.evaluate((node) => {
      const sample = document.createElement("span");
      sample.style.color = "var(--cds-text-disabled)";
      node.parentElement.append(sample);
      const expected = getComputedStyle(sample).color;
      sample.remove();
      return (
        getComputedStyle(node).color === expected &&
        getComputedStyle(node).cursor === "not-allowed" &&
        getComputedStyle(node).borderBottomColor === "rgba(0, 0, 0, 0)"
      );
    }),
    "fieldset 비활성 글자·커서·테두리",
  );
  await page
    .getByTestId("text-group")
    .evaluate((group) => group.parentElement.replaceWith(group));
  assert(errors.length === 0, `브라우저 오류 없음: ${errors.join(", ")}`);
  return { screens: results, tooltipCases: 16, errors };
}
