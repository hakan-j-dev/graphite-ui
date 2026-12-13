// 실제 브라우저에서 공개 API와 키보드 조작, 원본 경계의 표시를 함께 확인합니다.
export default async function checkAccordion(page) {
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  const results = [];
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const assert = (condition, label) => {
    if (!condition) throw new Error(label);
  };
  const expanded = async (button) =>
    (await button.getAttribute("aria-expanded")) === "true";
  const settled = async () =>
    page.waitForFunction(
      () => !document.querySelector(".cf-accordion-wrapper[data-animating]"),
    );
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=accordion",
      );
      const first = page.getByRole("button", {
        name: "첫 번째 항목",
        exact: true,
      });
      await first.waitFor();
      await page.getByRole("combobox", { name: "테마" }).selectOption(theme);
      const second = page.getByRole("button", {
        name: "둘째 항목의 사용자 지정 제목",
        exact: true,
      });
      const root = page.getByTestId("interactive-accordion");
      assert(!(await expanded(first)), "초기 접힘");
      assert(
        (await page.getByTestId("lazy-input").count()) === 0,
        "lazy 초기 DOM 없음",
      );
      await first.click();
      await second.click();
      await settled();
      assert(
        (await expanded(first)) && (await expanded(second)),
        "multiple 독립 펼침",
      );
      await page
        .getByRole("button", { name: "모드: multiple", exact: true })
        .click();
      assert(
        (await expanded(first)) && !(await expanded(second)),
        "single 전환 첫 항목 유지",
      );
      await second.focus();
      await second.press("Space");
      await settled();
      assert(
        !(await expanded(first)) && (await expanded(second)),
        "Space 단일 펼침",
      );
      await second.press("Enter");
      await settled();
      assert(!(await expanded(second)), "Enter 접힘");
      await page
        .getByRole("button", { name: "첫 항목 외부 전환", exact: true })
        .click();
      assert(await expanded(first), "외부 open 바인딩");
      await page
        .getByRole("button", { name: "둘째 항목 외부 전환", exact: true })
        .click();
      assert(
        !(await expanded(first)) && (await expanded(second)),
        "외부 open single 상호배제",
      );
      await page
        .getByRole("button", { name: "그룹 비활성화", exact: true })
        .click();
      await settled();
      assert(
        (await first.isDisabled()) && (await second.isDisabled()),
        "그룹 비활성 전파",
      );
      assert(
        !(await expanded(first)) && !(await expanded(second)),
        "비활성 접힘",
      );
      await page
        .getByRole("button", { name: "그룹 활성화", exact: true })
        .click();
      assert(
        (await first.isEnabled()) &&
          (await page
            .getByRole("button", {
              name: "처음부터 비활성인 항목",
              exact: true,
            })
            .isDisabled()),
        "개별 초기 비활성 유지",
      );
      await page
        .getByRole("button", { name: "개별 항목 활성화", exact: true })
        .click();
      assert(
        await page
          .getByRole("button", { name: "처음부터 비활성인 항목", exact: true })
          .isEnabled(),
        "개별 disabled 외부 변경",
      );
      await page
        .getByRole("button", { name: "첫 제목으로 포커스", exact: true })
        .click();
      assert(
        await first.evaluate((node) => node === document.activeElement),
        "bind:ref 포커스",
      );
      await first.press("Enter");
      await settled();
      await first.press("Tab");
      assert(
        await page
          .getByRole("link", { name: "크기별 예시로 이동", exact: true })
          .evaluate((node) => node === document.activeElement),
        "열린 본문 Tab 순서",
      );
      const lazy = page.getByRole("button", {
        name: "지연 마운트와 입력 유지",
        exact: true,
      });
      await lazy.click();
      await page.getByTestId("lazy-input").fill("입력 보존");
      await lazy.click();
      await settled();
      assert(
        (await page.getByTestId("lazy-input").count()) === 1 &&
          !(await page.getByTestId("lazy-input").isVisible()),
        "접힌 lazy DOM 유지와 숨김",
      );
      await lazy.click();
      await settled();
      assert(
        (await page.getByTestId("lazy-input").inputValue()) === "입력 보존",
        "다시 열기 입력 보존",
      );
      await page
        .getByRole("button", { name: "동적 항목 추가", exact: true })
        .click();
      assert(
        (await expanded(
          page.getByRole("button", { name: "동적 항목 1", exact: true }),
        )) && !(await expanded(lazy)),
        "동적 열린 항목 single 등록",
      );
      await page
        .getByRole("button", { name: "동적 항목 추가", exact: true })
        .click();
      assert(
        !(await expanded(
          page.getByRole("button", { name: "동적 항목 1", exact: true }),
        )) &&
          (await expanded(
            page.getByRole("button", { name: "동적 항목 2", exact: true }),
          )),
        "동적 다음 항목 등록",
      );
      await page
        .getByRole("button", { name: "동적 항목 제거", exact: true })
        .click();
      await page
        .getByRole("button", { name: "동적 항목 추가", exact: true })
        .click();
      assert(
        await expanded(
          page.getByRole("button", { name: "동적 항목 3", exact: true }),
        ),
        "제거 후 문맥 정리",
      );
      await page
        .getByRole("button", { name: "아이콘: end", exact: true })
        .click();
      await page
        .getByRole("button", { name: "Flush: 꺼짐", exact: true })
        .click();
      assert(
        (await root.getAttribute("data-align")) === "start" &&
          (await root.getAttribute("data-flush")) === null,
        "시작 정렬 flush 무시",
      );
      await page
        .getByRole("button", { name: "아이콘: start", exact: true })
        .click();
      assert(
        (await root.getAttribute("data-flush")) !== null,
        "끝 정렬 flush 적용",
      );
      const heights = {};
      for (const variant of ["sm", "md", "lg", "xl"]) {
        heights[variant] = await page
          .getByRole("button", {
            name: `${variant} end 기본 항목`,
            exact: true,
          })
          .evaluate((node) => node.getBoundingClientRect().height);
      }
      assert(
        heights.sm === 32 &&
          heights.md === 40 &&
          heights.lg === 48 &&
          heights.xl === 48,
        "원본 크기",
      );
      await page
        .getByRole("button", { name: "안쪽 둘째 항목", exact: true })
        .click();
      assert(
        (await expanded(
          page.getByRole("button", { name: "중첩 아코디언 부모", exact: true }),
        )) &&
          !(await expanded(
            page.getByRole("button", { name: "안쪽 첫 항목", exact: true }),
          )),
        "중첩 문맥 분리",
      );
      await page
        .getByRole("button", { name: "Skeleton: 꺼짐", exact: true })
        .click();
      assert(
        (await root.locator(":scope > li").count()) === 4 &&
          (await root.locator("button").count()) === 0,
        "루트 skeleton 기본 count와 비조작",
      );
      await page
        .getByRole("button", { name: "Skeleton: 켜짐", exact: true })
        .click();
      await settled();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      assert(!overflow, `${width}/${theme} 가로 넘침`);
      await page.getByRole("list", { name: "md end", exact: true }).screenshot({
        path: `output/playwright/accordion-${width}-${theme}.png`,
      });
      results.push({ width, theme, heights, overflow, interaction: "passed" });
    }
  }
  const boundaries = [];
  await page.setViewportSize({ width: 1280, height: 900 });
  const sample = page.getByRole("list", { name: "md end", exact: true });
  for (const width of [419, 420, 479, 480, 639, 640, 641]) {
    const metrics = await sample.evaluate((list, width) => {
      list.style.inlineSize = width + "px";
      const content = list.querySelector(".cf-accordion-content");
      const title = list.querySelector(".cf-accordion-title");
      return {
        padding: parseFloat(getComputedStyle(content).paddingInlineEnd),
        titleEnd:
          list.getBoundingClientRect().right -
          title.getBoundingClientRect().right +
          parseFloat(getComputedStyle(title).paddingInlineEnd),
      };
    }, width);
    const expected = width < 420 ? 16 : width < 640 ? 64 : width * 0.25;
    assert(
      Math.abs(metrics.padding - expected) < 0.1,
      `패널 경계 ${width}: ${metrics.padding}`,
    );
    assert(
      Math.abs(metrics.titleEnd - Math.max(32, expected)) < 0.1,
      `제목 경계 ${width}: ${metrics.titleEnd}`,
    );
    boundaries.push({ width, ...metrics });
  }
  await sample.evaluate((list) => list.style.removeProperty("inline-size"));
  await page.getByRole("combobox", { name: "방향" }).selectOption("rtl");
  const rtl = await page
    .getByRole("button", { name: "md start 기본 항목", exact: true })
    .evaluate((node) => ({
      direction: getComputedStyle(node).direction,
      paddingStart: getComputedStyle(node).paddingInlineStart,
      paddingEnd: getComputedStyle(node).paddingInlineEnd,
    }));
  assert(
    rtl.direction === "rtl" &&
      rtl.paddingStart === "16px" &&
      rtl.paddingEnd === "0px",
    "RTL 시작 정렬",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(
    () =>
      globalThis.document
        .querySelector(".cf-accordion-skeleton-text > span")
        ?.getAnimations().length === 0,
  );
  assert(
    (await page
      .locator(".cf-accordion-skeleton-text > span")
      .first()
      .evaluate((node) => node.getAnimations().length)) === 0,
    "동작 줄이기 skeleton",
  );
  await page.emulateMedia({ forcedColors: "active" });
  await page
    .getByRole("button", { name: "md end 기본 항목", exact: true })
    .focus();
  const forced = await page
    .getByRole("button", { name: "md end 기본 항목", exact: true })
    .evaluate((node) => ({
      width: getComputedStyle(node).outlineWidth,
      style: getComputedStyle(node).outlineStyle,
    }));
  assert(forced.width === "2px" && forced.style !== "none", "고대비 포커스");
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  await page.getByRole("combobox", { name: "방향" }).selectOption("ltr");
  assert(errors.length === 0, errors.join("\n"));
  return { results, boundaries, rtl, forced, errors };
}
