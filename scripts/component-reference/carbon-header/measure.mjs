// 브라우저 독립 문서에 전달한다. 기본 측정과 같은 글꼴로 맞춘 원인 진단을 구분한다.
export default async function measure(
  page,
  mode,
  kind,
  folder,
  widths,
  sameFont,
) {
  const root =
    "http://127.0.0.1:5178/scripts/component-reference/carbon-header/index.html";
  const samples = [],
    errors = [];
  page.setDefaultTimeout(4000);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  for (const theme of ["white", "g100"])
    for (const width of widths) {
      const header = page.locator("header");
      const first = header.locator("button").first();
      const brand = header.locator('a[href="#home"]');
      const buttons = header.locator("button");
      const nav = header.locator("nav");
      const key = [mode, theme, width].join("-");
      const away = () => page.mouse.move(width / 2, 400);
      await page.setViewportSize({ width, height: 640 });
      await away();
      await page.goto(
        root + "?theme=" + theme + "&mode=" + mode + "&kind=" + kind,
      );
      await brand.waitFor();
      if (sameFont)
        await page.addStyleTag({
          content:
            "* {font-family: Arial, sans-serif !important;" +
            (sameFont === "smooth"
              ? "-webkit-font-smoothing:antialiased !important; text-rendering:optimizeLegibility !important;"
              : "") +
            "}",
        });
      await page.evaluate(async () => await globalThis.document.fonts.ready);
      const settle = async () =>
        await page.evaluate(async () => {
          await new Promise((r) =>
            globalThis.requestAnimationFrame(() =>
              globalThis.requestAnimationFrame(r),
            ),
          );
          await Promise.all(
            globalThis.document
              .getAnimations()
              .filter((a) => a.effect.getTiming().iterations !== Infinity)
              .map((a) => a.finished.catch(() => {})),
          );
        });
      const record = async (state, targets, h = 48) => {
        await settle();
        const metrics = {};
        for (const [name, locator] of Object.entries(targets)) {
          const node = locator.first();
          if (!(await node.count())) {
            metrics[name] = null;
            continue;
          }
          metrics[name] = await node.evaluate((el) => {
            const doc = el.ownerDocument;
            const css = (x) => globalThis.getComputedStyle(x);
            const s = css(el);
            const box = el.getBoundingClientRect();
            const svg = el.querySelector("svg");
            const icon = svg?.getBoundingClientRect();
            const path =
              svg?.querySelector("path:not([fill=none]),circle,rect,polygon") ??
              svg;
            const label = Array.from(el.querySelectorAll("span")).find(
              (n) =>
                n.offsetWidth > 5 &&
                n.textContent.trim() &&
                n.childElementCount === 0,
            );
            const text = css(label ?? el);
            const focused = doc.activeElement === el;
            const bg = s.backgroundColor;
            const bounds = [box.x, box.y, box.width, box.height].map(
              Math.round,
            );
            const sample = {
              x: bounds[0],
              y: bounds[1],
              width: bounds[2],
              height: bounds[3],
              background: bg,
              color: text.color,
              font: text.fontSize,
              family: text.fontFamily,
              smoothing: text.webkitFontSmoothing,
              rendering: text.textRendering,
              line: text.lineHeight,
              weight: text.fontWeight,
              iconWidth: icon?.width ?? 0,
              iconHeight: icon?.height ?? 0,
              svg: svg ? css(svg).fill : null,
              fill: path ? css(path).fill : null,
              border: s.borderColor,
              shadow: s.boxShadow,
              outline: s.outlineStyle,
              transition: s.transition,
              focus: focused,
              disabled: el.matches(":disabled"),
              expanded: el.getAttribute("aria-expanded"),
              current: el.getAttribute("aria-current"),
              pressed: el.matches(":active"),
              text: el.getAttribute("aria-label") ?? el.innerText?.trim() ?? "",
            };
            return sample;
          });
        }
        const frame = await header.evaluate((el) => ({
          background: globalThis.getComputedStyle(el).backgroundColor,
          height: el.offsetHeight,
          overflow:
            el.ownerDocument.documentElement.scrollWidth -
            globalThis.innerWidth,
        }));
        const file = key + "-" + state + "-" + kind + ".png";
        await page.screenshot({
          path: folder + "/" + file,
          clip: { x: 0, y: 0, width, height: h },
          animations: "disabled",
        });
        samples.push({
          key: key + "-" + state,
          mode,
          theme,
          width,
          state,
          kind,
          file,
          metrics,
          frame,
        });
      };
      const tabTo = async (target) => {
        await away();
        await target.focus();
        await page.keyboard.press("Shift+Tab");
        await page.keyboard.press("Tab");
      };
      const compose = async (node) => {
        for (const key of ["Enter", "Escape"])
          for (const legacy of [false, true]) {
            await node.evaluate(
              (el, [key, legacy]) =>
                el.dispatchEvent(
                  new globalThis.KeyboardEvent("keydown", {
                    key,
                    bubbles: true,
                    cancelable: true,
                    isComposing: !legacy,
                    keyCode: legacy ? 229 : 0,
                  }),
                ),
              [key, legacy],
            );
          }
      };
      if (mode === "global") {
        const disabled = buttons.nth(1),
          help = buttons.nth(2),
          account = buttons.nth(3),
          panel = page.locator("#panel");
        const tooltip = page.locator(
          ".cds--popover-content:visible, .cf-tooltip__content:visible",
        );
        await record("base", { brand, global: first, disabled, help, account });
        await first.hover();
        await page.waitForTimeout(480);
        await record("hover", { global: first, tooltip }, 100);
        await page.mouse.down();
        await record("press", { global: first });
        await away();
        await page.mouse.up();
        await tabTo(first);
        await record("focus", { global: first, tooltip }, 100);
        await first.press("Enter");
        await record("open", { global: first, panel }, 144);
        if (kind === "graphite" && (await panel.evaluate((n) => n.inert)))
          errors.push(key + " 열린 패널 접근 불가");
        await first.press("Space");
        await record("closed", { global: first, panel });
        if (kind === "graphite" && !(await panel.evaluate((n) => n.inert)))
          errors.push(key + " 닫힌 패널 접근 가능");
        await help.hover();
        await record("textHover", { help });
        await tabTo(help);
        await record("textFocus", { help });
        await account.hover();
        await record("menuHover", { account });
        await account.press("Enter");
        const command = page.getByRole("menuitem", {
          name: "계정 설정",
          exact: true,
        });
        await command.waitFor();
        if ((await account.getAttribute("aria-expanded")) !== "true")
          errors.push(key + " 메뉴가 열리지 않음");
        await page.keyboard.press("Escape");
        await command.waitFor({ state: "hidden" });
        await settle();
        if (
          (await account.getAttribute("aria-expanded")) !== "false" ||
          !(await account.evaluate((n) => n.ownerDocument.activeElement === n))
        )
          errors.push(key + " 메뉴 닫기 후 포커스 복귀 누락");
        continue;
      }
      if (mode === "default") {
        await record("selection", { current: nav.locator('a[href="#first"]') });
        continue;
      }
      if (mode === "nav") {
        const current = nav.locator('a[href="#first"]'),
          link = nav.locator('a[href="#second"]'),
          dropdown = nav.locator("a").nth(2),
          add = buttons.last();
        await record("base", {
          menu: first,
          brand,
          nav,
          current,
          link,
          dropdown,
          add,
        });
        if (width === 1055 || width === 1056) continue;
        await first.hover();
        await record("hover", { menu: first });
        await first.press("Space");
        await away();
        await record("open", { menu: first });
        await first.press("Space");
        await brand.hover();
        await record("nameHover", { brand });
        if (await nav.isVisible()) {
          await link.hover();
          await record("linkHover", { link });
          await dropdown.hover();
          await record("menuHover", { dropdown });
          await dropdown.click();
          await away();
          const item = nav.locator('a[href="#user"]');
          await record("dropdown", { dropdown, item }, 160);
          await page.keyboard.press("Escape");
          await record("escape", { dropdown });
        }
        continue;
      }
      if (mode === "action") {
        const text = buttons.nth(1),
          mixed = buttons.nth(2);
        await record("base", { icon: first, text, mixed });
        await text.hover();
        await record("textHover", { text });
        await tabTo(text);
        await record("textFocus", { text });
        await text.press("Enter");
        await record("open", { text, panel: page.getByRole("region") }, 128);
        if (kind === "graphite") {
          await compose(text);
          if ((await text.getAttribute("aria-expanded")) !== "true")
            errors.push(key + " 조합 도중 패널 닫힘");
        }
        await page.keyboard.press("Escape");
        await record("escape", { text });
        continue;
      }
      if (mode === "search") {
        const input = header.locator("input"),
          result = header.locator('[role="menuitem"]');
        await record("base", { search: first });
        await first.hover();
        await record(
          "hover",
          kind === "react" ? { search: first, brand } : { search: first },
        );
        if (kind === "react") continue;
        await first.click();
        await away();
        await input.fill("항목");
        await record("results", { input, result, brand }, 172);
        if (kind === "graphite") {
          await compose(input);
          if ((await input.inputValue()) !== "항목")
            errors.push(key + " 조합 도중 검색어 소실");
        }
        await input.press("Escape");
        await record("cleared", { search: first, input, brand });
        await input.press("Escape");
        await record("escape", { search: first });
      }
    }
  return { samples, errors };
}
