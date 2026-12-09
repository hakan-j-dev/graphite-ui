// 네이티브 스위치, 폼 복원과 v11 외형을 실제 Chromium에서 확인한다.
export default async function checkToggle(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const onError = (error) => errors.push(error.message);
  const onConsole = (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  };
  page.on("pageerror", onError);
  page.on("console", onConsole);
  const results = [];
  const button = (name) => page.getByRole("button", { name, exact: true });
  const option = (name) => page.getByRole("checkbox", { name, exact: true });
  const root = page.getByTestId("toggle-main");
  const input = root.getByRole("switch");
  const track = root.locator("[data-toggle-track]");
  const knob = root.locator("[data-toggle-knob]");
  const eventText = () => page.getByTestId("toggle-events").textContent();
  const disabledAppearance = () =>
    root.evaluate((node) =>
      Array.from(
        node.querySelectorAll(
          "[data-toggle-label], [data-toggle-text], [data-toggle-appearance], [data-toggle-track], [data-toggle-knob], [data-toggle-check]",
        ),
        (part) => {
          const css = getComputedStyle(part);
          return [css.color, css.backgroundColor, css.fill, css.cursor];
        },
      ),
    );
  const settleToggle = () =>
    root.evaluate(async (node) => {
      // 스타일 계산 뒤 실제 전환 종료를 기다려 중간 색을 비교하지 않는다.
      void getComputedStyle(node.querySelector("[data-toggle-track]"))
        .backgroundColor;
      await Promise.all(
        node
          .getAnimations({ subtree: true })
          .map((animation) => animation.finished.catch(() => {})),
      );
    });
  const properties = (locator) =>
    locator.evaluate((node) => {
      const css = getComputedStyle(node);
      return {
        width: css.width,
        height: css.height,
        background: css.backgroundColor,
        radius: css.borderRadius,
        transform: css.transform,
        translate: css.translate,
        outline: css.outlineWidth,
        outlineStyle: css.outlineStyle,
        outlineColor: css.outlineColor,
        duration: css.transitionDuration,
        easing: css.transitionTimingFunction,
        property: css.transitionProperty,
      };
    });
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=toggle",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await input.waitFor();
      assert(!(await input.isChecked()), "초기 false");
      assert(
        (await input.getAttribute("name")) === "digest" &&
          (await input.getAttribute("value")) === "weekly",
        "폼 속성",
      );
      assert(
        (await root.getAttribute("class")).includes("toggle-custom"),
        "사용자 클래스",
      );
      assert(
        (await root.evaluate((node) =>
          getComputedStyle(node)
            .getPropertyValue("--toggle-preview-marker")
            .trim(),
        )) === "ready",
        "스타일 전달",
      );
      let css = await properties(track);
      assert(
        css.width === "48px" && css.height === "24px" && css.radius === "12px",
        `기본 트랙 ${JSON.stringify(css)}`,
      );
      let knobCss = await properties(knob);
      assert(
        knobCss.width === "18px" && knobCss.height === "18px",
        "손잡이 크기",
      );
      assert(
        css.duration === "0.07s" &&
          css.easing === "cubic-bezier(0.2, 0, 1, 0.9)",
        "원본 빠른 퇴장 모션",
      );
      await button("이벤트 비우기").click();
      await root.locator("label").click();
      assert(await input.isChecked(), "라벨 클릭");
      let events = await eventText();
      assert(
        events.includes("toggle:true | change:true"),
        `공개 이벤트 순서 ${events}`,
      );
      await button("값 확인").click();
      assert(
        (await page.getByTestId("toggle-values").textContent()) ===
          '[["digest","weekly"],["locked","fixed"]]',
        "FormData 선택 값",
      );
      await button("입력 포커스").click();
      assert(
        await input.evaluate((node) => document.activeElement === node),
        "ref 포커스",
      );
      css = await properties(track);
      assert(css.outline === "2px", "포커스 외곽선");
      await page.keyboard.press("Enter");
      assert(!(await input.isChecked()), "Enter 토글");
      await page.keyboard.press("Space");
      assert(await input.isChecked(), "Space 토글");
      events = await eventText();
      assert(
        events.includes("keyup:Enter") && events.includes("keyup: "),
        "keyup 전달",
      );
      await option("경고").check();
      assert(
        (await input.getAttribute("aria-describedby")) === "warn-toggle-main",
        "경고 설명 연결",
      );
      assert(await root.locator("#warn-toggle-main").isVisible(), "경고 문구");
      await button("ID 변경").click();
      assert(
        (await input.getAttribute("id")) === "toggle-renamed" &&
          (await input.getAttribute("aria-describedby")) ===
            "warn-toggle-renamed",
        "ID 변경 후 설명 연결",
      );
      assert(
        (await root.locator("label").getAttribute("for")) === "toggle-renamed",
        "ID 변경 후 label",
      );
      await option("읽기 전용").check();
      assert(
        (await input.getAttribute("aria-readonly")) === "true" &&
          (await input.getAttribute("aria-describedby")) ===
            "readonly-toggle-renamed",
        "읽기 전용 우선순위",
      );
      assert(
        (await root.locator("#readonly-toggle-renamed").textContent()) ===
          "읽기 전용 설정",
        "읽기 전용 설명",
      );
      await root.locator("label").click();
      assert(await input.isChecked(), "읽기 전용 클릭 방지");
      await input.focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Space");
      assert(await input.isChecked(), "읽기 전용 키보드 방지");
      await button("폼 초기화").click();
      await page.waitForTimeout(30);
      assert(await input.isChecked(), "읽기 전용 초기화 상태 유지");
      await option("읽기 전용").uncheck();
      await option("초기화 취소").check();
      await button("폼 초기화").click();
      await page.waitForTimeout(30);
      assert(await input.isChecked(), "취소된 reset 유지");
      await option("초기화 취소").uncheck();
      await button("폼 초기화").click();
      await page.waitForTimeout(30);
      assert(
        !(await input.isChecked()) &&
          (await page.getByTestId("toggle-state").textContent()).includes(
            "현재 false",
          ),
        "네이티브 reset과 바인딩 동기화",
      );
      await root.locator("label").click();
      assert(await input.isChecked(), "reset 이후 첫 클릭");
      await option("비활성").check();
      assert(
        (await input.isDisabled()) &&
          !(await input.getAttribute("aria-describedby")),
        "비활성 경고 숨김",
      );
      await button("값 확인").click();
      assert(
        (await page.getByTestId("toggle-values").textContent()) ===
          '[["locked","fixed"]]',
        "비활성 필드 제출 제외",
      );
      await option("비활성").uncheck();
      for (const size of ["default", "sm"]) {
        await page.getByLabel("토글 크기", { exact: true }).selectOption(size);
        for (const readonly of [false, true]) {
          await option("읽기 전용").setChecked(readonly);
          await option("비활성").check();
          await settleToggle();
          const expected = await disabledAppearance();
          await option("비활성").uncheck();
          await option("폼 비활성").check();
          await settleToggle();
          assert(await input.isDisabled(), "네이티브 fieldset 비활성");
          assert(
            JSON.stringify(await disabledAppearance()) ===
              JSON.stringify(expected),
            `fieldset과 disabled 속성의 외형 일치: ${width}/${theme}/${size}/${readonly}; ${JSON.stringify(await disabledAppearance())} vs ${JSON.stringify(expected)}`,
          );
          await option("폼 비활성").uncheck();
        }
      }
      await option("읽기 전용").uncheck();
      await page
        .getByLabel("토글 크기", { exact: true })
        .selectOption("default");
      await option("라벨 숨김").check();
      assert(
        (
          await root.locator("label > span").first().getAttribute("class")
        ).includes("carbon-visually-hidden"),
        "숨긴 레이블",
      );
      await option("사용자 콘텐츠").check();
      assert(
        (await root
          .locator("label > span")
          .first()
          .evaluate((node) => getComputedStyle(node).width)) === "1px",
        "사용자 레이블도 숨김",
      );
      await option("라벨 숨김").uncheck();
      assert(
        (await root.locator("label > span").first().textContent()).trim() ===
          "사용자 라벨",
        "레이블 snippet",
      );
      assert(
        (await root.locator("label strong").last().textContent()) === "받음",
        "상태 snippet",
      );
      await page.getByLabel("토글 크기", { exact: true }).selectOption("sm");
      css = await properties(track);
      knobCss = await properties(knob);
      assert(
        css.width === "32px" &&
          css.height === "16px" &&
          knobCss.width === "10px",
        "작은 크기",
      );
      const smallCheck = root.locator("svg").first();
      assert(await smallCheck.isVisible(), "작은 켜짐 체크");
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await page.waitForTimeout(100);
      const rtlGeometry = await track.evaluate((node) => {
        const knob = node.querySelector("[data-toggle-knob]");
        return {
          track: node.getBoundingClientRect().toJSON(),
          knob: knob.getBoundingClientRect().toJSON(),
        };
      });
      assert(
        Math.abs(rtlGeometry.knob.left - rtlGeometry.track.left - 3) < 0.1,
        "RTL 켜짐 손잡이 방향",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("ltr");
      const defaults = page
        .getByTestId("toggle-defaults")
        .getByRole("switch", { name: "Toggle", exact: true });
      assert(
        !(await defaults.isChecked()) &&
          (await defaults.evaluate((node) => node.value)) === "on",
        "원본 기본값과 접근 이름",
      );
      await button("입력 교체").click();
      assert((await root.count()) === 0, "동적 해제");
      await button("폼 초기화").click();
      await page.waitForTimeout(20);
      await button("입력 교체").click();
      assert(await input.isChecked(), "재생성 바인딩 유지");
      const skeleton = page.getByTestId("toggle-skeleton");
      assert(
        (await skeleton
          .locator("[aria-hidden] > span")
          .first()
          .evaluate((node) => getComputedStyle(node).width)) === "18px",
        "v11 원형 Skeleton",
      );
      const skeletonInput = page
        .getByTestId("toggle-skeleton-default")
        .getByRole("checkbox", { name: "Toggle is loading" });
      await skeletonInput.focus();
      await page.keyboard.press("Space");
      assert(
        (await eventText()).includes("skeleton-click"),
        "Skeleton 원본 네이티브 입력과 이벤트",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        "가로 넘침 없음",
      );
      await page.screenshot({
        path: `/tmp/careflow-toggle-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({
        width,
        theme,
        nativeForm: true,
        keyboard: true,
        states: true,
        rtl: true,
      });
    }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-testid="toggle-skeleton"]')
        ?.getAnimations({ subtree: true }).length === 0,
  );
  assert(
    (await properties(track)).property === "none",
    "동작 줄이기 transition 없음",
  );
  assert(
    await page
      .getByTestId("toggle-skeleton")
      .evaluate((node) => node.getAnimations({ subtree: true }).length === 0),
    "Skeleton 동작 줄이기",
  );
  await page.emulateMedia({
    forcedColors: "active",
    reducedMotion: "no-preference",
  });
  await input.focus();
  const forced = await properties(track);
  assert(forced.outline === "1px", `강제 색상 focus ${JSON.stringify(forced)}`);
  await page.emulateMedia({ forcedColors: "none" });
  page.off("pageerror", onError);
  page.off("console", onConsole);
  assert(errors.length === 0, errors.join("\n"));
  return { results, reducedMotion: true, forcedColors: true, errors };
}
