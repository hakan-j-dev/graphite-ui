// 공개 leaf의 native 전파·선택 cursor·참조·포털 수명을 세 너비와 두 테마에서 조작한다.
export default async function checkListBox(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const state = async () =>
    JSON.parse(await page.locator("#list-box-state").textContent());
  const events = async () =>
    JSON.parse(await page.locator("#list-box-events").textContent());
  const activate = async (id) => {
    const control = page.locator(`#${id}`);
    await control.focus();
    await control.press("Enter");
  };
  const reset = async () => activate("list-box-reset-events");
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=list-box",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const field = page.locator("#list-box-field"),
        root = page.locator("#list-box-subject"),
        menu = page.locator("#menu-list-box-field");
      await field.waitFor();
      await page.waitForFunction(() =>
        document
          .querySelector("#list-box-state")
          ?.textContent.includes('"selection":"DIV"'),
      );
      assert(
        (await state()).field === "BUTTON" && (await state()).menu === "DIV",
        "필드와 메뉴 ref",
      );
      assert(
        (await state()).contextRefs.field === "BUTTON" &&
          (await state()).contextRefs.selection === "DIV",
        "MultiSelect 문맥의 declareRef",
      );
      assert(
        (await menu.count()) === 1 &&
          (await menu.getByRole("option").count()) === 3,
        "portal=false의 닫힌 메뉴 DOM 유지",
      );
      await reset();
      await field.click();
      assert((await state()).open, "소비자가 소유한 열림");
      const clicks = (await events()).filter((item) =>
        item.name.endsWith("-click"),
      );
      assert(
        clicks.map((item) => item.name).join() ===
          "field-click,root-click,parent-click",
        "native 자식·루트·부모 클릭 순서",
      );
      assert(
        !clicks[0].prevented && clicks[1].prevented && clicks[2].prevented,
        "Root의 preventDefault는 실제 native 부모 관찰보다 먼저 실행",
      );
      await reset();
      await field.focus();
      await field.press("ArrowDown");
      const key = (await events()).find(
        (item) => item.name === "field-keydown",
      );
      assert(
        key?.stopped &&
          !(await events()).some((item) =>
            ["root-keydown", "parent-keydown"].includes(item.name),
          ),
        "Field의 native keydown 전파 중단",
      );
      await root.focus();
      await root.press("Escape");
      assert(
        (await events()).some((item) => item.name === "root-keydown") &&
          !(await events()).some((item) => item.name === "parent-keydown"),
        "Root Escape는 부모로 전파하지 않음",
      );
      await reset();
      await root.locator("[data-native=menu-icon]").click();
      assert(
        (await events())
          .filter((item) =>
            [
              "icon-click",
              "field-click",
              "root-click",
              "parent-click",
            ].includes(item.name),
          )
          .map((item) => item.name)
          .join() === "icon-click,field-click,root-click,parent-click",
        "아이콘의 preventDefault와 원본 native 전달 순서",
      );
      if (!(await state()).open) await activate("list-box-open");
      await activate("list-box-highlight-gamma");
      assert(
        await page
          .locator("#list-item-alpha")
          .evaluate((node) => node.hasAttribute("data-list-box-highlighted")),
        "선택 Alpha의 강조 유지",
      );
      assert(
        await page
          .locator("#list-item-gamma")
          .evaluate((node) => node.hasAttribute("data-list-box-highlighted")),
        "현재 Gamma의 별도 강조",
      );
      await activate("list-box-clear-highlight");
      assert(
        !(await page
          .locator("#list-item-gamma")
          .evaluate((node) =>
            node.hasAttribute("data-list-box-highlighted"),
          )) &&
          (await page
            .locator("#list-item-alpha")
            .evaluate((node) =>
              node.hasAttribute("data-list-box-highlighted"),
            )),
        "현재 강조를 비워도 선택 행 유지",
      );
      await activate("list-box-highlight-beta");
      await page.locator("#list-box-show-beta").uncheck();
      assert(
        (await page.locator("#list-item-beta").count()) === 0,
        "강조 노드 해제",
      );
      await page.locator("#list-box-show-beta").check();
      assert(
        await page
          .locator("#list-item-beta")
          .evaluate((node) => node.hasAttribute("data-list-box-highlighted")),
        "같은 ID 재장착 cursor 연결",
      );
      await reset();
      await page.locator("#list-item-beta").click({ force: true });
      assert(
        await page
          .locator("#list-item-beta")
          .evaluate(
            (node) =>
              getComputedStyle(node.querySelector("[data-list-box-option]"))
                .color === getComputedStyle(node).color,
          ),
        "비활성 행의 내부 문구도 비활성 색상 유지",
      );
      assert(
        (await events()).some((item) => item.name === "item-beta-click"),
        "disabled MenuItem 자체는 클릭을 차단하지 않는 원본 leaf 계약",
      );
      await page.locator("#list-box-disabled").check();
      assert(
        !(await field.evaluate((node) => node.disabled)) &&
          (await field.getAttribute("aria-disabled")) === "true" &&
          (await field.getAttribute("tabindex")) === "-1",
        "Field disabled는 native disabled를 설정하지 않음",
      );
      await reset();
      await field.click({ force: true });
      assert(
        (await events()).some((item) => item.name === "field-click"),
        "aria-disabled 필드의 원본 native 전달",
      );
      await page.locator("#list-box-disabled").uncheck();
      for (const mode of ["none", "0", "1", "3"]) {
        await page.locator("#list-box-count").selectOption(mode);
        const clear = root.getByRole("button", {
          name: mode === "3" ? "전체 선택 해제" : "하나 선택 해제",
          exact: true,
        });
        await clear.waitFor();
        if (mode === "none")
          assert(
            (await root.locator("#list-box-selection-native").count()) === 1,
            "단일 해제 native 속성 전달",
          );
        else
          assert(
            (await root.locator("#list-box-selection-native").count()) === 0,
            "count 분기는 native rest 속성을 전달하지 않음",
          );
        await reset();
        await clear.focus();
        await clear.press("Enter");
        const clearEvents = (await events()).filter(
          (item) => item.name === "clear",
        );
        assert(
          clearEvents.length === 1 &&
            clearEvents[0].detail === "keydown" &&
            !clearEvents[0].prevented &&
            clearEvents[0].stopped,
          "선택 해제의 keyboard 원본 detail·modifier",
        );
        await reset();
        await clear.click();
        assert(
          (await events()).filter((item) => item.name === "clear").length ===
            1 && !(await events()).some((item) => item.name.endsWith("-click")),
          "해제 클릭은 원래 이벤트를 알리고 부모 전파를 막음",
        );
      }
      await page.locator("#list-box-readonly").check();
      assert(
        (await root
          .getByRole("button", {
            name: "전체 선택 해제",
            exact: true,
            includeHidden: true,
          })
          .getAttribute("aria-hidden")) === "true",
        "readonly 선택 해제는 접근성 트리에서 숨김",
      );
      await page.locator("#list-box-readonly").uncheck();
      for (const [size, expected] of [
        ["xs", 24],
        ["sm", 32],
        ["lg", 48],
        ["xl", 48],
      ]) {
        await page.locator("#list-box-size").selectOption(size);
        await page.waitForFunction(
          (height) =>
            Math.abs(
              document
                .querySelector("#list-box-subject")
                .getBoundingClientRect().height - height,
            ) < 1,
          expected,
        );
        assert(
          Math.abs((await root.boundingBox()).height - expected) < 1,
          `ListBox ${size} 높이`,
        );
      }
      await page.locator("#list-box-invalid").check();
      await page.locator("#list-box-warn").check();
      assert(
        (await page.locator("#list-box-error").textContent()) ===
          "원본 오류 메시지" &&
          (await page.locator("#list-box-warning").count()) === 0,
        "invalid 메시지 우선",
      );
      await page.locator("#list-box-invalid").uncheck();
      assert(
        (await page.locator("#list-box-warning").textContent()) ===
          "원본 경고 메시지",
        "warn 메시지",
      );
      await page.locator("#list-box-warn").uncheck();
      await page.locator("#list-box-wrap").check();
      if (!(await state()).open) await activate("list-box-open");
      assert(
        (await page.locator("#list-item-gamma").boundingBox()).height > 48,
        "wrapOptions의 실제 긴 내용 높이",
      );
      await page.locator("#list-box-wrap").uncheck();
      await page.waitForFunction(
        () =>
          !!document
            .querySelector("#list-item-gamma [data-list-box-option]")
            ?.getAttribute("title"),
      );
      await page.locator("#list-box-hide-gamma").check();
      assert(
        (await page.locator("#list-item-gamma").getAttribute("hidden")) !==
          null,
        "hidden의 실제 native 속성",
      );
      await page.locator("#list-box-hide-gamma").uncheck();
      await page.locator("#list-box-portal").check();
      await page.waitForFunction(
        () =>
          !!document.querySelector(
            "[data-floating-portal] #menu-list-box-field",
          ),
      );
      assert((await state()).menu === "DIV", "포털 이후에도 실제 메뉴 ref");
      await page.locator("#list-box-align").selectOption("end");
      assert(
        await menu.evaluate(
          (node) =>
            ["flex-end", "flow-end"].includes(
              getComputedStyle(node.parentElement).justifyContent,
            ) && getComputedStyle(node).position === "static",
        ),
        "포털 align=end의 host와 정적 메뉴",
      );
      await activate("list-box-toggle-mount");
      assert(
        (await page.locator("[data-floating-portal]").count()) === 0 &&
          (await menu.count()) === 0,
        "열린 포털 장착 해제 cleanup",
      );
      await activate("list-box-toggle-mount");
      await page.locator("#list-box-portal").uncheck();
      await activate("list-box-standalone-toggle");
      assert(
        await page
          .locator("#list-box-standalone")
          .evaluate((node) => node.hasAttribute("data-list-box-highlighted")),
        "cursor 없는 독립 highlighted",
      );
      await page.evaluate(() => (document.documentElement.dir = "rtl"));
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
        "RTL 가로 넘침 없음",
      );
      await page.evaluate(() => (document.documentElement.dir = "ltr"));
      await field.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `output/playwright/list-box-${width}-${theme}.png`,
        fullPage: false,
      });
      results.push({ width, theme, native: true, cursor: true, portal: true });
    }
  assert(errors.length === 0, errors.join("\n"));
  return { results, errors };
}
