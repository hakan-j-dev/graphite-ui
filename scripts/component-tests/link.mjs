// 실제 브라우저에서 공개 속성·콜백·바인딩과 네이티브 탐색을 함께 확인한다.
export default async function checkLink(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.mouse.up();
      await page.mouse.move(0, 0);
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=link",
      );
      await page.setViewportSize({ width, height: 900 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const link = page.getByTestId("controlled-link");
      await link.waitFor();
      const style = () =>
        link.evaluate((node) => {
          const css = getComputedStyle(node);
          return {
            fontSize: css.fontSize,
            lineHeight: css.lineHeight,
            display: css.display,
            decoration: css.textDecorationLine,
            outline: css.outlineWidth,
            color: css.color,
            parentColor: getComputedStyle(node.parentElement).color,
          };
        });
      await page.waitForFunction(
        (value) => document.documentElement.dataset.theme === value,
        theme,
      );
      const idleColor = await link.evaluate((node) => {
        const probe = document.createElement("span");
        probe.style.color = "var(--cds-link-primary)";
        node.append(probe);
        const color = getComputedStyle(probe).color;
        probe.remove();
        return color;
      });
      await page.waitForFunction(
        (color) =>
          getComputedStyle(
            document.querySelector('[data-testid="controlled-link"]'),
          ).color === color,
        idleColor,
      );
      await link.hover();
      await page.waitForFunction((color) => {
        const node = document.querySelector('[data-testid="controlled-link"]');
        return getComputedStyle(node).color !== color;
      }, idleColor);
      assert((await style()).decoration === "underline", "원본 any-hover 밑줄");
      const hoverRules = await page.evaluate(() => {
        const link = document.querySelector('[data-testid="controlled-link"]');
        const matches = [];
        function visit(rules, conditions = []) {
          for (const rule of rules) {
            const next = rule.conditionText
              ? [...conditions, rule.conditionText]
              : conditions;
            if (
              rule.style
                ?.getPropertyValue("color")
                .includes("--cds-link-hover-text-color") &&
              link.matches(rule.selectorText)
            )
              matches.push(next);
            if (rule.cssRules) visit(rule.cssRules, next);
          }
        }
        for (const sheet of document.styleSheets) visit(sheet.cssRules);
        return matches;
      });
      assert(
        hoverRules.some((conditions) =>
          conditions.some(
            (value) => value.replaceAll(" ", "") === "(any-hover:hover)",
          ),
        ),
        "보조 포인터의 any-hover 조건 보존",
      );
      assert(
        hoverRules.every(
          (conditions) =>
            !conditions.some(
              (value) => value.replaceAll(" ", "") === "(hover:hover)",
            ),
        ),
        "주 포인터 hover 조건으로 축소하지 않음",
      );
      await page.mouse.down();
      await page.waitForFunction((color) => {
        const node = document.querySelector('[data-testid="controlled-link"]');
        return getComputedStyle(node).color === color;
      }, idleColor);
      assert(
        (await style()).decoration === "underline",
        "active 우선순위와 밑줄",
      );
      await page.mouse.move(0, 0);
      await page.mouse.up();
      for (const [size, fontSize] of [
        ["sm", "12px"],
        ["md", "14px"],
        ["lg", "16px"],
      ]) {
        await page.getByLabel("링크 크기").selectOption(size);
        assert((await style()).fontSize === fontSize, `${size} 글자 크기`);
      }
      assert(
        (await link
          .locator(".cf-link-icon svg")
          .evaluate((node) => getComputedStyle(node).width)) === "20px",
        "lg 아이콘 크기",
      );
      await page
        .getByRole("button", { name: "바인딩 포커스", exact: true })
        .click();
      assert(
        await link.evaluate((node) => document.activeElement === node),
        "ref 바인딩 포커스",
      );
      assert((await style()).outline === "1px", "키보드 포커스 외곽선");
      await page.keyboard.press("Enter");
      assert(
        page.url().endsWith("#link-destination"),
        "Enter 네이티브 링크 이동",
      );
      assert(
        (await page.getByTestId("link-events").textContent()).includes(
          "클릭 1",
        ),
        "클릭 콜백 전달",
      );
      assert(
        (await page.getByTestId("link-events").textContent()).includes(
          "키보드 1",
        ),
        "키보드 콜백 전달",
      );
      await page
        .getByRole("button", { name: "비활성 전환", exact: true })
        .click();
      assert((await link.getAttribute("href")) === null, "비활성 href 제거");
      assert(
        (await link.getAttribute("aria-disabled")) === "true",
        "비활성 의미",
      );
      await link.click({ force: true });
      assert(
        (await page.getByTestId("link-events").textContent()).includes(
          "클릭 1",
        ),
        "비활성 클릭 콜백 차단",
      );
      // IBM v11 Link는 disabled에서도 선택한 크기를 유지한다. 고정 Svelte는 md로 되돌린다.
      for (const [size, font, icon] of [
        ["sm", "12px", "16px"],
        ["md", "14px", "16px"],
        ["lg", "16px", "20px"],
      ]) {
        await page.getByLabel("링크 크기").selectOption(size);
        assert((await style()).fontSize === font, size + " 비활성 글자 크기");
        assert(
          (await link
            .locator(".cf-link-icon svg")
            .evaluate((n) => getComputedStyle(n).width)) === icon,
          size + " 비활성 아이콘 크기",
        );
      }
      await page
        .getByRole("button", { name: "비활성 전환", exact: true })
        .click();
      await page
        .getByRole("button", { name: "인라인 전환", exact: true })
        .click();
      assert((await style()).display === "inline", "인라인 흐름");
      assert((await style()).decoration === "underline", "인라인 밑줄");
      assert(
        (await link.locator(".cf-link-icon").count()) === 0,
        "인라인 아이콘 생략",
      );
      await page
        .getByRole("button", { name: "색상 상속 전환", exact: true })
        .click();
      await page.waitForFunction(() => {
        const node = document.querySelector('[data-testid="controlled-link"]');
        return (
          node &&
          getComputedStyle(node).color ===
            getComputedStyle(node.parentElement).color
        );
      });
      const muted = await style();
      assert(muted.color === muted.parentColor, "muted 주변 글자 색 상속");
      await link.hover();
      assert((await style()).color === muted.parentColor, "muted hover도 상속");
      assert(
        (await page.getByTestId("external-link").getAttribute("rel")) ===
          "noopener noreferrer",
        "새 창 기본 rel",
      );
      assert(
        (await page.getByTestId("rel-link").getAttribute("rel")) === "author",
        "호출자 rel 우선",
      );
      for (const [label, expected] of [
        ["null", null],
        ["undefined", null],
        ["빈 문자열", ""],
        ["author", "author"],
      ]) {
        await page
          .getByRole("button", { name: `rel ${label}`, exact: true })
          .click();
        assert(
          (await page.getByTestId("rel-link").getAttribute("rel")) === expected,
          `명시적 rel ${label} 반응성`,
        );
      }
      assert(
        (await page.getByTestId("snippet-link").locator("svg").count()) === 1,
        "아이콘 snippet 우선순위",
      );
      assert(
        (await page.getByTestId("custom-icon").count()) === 1,
        "사용자 아이콘 표시",
      );
      const custom = await page
        .getByTestId("custom-color-link")
        .evaluate((node) => ({
          color: getComputedStyle(node).color,
          token: getComputedStyle(node)
            .getPropertyValue("--cds-text-secondary")
            .trim(),
        }));
      assert(
        custom.color === muted.parentColor && custom.token.length > 0,
        "사용자 색상 변수 연결",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "긴 문구 가로 넘침 없음",
      );
      results.push({ width, theme, result: "passed" });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  const link = page.getByTestId("controlled-link");
  await link.focus();
  assert(
    (await link.evaluate(
      (node) => getComputedStyle(node).transitionProperty,
    )) === "none",
    "모션 줄이기",
  );
  assert(
    (await link.evaluate((node) => getComputedStyle(node).outlineStyle)) !==
      "none",
    "고대비 포커스",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  const cdp = await page.context().newCDPSession(page);
  for (const value of ["more", "less", "custom", "no-preference"]) {
    await cdp.send("Emulation.setEmulatedMedia", {
      media: "screen",
      features: [{ name: "prefers-contrast", value }],
    });
    await link.focus();
    assert(
      (await link.evaluate((node) => getComputedStyle(node).outlineStyle)) ===
        (value === "no-preference" ? "solid" : "dotted"),
      `원본 prefers-contrast ${value} 포커스`,
    );
  }
  await cdp.send("Emulation.setEmulatedMedia", { media: "", features: [] });
  await cdp.detach();
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    errors,
  };
}
