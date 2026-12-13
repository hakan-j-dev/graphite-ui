// 웹의 헤더 키보드·이름·조작 영역과 긴 이름을 조합한다. 계정 패널은 Graphite 확장이다.
export default async function headerCombined(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  page.setDefaultTimeout(4000);
  page.setDefaultNavigationTimeout(30000);
  const header = page.locator("header.cf-ui-header");
  const button = (name) => header.getByRole("button", { name, exact: true });
  const account = button("내 계정"),
    search = button("전체 검색"),
    alert = button("알림");
  const focused = (target) =>
    target.evaluate((n) => n === document.activeElement);
  const settle = (target) =>
    target.evaluate(async (n) => {
      await new Promise(requestAnimationFrame);
      await Promise.all(
        n
          .getAnimations({ subtree: true })
          .map((a) => a.finished.catch(() => {})),
      );
    });
  const widths = [320, 390, 671, 672, 768, 1280];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 850 });
    await page.reload();
    await account.waitFor();
    const check = (ok, label) => {
      if (!ok) throw new Error(width + "px " + label);
    };
    const geometry = async () => {
      await settle(header);
      const cells = await header
        .locator(".cf-ui-header__name,button,input")
        .evaluateAll((ns) =>
          ns
            .map((n) => {
              const r = n.getBoundingClientRect();
              return [
                r.x,
                r.right,
                r.top,
                r.bottom,
                n.scrollHeight - n.clientHeight,
              ];
            })
            .filter(([x, end]) => end > x),
        );
      check(
        cells.every(
          ([x, end, top, bottom, overflow], i) =>
            x >= 0 &&
            end <= width &&
            top >= -1 &&
            bottom <= 49 &&
            overflow <= 1 &&
            (!i || cells[i - 1][1] <= x + 0.5),
        ),
        "헤더 조작 간 겹침 또는 넘침 " + JSON.stringify(cells),
      );
    };
    await geometry();
    for (const [trigger, name] of [
      [button("Open menu"), "Open menu"],
      [search, "전체 검색"],
    ]) {
      await trigger.hover();
      const tip = page.getByRole("tooltip", { name, exact: true });
      await tip.waitFor();
      const box = await tip.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(400);
      check(await tip.isVisible(), "설명 위 포인터 유지 " + name);
      await page.keyboard.press("Escape");
      await tip.waitFor({ state: "hidden" });
      await trigger.focus();
      await tip.waitFor();
      await page.keyboard.press("Escape");
      await tip.waitFor({ state: "hidden" });
    }
    const trigger = header.locator(".cf-ui-header-menu-button");
    await page.mouse.move(0, 500);
    await settle(trigger);
    const triggerState = () =>
      trigger.evaluate((n) => [
        getComputedStyle(n).backgroundColor,
        getComputedStyle(n).borderInlineStartColor,
      ]);
    await trigger.focus();
    await settle(trigger);
    const closed = await triggerState();
    await trigger.press("Enter");
    await settle(trigger);
    check(
      (await trigger.getAttribute("aria-expanded")) === "true" &&
        (await trigger.getAttribute("aria-label")) === "Close menu",
      "메뉴 열림",
    );
    check(
      JSON.stringify(await triggerState()) === JSON.stringify(closed),
      "열린 메뉴에 선택 배경·테두리 없음",
    );
    await trigger.press("Space");
    check(
      (await trigger.getAttribute("aria-expanded")) === "false",
      "메뉴 닫힘",
    );
    const icon = account.locator("svg");
    check(
      (await icon.isVisible()) &&
        (await account.getByText("내 계정").isVisible()),
      "아이콘과 계정명",
    );
    const background = () =>
      account.evaluate((n) => getComputedStyle(n).backgroundColor);
    const base = await background();
    await account.hover();
    await settle(account);
    check((await background()) !== base, "계정 hover");
    await page.mouse.move(0, 500);
    await alert.focus();
    await page.keyboard.press("Tab");
    check(
      (await focused(account)) &&
        (await account.evaluate(
          (n) => getComputedStyle(n).borderTopWidth === "2px",
        )),
      "계정 키보드 포커스",
    );
    await page.keyboard.press("Space");
    await page.getByRole("link", { name: "계정 설정" }).waitFor();
    check(
      (await account.getAttribute("aria-expanded")) === "true" &&
        (await icon.isVisible()),
      "계정 열림",
    );
    await geometry();
    await page.keyboard.press("Escape");
    check(
      (await focused(account)) &&
        (await account.getAttribute("aria-expanded")) === "false",
      "계정 Escape",
    );
    const initialAlert = await alert.boundingBox();
    await search.focus();
    check(
      (await alert.boundingBox()).x === initialAlert.x,
      "계정 포커스를 옮겨도 우측 도구 위치 유지",
    );
    await search.press("Enter");
    const input = header.locator("input");
    await input.waitFor();
    await geometry();
    check(
      (await alert.boundingBox()).x === initialAlert.x &&
        (await account.isVisible()),
      "검색 중 우측 도구 위치 유지",
    );
    await input.fill("검색");
    check(
      (await focused(input)) &&
        (await input.evaluate((n) => n.clientWidth >= n.scrollWidth)),
      "검색어가 보이는 입력 폭",
    );
    await page.keyboard.press("Escape");
    check((await input.inputValue()) === "", "첫 Escape는 입력 지우기");
    await page.keyboard.press("Escape");
    await alert.waitFor();
    await geometry();
    check(await focused(search), "검색을 닫으면 돋보기로 복귀");
    if (width < 672) {
      const url = page.url();
      await page.goto(url + "&long");
      const longAccount = button(
        "여러 개의 조직과 구성원을 관리하는 매우 긴 계정 이름",
      );
      await longAccount.waitFor();
      await geometry();
      const before = await longAccount.boundingBox();
      await search.press("Enter");
      await input.waitFor();
      await geometry();
      check(
        (await longAccount.boundingBox()).x === before.x &&
          (await input.boundingBox()).width >= 48,
        "긴 계정명과 검색이 겹치지 않고 입력 공간 유지",
      );
      await page.goto(url);
    }
  }
  if (errors.length) throw new Error(errors.join(" | "));
  return widths;
}
