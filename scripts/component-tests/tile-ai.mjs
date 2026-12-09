// 실제 React의 paint와 독립 실행·스타일 flag를 먼저 대조한 뒤 새 조작을 검증한다.
export default async function checkTileAI(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const staticOnly = new URL(page.url()).searchParams.get("static") === "1";
  const errors = [],
    compared = [],
    mismatches = [],
    checked = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const url =
    "http://127.0.0.1:5178/scripts/component-preview.html?component=tile-ai";
  const sourceUrl =
    "http://127.0.0.1:5178/output/playwright/tile-ai-reference/index.html";
  const root = () => page.getByTestId("tile-ai-instance");
  const frame = () => page.getByTestId("tile-ai-frame");
  const setting = (name) => page.getByLabel(name, { exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("tile-ai-state").textContent());
  const label = (text = "AI") =>
    frame().getByRole("button", { name: `${text} 생성 정보`, exact: true });
  const components = ["tile", "clickable", "selectable", "radio", "expandable"];
  const flagCases = [
    { name: "default", featureFlags: {}, styleFlags: {} },
    {
      name: "radio-runtime",
      featureFlags: { "enable-v12-tile-radio-icons": true },
      styleFlags: {},
    },
    {
      name: "radio-style",
      featureFlags: {},
      styleFlags: { "enable-v12-tile-radio-icons": true },
    },
    {
      name: "radio-both",
      featureFlags: { "enable-v12-tile-radio-icons": true },
      styleFlags: { "enable-v12-tile-radio-icons": true },
    },
    {
      name: "contrast",
      featureFlags: {},
      styleFlags: { "enable-tile-contrast": true },
    },
    {
      name: "experimental-contrast",
      featureFlags: {},
      styleFlags: { "enable-experimental-tile-contrast": true },
    },
    {
      name: "all",
      featureFlags: {
        "enable-v12-tile-radio-icons": true,
        "enable-v12-tile-default-icons": true,
      },
      styleFlags: {
        "enable-v12-tile-radio-icons": true,
        "enable-tile-contrast": true,
        "enable-experimental-tile-contrast": true,
      },
    },
  ];
  const ownUrl = (item) =>
    `${url}&tileCase=${encodeURIComponent(JSON.stringify(item))}`;
  async function own(item, theme = "white") {
    await page.goto(ownUrl(item));
    await root().waitFor();
    await setting("테마").selectOption(theme);
    await page.evaluate(() => document.fonts.ready);
    await root().evaluate(async (node) => {
      const animations = node
        .getAnimations({ subtree: true })
        .filter(
          (animation) => animation.effect?.getTiming().iterations !== Infinity,
        );
      await Promise.all(
        animations.map((animation) => animation.finished.catch(() => {})),
      );
    });
    await page.mouse.move(0, 0);
  }
  function capture(node) {
    const rect = node.getBoundingClientRect(),
      css = getComputedStyle(node);
    const block = node.ownerDocument.querySelector(
      '[data-testid="tile-ai-frame"]',
    );
    const mark = node.querySelector(".cf-tile-checkmark,.cds--tile__checkmark");
    const action = node.querySelector(
      ".cf-tile-action-icon,.cds--tile--icon,.cds--tile--disabled-icon",
    );
    const chevron = node.querySelector(".cf-tile-chevron,.cds--tile__chevron");
    const labels = [
      ...block.querySelectorAll(".cf-ai-label,.cds--ai-label"),
    ].filter(
      (label) => !label.parentElement.closest(".cf-ai-label,.cds--ai-label"),
    );
    // Tailwind가 조합하는 투명·0크기 그림자 슬롯은 그려지는 그림자에 포함하지 않는다.
    const shadow = (value) =>
      value.replace(/(?:rgba\(0, 0, 0, 0\) 0px 0px 0px 0px, )+/g, "");
    const outline = (style) =>
      style.outlineStyle === "none" || style.outlineColor === "rgba(0, 0, 0, 0)"
        ? null
        : [
            style.outlineWidth,
            style.outlineStyle,
            style.outlineColor,
            style.outlineOffset,
          ];
    const border = (style) =>
      style.borderTopWidth === "0px"
        ? null
        : [style.borderTopWidth, style.borderTopStyle, style.borderTopColor];
    const pseudo = (name) => {
      const style = getComputedStyle(node, name);
      return {
        image: style.backgroundImage,
        shadow: shadow(style.boxShadow),
        opacity: style.opacity,
        radius: style.borderTopLeftRadius,
        content: style.content,
      };
    };
    return {
      width: Math.round(rect.width * 100) / 100,
      height: Math.round(rect.height * 100) / 100,
      frameHeight: Math.round(block.getBoundingClientRect().height * 100) / 100,
      background: css.backgroundImage,
      backgroundColor: css.backgroundColor,
      shadow: shadow(css.boxShadow),
      border: border(css),
      radius: css.borderTopLeftRadius,
      padding: [
        css.paddingTop,
        css.paddingRight,
        css.paddingBottom,
        css.paddingLeft,
      ],
      outline: outline(css),
      color: css.color,
      textDecoration: css.textDecorationLine,
      font: [css.fontSize, css.fontWeight, css.lineHeight, css.letterSpacing],
      mark: mark
        ? {
            opacity: getComputedStyle(mark).opacity,
            fill: getComputedStyle(mark.querySelector("svg")).fill,
          }
        : null,
      action: action
        ? {
            display: getComputedStyle(action).display,
            width: getComputedStyle(action).width,
            height: getComputedStyle(action).height,
            fill: getComputedStyle(action).fill,
          }
        : null,
      chevron: chevron
        ? (() => {
            const style = getComputedStyle(chevron);
            return {
              width: style.width,
              height: style.height,
              border: border(style),
              outline: outline(style),
              radius: style.borderEndEndRadius,
            };
          })()
        : null,
      labels: labels.map((label) => {
        const trigger = label.querySelector("button"),
          style = getComputedStyle(label),
          triggerStyle = getComputedStyle(trigger);
        return {
          top: style.top,
          end: style.insetInlineEnd,
          width: triggerStyle.width,
          height: triggerStyle.height,
          font: [
            triggerStyle.fontSize,
            triggerStyle.fontWeight,
            triggerStyle.lineHeight,
          ],
        };
      }),
      before: pseudo("::before"),
      after: pseudo("::after"),
    };
  }
  async function paint(item) {
    const instance = page.getByTestId("tile-ai-instance");
    const settle = async () => {
      await instance.evaluate(async (node) => {
        await new Promise(requestAnimationFrame);
        await Promise.all(
          node
            .getAnimations({ subtree: true })
            .filter(
              (animation) =>
                animation.effect?.getTiming().iterations !== Infinity,
            )
            .map((animation) => animation.finished.catch(() => {})),
        );
      });
    };
    const result = { idle: await instance.evaluate(capture) };
    if (item.component !== "tile") {
      await instance.hover();
      await settle();
      result.hover = await instance.evaluate(capture);
      await page.mouse.move(0, 0);
      const input = page.locator(`input#tile-ai-${item.component}`);
      const target =
        ["radio", "selectable"].includes(item.component) &&
        (await input.count())
          ? input
          : item.component === "expandable" && item.mode !== "none"
            ? instance.locator(".cf-tile-chevron,.cds--tile__chevron")
            : instance;
      if (!item.disabled) {
        await target.focus();
        await settle();
        result.focus = await instance.evaluate(capture);
      }
    }
    return result;
  }
  async function compare(item, theme) {
    await page.goto(
      `${sourceUrl}?case=${encodeURIComponent(item.name)}&theme=${theme}`,
    );
    await page.getByTestId("tile-ai-instance").waitFor();
    await page.waitForFunction(
      () =>
        window.sourceState && document.getElementById("source-styles").sheet,
    );
    assert(
      (await page.evaluate(() => window.sourceCase.name)) === item.name,
      "원본 사례 선택",
    );
    await page.evaluate(() => document.fonts.ready);
    await page.getByTestId("tile-ai-instance").evaluate(async (node) => {
      await new Promise(requestAnimationFrame);
      await Promise.all(
        node
          .getAnimations({ subtree: true })
          .map((animation) => animation.finished.catch(() => {})),
      );
    });
    await page.mouse.move(0, 0);
    const expected = await paint(item);
    await own(item, theme);
    const actual = await paint(item);
    const changed = {};
    function compareValue(actualValue, expectedValue, path) {
      if (JSON.stringify(actualValue) === JSON.stringify(expectedValue)) return;
      if (
        actualValue &&
        expectedValue &&
        typeof actualValue === "object" &&
        typeof expectedValue === "object"
      ) {
        for (const key of Object.keys(expectedValue))
          compareValue(actualValue[key], expectedValue[key], `${path}.${key}`);
      } else changed[path] = { actual: actualValue, expected: expectedValue };
    }
    compareValue(actual, expected, "paint");
    if (Object.keys(changed).length)
      mismatches.push({ name: item.name, theme, changed });
    compared.push({ name: item.name, theme });
  }
  await page.setViewportSize({ width: 1280, height: 1200 });
  const staticCases = [
    ...["clickable", "radio", "selectable", "expandable"].flatMap((component) =>
      flagCases.map((flags) => ({
        ...flags,
        name: `${component} flag ${flags.name}`,
        component,
        mode: "none",
      })),
    ),
    ...components.flatMap((component) => [
      { name: `${component} ai`, component, mode: "ai" },
      { name: `${component} generic`, component, mode: "generic" },
      { name: `${component} rounded AI`, component, mode: "ai", rounded: true },
      {
        name: `${component} rounded generic`,
        component,
        mode: "generic",
        rounded: true,
      },
      { name: `${component} light AI`, component, mode: "ai", light: true },
    ]),
    ...["selectable", "radio"].flatMap((component) => [
      {
        name: `${component} selected AI`,
        component,
        mode: "ai",
        selected: true,
      },
      {
        name: `${component} disabled selected AI`,
        component,
        mode: "ai",
        selected: true,
        disabled: true,
      },
    ]),
    { name: "clickable boolean", component: "clickable", mode: "boolean" },
    ...["scalar-text", "text-fragment", "empty-fragment"].map((mode) => ({
      name: `clickable ${mode}`,
      component: "clickable",
      mode,
    })),
    {
      name: "clickable slug-boolean",
      component: "clickable",
      mode: "slug-boolean",
    },
    { name: "tile body", component: "tile", mode: "body" },
    {
      name: "tile generic-body-ai",
      component: "tile",
      mode: "generic-body-ai",
    },
    {
      name: "expandable expanded AI",
      component: "expandable",
      mode: "ai",
      expanded: true,
    },
    ...[false, true].flatMap((disabled) => [
      {
        name: `clickable custom ${disabled}`,
        component: "clickable",
        mode: "none",
        customIcon: true,
        disabled,
      },
      {
        name: `clickable default custom ${disabled}`,
        component: "clickable",
        mode: "none",
        customIcon: true,
        disabled,
        featureFlags: { "enable-v12-tile-default-icons": true },
      },
    ]),
  ];
  for (const item of staticCases) await compare(item, "white");
  for (const item of staticCases.filter(
    (item) =>
      item.mode === "ai" && !item.light && !item.disabled && !item.rounded,
  ))
    await compare(item, "g100");
  assert(!mismatches.length, `고정 React 스타일 ${JSON.stringify(mismatches)}`);
  if (staticOnly) {
    assert(!errors.length, `브라우저 오류·경고 ${errors.join(" | ")}`);
    return { compared, errors };
  }
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1200 });
      for (const component of components) {
        await own({ component, mode: "ai", rounded: true }, theme);
        const trigger = label();
        assert(
          (await trigger.boundingBox()).height ===
            (["tile", "clickable"].includes(component) ? 64 : 24),
          "부품별 크기 정규화",
        );
        const before = await state();
        await trigger.click();
        await frame()
          .getByText("타일 AI 설명", { exact: true })
          .waitFor({ state: "visible" });
        const bounds = await frame()
          .locator(".cf-ai-label-content")
          .first()
          .boundingBox();
        assert(
          bounds.x >= -1 && bounds.x + bounds.width <= width + 1,
          "AI 설명 viewport 배치",
        );
        await frame()
          .getByRole("button", { name: "설명 행동", exact: true })
          .click();
        const after = await state();
        assert(
          after.selected === before.selected &&
            after.checked === before.checked &&
            after.expanded === before.expanded &&
            !after.events.some((event) =>
              ["select", "radio-change", "expand-click", "tile-click"].includes(
                event,
              ),
            ),
          "AI 행동과 타일 행동 분리",
        );
        await trigger.press("Escape");
        assert(
          (await trigger.getAttribute("aria-expanded")) === "false" &&
            (await trigger.evaluate((node) => document.activeElement === node)),
          "AI 설명 Escape와 포커스",
        );
        await trigger.press("Space");
        await frame()
          .getByText("타일 AI 설명", { exact: true })
          .waitFor({ state: "visible" });
        await trigger.press("Escape");
        if (["clickable", "selectable", "expandable"].includes(component)) {
          const tag = await page.getByTestId("tile-ai-ref-state").textContent();
          assert(
            tag ===
              (component === "clickable"
                ? "A"
                : component === "selectable"
                  ? "INPUT"
                  : "DIV"),
            "기존 ref 대상 유지",
          );
        }
        if (component === "selectable") {
          await page.locator("#tile-ai-selectable").focus();
          await page.keyboard.press("Tab");
          assert(
            await trigger.evaluate((node) => node === document.activeElement),
            "체크 입력 다음 독립 AI 조작",
          );
          await page.locator("#tile-ai-selectable").press("Space");
          assert((await state()).selected, "AI 선택 표면의 native 체크");
        } else if (component === "radio") {
          assert(
            (await page
              .locator("#tile-ai-radio")
              .evaluate((node) =>
                node.nextElementSibling?.getAttribute("for"),
              )) === "tile-ai-radio",
            "radio input과 label 인접",
          );
          await page.locator("#tile-ai-radio").focus();
          await page.keyboard.press("Tab");
          assert(
            await trigger.evaluate((node) => node === document.activeElement),
            "radio 다음 독립 AI 조작",
          );
          await page.locator("#tile-ai-radio").press("Space");
          assert((await state()).checked, "AI radio native 선택");
        } else if (component === "expandable") {
          assert(
            (await root().evaluate((node) => node.tagName)) === "DIV",
            "AI 장식은 독립 펼침 버튼 구조",
          );
          const chevron = root().locator(".cf-tile-chevron");
          await chevron.press("Space");
          assert((await state()).expanded, "AI 타일 펼침");
          await frame()
            .getByRole("button", { name: "독립 행동", exact: true })
            .click();
          assert((await state()).expanded, "펼친 내용의 독립 행동");
          await chevron.press("Enter");
          assert(!(await state()).expanded, "AI 타일 접힘");
          await trigger.click();
          assert(
            (await root().evaluate(
              (node) => getComputedStyle(node).overflow,
            )) === "visible",
            "접힌 타일의 AI 설명 넘침",
          );
          await trigger.press("Escape");
        } else if (component === "clickable") {
          await root().press("Enter");
          assert(
            (await state()).events.filter((event) => event === "tile-click")
              .length === 1,
            "이동 행동 한 번",
          );
        }
        await setting("타일 장식").selectOption("generic");
        const genericBefore = await state();
        await frame()
          .getByRole("button", { name: "일반 장식", exact: true })
          .click();
        const genericAfter = await state();
        assert(
          genericAfter.events.at(-1) === "generic" &&
            genericAfter.selected === genericBefore.selected &&
            genericAfter.checked === genericBefore.checked &&
            genericAfter.expanded === genericBefore.expanded,
          "일반 장식의 독립 행동",
        );
        await setting("타일 장식").selectOption("both");
        const names = (
          await frame()
            .locator(".cf-ai-label > .cf-ai-label-toggletip > button")
            .allTextContents()
        ).map((name) => name.trim());
        assert(
          component === "tile"
            ? names.join(",") === "SLUG,DECORATOR"
            : component === "clickable"
              ? names.join(",") === "DECORATOR" &&
                (await root().locator(".cf-tile-ai-label-icon").count()) === 1
              : names.join(",") === "SLUG",
          "부품별 slug와 decorator 우선순위",
        );
        await setting("타일 장식").selectOption("nested");
        await label().click();
        const nested = frame().getByRole("button", {
          name: "N 중첩 정보",
          exact: true,
        });
        assert(
          (await nested.boundingBox()).height === 48,
          "설명 콘텐츠의 중첩 AI 크기 문맥 해제",
        );
        await label().press("Escape");
        if (["clickable", "selectable", "radio"].includes(component)) {
          await setting("타일 비활성").check();
          assert(
            !(await label().isDisabled()),
            "원본처럼 비활성 타일의 설명 행동 유지",
          );
          await label().click();
          await frame()
            .getByText("타일 AI 설명", { exact: true })
            .waitFor({ state: "visible" });
          await label().press("Escape");
          await setting("타일 비활성").uncheck();
        }
        await setting("타일 장식").selectOption("ai");
        if (component === "clickable") {
          for (const mode of [
            "scalar-text",
            "text-fragment",
            "empty-fragment",
          ]) {
            await setting("타일 장식").selectOption(mode);
            const wrapper = frame().locator(".cf-clickable-tile-wrapper");
            assert(
              (await wrapper.count()) === (mode === "scalar-text" ? 0 : 1),
              "문자열과 snippet의 외부 wrapper 경계",
            );
            assert(
              (await frame().textContent()).includes("일반 텍스트 장식") ===
                (mode === "text-fragment"),
              "텍스트와 빈 snippet은 React Fragment에 대응한다",
            );
            assert(
              (await frame().locator("button").count()) === 0,
              "텍스트 장식은 조작을 추가하지 않는다",
            );
            await root().focus();
            await page.keyboard.press("Tab");
            assert(
              !(await frame().evaluate((node) =>
                node.contains(document.activeElement),
              )),
              "텍스트와 빈 장식 다음 키보드 이동",
            );
          }
          await setting("타일 장식").selectOption("ai");
        }
        await page.screenshot({
          path: `output/playwright/tile-ai-${component}-${width}-${theme}.png`,
          fullPage: true,
        });
        checked.push({ component, width, theme });
      }
    }
  await own({ component: "radio", mode: "none" });
  const mark = root().locator(".cf-tile-checkmark");
  const checkmarkGlyph = await mark.locator("path").first().getAttribute("d");
  await setting("radio 실행 flag").check();
  await page.waitForFunction(
    (previous) =>
      document.querySelector(".cf-tile-checkmark path")?.getAttribute("d") !==
      previous,
    checkmarkGlyph,
  );
  assert(
    (await mark.evaluate((node) => getComputedStyle(node).opacity)) === "0",
    "실행 flag는 SVG를 바꾸고 기본 노출은 유지한다",
  );
  await setting("radio 스타일 flag").check();
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector(".cf-tile-checkmark")).opacity ===
      "1",
  );
  await setting("radio 실행 flag").uncheck();
  await page.waitForFunction(
    (previous) =>
      document.querySelector(".cf-tile-checkmark path")?.getAttribute("d") ===
      previous,
    checkmarkGlyph,
  );
  assert(
    (await mark.evaluate((node) => getComputedStyle(node).opacity)) === "1",
    "스타일 flag는 SVG 종류와 독립적으로 노출을 유지한다",
  );
  await own({ component: "clickable", mode: "none" });
  assert(
    (await root().locator(".cf-tile-action-icon").count()) === 0,
    "기본 아이콘 flag 초기 비활성",
  );
  await setting("기본 아이콘 실행 flag").check();
  await root().locator(".cf-tile-action-icon").waitFor();
  await setting("타일 비활성").check();
  assert(
    (await root().getAttribute("aria-disabled")) === "true" &&
      (await root().locator(".cf-tile-action-icon").count()) === 1,
    "비활성 기본 아이콘 갱신",
  );
  await setting("기본 아이콘 실행 flag").uncheck();
  await root().locator(".cf-tile-action-icon").waitFor({ state: "detached" });
  await own({ component: "selectable", mode: "ai", rounded: true }, "g100");
  await setting("방향").selectOption("rtl");
  const placement = await frame()
    .locator(".cf-ai-label")
    .first()
    .evaluate((node) => ({
      left: getComputedStyle(node).left,
      right: getComputedStyle(node).right,
    }));
  assert(
    placement.left === "40px" && placement.right !== "40px",
    "RTL AI와 선택 아이콘의 논리 위치",
  );
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.waitForFunction(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  await page.locator("#tile-ai-selectable").focus();
  assert(
    (await root().evaluate((node) => getComputedStyle(node).outlineWidth)) ===
      "2px",
    "AI 강제 색상 포커스",
  );
  await root().hover();
  assert(
    (await root().evaluate(
      (node) => getComputedStyle(node, "::before").transitionProperty,
    )) === "none",
    "AI 표면의 줄인 모션",
  );
  await label().click();
  await frame()
    .getByText("타일 AI 설명", { exact: true })
    .waitFor({ state: "visible" });
  await label().press("Escape");
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "가로 넘침 없음",
  );
  assert(!errors.length, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return { compared, checked, errors };
}
