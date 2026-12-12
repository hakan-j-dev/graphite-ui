export default async function checkPortal(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  const checkbox = (name) => page.getByRole("checkbox", { name, exact: true });
  const select = (name, value) =>
    page.getByRole("combobox", { name, exact: true }).selectOption(value);
  const state = async () =>
    JSON.parse(await page.getByTestId("portal-state").textContent());
  const frames = () =>
    page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  const floating = page.getByTestId("controlled-floating");
  const popup = page.getByTestId("controlled-popover");
  const icon = button("검증용 아이콘");
  const description = page.locator("#controlled-tooltip-description");
  const report = [];
  async function aligned(anchorName, gap = 0) {
    await frames();
    const anchor = await button(anchorName).boundingBox();
    const box = await floating.boundingBox();
    const side = await floating.getAttribute("data-floating-direction");
    const near = (a, b) => Math.abs(a - b) < 1.5;
    assert(anchor && box, "floating and anchor exist");
    const valid =
      side === "top"
        ? near(box.y + box.height + gap, anchor.y)
        : side === "bottom"
          ? near(box.y, anchor.y + anchor.height + gap)
          : side === "left"
            ? near(box.x + box.width + gap, anchor.x)
            : near(box.x, anchor.x + anchor.width + gap);
    assert(
      valid,
      `floating follows ${anchorName}/${side}: ${JSON.stringify({ anchor, box, gap })}`,
    );
  }
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 900 });
      await select("테마", theme);
      await select("방향", "ltr");
      await button("포털 초기화").click();

      await checkbox("Portal 표시").check();
      const portal = page.getByTestId("controlled-portal");
      assert(
        await portal.evaluate(
          (node) => node.parentElement.dataset.testid === "portal-target-a",
        ),
        "Portal target A",
      );
      const input = page.getByRole("textbox", {
        name: "포털 입력",
        exact: true,
      });
      await input.fill("이동해도 유지하는 값");
      await input.press("F2");
      await frames();
      assert(
        await input.evaluate((node) => document.activeElement === node),
        "focus restored after Portal move",
      );
      assert(
        await portal.evaluate(
          (node) => node.parentElement.dataset.testid === "portal-target-b",
        ),
        "Portal target B",
      );
      await select("Portal 대상", "body");
      assert(
        await portal.evaluate((node) => node.parentElement === document.body),
        "Portal body fallback",
      );
      await select("Portal 태그", "section");
      assert(
        await portal.evaluate(
          (node) =>
            node.tagName === "SECTION" &&
            node.classList.contains("portal-native-class") &&
            node.style.getPropertyValue("--portal-preview-marker") === "ready",
        ),
        "Portal tag/native attributes",
      );
      assert(
        (await input.inputValue()) === "이동해도 유지하는 값",
        "Portal child binding preserved",
      );
      await checkbox("Portal 표시").uncheck();
      assert((await portal.count()) === 0, "Portal unmount removes moved node");

      await button("기준 A").click();
      await floating.waitFor({ state: "visible" });
      await aligned("기준 A");
      assert(
        Math.abs(
          (await floating.boundingBox()).width -
            (await button("기준 A").boundingBox()).width,
        ) < 1,
        "default floating width equals anchor",
      );
      await page.getByTestId("portal-scroll").evaluate((node) => {
        node.scrollTop = 48;
      });
      await aligned("기준 A");
      await checkbox("내용 너비 사용").check();
      await checkbox("긴 부유 콘텐츠").check();
      await page
        .getByRole("spinbutton", { name: "부유 간격", exact: true })
        .fill("8");
      await aligned("기준 A", 8);
      await select("부유 방향", "right");
      await aligned("기준 A", 8);
      await checkbox("두 번째 앵커").check();
      await aligned("기준 B", 8);
      await checkbox("부유 대상 A").check();
      assert(
        await floating.evaluate(
          (node) =>
            node.parentElement.dataset.testid === "portal-target-a" &&
            getComputedStyle(node).position === "fixed",
        ),
        "custom floating target uses fixed coordinates",
      );
      await aligned("기준 B", 8);
      await page
        .getByRole("spinbutton", { name: "부유 z-index", exact: true })
        .fill("9300");
      assert(
        (await floating.evaluate((node) => getComputedStyle(node).zIndex)) ===
          "9300",
        "custom z-index",
      );
      await page.setViewportSize({ width, height: 760 });
      await aligned("기준 B", 8);
      await page.setViewportSize({ width, height: 900 });
      await checkbox("FloatingPortal 표시").uncheck();
      assert((await floating.count()) === 0, "floating close removes portal");

      await button("Popover 트리거").click();
      await popup.waitFor({ state: "visible" });
      await page.keyboard.press("Tab");
      assert(
        await page
          .getByTestId("popover-content-button")
          .evaluate((n) => document.activeElement === n),
        "Tab으로 팝오버 내부 행동에 진입",
      );
      await page.keyboard.press("Shift+Tab");
      assert(
        await button("Popover 트리거").evaluate(
          (n) => document.activeElement === n,
        ),
        "Shift+Tab으로 트리거 복귀",
      );
      await page.getByTestId("popover-content-button").click();
      assert((await state()).popoverOpen, "inside click preserves popover");
      await button("툴팁 다음 조작").click();
      assert(
        (await state()).popoverOpen &&
          (await state()).outsideEvents.includes("click:outside"),
        "outside event without automatic close",
      );
      await checkbox("Escape 닫기").check();
      const popoverInput = page.getByRole("textbox", { name: "아이콘 설명" });
      await popoverInput.focus();
      for (const flags of [
        { isComposing: true },
        { keyCode: 229 },
        { consumed: true },
      ]) {
        const allowed = await popoverInput.evaluate((el, flags) => {
          const event = new KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true,
            cancelable: true,
            ...flags,
          });
          if (flags.consumed) event.preventDefault();
          return el.dispatchEvent(event);
        }, flags);
        assert(
          allowed === !flags.consumed && (await state()).popoverOpen,
          "조합 중이거나 이미 처리된 Escape는 Popover 유지",
        );
      }
      await page.keyboard.press("Escape");
      assert(
        !(await state()).popoverOpen &&
          (await state()).closeEvents.at(-1) === "escape-key",
        "Popover Escape close event",
      );
      await checkbox("바깥 클릭 닫기").check();
      await button("Popover 트리거").click();
      assert(
        (await state()).popoverOpen,
        "opening click does not immediately dismiss",
      );
      await button("툴팁 다음 조작").click();
      assert(
        !(await state()).popoverOpen &&
          (await state()).closeEvents.at(-1) === "outside-click",
        "outside closes when requested",
      );
      await checkbox("바깥 클릭 닫기").uncheck();
      await checkbox("Popover high contrast").check();
      await button("Popover 트리거").click();
      assert(
        await popup
          .locator(".cf-popover-contents")
          .evaluate(
            (node) =>
              getComputedStyle(node).backgroundColor ===
                getComputedStyle(document.documentElement)
                  .getPropertyValue("--cds-background-inverse")
                  .trim() ||
              getComputedStyle(node).backgroundColor !== "rgba(0, 0, 0, 0)",
          ),
        "popover themed surface exists",
      );
      assert(
        await popup
          .locator(".cf-popover-contents")
          .evaluate((node) => getComputedStyle(node).maxInlineSize === "352px"),
        "웹 팝오버 최대 폭 352px",
      );
      await checkbox("Popover relative").check();
      assert(
        (await popup.evaluate((node) => getComputedStyle(node).position)) ===
          "relative",
        "relative Popover",
      );
      await button("Popover 트리거").click();

      await select("부유 방향", "bottom");
      await select("부유 정렬", "center");
      await icon.focus();
      await frames();
      assert(
        (await state()).tooltipOpen &&
          (await state()).tooltipEvents.at(-1) === "open",
        "inline focus binds open and dispatches",
      );
      assert(
        (await description.evaluate((node) => getComputedStyle(node).clip)) ===
          "auto",
        "inline content revealed",
      );
      await page.keyboard.press("Escape");
      await frames();
      assert(!(await state()).tooltipOpen, "inline Escape closes");
      await checkbox("아이콘 툴팁 외부 열기").check();
      assert(
        (await description.evaluate((node) => getComputedStyle(node).clip)) ===
          "auto",
        "external inline open",
      );
      await checkbox("아이콘 툴팁 비활성").check();
      assert(await icon.isDisabled(), "disabled native control");
      assert(
        (await description.evaluate((node) => getComputedStyle(node).clip)) !==
          "auto",
        "disabled tooltip hidden",
      );
      await checkbox("아이콘 툴팁 비활성").uncheck();
      await checkbox("아이콘 툴팁 외부 열기").uncheck();
      await checkbox("아이콘 사용자 콘텐츠").check();
      await icon.focus();
      assert(
        (await page.getByTestId("custom-tooltip-content").count()) === 1 &&
          (await page.getByTestId("custom-icon-content").count()) === 1,
        "both custom snippets",
      );
      await button("툴팁 다음 조작").focus();
      await checkbox("아이콘 사용자 콘텐츠").uncheck();
      await select("아이콘 크기", "32");
      assert(
        Math.abs((await icon.locator("svg").boundingBox()).width - 32) < 1,
        "icon size API",
      );

      await checkbox("아이콘 툴팁 포털").check();
      const before = (await state()).tooltipEvents.length;
      await icon.focus();
      await description.waitFor({ state: "visible" });
      assert(
        !(await state()).tooltipOpen &&
          (await state()).tooltipEvents.length === before,
        "portal focus preserves source open/event meaning",
      );
      assert(
        await description.evaluate(
          (node) => !!node.closest("[data-floating-portal]"),
        ),
        "portal description rendered in floating root",
      );
      await frames();
      await page.keyboard.press("Escape");
      await description.waitFor({ state: "detached" });
      assert(
        !(await state()).tooltipOpen,
        "portal focus Escape dismisses internal state",
      );
      await checkbox("아이콘 툴팁 외부 열기").check();
      await description.waitFor({ state: "visible" });
      await checkbox("아이콘 툴팁 외부 열기").uncheck();
      await description.waitFor({ state: "detached" });

      await button("공용 포털 Modal 열기").click();
      const sourceModal = page.getByRole("dialog", {
        name: "공용 포털 Modal",
        exact: true,
      });
      await sourceModal.waitFor({ state: "visible" });
      await button("공용 Modal 아이콘").click();
      const sourceDescription = page.locator(
        "#source-modal-tooltip-description",
      );
      await sourceDescription.waitFor({ state: "visible" });
      await button("공용 검증 Modal 닫기").click();
      await sourceModal.waitFor({ state: "hidden" });
      await sourceDescription.waitFor({ state: "detached" });
      assert(
        !(await state()).sourceTooltipOpen,
        "공용 div 모달 닫힘은 포털 설명 바인딩도 정리함",
      );
      await button("포털 Modal 열기").click();
      const modal = page.getByRole("dialog", {
        name: "포털 검증 Modal",
        exact: true,
      });
      await modal.waitFor({ state: "visible" });
      await button("Modal 아이콘").click();
      const modalDescription = page.locator("#modal-tooltip-description");
      await modalDescription.waitFor({ state: "visible" });
      assert(
        await modalDescription.evaluate(
          (node) =>
            node.closest("dialog")?.open &&
            getComputedStyle(node.closest("[data-floating-portal]"))
              .position === "fixed",
        ),
        "Modal context portals inside native dialog",
      );
      await frames();
      await page.keyboard.press("Escape");
      await modalDescription.waitFor({ state: "detached" });
      assert(
        await modal.evaluate((node) => node.open && !node.inert),
        "TooltipIcon Escape preserves native Modal",
      );
      await button("Modal 아이콘").click();
      await modalDescription.waitFor({ state: "visible" });
      await button("검증 Modal 닫기").click();
      await modal.waitFor({ state: "hidden" });
      await modalDescription.waitFor({ state: "detached" });
      assert(
        !(await state()).modalTooltipOpen,
        "native modal close resets tooltip binding",
      );
      await button("포털 Modal 열기").click();
      await modal.waitFor({ state: "visible" });
      await button("Modal Popover").click();
      await page.getByTestId("modal-popover").waitFor({ state: "visible" });
      await button("Modal Popover 내용").focus();
      await frames();
      await page.keyboard.press("Escape");
      await page.getByTestId("modal-popover").waitFor({ state: "hidden" });
      assert(
        await modal.evaluate((node) => node.open && !node.inert),
        "Popover Escape preserves native Modal",
      );
      await frames();
      await page.keyboard.press("Escape");
      await modal.waitFor({ state: "hidden" });
      await button("네이티브 popover 열기").click();
      await button("네이티브 내부 앵커").click();
      await page
        .locator("#host-tooltip-description")
        .waitFor({ state: "visible" });
      assert(
        await page
          .locator("#host-tooltip-description")
          .evaluate((node) =>
            node.closest("[popover]")?.matches(":popover-open"),
          ),
        "native popover portal target",
      );
      await button("네이티브 popover 닫기").click();
      await page
        .locator("#host-tooltip-description")
        .waitFor({ state: "detached" });

      await checkbox("Portal 표시").check();
      await checkbox("FloatingPortal 표시").check();
      await button("전체 포털 마운트 전환").click();
      assert(
        (await portal.count()) === 0 && (await floating.count()) === 0,
        "all moved nodes cleaned on unmount",
      );
      await button("포털 초기화").click();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `no page overflow ${width}/${theme}`,
      );
      report.push({
        width,
        theme,
        portal: true,
        floating: true,
        popover: true,
        tooltip: true,
        modal: true,
      });
    }

  await page.setViewportSize({ width: 1280, height: 900 });
  await button("포털 초기화").click();
  await checkbox("내용 너비 사용").check();
  for (const locking of ["none", "after-flip", "always"]) {
    await select("방향 잠금", locking);
    await button("기준 A").evaluate((node) => {
      Object.assign(node.style, {
        position: "fixed",
        top: "850px",
        left: "600px",
      });
    });
    await checkbox("FloatingPortal 표시").check();
    await frames();
    assert(
      (await floating.getAttribute("data-floating-direction")) === "top",
      `direction flips with ${locking}`,
    );
    await button("기준 A").evaluate((node) => {
      node.style.top = "20px";
    });
    await frames();
    assert(
      (await floating.getAttribute("data-floating-direction")) ===
        (locking === "none" ? "bottom" : "top"),
      `direction lock follows ${locking}`,
    );
    await checkbox("FloatingPortal 표시").uncheck();
    await checkbox("FloatingPortal 표시").check();
    await frames();
    assert(
      (await floating.getAttribute("data-floating-direction")) === "bottom",
      `reopen clears ${locking} direction lock`,
    );
    await checkbox("FloatingPortal 표시").uncheck();
  }
  await button("기준 A").evaluate((node) => node.removeAttribute("style"));
  await button("포털 초기화").click();
  await icon.hover();
  await page.waitForFunction(
    () =>
      JSON.parse(
        document.querySelector('[data-testid="portal-state"]').textContent,
      ).tooltipOpen,
  );
  await button("인접 아이콘").hover();
  await frames();
  assert(
    (await description.evaluate((node) => getComputedStyle(node).clip)) !==
      "auto" &&
      (await page
        .locator("#adjacent-tooltip-description")
        .evaluate((node) => getComputedStyle(node).clip)) === "auto",
    "adjacent tooltip handoff hides the earlier description",
  );
  await button("툴팁 다음 조작").hover();
  await page.waitForFunction(
    () =>
      !JSON.parse(
        document.querySelector('[data-testid="portal-state"]').textContent,
      ).tooltipOpen,
  );
  await icon.click();
  assert((await state()).tooltipOpen, "icon click opens");
  await icon.click();
  assert(!(await state()).tooltipOpen, "second icon click closes");
  await checkbox("아이콘 툴팁 포털").check();
  const beforeHover = (await state()).tooltipEvents.length;
  await icon.hover();
  await description.waitFor({ state: "visible" });
  await frames();
  assert(
    !(await state()).tooltipOpen &&
      (await state()).tooltipEvents.length === beforeHover,
    "portal hover preserves source open/event meaning",
  );
  await page.keyboard.press("Escape");
  await description.waitFor({ state: "detached" });
  const nativeEvents = (await state()).tooltipNativeEvents;
  assert(
    ["mouseenter", "mouseleave", "click", "focus", "blur"].every((event) =>
      nativeEvents.includes(event),
    ),
    "tooltip native events forwarded",
  );
  await button("포털 초기화").click();
  for (const direction of ["ltr", "rtl"]) {
    await select("방향", direction);
    for (const align of [
      "top",
      "top-left",
      "top-right",
      "bottom",
      "bottom-left",
      "bottom-right",
      "left",
      "left-top",
      "left-bottom",
      "right",
      "right-top",
      "right-bottom",
    ]) {
      await select("Popover 정렬", align);
      await button("Popover 트리거").click();
      await popup.waitFor({ state: "visible" });
      const anchor = await page.getByTestId("popover-anchor-box").boundingBox();
      const box = await popup.boundingBox();
      const near = (a, b) => Math.abs(a - b) < 1.5;
      const side = align.split("-")[0];
      assert(
        side === "top"
          ? near(box.y + box.height + 10, anchor.y)
          : side === "bottom"
            ? near(box.y, anchor.y + anchor.height + 10)
            : side === "left"
              ? near(box.x + box.width + 10, anchor.x)
              : near(box.x, anchor.x + anchor.width + 10),
        `Popover physical position ${direction}/${align}`,
      );
      await button("Popover 트리거").click();
    }
  }
  await select("방향", "ltr");
  await select("Popover 정렬", "bottom-left");
  await checkbox("사용자 caret offset").check();
  await button("Popover 트리거").click();
  assert(
    (await popup.evaluate((node) =>
      getComputedStyle(node)
        .getPropertyValue("--cf-popover-caret-offset")
        .trim(),
    )) === "0.5rem",
    "caller caret offset variable",
  );
  await button("Popover 트리거").click();
  await page.emulateMedia({
    reducedMotion: "reduce",
    forcedColors: "active",
    contrast: "more",
  });
  await icon.focus();
  await frames();
  assert(
    (await icon.evaluate(
      (node) => node.getAnimations({ subtree: true }).length,
    )) === 0,
    "reduced motion tooltip",
  );
  assert(
    (await icon.evaluate((node) => getComputedStyle(node).outlineStyle)) ===
      "dotted",
    "high contrast focus",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
    contrast: "no-preference",
  });
  assert(errors.length === 0, `browser runtime errors: ${errors.join("\n")}`);
  return {
    report,
    alignments: 24,
    directionLocks: 3,
    hoverAndHandoff: true,
    reducedMotion: true,
    contrast: true,
    errors,
  };
}
