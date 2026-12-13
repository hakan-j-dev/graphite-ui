// 포털은 메뉴를 띄우는 위치만 변경한다. 일반·유동 선택지의 명시 높이를 검사한다.
export default async function checkDropdownPortal(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  let cases = 0;
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=dropdown-portal",
    );
    for (const variant of ["dropdown", "combo", "multi", "filter"]) {
      await page.locator("#variant").selectOption(variant);
      for (const [mode, expected] of [
        ["sm", 32],
        ["lg", 48],
        ["fluid", 64],
        ["condensed", 40],
      ]) {
        await page.locator("#height").selectOption(mode);
        for (const portal of [false, true]) {
          await page.locator("#portaled").setChecked(portal);
          const field = page.locator('[role="combobox"]');
          await field.press("ArrowDown");
          const options = page.locator('[role="option"]');
          await options.first().waitFor();
          const rows = await options.evaluateAll((nodes) =>
            nodes.map((node) => ({
              height: node.getBoundingClientRect().height,
              portaled: !!node.closest(
                '[data-floating-portal],[popover="manual"]',
              ),
            })),
          );
          if (
            rows.length !== 2 ||
            rows.some(
              (row) => row.height !== expected || row.portaled !== portal,
            )
          )
            throw new Error(
              JSON.stringify({ width, variant, mode, portal, expected, rows }),
            );
          await field.press("Escape");
          await options.first().waitFor({ state: "hidden" });
          cases++;
        }
      }
    }
  }
  if (errors.length) throw new Error(errors.join("\n"));
  return { cases, errors };
}
