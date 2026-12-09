// 공용 Svelte 계약과 기존 서비스 탐색의 표시·키보드·수명을 같은 브라우저에서 확인한다.
export default async function checkSideNav(page) {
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
  const url =
    "http://127.0.0.1:5178/scripts/component-preview.html?component=side-nav";
  const state = async () =>
    JSON.parse(await page.getByTestId("side-nav-state").textContent());
  const events = async () =>
    JSON.parse(await page.getByTestId("side-nav-events").textContent());
  const button = (name) => page.getByRole("button", { name, exact: true });
  const check = (name) => page.getByRole("checkbox", { name, exact: true });
  const nav = page.locator("#source-side-nav");
  const launcher = page.getByTestId("side-nav-launcher");
  const handle = page.getByRole("separator", {
    name: "Resize side navigation",
    exact: true,
  });
  const active = (locator) =>
    locator.evaluate((node) => document.activeElement === node);
  const settled = async (expected) => {
    await page.waitForFunction((expected) => {
      const nav = document.getElementById("source-side-nav");
      return (
        nav &&
        Math.abs(nav.getBoundingClientRect().width - expected) < 1 &&
        !nav
          .getAnimations()
          .some((animation) => animation.playState === "running")
      );
    }, expected);
  };
  const open = async () => {
    if (!(await state()).isOpen) await launcher.click();
  };
  const close = async () => {
    if ((await state()).isOpen) await launcher.click();
  };
  const locked = () =>
    page.evaluate(
      () =>
        document.body.style.overflow === "hidden" &&
        document.body.classList.contains("bx--body--with-modal-open"),
    );
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      const mobile = width < 1056;
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(url);
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await nav.waitFor({ state: "attached" });
      assert((await events()).length === 0, "초기 open/close 미발행");
      assert(
        (await state()).mobile === mobile &&
          (await state()).collapsed &&
          (await state()).hamburger,
        "전역 nav store 초기 상태",
      );
      assert(
        (await nav.getAttribute("data-native")) === "nav" &&
          (await nav.getAttribute("class")).includes("preview-side-nav"),
        "네이티브 속성과 class 전달",
      );
      assert(
        (await nav.evaluate((node) =>
          getComputedStyle(node).getPropertyValue("--caller-value").trim(),
        )) === "preserved",
        "네이티브 style 전달",
      );
      assert(
        (await nav.getAttribute("aria-hidden")) === "true" &&
          !(await nav.isVisible()),
        "닫힘 visibility와 aria-hidden",
      );
      assert(
        (await nav.locator("nav").count()) === 0 &&
          (await nav.locator(":scope > ul").count()) === 1 &&
          (await nav.locator("hr").count()) === 0,
        "단일 탐색·목록과 원본 li 구분자",
      );
      await button("전역값 외부 변경").click();
      await open();
      assert(
        (await state()).rail && (await state()).storeWidth === 333,
        "open 변경은 외부 rail·width store를 덮지 않음",
      );
      await close();
      assert(
        (await state()).rail && (await state()).storeWidth === 333,
        "close 변경의 독립 store 계약",
      );
      await button("전역값 초기화").click();
      await open();
      await settled(256);
      assert(
        (await nav.getAttribute("aria-hidden")) === "false" &&
          (await state()).isOpen,
        "open 바인딩과 표시",
      );
      assert((await events())[0].type === "open", "open 이벤트");
      assert((await locked()) === mobile, "모바일만 문서 스크롤 잠금");
      const first = page.locator("#side-nav-first"),
        last = page.locator("#side-nav-last");
      await last.click();
      assert((await state()).nativeClicks > 0, "네이티브 click 전달");
      if (mobile) {
        await first.focus();
        await first.press("Shift+Tab");
        assert(await active(last), "모바일 역 Tab은 마지막 활성 링크로 순환");
        await last.press("Tab");
        assert(await active(first), "모바일 Tab 순환과 숨김·비활성 제외");
        await first.press("Escape");
        assert(
          !(await state()).isOpen &&
            (await active(launcher)) &&
            !(await locked()),
          "모바일 Escape와 트리거 포커스 복귀",
        );
        await open();
        await page.mouse.click(width - 12, 700);
        assert(
          !(await state()).isOpen &&
            (await events()).at(-2).type === "overlay" &&
            (await events()).at(-1).type === "close",
          "덮개 이벤트 뒤 닫기",
        );
      } else {
        await first.press("Escape");
        assert(
          (await state()).isOpen,
          "넓은 화면의 Escape는 source 탐색을 닫지 않음",
        );
        assert(
          (await page.locator(".cf-carbon-side-nav-overlay").boundingBox())
            .width === 0,
          "데스크탑 덮개 숨김",
        );
      }
      await close();
      await open();
      await button("모바일 상태 반전").click();
      // 원본 dismiss는 다음 task에서 window listener를 등록한다.
      await page.evaluate(() => new Promise((resolve) => setTimeout(resolve)));
      assert(
        (await state()).mobile === !mobile && (await locked()) === !mobile,
        "외부 mobile store의 잠금 계약",
      );
      await first.focus();
      await first.press("Escape");
      assert(
        (await state()).isOpen === mobile,
        "외부 mobile store의 Escape 계약",
      );
      if (mobile) {
        const overlayBounds = await page
          .locator(".cf-carbon-side-nav-overlay")
          .boundingBox();
        assert(
          overlayBounds.y === 48 && overlayBounds.width === width,
          "외부 mobile=false도 기본 lg 덮개 CSS 유지",
        );
      }
      assert(
        (await state()).mobile === !mobile,
        "open 변경은 외부 mobile store를 덮지 않음",
      );
      await page.setViewportSize({ width: width + 1, height: 1000 });
      await page.waitForFunction(
        (mobile) =>
          JSON.parse(
            document.querySelector('[data-testid="side-nav-state"]')
              .textContent,
          ).mobile === mobile,
        mobile,
      );
      await page.setViewportSize({ width, height: 1000 });
      await close();
      await page.getByLabel("확장 기준", { exact: true }).selectOption("672");
      await open();
      assert(
        (await state()).mobile === width < 672 &&
          (await locked()) === width < 672,
        "사용자 expansionBreakpoint의 모바일 계약",
      );
      if (width >= 672 && width < 1056) {
        const overlayBounds = await page
          .locator(".cf-carbon-side-nav-overlay")
          .boundingBox();
        assert(
          overlayBounds.y === 48 && overlayBounds.width === width,
          "사용자 JS 전환점과 기본 lg 덮개 CSS의 분리",
        );
      }
      await close();
      await page.getByLabel("확장 기준", { exact: true }).selectOption("1056");
      if (theme === "white") {
        for (const boundary of [1055, 1056]) {
          await page.setViewportSize({ width: boundary, height: 1000 });
          await page.waitForFunction(
            (mobile) =>
              JSON.parse(
                document.querySelector('[data-testid="side-nav-state"]')
                  .textContent,
              ).mobile === mobile,
            boundary < 1056,
          );
          assert(
            !(await state()).isOpen,
            "SideNav 자체는 전환점에서 열림 값을 바꾸지 않음",
          );
        }
        await page.setViewportSize({ width, height: 1000 });
      }
      await check("너비 조절").check();
      await page.getByLabel("탐색 너비", { exact: true }).fill("310");
      await open();
      await settled(310);
      assert(
        (await handle.getAttribute("tabindex")) === "0" &&
          (await handle.getAttribute("aria-valuenow")) === "310" &&
          (await state()).storeWidth === 310,
        "조절 손잡이의 수명·범위·전역 너비",
      );
      await handle.focus();
      await handle.press("ArrowRight");
      assert(
        (await state()).width === 326 && (await events()).at(-1).width === 326,
        "오른쪽 16px과 resize 이벤트",
      );
      await handle.press("Shift+ArrowLeft");
      assert((await state()).width === 262, "Shift 64px");
      await handle.press("Home");
      assert((await state()).width === 200, "Home 최소 너비");
      await handle.press("End");
      assert((await state()).width === 480, "End 최대 너비");
      await handle.dblclick();
      assert((await state()).width === 256, "더블 클릭의 최초 너비 복원");
      await settled(256);
      const bounds = await handle.boundingBox(),
        before = (await events()).filter(
          (event) => event.type === "resize",
        ).length;
      await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + 50);
      await page.mouse.down();
      await page.mouse.move(bounds.x + bounds.width / 2 + 24, bounds.y + 50);
      assert(
        (await state()).width === 280 &&
          (await events()).filter((event) => event.type === "resize").length ===
            before,
        "드래그 바인딩은 즉시, 완료 이벤트는 대기",
      );
      assert(
        await page.evaluate(() => document.body.style.userSelect === "none"),
        "드래그 중 텍스트 선택 차단",
      );
      await page.mouse.up();
      assert(
        (await events()).filter((event) => event.type === "resize").length ===
          before + 1 && (await events()).at(-1).width === 280,
        "드래그 완료 이벤트 한 번",
      );
      assert(
        await page.evaluate(
          () =>
            document.body.style.userSelect === "" &&
            !document.body.classList.contains("bx--side-nav-resizing"),
        ),
        "드래그 상태 정리",
      );
      await close();
      await check("레일 탐색").check();
      await open();
      await page.mouse.move(width - 10, 900);
      await launcher.focus();
      await settled(mobile ? 256 : 48);
      assert(
        (await state()).rail &&
          (await state()).storeWidth === undefined &&
          (await handle.count()) === 0 &&
          !(await locked()),
        "레일은 조절 손잡이와 문서 잠금을 사용하지 않음",
      );
      if (!mobile) {
        await page.mouse.move(20, 80);
        await settled(256);
        await page.mouse.move(width - 10, 900);
        await settled(48);
        await first.focus();
        await settled(256);
        await launcher.focus();
        await settled(48);
      }
      await close();
      await page.mouse.move(width - 10, 900);
      await settled(48);
      await check("레일 탐색").focus();
      await check("레일 탐색").press("Space");
      await check("너비 조절").uncheck();
      await check("패널 경계선").check();
      await check("고전 테마").check();
      await open();
      await settled(256);
      const style = await nav.evaluate((node) => ({
        background: getComputedStyle(node).backgroundColor,
        border: getComputedStyle(node).borderInlineEndWidth,
        top: node.getBoundingClientRect().top,
      }));
      assert(
        style.background === "rgb(255, 255, 255)" &&
          style.border === "1px" &&
          style.top === 48,
        "classic 테마·경계선·v11 헤더 아래 위치",
      );
      await page.screenshot({
        path: `output/playwright/side-nav-${width}-${theme}.png`,
        fullPage: true,
      });
      await close();
      await check("고전 테마").uncheck();
      await check("고정 탐색").check();
      await button("본체 마운트 전환").click();
      await button("본체 마운트 전환").click();
      assert(
        !(await state()).hamburger &&
          !(await state()).mobile &&
          (await page.locator(".cf-carbon-side-nav-overlay").count()) === 0,
        "고정 탐색의 마운트 전역 상태와 덮개 제외",
      );
      await open();
      await settled(256);
      await first.press("Escape");
      assert(
        (await state()).isOpen && !(await locked()),
        "고정 탐색은 Escape·문서 잠금 제외",
      );
      await close();
      await check("고정 탐색").uncheck();
      if (mobile) {
        await open();
        await button("동시 모달 열기").click();
        const modal = page.getByRole("dialog", {
          name: "탐색과 모달 잠금",
          exact: true,
        });
        await modal.waitFor();
        await modal
          .getByRole("button", { name: "모달에서 탐색 닫기", exact: true })
          .click();
        assert(
          !(await state()).isOpen && (await locked()),
          "탐색을 먼저 닫아도 모달의 잠금 유지",
        );
        await modal
          .getByRole("button", { name: "모달 닫기", exact: true })
          .click();
        await page.waitForFunction(
          () => document.body.style.overflow !== "hidden",
        );
        await open();
        await button("동시 모달 열기").click();
        await modal.waitFor();
        await modal
          .getByRole("button", { name: "모달 닫기", exact: true })
          .click();
        await modal.waitFor({ state: "hidden" });
        assert(await locked(), "모달을 먼저 닫아도 탐색의 잠금 유지");
        await close();
        assert(!(await locked()), "마지막 사용자가 닫히면 문서 잠금 복원");
      }
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await open();
      await settled(256);
      const rtl = await nav.boundingBox();
      assert(Math.abs(rtl.x + rtl.width - width) < 1, "v11 RTL 논리 시작 위치");
      await close();
      await check("너비 조절").check();
      await open();
      await handle.focus();
      await handle.press("ArrowLeft");
      assert((await state()).width === 296, "RTL에서 ArrowLeft 너비 증가");
      await page.emulateMedia({
        forcedColors: "active",
        reducedMotion: "reduce",
      });
      await handle.focus();
      assert(
        (await handle.evaluate(
          (node) => getComputedStyle(node).outlineWidth,
        )) === "2px",
        "고대비 조절 포커스",
      );
      assert(
        (await nav.evaluate(
          (node) => getComputedStyle(node).transitionDuration,
        )) === "0s",
        "동작 줄이기 전환 제외",
      );
      await page.emulateMedia({
        forcedColors: "none",
        reducedMotion: "no-preference",
      });
      await close();
      await page.getByLabel("방향", { exact: true }).selectOption("ltr");
      await open();
      await button("본체 마운트 전환").click();
      assert(
        !(await state()).mounted &&
          !(await state()).mobile &&
          !(await state()).hamburger &&
          (await state()).storeWidth === undefined &&
          !(await locked()),
        "해제 시 store·문서 잠금 정리",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "공용 예시 문서 가로 넘침 없음",
      );
      results.push({ width, theme, surface: "source" });
    }
  // classic은 white/g100 단독 CSS와 달리 all.css에 있는 원본 확장이다.
  const palettes = [];
  for (const classic of [false, true]) {
    const variants = [];
    for (const original of [true, false]) {
      await page.setViewportSize({ width: 1280, height: 1000 });
      await page.goto(
        original
          ? url.replace("component=side-nav", "component=original-side-nav")
          : url,
      );
      await page.getByLabel("테마", { exact: true }).selectOption("g100");
      if (classic)
        await page
          .getByRole("checkbox", {
            name: original ? "원본 고전 테마" : "고전 테마",
            exact: true,
          })
          .check();
      if (!original) await page.getByTestId("side-nav-launcher").click();
      const panel = page.locator(
        original ? "#original-side-nav" : "#source-side-nav",
      );
      const link = original
        ? panel.getByRole("link", { name: "원본 다른 링크", exact: true })
        : page.locator("#side-nav-last");
      await page.mouse.move(1200, 900);
      const base = await panel.evaluate((node) => ({
        background: getComputedStyle(node).backgroundColor,
        text: getComputedStyle(node).color,
      }));
      await link.hover();
      await link.evaluate(async (node) => {
        await Promise.all(
          node
            .getAnimations({ subtree: true })
            .map((animation) => animation.finished.catch(() => {})),
        );
      });
      const expectedHover = await link.evaluate((node) => {
        const probe = document.createElement("span");
        probe.style.backgroundColor = "var(--cds-background-hover)";
        node.append(probe);
        const result = getComputedStyle(probe).backgroundColor;
        probe.remove();
        return result;
      });
      const hover = await link.evaluate((node) => ({
        background: getComputedStyle(node).backgroundColor,
        text: getComputedStyle(node.querySelector("span")).color,
      }));
      await link.focus();
      await link.evaluate(async (node) => {
        await Promise.all(
          node
            .getAnimations({ subtree: true })
            .map((animation) => animation.finished.catch(() => {})),
        );
      });
      const focus = await link.evaluate((node) => ({
        color: getComputedStyle(node).outlineColor,
        width: getComputedStyle(node).outlineWidth,
      }));
      assert(
        hover.background === expectedHover,
        "각 원본의 background-hover 역할",
      );
      variants.push({ base, hover, focus });
    }
    const comparable = (variant) => ({
      base: variant.base,
      hoverText: variant.hover.text,
      focus: variant.focus,
    });
    assert(
      JSON.stringify(comparable(variants[0])) ===
        JSON.stringify(comparable(variants[1])),
      `all.css 표면·글자·포커스 ${classic}: ${JSON.stringify(variants)}`,
    );
    palettes.push({ classic, original: variants[0], ported: variants[1] });
  }
  assert(errors.length === 0, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return { results, palettes, errors };
}
