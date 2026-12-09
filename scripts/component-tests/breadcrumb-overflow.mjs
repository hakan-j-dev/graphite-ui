// 공용 Breadcrumb·OverflowMenu 조합과 사용처가 선택한 화면별 축약을 확인한다.
export default async function checkBreadcrumbOverflow(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const near = (a, b) => Math.abs(a - b) < 1;
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const settle = () =>
    page.evaluate(async () => {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      await Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect?.getTiming().iterations !== Infinity)
          .map((a) => a.finished.catch(() => {})),
      );
    });
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=breadcrumb-overflow",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const nav = page.getByRole("navigation", {
        name: width < 672 ? "축약 경로" : "전체 경로",
        exact: true,
      });
      const trigger = nav.getByRole("button", {
        name: "더 많은 경로",
        exact: true,
      });
      await trigger.waitFor();
      for (const size of ["md", "sm"]) {
        await page.getByLabel("경로 크기", { exact: true }).selectOption(size);
        await trigger.focus();
        await settle();
        const paint = await trigger.evaluate((node) => {
          const css = getComputedStyle(node),
            icon = node.querySelector("svg"),
            after = getComputedStyle(node, "::after");
          return {
            w: node.offsetWidth,
            h: node.offsetHeight,
            outline: css.outlineWidth,
            offset: css.outlineOffset,
            fill: getComputedStyle(icon).fill,
            link: getComputedStyle(node)
              .getPropertyValue("--cds-link-primary")
              .trim(),
            underline: after.opacity,
            uw: after.width,
            iconTransform: getComputedStyle(icon).transform,
          };
        });
        assert(
          paint.w === 16 && paint.h === (size === "sm" ? 16 : 18),
          `넘침 조작 치수 ${JSON.stringify(paint)}`,
        );
        assert(
          paint.outline === "1px" &&
            paint.offset === "0px" &&
            paint.underline === "1" &&
            paint.uw === "12px",
          "링크와 같은 포커스·밑줄",
        );
        await page
          .getByRole("tooltip", { name: "더 많은 경로", exact: true })
          .waitFor({ state: "visible" });
        await trigger.press("Enter");
        const menu = page.getByRole("menu", {
          name: "더 많은 경로",
          exact: true,
        });
        await menu.waitFor();
        await settle();
        assert(
          (await menu.getByRole("menuitem").count()) === (width < 672 ? 5 : 3),
          "숨긴 경로만 메뉴에 표시",
        );
        const geometry = await menu.evaluate((node) => {
          const css = getComputedStyle(node, "::after"),
            trigger = node.parentElement.querySelector("[data-menu-trigger]");
          return {
            caret: css.borderBottomWidth,
            inline: css.width,
            bg: css.backgroundColor,
            top:
              node.getBoundingClientRect().top -
              trigger.getBoundingClientRect().bottom,
          };
        });
        assert(
          geometry.caret === "7px" &&
            geometry.inline === "14px" &&
            geometry.bg === "rgba(0, 0, 0, 0)" &&
            near(geometry.top, 10),
          `경로 메뉴 caret·간격 ${JSON.stringify(geometry)}`,
        );
        await menu.press("End");
        assert(
          await menu
            .getByRole("menuitem")
            .last()
            .evaluate((node) => node === document.activeElement),
          "End 마지막 경로",
        );
        await menu.press("Home");
        assert(
          await menu
            .getByRole("menuitem")
            .first()
            .evaluate((node) => node === document.activeElement),
          "Home 첫 경로",
        );
        await menu.press("Escape");
        assert(
          await trigger.evaluate((node) => node === document.activeElement),
          "Escape 트리거 포커스",
        );
        await trigger.hover();
        await settle();
        assert(
          await trigger.evaluate(
            (node) =>
              getComputedStyle(node).backgroundColor === "rgba(0, 0, 0, 0)",
          ),
          "hover 투명 배경",
        );
        await trigger.press("Space");
        await menu.waitFor();
        const selected = menu.getByRole("menuitem").first();
        const hash = await selected.getAttribute("href");
        await selected.press("Enter");
        assert(new URL(page.url()).hash === hash, "숨긴 링크 Enter 이동");
        await menu.waitFor({ state: "hidden" });
        assert(
          await nav
            .locator("[aria-current=page]")
            .evaluate((node) => node.tagName === "SPAN" && !node.closest("a")),
          "현재 위치는 비링크",
        );
        assert(
          await nav
            .locator("ol")
            .evaluate((node) => getComputedStyle(node).flexWrap === "nowrap"),
          "축약 예시는 한 줄 유지",
        );
      }
      await page.getByLabel("넘침 앞 아이콘", { exact: true }).check();
      await trigger.press("Enter");
      const withIcon = page.getByRole("menu", {
        name: "더 많은 경로",
        exact: true,
      });
      await withIcon.waitFor();
      const offset = await withIcon.evaluate((node) => {
        const trigger = node.parentElement.querySelector("[data-menu-trigger]");
        return {
          left:
            node.getBoundingClientRect().left -
            trigger.getBoundingClientRect().left,
          gap:
            node.getBoundingClientRect().top -
            trigger.getBoundingClientRect().bottom,
        };
      });
      assert(
        near(offset.left, -11) && near(offset.gap, 10),
        `선행 아이콘이 있어도 트리거 좌표 유지 ${JSON.stringify(offset)}`,
      );
      await withIcon.press("Escape");
      await page.getByLabel("넘침 앞 아이콘", { exact: true }).uncheck();
      await page.getByLabel("메뉴 포털", { exact: true }).check();
      await trigger.press("Enter");
      const portaled = page.getByRole("menu", {
        name: "더 많은 경로",
        exact: true,
      });
      await portaled.waitFor();
      assert(
        await portaled.evaluate(
          (node) => !!node.closest("[data-floating-portal]"),
        ),
        "포털 메뉴 수명",
      );
      await portaled.press("Escape");
      await page
        .getByRole("checkbox", { name: "메뉴 끝 정렬", exact: true })
        .check();
      await trigger.press("Enter");
      await portaled.waitFor();
      assert(
        await portaled.evaluate(
          (node) => getComputedStyle(node, "::after").right === "0px",
        ),
        "LTR 끝 정렬의 원본 높은 선택자 우선순위",
      );
      await portaled.press("Escape");
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await page
        .getByRole("checkbox", { name: "메뉴 끝 정렬", exact: true })
        .check();
      await trigger.press("Enter");
      await portaled.waitFor();
      assert(
        await portaled.evaluate(
          (node) => getComputedStyle(node).direction === "rtl",
        ),
        "RTL 메뉴 방향",
      );
      assert(
        await portaled.evaluate(
          (node) =>
            node.getBoundingClientRect().left >= 0 &&
            node.getBoundingClientRect().right <= innerWidth,
        ),
        "끝 정렬 포털의 화면 안 배치",
      );
      await page.screenshot({
        path: `output/playwright/breadcrumb-overflow-${width}-${theme}.png`,
        fullPage: false,
      });
      await page
        .getByRole("checkbox", { name: "경로 표시", exact: true })
        .uncheck();
      assert(
        (await page.getByRole("menu").count()) === 0,
        "열린 메뉴 제거 시 포털 정리",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "닫힌 경로 가로 넘침 없음",
      );
      results.push({ width, theme });
    }
  assert(errors.length === 0, `오류·경고: ${errors.join(" | ")}`);
  return { results, errors };
}
