// 독립 미리보기에서 두 표면의 표시, 조작과 접근성 계약을 확인한다.
export default async function checkActionSheet(page) {
  function assert(value, message) {
    if (!value) throw new Error(message);
  }

  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });

  const url =
    "http://127.0.0.1:5178/scripts/component-preview.html?component=action-sheet";
  const viewportHeight = 780;
  const mobileBreakpoint = 672;
  const maximumWidth = 384;
  const minimumRowHeight = 48;
  const near = (actual, expected) => Math.abs(actual - expected) <= 1;
  const root = page.locator("#action-sheet-example");
  const surface = root.locator("[data-action-sheet-surface]");
  const body = root.locator("[data-action-sheet-body]");
  const header = root.locator("[data-action-sheet-header]");
  const cancel = root.locator("[data-action-sheet-cancel]");
  const launcher = page.getByRole("button", { name: "작업 선택 열기" });
  const item = (name) => surface.getByRole("button", { name, exact: true });
  const link = (name) => surface.getByRole("link", { name, exact: true });
  const setting = (name) => page.getByLabel(name, { exact: true });
  const edit = page.getByTestId("action-sheet-edit");
  const longLabel = page.getByTestId("action-sheet-long-label");
  const state = async () =>
    JSON.parse(await page.getByTestId("action-sheet-state").textContent());
  const focused = (locator) =>
    locator.evaluate((element) => document.activeElement === element);
  const locked = () =>
    page.evaluate(() => document.body.style.overflow === "hidden");

  async function ready() {
    await page.waitForFunction(() => {
      const state = document.querySelector(
        '[data-testid="action-sheet-state"]',
      );
      return (
        state &&
        JSON.parse(state.textContent).events.includes("transition:true")
      );
    });
  }

  async function open() {
    await launcher.click();
    await ready();
    assert(
      (await state()).events[0] === "open" && (await locked()),
      "열기 이벤트와 배경 잠금",
    );
  }

  async function closed(trigger) {
    await surface.waitFor({ state: "detached" });
    const { open, events } = await state();
    assert(!open && !(await locked()), "닫기 상태와 배경 잠금 복원");
    assert(events.at(-1) === "transition:false", "퇴장 완료 이벤트");
    assert(
      events.filter((entry) => entry.startsWith("close:")).at(-1) ===
        `close:${trigger}:${trigger !== "programmatic"}`,
      `닫기 이유와 취소 가능 여부 ${trigger}`,
    );
  }

  async function validName(name, description) {
    await page.getByRole("dialog", { name, exact: true }).waitFor();
    const reference = await surface.getAttribute("aria-describedby");
    assert(
      description
        ? reference &&
            (await page.locator(`[id="${reference}"]`).textContent()) ===
              description
        : reference === null,
      "설명 참조와 실제 콘텐츠",
    );
  }

  async function tokenMatches(locator, property, token, pseudo = null) {
    return locator.evaluate(
      (element, { property, token, pseudo }) => {
        const probe = document.createElement("span");
        probe.style.color = `var(--cds-${token})`;
        element.append(probe);
        const expected = getComputedStyle(probe).color;
        probe.remove();
        return (
          getComputedStyle(element, pseudo).getPropertyValue(property) ===
          expected
        );
      },
      { property, token, pseudo },
    );
  }

  async function geometry(width) {
    const box = await surface.boundingBox();
    const expected = width < mobileBreakpoint ? width : maximumWidth;
    assert(
      near(box.width, expected) &&
        near(box.x, (width - expected) / 2) &&
        near(box.y + box.height, viewportHeight) &&
        box.height <= viewportHeight * 0.9 + 1,
      `하단 높이·중앙 정렬·너비 ${width}`,
    );
    for (const row of [edit, longLabel, cancel]) {
      assert(
        (await row.boundingBox()).height >= minimumRowHeight,
        "행 최소 높이 48px",
      );
    }
    assert(
      (await longLabel.boundingBox()).height >
        (await edit.boundingBox()).height,
      "긴 문구 줄바꿈",
    );
    assert(
      await body.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
      "본문 가로 넘침 없음",
    );
  }

  const checked = [];
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: viewportHeight });
    for (const theme of ["white", "g100"]) {
      for (const native of [false, true]) {
        await page.goto(url);
        await setting("테마").selectOption(theme);
        if (native) await setting("네이티브 표면").check();
        await open();
        await validName("파일 작업 선택", "파일에 적용할 작업을 선택하세요.");
        await geometry(width);
        assert(await focused(edit), "첫 활성 항목에 초기 포커스");
        assert(
          (await state()).root === "DIV" && (await state()).item === "A",
          "루트와 행 ref",
        );
        assert(
          await surface.evaluate(
            (element, native) =>
              native
                ? element.tagName === "DIALOG" && element.matches(":modal")
                : element.tagName === "DIV" && element.dataset.layer === "1",
            native,
          ),
          "선택한 대화상자 표면",
        );
        assert(
          await tokenMatches(
            native ? surface : root,
            "background-color",
            "overlay",
            native ? "::backdrop" : null,
          ),
          "배경 오버레이 토큰",
        );
        assert(
          await tokenMatches(edit, "color", "link-primary"),
          "기본 행 토큰",
        );
        assert(
          await tokenMatches(item("삭제"), "color", "button-danger-secondary"),
          "위험 행 토큰",
        );
        assert(
          await tokenMatches(item("비활성 버튼"), "color", "text-disabled"),
          "비활성 토큰",
        );
        assert(
          await tokenMatches(cancel, "background-color", "button-secondary"),
          "취소 행 토큰",
        );
        await cancel.click();
        await closed("cancel-button");
        assert(
          (await state()).events.slice(-3).join() ===
            "cancel,close:cancel-button:true,transition:false",
          "취소 이벤트 순서",
        );
        assert(await focused(launcher), "열기 조작으로 포커스 복귀");
        checked.push({ width, theme, native });
      }
    }
  }

  await page.setViewportSize({ width: 390, height: viewportHeight });
  await page.goto(url);
  await open();
  const motion = await surface.evaluate((element) => {
    const styles = getComputedStyle(element);
    return {
      duration: styles.transitionDuration,
      easing: styles.transitionTimingFunction,
    };
  });
  assert(
    motion.duration === "0.24s" &&
      motion.easing.replaceAll(" ", "") === "cubic-bezier(0,0,0.3,1)",
    "Carbon 진입 모션",
  );
  assert(
    await edit.evaluate((element) =>
      getComputedStyle(element).boxShadow.includes("inset"),
    ),
    "표준 색상 모드의 안쪽 포커스 표시",
  );
  await edit.hover();
  assert(
    await tokenMatches(edit, "background-color", "layer-hover"),
    "버튼 호버 토큰",
  );
  await page.mouse.down();
  assert(
    await tokenMatches(edit, "background-color", "layer-active"),
    "버튼 활성 토큰",
  );
  await page.mouse.move(4, 4);
  await page.mouse.up();
  assert((await state()).open, "시트 안에서 시작한 드래그 유지");
  await link("상세 정보 열기").hover();
  assert(
    await tokenMatches(
      link("상세 정보 열기"),
      "background-color",
      "layer-hover",
    ),
    "링크 호버 토큰",
  );
  await surface.evaluate((element) => {
    const root = element.closest("[data-action-sheet-root]");
    element.addEventListener(
      "transitionrun",
      (event) => {
        if (event.target === element && event.propertyName === "transform")
          root.dataset.exitEasing =
            getComputedStyle(element).transitionTimingFunction;
      },
      { once: true },
    );
  });
  await page.keyboard.press("Escape");
  await closed("escape-key");
  assert(
    (await root.getAttribute("data-exit-easing"))?.replaceAll(" ", "") ===
      "cubic-bezier(0.4,0.14,1,1)",
    "Carbon 퇴장 모션",
  );

  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await setting("방향").selectOption("rtl");
  await setting("긴 목록").check();
  await setting("머리글").selectOption("snippet");
  await setting("명시 접근성 이름").check();
  await setting("취소 행").selectOption("custom");
  await open();
  await validName("파일 작업", "파일에 적용할 작업을 선택하세요.");
  assert(
    (await surface.getAttribute("aria-labelledby")) === null &&
      (await header.getByRole("heading").textContent()) === "파일 작업 메뉴",
    "명시 접근성 이름이 스니펫 제목에 우선",
  );
  assert(
    await edit.evaluate((element) => {
      const styles = getComputedStyle(element);
      return (
        styles.direction === "rtl" &&
        styles.outlineStyle === "solid" &&
        styles.outlineWidth === "2px" &&
        element.querySelector("svg").getBoundingClientRect().right <=
          element.querySelector("span").getBoundingClientRect().left
      );
    }),
    "RTL 아이콘 순서와 강제 색상 포커스 윤곽",
  );
  assert(
    (await surface.evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    )) === "0s",
    "동작 줄이기",
  );
  assert((await cancel.textContent()).trim() === "취소", "사용자 취소 문구");
  assert(await item("비활성 버튼").isDisabled(), "네이티브 비활성 버튼");
  const disabledLink = link("비활성 링크");
  await disabledLink.dispatchEvent("click", {
    bubbles: true,
    cancelable: true,
  });
  assert(
    (await disabledLink.getAttribute("href")) === null &&
      !(await state()).events.includes("disabled-link"),
    "비활성 링크의 동작 차단",
  );
  const headerBox = await header.boundingBox();
  const cancelBox = await cancel.boundingBox();
  await page.keyboard.press("Shift+Tab");
  assert(await focused(cancel), "첫 항목에서 취소 행으로 Shift+Tab 순환");
  await page.keyboard.press("Tab");
  assert(await focused(edit), "취소 행에서 첫 항목으로 Tab 순환");
  await page.keyboard.press("ArrowDown");
  assert(await focused(link("상세 정보 열기")), "다음 활성 항목으로 이동");
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowUp");
  assert(await focused(cancel), "첫 항목에서 위 방향키로 취소 행에 순환");
  await page.keyboard.press("ArrowUp");
  assert(
    await focused(item("추가 작업 24")),
    "취소 행에서 마지막 액션으로 이동",
  );
  await page.keyboard.press("End");
  assert(await focused(cancel), "End는 마지막 활성 조작에 포커스");

  assert(
    (await body.evaluate(
      (element) =>
        element.scrollTop > 0 && element.scrollHeight > element.clientHeight,
    )) &&
      near((await header.boundingBox()).y, headerBox.y) &&
      near((await cancel.boundingBox()).y, cancelBox.y),
    "긴 목록에서 본문만 스크롤",
  );
  await item("설명 전환").click();
  await validName("파일 작업", null);
  await item("설명 전환").click();
  await validName("파일 작업", "파일에 적용할 작업을 선택하세요.");
  await longLabel.click();
  await link("기본 동작 취소").click();
  assert(
    (await state()).open &&
      (await state()).events.includes("keep-open") &&
      (await state()).events.includes("prevented") &&
      !page.url().includes("#prevented-link"),
    "closeOnSelect와 클릭 기본 동작 취소",
  );
  await item("프로그램에서 닫기").click();
  await closed("programmatic");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "none" });

  for (const native of [false, true]) {
    await page.goto(url);
    if (native) await setting("네이티브 표면").check();
    await setting("닫기 이벤트 취소").check();
    await open();
    await page.keyboard.press("Escape");
    await cancel.click();
    await edit.click();
    await page.mouse.click(4, 4);
    assert(
      (await state()).open &&
        (await state()).events.slice(-6).join() ===
          "close:escape-key:true,cancel,close:cancel-button:true,edit,close:item-select:true,close:outside-click:true",
      "사용자 닫기의 취소 계약",
    );
    await item("프로그램에서 닫기").click();
    await closed("programmatic");

    await setting("닫기 이벤트 취소").uncheck();
    await setting("바깥 닫기 차단").check();
    await setting("초기 포커스").selectOption("selector");
    await setting("복귀 대상 지정").check();
    await open();
    assert(await focused(link("상세 정보 열기")), "명시 선택자 초기 포커스");
    await page.mouse.click(4, 4);
    assert(
      (await state()).open && (await state()).events.length === 2,
      "바깥 닫기 차단",
    );
    await page.keyboard.press("Escape");
    await closed("escape-key");
    assert(
      await focused(page.getByRole("button", { name: "지정된 복귀 대상" })),
      "지정한 복귀 포커스",
    );

    await setting("바깥 닫기 차단").uncheck();
    await setting("초기 포커스").selectOption("marked");
    await open();
    assert(await focused(item("삭제")), "기본 표식 초기 포커스");
    await page.mouse.click(4, 4);
    await closed("outside-click");

    await setting("초기 포커스").selectOption("none");
    await setting("머리글").selectOption("none");
    await setting("명시 접근성 이름").check();
    await setting("취소 행").selectOption(native ? "hidden" : "empty");
    await open();
    await validName("파일 작업", null);
    assert(
      (await header.count()) === 0 && (await cancel.count()) === 0,
      "머리글·취소 행 생략",
    );
    if (!native) assert(await focused(launcher), "null 초기 포커스 생략");
    await link("상세 정보 열기").click();
    await closed("item-select");
    assert(
      page.url().endsWith("#action-sheet-link-target"),
      "활성 링크의 기본 이동",
    );

    await open();
    await item("열린 시트 제거").click();
    await root.waitFor({ state: "detached" });
    assert(!(await locked()), "언마운트 시 배경 스크롤 복원");
  }

  const boundaries = [671, 672];
  for (const width of boundaries) {
    await page.setViewportSize({ width, height: viewportHeight });
    await page.goto(`${url}&initial`);
    await ready();
    await geometry(width);
    assert(await focused(edit), "처음 열린 시트의 초기 포커스");
    await page.keyboard.press("Escape");
    await closed("escape-key");
  }

  assert(!errors.length, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return {
    checked,
    boundaries,
    rtl: true,
    forcedColors: true,
    reducedMotion: true,
    errors,
  };
}
