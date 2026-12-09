export default async function checkStatusIndicator(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const staticStatus = page.getByTestId("static-status");
  const previous = page.getByRole("button", { name: "이전 버튼" });
  const next = page.getByRole("button", { name: "다음 버튼" });
  const zoomed = page.getByTestId("status-zoom");
  const scroller = page.getByTestId("status-scroll");
  const status = page.getByTestId("zoomed-status");
  const trigger = status.getByRole("button", { name: "완료" });
  const tooltip = status.locator(".cf-definition-tooltip");
  const scenarios = [];
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });

  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 850 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=status-indicator",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await staticStatus.locator("svg").click();
      assert(
        (await staticStatus.getByRole("button").count()) === 0 &&
          (await staticStatus.locator(".cf-definition-tooltip").count()) === 0,
        "읽기 전용 상태에 버튼이나 툴팁이 생겼다.",
      );
      assert(
        (await staticStatus.ariaSnapshot()).includes("완료된 상태"),
        "읽기 전용 상태의 이름을 읽을 수 없다.",
      );
      await previous.focus();
      await page.keyboard.press("Tab");
      assert(
        await next.evaluate((node) => node === document.activeElement),
        "탭 이동이 읽기 전용 상태에 멈췄다.",
      );

      for (const scale of [1, 1.25]) {
        await zoomed.evaluate((node, value) => {
          node.style.zoom = String(value);
        }, scale);
        await trigger.focus();
        await tooltip.waitFor();
        const position = await status.evaluate((node) => {
          const trigger = node.querySelector("button").getBoundingClientRect();
          const tooltip = node
            .querySelector(".cf-definition-tooltip")
            .getBoundingClientRect();
          return {
            gap: tooltip.left - trigger.right,
            centerOffset:
              tooltip.top +
              tooltip.height / 2 -
              trigger.top -
              trigger.height / 2,
          };
        });
        assert(
          Math.abs(position.gap - 10 * scale) <= 1.5 &&
            Math.abs(position.centerOffset) <= 1.5,
          `확대된 툴팁 위치가 어긋났다. ${JSON.stringify(position)}`,
        );
        await scroller.evaluate((node) => {
          node.scrollTop = node.scrollHeight;
        });
        await tooltip.waitFor({ state: "hidden" });
        await scroller.evaluate((node) => {
          node.scrollTop = 0;
        });
        await tooltip.waitFor();
        await page.keyboard.press("Escape");
        await tooltip.waitFor({ state: "hidden" });
        await next.focus();
      }
      await zoomed.evaluate((node) => {
        Object.assign(node.style, {
          zoom: "2",
          display: "flex",
          justifyContent: "flex-end",
        });
      });
      await trigger.focus();
      await tooltip.waitFor();
      assert(
        await tooltip.evaluate((node) => {
          const { left, right } = node.getBoundingClientRect();
          return left >= -1 && right <= innerWidth + 1;
        }),
        "화면 가장자리에서 확대된 툴팁이 잘린다.",
      );
      scenarios.push(`${width}px ${theme}`);
    }
  }
  assert(errors.length === 0, errors.join("\n"));
  return scenarios;
}
