// UI shell header의 Menu trigger는 누르는 동안에만 활성 배경을 사용한다.
export default async function headerMenu(page) {
  const url = page.url();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["", "&standalone"]) {
      const check = (condition, label) => {
        if (!condition) throw new Error(width + " " + path + " " + label);
      };
      await page.goto(url + path);
      const button = page.locator(".cf-ui-header-menu-button");
      await button.waitFor({ timeout: 6000 });
      const state = () =>
        button.evaluate(async (node) => {
          await new Promise(requestAnimationFrame);
          await Promise.all(
            node.getAnimations().map((a) => a.finished.catch(() => {})),
          );
          const style = getComputedStyle(node);
          const probe = document.createElement("span");
          node.append(probe);
          const token = (name) => {
            probe.style.color = "var(--cds-" + name + ")";
            return getComputedStyle(probe).color;
          };
          const result = {
            bg: style.backgroundColor,
            border: style.borderInlineStartColor,
            hover: token("background-hover"),
            active: token("background-active"),
            focus: token("focus"),
            size: [node.offsetWidth, node.offsetHeight],
            icon: node.querySelector("svg")?.getBoundingClientRect().width,
          };
          probe.remove();
          return result;
        });
      await page.mouse.move(200, 200);
      const initial = await state();
      check(
        initial.size.every((x) => x === 48) && initial.icon === 20,
        "조작 영역과 아이콘",
      );
      await button.hover();
      check((await state()).bg === initial.hover, "호버 배경");
      await page.mouse.down();
      check((await state()).bg === initial.active, "누름 배경");
      await page.mouse.up();
      await page.mouse.move(200, 200);
      for (const key of ["Enter", "Space"]) {
        const opened = await state();
        check(
          opened.bg === initial.bg && opened.border === initial.focus,
          "열림·포커스",
        );
        check(
          (await button.getAttribute("aria-expanded")) === "true" &&
            (await button.getAttribute("aria-label")) === "Close menu",
          "열림 정보",
        );
        await button.press(key);
        check(
          (await button.getAttribute("aria-expanded")) === "false" &&
            (await button.getAttribute("aria-label")) === "Open menu",
          "닫힘 정보",
        );
        await button.press(key);
      }
    }
  }
  if (errors.length) throw new Error(errors.join(" | "));
  return "두 메뉴 버튼 조합과 세 너비 확인";
}
