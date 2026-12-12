// 클릭 설명의 모든 방향·정렬과 포털·대화상자 수명을 실제 Chromium에서 확인한다.
export default async function checkToggletip(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const error = (value) => errors.push(value.message);
  const consoleError = (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  };
  page.on("pageerror", error);
  page.on("console", consoleError);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const trigger = () =>
    page.getByTestId("full-toggletip").locator(".cf-toggletip-button");
  const outside = page.getByTestId("toggletip-outside");
  const content = () => page.getByTestId("toggletip-footer").locator("..");
  const isOpen = async (value) => {
    await page.waitForFunction(
      (expected) =>
        document
          .querySelector('[data-testid="toggletip-state"]')
          ?.textContent.includes(`열림 ${expected}`),
      value,
    );
    assert(
      (await trigger().getAttribute("aria-expanded")) === String(value),
      "열림 바인딩과 ARIA 일치",
    );
    await content().waitFor({ state: value ? "visible" : "hidden" });
  };
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=toggletip",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await trigger().waitFor();
      assert(
        (await page.getByTestId("toggletip-events").textContent()) === "",
        "초기 이벤트 없음",
      );
      assert(
        (await page.getByTestId("toggletip-state").textContent()).includes(
          "참조 BUTTON",
        ),
        "button ref 바인딩",
      );
      await trigger().hover();
      await page.waitForTimeout(150);
      await isOpen(false);
      await trigger().focus();
      await isOpen(false);
      await trigger().press("Enter");
      await isOpen(true);
      assert(
        await trigger().evaluate((node) => document.activeElement === node),
        "클릭 설명은 트리거 포커스 유지",
      );
      const id = await trigger().getAttribute("aria-controls");
      assert(
        id && (await trigger().getAttribute("aria-describedby")) === id,
        "열린 내용 연결",
      );
      const css = await content().evaluate((node) => {
        const css = getComputedStyle(node);
        return [css.display, css.padding, css.rowGap, css.maxWidth];
      });
      assert(
        JSON.stringify(css) ===
          JSON.stringify(["grid", "16px", "16px", "288px"]),
        `내용 원본 치수 ${css}`,
      );
      const footerCss = await page
        .getByTestId("toggletip-footer")
        .evaluate((node) => {
          const css = getComputedStyle(node);
          return [
            css.display,
            css.alignItems,
            css.justifyContent,
            css.columnGap,
          ];
        });
      assert(
        JSON.stringify(footerCss) ===
          JSON.stringify(["flex", "center", "space-between", "16px"]),
        "Footer 배치와 native 속성",
      );
      await page.keyboard.press("Tab");
      assert(
        await page
          .getByTestId("toggletip-link")
          .evaluate((node) => document.activeElement === node),
        "Tab으로 첫 내용 조작 진입",
      );
      await page.keyboard.press("Tab");
      await button("추가 설명 확인").evaluate((node) =>
        Promise.all(
          node
            .getAnimations()
            .filter((animation) =>
              Number.isFinite(animation.effect?.getComputedTiming().endTime),
            )
            .map((animation) => animation.finished.catch(() => {})),
        ),
      );
      assert(
        await button("추가 설명 확인").evaluate(
          (node) => document.activeElement === node,
        ),
        "Footer 마지막 조작",
      );
      await page.keyboard.press("Tab");
      await isOpen(false);
      assert(
        await outside.evaluate((node) => document.activeElement === node),
        "내용 밖으로 Tab 이동하면 닫힘",
      );
      assert(
        !(await trigger().getAttribute("aria-describedby")),
        "닫힌 설명 연결 제거",
      );
      await trigger().press("Space");
      await isOpen(true);
      await page.getByTestId("toggletip-link").click();
      await isOpen(true);
      assert(
        (await page.getByTestId("toggletip-state").textContent()).includes(
          "조작 1",
        ),
        "내용 링크 실행 후 열림 유지",
      );
      await page.keyboard.press("Escape");
      await isOpen(false);
      assert(
        await trigger().evaluate((node) => document.activeElement === node),
        "Escape 트리거 복귀",
      );
      await trigger().click();
      await isOpen(true);
      await trigger().click();
      await isOpen(false);
      await button("외부 열기 전환").click();
      await isOpen(true);
      await page.waitForTimeout(70);
      await isOpen(true);
      await page
        .getByRole("heading", {
          name: "Toggletip · ToggletipFooter",
          exact: true,
        })
        .click();
      await isOpen(false);
      await button("스니펫 전환").click();
      assert(
        (await page.getByTestId("custom-toggletip-icon").count()) === 1 &&
          (
            await page.locator(".cf-toggletip-label").first().textContent()
          ).includes("사용자 지정 레이블"),
        "아이콘·레이블 스니펫",
      );
      for (const portal of [false, true]) {
        if (portal) await button("포털 전환").click();
        for (const direction of ["bottom", "top", "left", "right"])
          for (const align of ["center", "start", "end"]) {
            await page
              .getByLabel("Toggletip 방향", { exact: true })
              .selectOption(direction);
            await page
              .getByLabel("Toggletip 정렬", { exact: true })
              .selectOption(align);
            await trigger().click();
            await isOpen(true);
            const geometry = await content().evaluate((node) => {
              const rect = node.getBoundingClientRect();
              const popover = node.closest(".cf-popover");
              const floating = node.closest("[data-floating-portal]");
              return {
                width: rect.width,
                height: rect.height,
                x: rect.x,
                y: rect.y,
                align: popover.dataset.align,
                position: getComputedStyle(popover).position,
                portal: !!floating,
                actual: floating?.dataset.floatingDirection,
              };
            });
            assert(
              [geometry.width, geometry.height, geometry.x, geometry.y].every(
                Number.isFinite,
              ) &&
                geometry.width > 0 &&
                geometry.width <= 288,
              "유한한 원본 최대 너비 배치",
            );
            const actual = portal ? geometry.actual : direction;
            // 인라인은 논리 방향을 유지하고, 포털은 LTR의 물리 좌표로 바꾼다.
            const edge = ["top", "bottom"].includes(actual)
              ? portal
                ? align === "start"
                  ? "left"
                  : "right"
                : align
              : align === "start"
                ? "top"
                : "bottom";
            const expected = align === "center" ? actual : `${actual}-${edge}`;
            if (
              !portal &&
              ["top", "bottom"].includes(actual) &&
              align !== "center"
            ) {
              const anchor = await trigger().boundingBox();
              const offset =
                align === "start"
                  ? geometry.x - anchor.x
                  : anchor.x + anchor.width - geometry.x - geometry.width;
              assert(
                Math.abs(offset + 4) < 1,
                `트리거와 설명 가장자리 간격: ${offset}`,
              );
            }
            assert(
              geometry.align === expected &&
                geometry.portal === portal &&
                geometry.position === (portal ? "relative" : "absolute"),
              `방향·정렬 ${portal}/${direction}/${align}: ${JSON.stringify(geometry)}`,
            );
            await page.getByTestId("toggletip-link").focus();
            await isOpen(true);
            await outside.focus();
            await isOpen(false);
          }
      }
      await page
        .getByLabel("Toggletip 방향", { exact: true })
        .selectOption("bottom");
      await page
        .getByLabel("Toggletip 정렬", { exact: true })
        .selectOption("center");
      await trigger().click();
      await isOpen(true);
      const link = page.getByTestId("toggletip-link");
      const color = await link.evaluate((node) => getComputedStyle(node).color);
      const tokens = await link.evaluate((node) => {
        const probe = document.createElement("i");
        node.parentElement.append(probe);
        const result = {};
        for (const name of [
          "link-inverse",
          "link-inverse-hover",
          "focus-inverse",
        ]) {
          probe.style.color = `var(--cds-${name})`;
          result[name] = getComputedStyle(probe).color;
        }
        probe.remove();
        return result;
      });
      assert(color === tokens["link-inverse"], "v11 inverse 기본 링크 색상");
      await link.hover();
      await page.waitForTimeout(180);
      assert(
        (await link.evaluate((node) => getComputedStyle(node).color)) ===
          tokens["link-inverse-hover"],
        "v11 inverse 링크 hover 색상",
      );
      await page.mouse.down();
      await page.waitForTimeout(180);
      const active = await link.evaluate(
        (node) => getComputedStyle(node).color,
      );
      await page.mouse.up();
      assert(active === tokens["link-inverse"], "v11 inverse 링크 active 색상");
      await link.focus();
      await page.keyboard.press("Tab");
      await button("추가 설명 확인").evaluate((node) =>
        Promise.all(
          node
            .getAnimations()
            .filter((animation) =>
              Number.isFinite(animation.effect?.getComputedTiming().endTime),
            )
            .map((animation) => animation.finished.catch(() => {})),
        ),
      );
      assert(
        await button("추가 설명 확인").evaluate((node, color) => {
          const style = getComputedStyle(node);
          return (
            node === document.activeElement &&
            style.borderColor === color &&
            style.boxShadow.includes(`${color} 0px 0px 0px 1px inset`)
          );
        }, tokens["focus-inverse"]),
        "내용 버튼 inverse 테두리와 안쪽 포커스 선",
      );
      assert(
        (await content().evaluate(
          (node) => getComputedStyle(node).lineHeight,
        )) === "20px",
        "v11 body-01 행간",
      );
      await page.screenshot({
        path: `output/playwright/toggletip-${width}-${theme}.png`,
        fullPage: true,
      });
      await button("마운트 전환").click();
      assert(
        (await page.locator("[data-floating-portal]").count()) === 0 &&
          (await page.getByTestId("toggletip-state").textContent()).includes(
            "참조 없음",
          ),
        "unmount 포털·ref 정리",
      );
      await button("외부 열기 전환").click();
      await button("마운트 전환").click();
      await button("대화상자 열기").click();
      const modalTrigger = button("대화상자 설명 열기");
      await modalTrigger.click();
      const modalContent = page.locator(
        "dialog [data-floating-portal] .cf-toggletip-content",
      );
      await modalContent.waitFor({ state: "visible" });
      assert(
        (await page.locator("dialog [data-floating-portal]").count()) === 1,
        "대화상자 문맥 자동 포털",
      );
      await modalContent.getByRole("button").focus();
      await page.keyboard.press("Escape");
      await modalContent.waitFor({ state: "detached" });
      assert(
        await page.locator("dialog").evaluate((node) => node.open),
        "설명 Escape는 Modal 유지",
      );
      await modalTrigger.click();
      await modalContent.waitFor({ state: "visible" });
      await button("대화상자 닫기").click();
      await modalContent.waitFor({ state: "detached" });
      await page.waitForFunction(() =>
        document
          .querySelector('[data-testid="modal-toggletip-state"]')
          .textContent.includes("대화상자 false, 설명 false"),
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "닫힌 설명 문서 가로 넘침 없음",
      );
      await page.waitForFunction(() => !document.querySelector("dialog").open);
      results.push({ width, theme, status: "passed" });
    }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  assert(
    await page
      .locator(".cf-toggletip-label")
      .first()
      .evaluate((node) => getComputedStyle(node).marginLeft === "8px"),
    "v11 label 논리 margin-inline-end",
  );
  await trigger().click();
  await isOpen(true);
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await trigger().focus();
  await trigger().press("Enter");
  await isOpen(true);
  assert(
    await trigger()
      .locator("svg")
      .evaluate((node) => {
        const probe = document.createElement("i");
        probe.style.color = "Highlight";
        document.body.append(probe);
        const expected = getComputedStyle(probe).color;
        probe.remove();
        return getComputedStyle(node).fill === expected;
      }),
    "강제 색상 열린 아이콘 Highlight",
  );
  await page.keyboard.press("Escape");
  assert(
    await trigger().evaluate(
      (node) => getComputedStyle(node).outlineStyle !== "none",
    ),
    "강제 색상 포커스 표시",
  );
  await page.screenshot({
    path: "output/playwright/toggletip-rtl-forced.png",
    fullPage: true,
  });
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  const cdp = await page.context().newCDPSession(page);
  for (const contrast of ["more", "less", "custom"]) {
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-contrast", value: contrast }],
    });
    await outside.focus();
    await trigger().focus();
    assert(
      await trigger().evaluate(
        (node) => getComputedStyle(node).outlineStyle === "dotted",
      ),
      `대비 ${contrast} 점선 포커스`,
    );
  }
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });
  await cdp.detach();
  page.off("pageerror", error);
  page.off("console", consoleError);
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    contrast: "passed",
    errors,
  };
}
