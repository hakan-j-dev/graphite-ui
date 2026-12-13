// 헤더 행동의 네이티브 조작·상태·참조와 패널 링크를 여섯 조건에서 확인한다.
export default async function checkHeaderActions(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const events = async () =>
    JSON.parse(await page.getByTestId("header-action-events").textContent());
  const checkbox = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=header-actions",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const global = page.getByTestId("header-global"),
        link = page.getByTestId("header-link");
      await global.waitFor();
      for (const control of [global, link, page.getByTestId("header-custom")]) {
        const style = await control.evaluate((node) => {
          const css = getComputedStyle(node),
            rect = node.getBoundingClientRect();
          return {
            width: rect.width,
            height: rect.height,
            padding: css.padding,
            border: css.borderWidth,
          };
        });
        assert(
          style.width === 48 &&
            style.height === 48 &&
            style.padding === (control === link ? "0px 0px 2px" : "0px") &&
            style.border === "1px",
          `헤더 도구 고정 규격 ${JSON.stringify(style)}`,
        );
      }
      assert(
        await global.evaluate(
          (node) =>
            getComputedStyle(node)
              .getPropertyValue("--header-caller-value")
              .trim() === "preserved",
        ),
        "Button style 전달",
      );
      assert(
        await link.evaluate(
          (node) =>
            getComputedStyle(node)
              .getPropertyValue("--header-caller-value")
              .trim() === "preserved",
        ),
        "link style 전달",
      );
      assert(
        (await link.getAttribute("target")) === "_blank" &&
          (await link.getAttribute("rel")) === "noopener noreferrer",
        "링크 target/rel",
      );
      await global.focus();
      await global.press("Enter");
      await global.press("Space");
      assert((await events()).clicks === 2, "네이티브 Enter/Space와 click");
      await link.press("Enter");
      assert((await events()).linkClicks === 1, "네이티브 링크 Enter");
      await button("도구 참조 포커스").click();
      assert(
        await global.evaluate((node) => node === document.activeElement),
        "button ref",
      );
      await button("링크 참조 포커스").click();
      assert(
        await link.evaluate((node) => node === document.activeElement),
        "link ref",
      );
      await link.evaluate((node) =>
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
        await link.evaluate((node) =>
          (() => {
            const probe = document.createElement("span");
            probe.style.color = "var(--cds-focus)";
            node.append(probe);
            const color = getComputedStyle(probe).color;
            probe.remove();
            return getComputedStyle(node).borderColor === color;
          })(),
        ),
        "링크 포커스 선",
      );
      await checkbox("활성 도구").check();
      for (const control of [global, link]) {
        assert(
          (await control.getAttribute("data-header-action-active")) === "true",
          "활성 상태",
        );
      }
      await checkbox("배지 표시").check();
      await page.getByTestId("header-badge").waitFor();
      assert(
        (await page.locator("[data-button-badge-wrapper]").count()) === 1,
        "배지 wrapper",
      );
      assert(
        (await global.boundingBox()).width === 48,
        "배지 사용 때 헤더 너비",
      );
      await checkbox("비활성 도구").check();
      assert(await global.isDisabled(), "disabled 전달");
      await global.evaluate((node) =>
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
        await global.evaluate((node) => {
          const style = getComputedStyle(node);
          return (
            style.backgroundColor === "rgba(0, 0, 0, 0)" &&
            style.borderColor === "rgba(0, 0, 0, 0)"
          );
        }),
        "원본 Ghost 전역 도구의 disabled 배경과 경계",
      );
      const before = await events();
      await global.evaluate((node) => node.click());
      assert((await events()).clicks === before.clicks, "비활성 click 차단");
      await checkbox("비활성 도구").uncheck();
      await checkbox("도구 처리 중").check();
      assert(
        (await global.getAttribute("aria-busy")) === "true",
        "loading 전달",
      );
      await checkbox("도구 처리 중").uncheck();
      await checkbox("배지 표시").uncheck();
      const first = page.getByTestId("header-panel-first"),
        panel = page.getByTestId("header-panel-list"),
        external = page.getByTestId("header-panel-external");
      assert(
        (await first.getAttribute("aria-current")) === null,
        "초기 링크 상태",
      );
      const background = () =>
        first.evaluate((node) => getComputedStyle(node).backgroundColor);
      const initial = await background();
      await checkbox("현재 페이지 표시").check();
      assert((await background()) === initial, "현재 위치에도 선택 배경 없음");
      assert(
        (await first.getAttribute("aria-current")) === "page",
        "선택된 페이지",
      );
      const linkStyle = await first.evaluate((node) => {
        const css = getComputedStyle(node);
        return {
          height: node.getBoundingClientRect().height,
          size: css.fontSize,
          line: css.lineHeight,
          weight: css.fontWeight,
          padding: css.padding,
        };
      });
      assert(
        linkStyle.height === 32 &&
          linkStyle.size === "14px" &&
          Math.abs(Number.parseFloat(linkStyle.line) - 18) < 0.001 &&
          linkStyle.weight === "600" &&
          linkStyle.padding === "6px 16px",
        `패널 링크 고정 규격 ${JSON.stringify(linkStyle)}`,
      );
      assert(
        (await external.getAttribute("rel")) === "noopener noreferrer",
        "패널 외부 링크 rel",
      );
      assert(
        (await panel.locator("hr").count()) === 2 &&
          (await panel.locator(".cf-header-panel-divider").count()) === 1,
        "제목 유무와 구분선",
      );
      assert(
        (await panel.locator("hr").first().boundingBox()).width === 224,
        "원본 구분선 너비",
      );
      await first.focus();
      assert(
        await first.evaluate(
          (node) =>
            getComputedStyle(node).outlineWidth === "2px" &&
            getComputedStyle(node).outlineOffset === "-2px",
        ),
        "패널 링크 포커스",
      );
      await checkbox("현재 페이지 표시").uncheck();
      await checkbox("활성 도구").uncheck();
      await page.mouse.move(0, 0);
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "페이지 가로 넘침",
      );
      await page.screenshot({
        path: `output/playwright/header-actions-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, passed: true });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  assert(
    await page
      .getByTestId("header-panel-first")
      .evaluate((node) => getComputedStyle(node).direction === "rtl"),
    "RTL 패널 링크",
  );
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.getByTestId("header-global").focus();
  assert(
    await page
      .getByTestId("header-global")
      .evaluate((node) => getComputedStyle(node).transitionProperty === "none"),
    "동작 줄이기",
  );
  assert(
    await page.getByTestId("header-global").evaluate((node) => {
      const style = getComputedStyle(node);
      return (
        style.borderWidth === "1px" &&
        style.borderStyle === "solid" &&
        style.borderColor !== "rgba(0, 0, 0, 0)"
      );
    }),
    "고대비 포커스 선",
  );
  assert(errors.length === 0, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return { results, errors };
}
