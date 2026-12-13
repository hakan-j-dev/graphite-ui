// ComboBox 전체 계약의 값·입력·키보드·폼·측정 창과 포털을 여섯 조건에서 조작한다.
export default async function checkComboBox(page) {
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
  const activate = async (id) => {
    const node = page.locator(`#${id}`);
    await node.focus();
    await node.press("Enter");
  };
  const state = async () =>
    JSON.parse(await page.locator("#combo-state").textContent());
  const events = async () =>
    JSON.parse(await page.locator("#combo-events").textContent());
  const selectionEvents = async () =>
    (await events()).filter((event) =>
      ["select", "clear", "close"].includes(event.type),
    );
  const resetEvents = async () => activate("combo-reset-events");
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=combo-box",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const field = page.locator("#combo-subject");
      await field.waitFor();
      assert(
        (await field.getAttribute("data-native")) === "combo-input" &&
          (await field.getAttribute("title")) === "네이티브 input 속성",
        "네이티브 input 속성 전달",
      );
      assert(
        (await state()).ref === "INPUT" && !(await state()).open,
        "입력 ref와 초기 열림",
      );
      // 메뉴 바깥을 클릭하지 않고 부모가 값을 바꾸는 상황을 재현한다.
      for (const mode of ["disabled", "readonly"]) {
        await field.click();
        assert((await state()).open, "메뉴 전환 전 열림");
        const flag = page.locator("#combo-" + mode);
        await flag.evaluate((n) => {
          n.checked = true;
          n.dispatchEvent(new Event("change", { bubbles: true }));
        });
        const item = page.getByRole("option", { name: "Alpha", exact: true });
        if (await item.isVisible()) await item.click();
        const result = await state();
        assert(
          result[mode] &&
            !result.open &&
            result.selectedId === undefined &&
            !(await selectionEvents()).length,
          mode + " 전환 시 선택 없이 닫기",
        );
        await flag.uncheck();
      }
      await field.focus();
      await field.press("ArrowDown");
      assert(
        (await state()).listRef === "DIV" &&
          (await field.getAttribute("aria-activedescendant")).endsWith(
            "-alpha",
          ),
        "메뉴 ref·처음 방향키",
      );
      await field.press("ArrowDown");
      assert(
        (await field.getAttribute("aria-activedescendant")).endsWith("-beta"),
        "비활성 항목 키보드 발견",
      );
      await field.press("Enter");
      assert(
        (await state()).open && (await state()).selectedId === undefined,
        "비활성 항목 Enter 차단",
      );
      await field.press("ArrowDown");
      await field.press("Enter");
      assert(
        (await state()).selectedId === "apricot" &&
          (await state()).value === "Apricot" &&
          !(await state()).open,
        "키보드 선택·텍스트 바인딩",
      );
      assert(
        (await selectionEvents()).filter((event) => event.type === "select")
          .length === 1,
        "선택 이벤트 한 번",
      );
      assert(
        (await page.locator("#combo-form-data").textContent()) === "",
        "입력 Enter는 폼을 제출하지 않음",
      );
      await resetEvents();
      await activate("combo-alpha");
      assert(
        (await state()).selectedId === "alpha" &&
          (await selectionEvents()).filter((event) => event.type === "select")
            .length === 1,
        "외부 selectedId도 원본 select를 알림",
      );
      await activate("combo-disabled-id");
      assert(
        (await state()).selectedId === "beta" &&
          (await state()).value === "Beta disabled",
        "외부 비활성 ID를 임의 거부하지 않음",
      );
      await activate("combo-unknown-id");
      assert(
        (await state()).selectedId === "unknown" &&
          (await state()).value === "",
        "외부 미등록 ID와 표시 값 소유권 분리",
      );
      await activate("combo-alpha");
      await activate("combo-submit");
      assert(
        (await page.locator("#combo-form-data").textContent()) ===
          JSON.stringify([["selectionText", "Alpha"]]),
        "폼은 ID가 아닌 선택 텍스트를 제출",
      );
      await resetEvents();
      await page
        .getByRole("button", { name: "검증 선택 해제", exact: true })
        .click();
      assert(
        (await state()).value === "" &&
          (await state()).selectedId === undefined &&
          (await field.evaluate((node) => node === document.activeElement)),
        "해제와 입력 포커스",
      );
      assert(
        (await selectionEvents()).map((event) => event.type).join() === "clear",
        "해제 컨트롤만 clear를 알림",
      );
      await page.waitForFunction(
        () =>
          document
            .querySelector("#combo-subject")
            .closest(".cf-combo-box-wrapper")
            .querySelector('[role="status"]').textContent ===
          "검증 선택이 해제되었습니다.",
      );
      await activate("combo-alpha");
      await resetEvents();
      await activate("combo-clear-no-focus");
      assert(
        (await page
          .locator("#combo-clear-no-focus")
          .evaluate((node) => node === document.activeElement)) &&
          (await selectionEvents()).length === 0,
        "메서드 clear는 포커스 옵션을 따르고 가짜 이벤트가 없음",
      );
      await activate("combo-clear-open");
      assert((await state()).open, "clear({open:true})");
      await field.press("ArrowDown");
      await field.press("Tab");
      assert(
        (await state()).selectedId === "alpha" && !(await state()).open,
        "Tab은 keyboard highlight를 먼저 확정",
      );
      await field.focus();
      await field.press("Alt+ArrowDown");
      await resetEvents();
      await field.focus();
      await field.press("Escape");
      assert(
        (await state()).value === "" &&
          (await state()).selectedId === undefined &&
          !(await state()).open,
        "Escape 선택·입력 초기화",
      );
      assert(
        (await selectionEvents()).every((event) => event.type === "close"),
        "Escape는 clear/select를 만들지 않음",
      );
      await field.fill("aLpHa");
      await field.press("Enter");
      assert(
        (await state()).selectedId === "alpha" &&
          (await state()).value === "Alpha",
        "대소문자 무관 typed match",
      );
      await activate("combo-clear");
      await field.fill("Delta");
      await field.press("Alt+ArrowUp");
      await field.press("Home");
      assert(
        !(await state()).open && (await field.inputValue()) === "Delta",
        "닫힌 Home은 메뉴·검색어를 바꾸지 않는 네이티브 조작",
      );
      await field.press("End");
      assert(
        await field.evaluate(
          (node) => node.selectionStart === node.value.length,
        ),
        "닫힌 End caret",
      );
      await field.press("Alt+ArrowDown");
      await field.press("Enter");
      assert(
        (await state()).selectedId === "delta",
        "대소문자 무관 typed match 확정",
      );
      await page.locator("#combo-typeahead").check();
      await activate("combo-clear");
      await field.fill("a");
      await page.waitForFunction(
        () => document.querySelector("#combo-subject").value === "a",
      );
      assert(
        (await state()).value === "a" &&
          (await field.evaluate(
            (node) => node.selectionStart === 1 && node.selectionEnd === 1,
          )),
        "고정 원본 Svelte 5 실행은 접미 제안을 유지하지 않고 편집 값을 보존",
      );
      assert(
        (await field.getAttribute("aria-autocomplete")) === "both",
        "inline-both 접근성",
      );
      await field.press("ArrowRight");
      assert(
        (await state()).value === "a" &&
          (await state()).selectedId === undefined &&
          (await state()).open &&
          (await field.evaluate(
            (node) => node.selectionStart === node.selectionEnd,
          )),
        "투영된 접미어가 없는 ArrowRight는 값을 선택하거나 닫지 않음",
      );
      await field.fill("Alpha");
      await field.press("Tab");
      assert(
        (await state()).selectedId === "alpha",
        "typeahead의 정확한 표시값 Tab 선택",
      );
      await page.locator("#combo-filter").selectOption("contains");
      await activate("combo-clear");
      await field.fill("pi");
      assert(
        (await field.inputValue()) === "pi",
        "contains 일치는 잘못된 접미 제안을 붙이지 않음",
      );
      await field.press("Escape");
      await page.locator("#combo-typeahead").uncheck();
      await page.locator("#combo-filter").selectOption("none");
      await page.locator("#combo-first-match").check();
      await field.fill("A");
      assert(
        (await field.getAttribute("aria-activedescendant")).endsWith("-alpha"),
        "첫 활성 일치 자동 강조",
      );
      await field.press("ArrowDown");
      assert(
        (await field.getAttribute("aria-activedescendant")).endsWith("-beta"),
        "자동 강조가 다음 키보드 이동을 되돌리지 않음",
      );
      await field.press("ArrowDown");
      await field.press("Tab");
      await page.locator("#combo-first-match").uncheck();
      await page.locator("#combo-filter").selectOption("contains");
      await page.locator("#combo-filter-mode").selectOption("hide");
      await activate("combo-clear");
      await field.fill("");
      if (!(await state()).open) await field.click();
      await page
        .locator("#combo-subject-alpha")
        .evaluate((node) => (window.__comboKeptAlpha = node));
      await field.fill("감마");
      assert(
        (await page.locator("#menu-combo-subject [role=option]").count()) ===
          5 &&
          (await page
            .locator("#combo-subject-alpha")
            .getAttribute("hidden")) !== null,
        "hide는 실제 옵션 DOM을 유지",
      );
      await field.fill("");
      assert(
        await page
          .locator("#combo-subject-alpha")
          .evaluate((node) => node === window.__comboKeptAlpha),
        "숨겼던 옵션 인스턴스 유지",
      );
      await field.fill("a");
      await page.waitForFunction(
        () =>
          document
            .querySelector("#combo-subject")
            .closest(".cf-combo-box-wrapper")
            .querySelector('[role="status"]').textContent === "검증 결과 4개",
      );
      await field.fill("ZZZ");
      await page.waitForFunction(
        () =>
          document
            .querySelector("#combo-subject")
            .closest(".cf-combo-box-wrapper")
            .querySelector('[role="status"]').textContent === "검증 결과 0개",
      );
      await field.fill("Al");
      await field.press("Escape");
      await page.waitForTimeout(900);
      assert(
        await field.evaluate(
          (node) =>
            !node
              .closest(".cf-combo-box-wrapper")
              .querySelector('[role="status"]')
              .textContent.includes("검증 결과"),
        ),
        "닫힌 뒤 지연 결과 안내 취소",
      );
      await page.locator("#combo-filter-mode").selectOption("remove");
      await page.locator("#combo-filter").selectOption("none");
      await page.locator("#combo-clear-filter").check();
      await activate("combo-alpha");
      await activate("combo-open");
      assert(
        (await state()).value === "",
        "clearFilterOnOpen은 현재 선택 텍스트를 잠시 비움",
      );
      await activate("combo-close");
      assert(
        (await state()).value === "Alpha",
        "선택 없이 닫으면 이전 선택 복원",
      );
      await page.locator("#combo-clear-filter").uncheck();
      await page.locator("#combo-select-text").check();
      await field.focus();
      await page.waitForFunction(() => {
        const node = document.querySelector("#combo-subject");
        return (
          node.selectionStart === 0 && node.selectionEnd === node.value.length
        );
      });
      await page.locator("#combo-select-text").uncheck();
      await activate("combo-clear");
      await page.locator("#combo-custom-value").check();
      await field.fill("직접 입력");
      await field.press("Tab");
      assert(
        (await state()).selectedId === undefined &&
          (await state()).value === "직접 입력",
        "custom value 소유",
      );
      await page.locator("#combo-custom-value").uncheck();
      await page.locator("#combo-alternate-form").check();
      await activate("combo-alpha");
      await activate("combo-alt-submit");
      assert(
        (await state()).form === "combo-alt-form" &&
          (await page.locator("#combo-form-data").textContent()) ===
            JSON.stringify([["selectionText", "Alpha"]]),
        "동적으로 바뀐 owning form",
      );
      await activate("combo-alt-reset");
      await page.waitForFunction(() => {
        const current = JSON.parse(
          document.querySelector("#combo-state").textContent,
        );
        return current.value === "" && current.selectedId === undefined;
      });
      assert(
        (await state()).value === "" &&
          (await state()).selectedId === undefined,
        "CSR input의 실제 빈 defaultValue reset",
      );
      await activate("combo-alpha");
      await page.locator("#combo-prevent-reset").check();
      await resetEvents();
      await activate("combo-alt-reset");
      assert(
        (await state()).value === "Alpha" &&
          (await state()).selectedId === "alpha" &&
          (await selectionEvents()).length === 0,
        "취소된 reset은 상태와 이벤트를 보존",
      );
      await page.locator("#combo-prevent-reset").uncheck();
      await page.locator("#combo-alternate-form").uncheck();
      await page.locator("#combo-snippets").check();
      await activate("combo-open");
      assert(
        (await page.locator("[data-combo-label-slot]").count()) === 1 &&
          (await page.locator("[data-combo-slot]").count()) === 5,
        "레이블·기본·양쪽 아이콘 snippet",
      );
      await field.press("ArrowDown");
      assert(
        (await page
          .locator('[data-combo-slot][data-highlighted="true"]')
          .count()) === 1,
        "HighlightSlot이 현재 cursor를 전달",
      );
      await field.press("Escape");
      for (const [size, height] of [
        ["xs", 24],
        ["sm", 32],
        ["lg", 48],
        ["xl", 48],
      ]) {
        await page.locator("#combo-size").selectOption(size);
        await page.waitForFunction(
          (expected) =>
            Math.abs(
              document.querySelector("#combo-subject").getBoundingClientRect()
                .height - expected,
            ) < 1,
          height,
        );
        assert(
          Math.abs((await field.boundingBox()).height - height) < 1,
          `크기 ${size}`,
        );
      }
      await page.locator("#combo-invalid").check();
      await page.locator("#combo-warn").check();
      assert(
        (await page.locator("#error-combo-subject").count()) === 1 &&
          (await field.getAttribute("aria-errormessage")),
        "invalid가 warn보다 우선",
      );
      await page.locator("#combo-disabled").check();
      assert(
        (await field.isDisabled()) &&
          !(await field.getAttribute("aria-errormessage")),
        "disabled는 검증을 숨김",
      );
      await page.locator("#combo-disabled").uncheck();
      await page.locator("#combo-readonly").check();
      assert(
        (await field.getAttribute("readonly")) !== null &&
          !(await field.getAttribute("aria-errormessage")),
        "readonly 검증 숨김",
      );
      await page.locator("#combo-readonly").uncheck();
      await page.locator("#combo-invalid").uncheck();
      await page.locator("#combo-warn").uncheck();
      await page.locator("#combo-fluid").check();
      await page.waitForFunction(
        () =>
          Math.abs(
            document
              .querySelector("#combo-subject")
              .closest("[data-list-box]")
              .getBoundingClientRect().height - 64,
          ) < 1,
      );
      assert(
        Math.abs(
          (await field.evaluate(
            (node) =>
              node.closest("[data-list-box]").getBoundingClientRect().height,
          )) - 64,
        ) < 1,
        "Fluid 바깥 높이",
      );
      await field.click();
      assert(
        (
          await page
            .locator("#menu-combo-subject [role=option]")
            .first()
            .boundingBox()
        ).height === 64,
        "Fluid 비condensed 행",
      );
      await field.press("Escape");
      await page.locator("#combo-condensed").check();
      await field.click();
      assert(
        (
          await page
            .locator("#menu-combo-subject [role=option]")
            .first()
            .boundingBox()
        ).height === 40,
        "Fluid condensed 행",
      );
      await field.press("Escape");
      await page.locator("#combo-fluid").uncheck();
      const virtual = page.locator("#combo-virtual");
      await virtual.focus();
      await virtual.press("ArrowDown");
      await page.waitForFunction(() =>
        document
          .querySelector("#combo-virtual")
          .getAttribute("aria-activedescendant")
          ?.endsWith("item-900"),
      );
      assert(
        (await page.locator("#menu-combo-virtual [role=option]").count()) <= 18,
        "천 개 항목 실제 가상 DOM",
      );
      // 앞선 Fluid 크기 전환과 포커스에 따른 문서 위치가 정착한 뒤 메뉴 키보드 동작을 비교한다.
      await page.evaluate(async () => {
        const frame = () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
        await frame();
        await Promise.all(
          document
            .getAnimations()
            .filter(
              (animation) =>
                animation.effect?.getTiming().iterations !== Infinity,
            )
            .map((animation) => animation.finished.catch(() => {})),
        );
        await frame();
      });
      const documentScroll = await page.evaluate(() => window.scrollY);
      await virtual.press("End");
      await page.waitForFunction(
        () => !!document.getElementById("combo-virtual-item-999"),
      );
      const documentScrollAfter = await page.evaluate(() => window.scrollY);
      assert(
        documentScrollAfter === documentScroll,
        `키보드 scroll은 메뉴 내부만 이동: ${documentScroll} → ${documentScrollAfter}`,
      );
      await virtual.press("Enter");
      assert(
        JSON.parse(await page.locator("#combo-virtual-state").textContent())
          .virtualSelectedId === "item-999",
        "가상 목록 마지막 항목 선택",
      );
      await activate("combo-virtual-reduce");
      await virtual.focus();
      await virtual.press("ArrowDown");
      assert(
        (await page.locator("#menu-combo-virtual [role=option]").count()) > 0,
        "같은 배열 축소 후 빈 창 없음",
      );
      await activate("combo-virtual-push");
      await activate("combo-virtual-reorder");
      await virtual.press("Escape");
      await activate("combo-virtual-reset");
      await page.locator("#combo-virtual-wrap").check();
      await virtual.focus();
      await virtual.press("ArrowDown");
      await page.waitForFunction(() => {
        const input = document.querySelector("#combo-virtual"),
          item = document.getElementById(
            input.getAttribute("aria-activedescendant"),
          );
        if (!item) return false;
        const menu = document.querySelector("#menu-combo-virtual"),
          a = item.getBoundingClientRect(),
          b = menu.getBoundingClientRect();
        return a.top >= b.top - 1 && a.bottom <= b.bottom + 1;
      });
      assert(
        (await page.locator("#menu-combo-virtual [role=option]").count()) <= 18,
        "wrapOptions 실측 창과 선택 위치",
      );
      await virtual.press("Escape");
      await page.locator("#combo-virtual-mode").selectOption("off");
      await virtual.focus();
      await virtual.press("ArrowDown");
      assert(
        (await page.locator("#menu-combo-virtual [role=option]").count()) ===
          1000,
        "virtualize=false",
      );
      await virtual.press("Escape");
      await page.locator("#combo-virtual-mode").selectOption("zero");
      await virtual.focus();
      await virtual.press("ArrowDown");
      assert(
        (await page.locator("#menu-combo-virtual [role=option]").count()) ===
          1000,
        "0 추정 높이의 전체 목록 폴백",
      );
      await virtual.press("Escape");
      await activate("combo-modal-open");
      const modal = page.getByRole("dialog");
      await modal.waitFor();
      await page.evaluate(async () => {
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
        await Promise.all(
          document
            .getAnimations()
            .filter(
              (animation) =>
                animation.effect?.getTiming().iterations !== Infinity,
            )
            .map((animation) => animation.finished.catch(() => {})),
        );
      });
      const modalField = page.locator("#combo-modal");
      await modalField.focus();
      await modalField.press("ArrowDown");
      await page.waitForFunction(
        () =>
          !!document.querySelector("[data-floating-portal] #menu-combo-modal"),
      );
      assert(
        await modalField.evaluate(
          () =>
            document
              .querySelector("#menu-combo-modal")
              .closest("[data-floating-portal]").parentElement ===
            document.body,
        ),
        "공용 div Modal의 원본 body 포털",
      );
      await modalField.press("Enter");
      await modal
        .getByRole("button", { name: "Close the modal", exact: true })
        .click();
      await modal.waitFor({ state: "hidden" });
      await page.waitForFunction(
        () =>
          !document.querySelector("#menu-combo-modal") &&
          !document.querySelector("[data-floating-portal]"),
      );
      await page.evaluate(() => (document.documentElement.dir = "rtl"));
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
        "RTL 문서 가로 넘침 없음",
      );
      await page.evaluate(() => (document.documentElement.dir = "ltr"));
      await field.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `output/playwright/combo-box-${width}-${theme}.png`,
        fullPage: false,
      });
      results.push({
        width,
        theme,
        keyboard: true,
        forms: true,
        window: true,
        portal: true,
      });
    }
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.waitForFunction(
    () =>
      matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !document
        .querySelector("#combo-skeleton")
        .getAnimations({ subtree: true })
        .some((animation) => animation.playState === "running"),
  );
  assert(
    await page
      .locator("#combo-fluid-skeleton")
      .evaluate(
        (node) =>
          !node
            .getAnimations({ subtree: true })
            .some((animation) => animation.playState === "running"),
      ),
    "두 skeleton은 동작 줄이기를 따름",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  assert(errors.length === 0, errors.join("\n"));
  return { results, errors };
}
