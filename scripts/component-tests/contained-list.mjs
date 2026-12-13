// 포함 목록의 원본 변형·슬롯·네이티브 조작과 높이 상속을 실제 브라우저에서 확인한다.
export default async function checkContainedList(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const capture = (error) => errors.push(error.message);
  page.on("pageerror", capture);
  const results = [];
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=contained-list",
      );
      await page.setViewportSize({ width, height: 1000 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const main = page.getByTestId("contained-main");
      await main.waitFor();
      const list = main.locator("ul");
      assert(
        (await list.getAttribute("aria-labelledby")) === "label-contained-main",
        "제목과 목록 연결",
      );
      assert(
        (await page
          .getByTestId("contained-empty")
          .locator("ul")
          .getAttribute("aria-labelledby")) === null,
        "제목 없는 목록",
      );
      assert(
        (await page
          .getByTestId("contained-empty")
          .getAttribute("data-size")) === "lg",
        "기본 크기",
      );
      for (const kind of ["on-page", "disclosed"]) {
        await page.getByLabel("목록 종류").selectOption(kind);
        for (const [size, height] of [
          ["sm", 32],
          ["md", 40],
          ["lg", 48],
          ["xl", 64],
        ]) {
          await page.getByLabel("목록 크기").selectOption(size);
          const item = page.getByTestId("contained-static");
          const css = await item.evaluate((node) => ({
            height: node.getBoundingClientRect().height,
            font: getComputedStyle(node).fontSize,
            line: getComputedStyle(node).lineHeight,
          }));
          assert(
            css.height === (kind === "disclosed" ? 48 : height) &&
              css.font === "14px" &&
              css.line === "20px",
            `${kind}/${size} 원본 행 규격 ${JSON.stringify(css)}`,
          );
          assert(
            (await main
              .locator(".cf-contained-list-header")
              .evaluate((node) => node.getBoundingClientRect().height)) ===
              (kind === "disclosed" ? 32 : Math.min(48, height)),
            "웹 크기 표 머리글 높이",
          );
        }
      }
      await page
        .getByRole("button", { name: "안쪽 구분선 전환", exact: true })
        .click();
      assert(
        (await list
          .locator("li")
          .first()
          .evaluate(
            (node) => getComputedStyle(node, "::before").insetInlineStart,
          )) === "16px",
        "안쪽 구분선",
      );
      await page
        .getByRole("button", { name: "제목 숨김 전환", exact: true })
        .click();
      assert(
        (await main.locator(".cf-contained-list-header").count()) === 0,
        "행동 없는 숨김 머리글",
      );
      assert(
        (await page
          .getByTestId("contained-action")
          .locator(".cf-contained-list-header")
          .count()) === 1,
        "행동 있는 숨김 머리글 유지",
      );
      const action = page.getByRole("button", {
        name: "행 보조 작업",
        exact: true,
      });
      await action.click();
      assert(
        (await page.getByTestId("contained-events").textContent()).includes(
          "행 0, 행동 1",
        ),
        "보조 작업은 행 클릭과 분리",
      );
      const button = page.getByTestId("contained-button");
      await button.focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Space");
      assert(
        (await page.getByTestId("contained-events").textContent()).includes(
          "행 2",
        ),
        "네이티브 Enter와 Space",
      );
      await page
        .getByRole("button", { name: "행 비활성 전환", exact: true })
        .click();
      assert(await button.isDisabled(), "button disabled 전달");
      const link = page.getByTestId("contained-link");
      assert(
        (await link.getAttribute("target")) === "_blank" &&
          (await link.getAttribute("rel")) === "noopener noreferrer",
        "링크 target/rel 전달",
      );
      await page
        .getByRole("button", { name: "동적 항목 전환", exact: true })
        .click();
      assert(
        (await list.locator(":scope > li").count()) === 7,
        "동적 children",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "긴 내용은 페이지를 넓히지 않음",
      );
      results.push({ width, theme, result: "passed" });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  assert(
    (await page
      .getByTestId("contained-main")
      .locator("li")
      .first()
      .evaluate(
        (node) => getComputedStyle(node, "::before").insetInlineEnd,
      )) === "16px",
    "RTL 구분선",
  );
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page
    .getByRole("button", { name: "행 비활성 전환", exact: true })
    .click();
  const button = page.getByTestId("contained-button");
  await button.focus();
  assert(
    (await button.evaluate(
      (node) => getComputedStyle(node, "::after").outlineStyle,
    )) !== "none",
    "고대비 포커스",
  );
  assert(
    (await button.evaluate(
      (node) => getComputedStyle(node).transitionProperty,
    )) === "none",
    "동작 줄이기",
  );
  await page
    .getByRole("button", { name: "목록 마운트 전환", exact: true })
    .click();
  assert(
    (await page.getByTestId("contained-main").count()) === 0,
    "마운트 해제",
  );
  await page
    .getByRole("button", { name: "목록 마운트 전환", exact: true })
    .click();
  await page.getByTestId("contained-main").waitFor();
  assert(errors.length === 0, errors.join("\n"));
  page.off("pageerror", capture);
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  await page.screenshot({
    path: "output/playwright/contained-list-g100-rtl.png",
    fullPage: true,
  });
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    errors,
  };
}
