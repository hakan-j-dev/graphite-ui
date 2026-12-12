// 기존 개별 검사의 사각지대를 조사한다. 합성 키 이벤트와 실제 한글 조합은 구분한다.
export default async function measureInteractions(page) {
  const rows = [];
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 1100 });
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=interaction-audit",
    );
    await page.getByTestId("with-icon").waitFor({ timeout: 5000 });
    const data = await page.evaluate(() => {
      const doc = globalThis.document;
      const css = (node) => globalThis.getComputedStyle(node);
      const icon = doc.querySelector('[data-testid="with-icon"] svg');
      const ghost = doc.querySelector(
        '[data-testid="no-icon"] .cf-button-icon',
      );
      const narrow = doc.querySelector('[data-testid="narrow"]');
      const number = narrow.querySelector("input");
      return {
        text: css(icon.closest("button")).color,
        fill: css(icon).fill,
        reserved: ghost
          ? ghost.offsetWidth + parseFloat(css(ghost).marginInlineStart)
          : 0,
        wrapper: narrow.offsetWidth,
        number: number.offsetWidth,
        background: css(number).backgroundColor,
        field: css(number).getPropertyValue("--cds-field-01"),
        light: css(number).getPropertyValue("--cds-field-02"),
      };
    });
    const tabs = page.getByRole("tab");
    const shadow = (tab) =>
      tab.evaluate(
        (node) => globalThis.getComputedStyle(node.closest("li")).boxShadow,
      );
    const first = await shadow(tabs.first());
    await tabs.last().click();
    const panel = page.getByRole("tabpanel");
    const rect = await panel.boundingBox();
    await page.mouse.move(rect.x + 12, rect.y + 10);
    await page.mouse.down();
    const pressed = await panel.evaluate(
      (node) => globalThis.getComputedStyle(node).outline,
    );
    await page.mouse.up();
    const second = await shadow(tabs.last());
    const tiles = {};
    for (const group of ["single", "many"]) {
      const labels = page.getByTestId(group).locator("label");
      tiles[group] = [];
      for (const i of [0, 1, 2]) {
        await labels.nth(i).click();
        await labels.evaluateAll((nodes) =>
          Promise.all(
            nodes.flatMap((node) =>
              node.getAnimations().map((a) => a.finished),
            ),
          ),
        );
        tiles[group].push(
          await labels.evaluateAll((nodes) =>
            nodes.map((node) => globalThis.getComputedStyle(node).outlineColor),
          ),
        );
        if (i === 0 && group === "single")
          await page.getByTestId(group).screenshot({
            path: `output/playwright/carbon-table/${width}-tiles.png`,
          });
      }
    }
    await page.getByRole("button", { name: "입력 열기" }).click();
    const input = page.getByRole("textbox", { name: "첫 입력" });
    await input.focus();
    const composing = await input.evaluate((node) => {
      const event = new globalThis.KeyboardEvent("keydown", {
        key: "Tab",
        isComposing: true,
        bubbles: true,
        cancelable: true,
      });
      node.dispatchEvent(event);
      return {
        cancelled: event.defaultPrevented,
        focus: node.ownerDocument.activeElement.getAttribute("aria-label"),
      };
    });
    await page.keyboard.press("Escape");
    await input.waitFor({ state: "hidden", timeout: 3000 });
    const nav = page.locator("#audit-nav");
    const measure = () =>
      nav.evaluate((node) => {
        const style = globalThis.getComputedStyle(node);
        return {
          translate: style.translate,
          transition: style.transitionProperty,
          left: node.getBoundingClientRect().left,
        };
      });
    const closed = await measure();
    await page.getByTestId("open-nav").click();
    const midpoint = await nav.evaluate(async (node) => {
      const animation = node
        .getAnimations()
        .find((a) => a.transitionProperty === "translate");
      if (!animation) return null;
      animation.pause();
      animation.currentTime = animation.effect.getComputedTiming().duration / 2;
      const left = node.getBoundingClientRect().left;
      animation.finish();
      return left;
    });
    const open = await measure();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.keyboard.press("Escape");
    const reduced = await nav.evaluate(
      (node) => globalThis.getComputedStyle(node).transitionProperty,
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const assert = (ok, description) => {
      if (!ok) throw new Error(`${width}px ${description}`);
    };
    assert(data.fill === data.text && data.reserved === 0, "글자와 아이콘");
    assert(
      data.number === 150 && data.background === "rgb(244, 244, 244)",
      "숫자 입력 최소 너비와 배경",
    );
    assert(
      first.includes("0px 2px 0px 0px inset") &&
        second === first &&
        pressed.includes("none"),
      "탭 표시",
    );
    for (const group of Object.values(tiles))
      for (const [index, colors] of group.entries())
        assert(
          colors.every(
            (color, i) =>
              color === (i === index ? data.text : "rgba(0, 0, 0, 0)"),
          ),
          "타일 포커스",
        );
    assert(
      !composing.cancelled && composing.focus === "첫 입력",
      "조합 중 초점",
    );
    assert(
      closed.left < midpoint &&
        midpoint < 0 &&
        open.left === 0 &&
        reduced === "none",
      JSON.stringify({ closed, midpoint, open, reduced }),
    );
    rows.push({
      width,
      ...data,
      first,
      second,
      pressed,
      tiles,
      composing,
      midpoint,
      reduced,
      closed,
      open,
    });
  }
  if (errors.length) throw new Error(errors.join("\n"));
  return { rows, errors };
}
