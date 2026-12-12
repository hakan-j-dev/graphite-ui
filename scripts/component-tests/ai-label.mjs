// AI 표시와 설명·작업·되돌리기, 원본의 정적·자동 배치와 이벤트를 실제 Chromium에서 확인한다.
export default async function checkAILabel(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const near = (left, right, tolerance = 1.5) =>
    Math.abs(left - right) < tolerance;
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const native = () => page.getByTestId("ai-inner-root");
  const trigger = () => native().locator(".cf-ai-label__button");
  const panel = () => native().locator(".cf-ai-label-content");
  const caret = () => native().locator(".cf-ai-label-caret");
  const button = (name) => page.getByRole("button", { name, exact: true });
  const checkbox = (name) => page.getByRole("checkbox", { name, exact: true });
  const select = (name, value) =>
    page.getByRole("combobox", { name, exact: true }).selectOption(value);
  const frames = () =>
    page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  async function isOpen(value) {
    await page.waitForFunction(
      (expected) =>
        document
          .querySelector('[data-testid="ai-inner-root"] .cf-ai-label__button')
          ?.getAttribute("aria-expanded") === String(expected),
      value,
    );
    await panel().waitFor({ state: value ? "visible" : "hidden" });
    await frames();
  }
  async function close() {
    const point = await native().evaluate((node) =>
      [
        [2, 2],
        [innerWidth - 2, 2],
        [2, innerHeight - 2],
        [innerWidth - 2, innerHeight - 2],
      ].find(([x, y]) => !node.contains(document.elementFromPoint(x, y))),
    );
    assert(point, "화면에 설명 밖의 포인터 위치가 있다");
    await page.mouse.click(point[0], point[1]);
    await isOpen(false);
  }
  async function open() {
    if ((await trigger().getAttribute("aria-expanded")) !== "true")
      await trigger().click();
    await isOpen(true);
  }
  async function measured() {
    return native().evaluate((node) => {
      const trigger = node.querySelector(".cf-ai-label__button"),
        panel = node.querySelector(".cf-ai-label-content"),
        caret = node.querySelector(".cf-ai-label-caret");
      const rect = (element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x, y, width, height };
      };
      return {
        trigger: rect(trigger),
        panel: rect(panel),
        caret: rect(caret),
        align: node.dataset.align,
        position: getComputedStyle(panel).position,
        rootPosition: getComputedStyle(node).position,
      };
    });
  }
  const reports = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=ai-label",
      );
      await select("테마", theme);
      await trigger().waitFor();
      await isOpen(false);
      assert(
        (await trigger().getAttribute("aria-label")) === "AI Show information",
        "이전 기본 접근 이름은 현재 aria-label보다 우선한다",
      );
      assert(
        (await native().getAttribute("title")) === "내부 루트",
        "네이티브 속성은 내부 root에 전달한다",
      );
      assert(
        await native().evaluate(
          (node) =>
            node.parentElement.tagName === "DIV" &&
            node.parentElement.classList.contains("custom-ai-outer") &&
            node.parentElement.id !== node.id,
        ),
        "class와 ref의 바깥 DIV와 내부 native id를 구분한다",
      );
      assert(
        (await page.getByTestId("ai-state").textContent()).includes("참조 DIV"),
        "외부 ref는 바깥 DIV다",
      );
      assert(
        (await page.locator('[id^="ignored-"]').count()) === 0 &&
          (await page.getByTestId("unused-ai-content").count()) === 0,
        "선언 전용 prop과 본문·작업의 전달하지 않는 native 속성을 보존한다",
      );
      const sizes = await page.getByTestId("ai-sizes").evaluate((root) =>
        [...root.children].map((row) => ({
          size: row.getAttribute("data-size"),
          buttons: [...row.querySelectorAll(".cf-ai-label__button")].map(
            (node) => {
              const s = getComputedStyle(node),
                r = node.getBoundingClientRect(),
                dot = getComputedStyle(
                  node.querySelector(".cf-ai-label__text"),
                  "::before",
                );
              return {
                width: r.width,
                height: r.height,
                font: parseFloat(s.fontSize),
                line: s.lineHeight,
                weight: s.fontWeight,
                letter: s.letterSpacing,
                dot: dot.width,
              };
            },
          ),
        })),
      );
      for (let index = 0; index < sizes.length; index++) {
        const row = sizes[index],
          normal = row.buttons[0],
          inline = row.buttons[1];
        assert(
          normal.width === [16, 20, 24, 32, 40, 48, 64][index] &&
            normal.height === normal.width,
          `원본 일곱 정사각 크기 ${row.size}`,
        );
        assert(
          normal.font === [9, 12, 12, 16, 16, 16, 20][index] &&
            normal.line === `${[12, 16, 16, 21, 21, 21, 26][index]}px` &&
            normal.weight === "600" &&
            normal.letter === "normal",
          `원본 크기별 글자 ${row.size}`,
        );
        assert(
          inline.font === (index < 4 ? 12 : index === 4 ? 14 : 16) &&
            inline.line === "normal" &&
            inline.dot === (index < 5 ? "4px" : "8px"),
          `inline 정규화와 점 크기 ${row.size}`,
        );
      }
      const paintControl = () =>
        trigger().evaluate((node) => {
          const probe = document.createElement("span");
          document.body.append(probe);
          const color = (token) => {
            probe.style.color = `var(${token})`;
            return getComputedStyle(probe).color;
          };
          const s = getComputedStyle(node);
          const result = {
            background: s.backgroundColor,
            color: s.color,
            border: s.borderColor,
            shadow: s.boxShadow,
            active: node.matches(":active"),
            focus: color("--cds-focus"),
            focusInset: color("--cds-focus-inset"),
            borderInverse: color("--cds-border-inverse"),
            inverseText: color("--cds-text-inverse"),
            secondaryText: color("--cds-text-secondary"),
            secondaryIcon: color("--cds-icon-secondary"),
          };
          probe.remove();
          return result;
        });
      for (const size of ["mini", "2xs", "sm"])
        for (const mode of ["default", "inline", "inline-content"]) {
          await select("AI 크기", size);
          await select("AI 형태", mode === "default" ? "default" : "inline");
          await page
            .getByRole("textbox", { name: "AI 추가 설명", exact: true })
            .fill(mode === "inline-content" ? "추가 설명" : "");
          await trigger().scrollIntoViewIfNeeded();
          await page.mouse.move(0, 0);
          await trigger().focus();
          await page.waitForTimeout(100);
          let paint = await paintControl();
          assert(
            paint.border === paint.focus &&
              (mode === "inline"
                ? paint.shadow === "none"
                : paint.shadow.includes(
                    `${paint.focus} 0px 0px 0px 1px inset`,
                  )),
            `실제 focus 경계·그림자 ${size}/${mode}: ${JSON.stringify(paint)}`,
          );
          await page.getByTestId("ai-outside").focus();
          await trigger().hover();
          await page.waitForTimeout(100);
          paint = await paintControl();
          assert(
            mode === "default"
              ? paint.background === paint.borderInverse &&
                  paint.color === paint.inverseText
              : paint.background === "rgba(0, 0, 0, 0)" &&
                  paint.color === paint.secondaryText &&
                  paint.border === paint.secondaryIcon,
            `실제 hover 색상 ${size}/${mode}: ${JSON.stringify(paint)}`,
          );
          await page.mouse.down();
          await page.waitForTimeout(100);
          paint = await paintControl();
          assert(
            paint.active &&
              (mode === "inline"
                ? paint.shadow === "none"
                : mode === "inline-content"
                  ? paint.shadow.includes(
                      `${paint.focus} 0px 0px 0px 1px inset`,
                    )
                  : size === "sm"
                    ? paint.shadow.includes(
                        `${paint.focus} 0px 0px 0px 1px inset`,
                      ) &&
                      paint.shadow.includes(
                        `${paint.focusInset} 0px 0px 0px 2px inset`,
                      )
                    : paint.shadow.includes(
                        `${paint.focusInset} 0px 0px 0px 1px inset`,
                      ) &&
                      !paint.shadow.includes(
                        `${paint.focus} 0px 0px 0px 1px inset`,
                      )),
            `실제 hover+active 그림자 ${size}/${mode}: ${JSON.stringify(paint)}`,
          );
          await page.mouse.up();
          await close();
        }
      await select("AI 크기", "xs");
      await select("AI 형태", "default");
      await page
        .getByRole("textbox", { name: "AI 추가 설명", exact: true })
        .fill("");
      await trigger().hover();
      await page.waitForTimeout(120);
      await isOpen(false);
      await trigger().focus();
      await isOpen(false);
      await trigger().press("Enter");
      await isOpen(true);
      assert(
        await trigger().evaluate((node) => document.activeElement === node),
        "Enter로 열어도 포커스는 트리거에 남는다",
      );
      const contentId = await trigger().getAttribute("aria-controls");
      assert(
        contentId &&
          (await trigger().getAttribute("aria-describedby")) === contentId &&
          (await page.locator(`[id="${contentId}"]`).count()) === 1,
        "열린 내용은 생성 ID와 설명 관계로 연결한다",
      );
      const paint = await panel().evaluate((node) => {
        const s = getComputedStyle(node),
          body = getComputedStyle(node.querySelector(".cf-toggletip-content")),
          actions = getComputedStyle(
            node.querySelector(".cf-ai-label-actions"),
          );
        return {
          background: s.backgroundImage,
          border: s.borderWidth,
          radius: s.borderRadius,
          shadow: s.boxShadow,
          padding: body.padding,
          max: body.maxInlineSize,
          gap: body.rowGap,
          actions: {
            justify: actions.justifyContent,
            gap: actions.columnGap,
            blur: actions.backdropFilter,
            background: actions.backgroundColor,
            width: actions.width,
          },
          buttons: [
            ...node.querySelectorAll(".cf-ai-label-actions button"),
          ].map((button) => ({
            text: button.textContent.trim(),
            order: getComputedStyle(button).order,
            radius: getComputedStyle(button).borderEndEndRadius,
          })),
        };
      });
      assert(
        paint.background.split("linear-gradient").length === 5 &&
          paint.border === "1px" &&
          paint.radius === "8px" &&
          paint.shadow.includes("inset"),
        "원본의 네 겹 AI 배경·경계·모서리·그림자를 유지한다",
      );
      assert(
        paint.padding === "24px 24px 80px" &&
          paint.max === "320px" &&
          paint.gap === "16px",
        "원본 AI 본문 치수와 작업 공간을 유지한다",
      );
      assert(
        ["flex-end", "flow-end"].includes(paint.actions.justify) &&
          paint.actions.gap === "0px" &&
          paint.actions.blur === "blur(85px)" &&
          paint.actions.background === "rgba(0, 0, 0, 0.01)" &&
          paint.buttons[0].order === "1" &&
          paint.buttons[0].radius === "7px",
        "작업 영역은 공유 Footer와 Button에서 원본 배치·포커스·주요 버튼 모서리를 적용한다",
      );
      await trigger().press("Tab");
      assert(
        await native()
          .getByRole("link", { name: "근거 보기" })
          .evaluate((node) => document.activeElement === node),
        "첫 Tab은 본문 링크로 이동한다",
      );
      await native().getByRole("link").press("Tab");
      const input = native().getByRole("textbox", { name: "AI 본문 입력" });
      assert(
        await input.evaluate((node) => document.activeElement === node),
        "본문의 네이티브 입력에 접근한다",
      );
      await input.fill("사용자가 편집한 설명");
      await input.press("Tab");
      assert(
        await native()
          .getByRole("button", { name: "적용", exact: true })
          .evaluate((node) => document.activeElement === node),
        "작업의 DOM 순서를 유지한다",
      );
      await native().getByRole("button", { name: "적용", exact: true }).click();
      await isOpen(true);
      assert(
        (await page.getByTestId("ai-state").textContent()).includes("작업 1"),
        "작업은 호출자 콜백만 실행하고 자동으로 닫지 않는다",
      );
      await native().getByRole("button", { name: "수정", exact: true }).focus();
      await native()
        .getByRole("button", { name: "수정", exact: true })
        .press("Tab");
      await isOpen(false);
      assert(
        await page
          .getByTestId("ai-outside")
          .evaluate((node) => document.activeElement === node),
        "마지막 Tab으로 밖에 나가면 닫는다",
      );
      await open();
      await native().locator("p").first().click();
      await isOpen(true);
      await input.focus();
      const prevented = await input.evaluate(
        (node) =>
          !node.dispatchEvent(
            new KeyboardEvent("keydown", {
              key: "Escape",
              bubbles: true,
              cancelable: true,
            }),
          ),
      );
      await isOpen(false);
      assert(
        !prevented &&
          (await trigger().evaluate((node) => document.activeElement === node)),
        "Escape는 전파만 막고 기본 동작을 취소하지 않으며 포커스를 돌린다",
      );
      await trigger().press(" ");
      await isOpen(true);
      await page.evaluate(() => window.dispatchEvent(new Event("blur")));
      await isOpen(false);
      await open();
      const beforeClick = await page.getByTestId("ai-state").textContent();
      await page.getByTestId("ai-outside").evaluate((node) => node.click());
      await isOpen(true);
      assert(
        (await page.getByTestId("ai-state").textContent()) !== beforeClick,
        "프로그램 click은 닫기 요청만 알린다",
      );
      await close();
      await checkbox("Skeleton 본문").check();
      await open();
      const skeletonPalette = async () =>
        page.getByTestId("ai-skeleton").evaluate((node) => {
          const probe = document.createElement("span");
          document.body.append(probe);
          const color = (token) => {
            probe.style.backgroundColor = `var(${token})`;
            return getComputedStyle(probe).backgroundColor;
          };
          const result = {
            background: getComputedStyle(node).backgroundColor,
            shimmer: getComputedStyle(node.firstElementChild).backgroundColor,
            inverse: color("--cds-background-inverse-hover"),
            inverseShimmer: color("--cds-background-inverse"),
            normal: color("--cds-skeleton-background"),
            normalShimmer: color("--cds-skeleton-element"),
          };
          probe.remove();
          return result;
        });
      let palette = await skeletonPalette();
      assert(
        palette.background === palette.inverse &&
          palette.shimmer === palette.inverseShimmer,
        "highContrast는 원본처럼 본문의 Skeleton 팔레트를 전환한다",
      );
      await close();
      await checkbox("강조 대비").uncheck();
      await open();
      palette = await skeletonPalette();
      assert(
        palette.background === palette.normal &&
          palette.shimmer === palette.normalShimmer,
        "highContrast=false는 Skeleton의 기본 팔레트를 유지한다",
      );
      await close();
      await checkbox("강조 대비").check();
      await checkbox("Skeleton 본문").uncheck();
      await page.emulateMedia({ reducedMotion: "reduce" });
      assert(
        await trigger().evaluate(
          (node) => getComputedStyle(node).transitionProperty === "none",
        ),
        "동작 줄이기에서는 버튼 색상 전환을 생략한다",
      );
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await checkbox("처음 열기").evaluate((node) => {
        node.checked = true;
        node.dispatchEvent(new Event("change", { bubbles: true }));
      });
      await isOpen(false);
      await button("다시 만들기").click();
      await isOpen(true);
      await checkbox("처음 열기").uncheck();
      await isOpen(false);
      await page
        .getByRole("textbox", { name: "AI 이전 접근 이름", exact: true })
        .fill("");
      assert(
        (await trigger().getAttribute("aria-label")) === "AI 사용자 지정 설명",
        "빈 이전 이름이면 현재 aria-label을 사용한다",
      );
      await page
        .getByRole("textbox", { name: "AI 추가 설명", exact: true })
        .fill("현재 설명");
      assert(
        (await trigger().getAttribute("aria-label")) === "AI 현재 설명",
        "현재 textLabel은 기본 접근 이름보다 우선한다",
      );
      await select("AI 형태", "inline");
      assert(
        (await trigger().getAttribute("aria-label")) === "" &&
          (await trigger().textContent()).includes("현재 설명"),
        "inline은 보이는 내용으로 접근 이름을 만든다",
      );
      await page
        .getByRole("textbox", { name: "AI 이전 추가 설명", exact: true })
        .fill("이전 설명");
      assert(
        (await trigger().textContent()).includes("이전 설명") &&
          !(await trigger().textContent()).includes("현재 설명"),
        "이전 aiTextLabel이 현재 textLabel보다 우선한다",
      );
      await select("AI 형태", "default");
      await page
        .getByRole("textbox", { name: "AI 이전 추가 설명", exact: true })
        .fill("");
      await page
        .getByRole("textbox", { name: "AI 추가 설명", exact: true })
        .fill("");
      for (const align of [
        "top",
        "top-start",
        "top-end",
        "bottom",
        "bottom-start",
        "bottom-end",
        "left",
        "left-start",
        "left-end",
        "right",
        "right-start",
        "right-end",
      ]) {
        await select("AI 방향", align);
        await open();
        const actual = await measured(),
          side = actual.align.split("-")[0];
        const gap =
          side === "top"
            ? actual.trigger.y - actual.panel.y - actual.panel.height
            : side === "bottom"
              ? actual.panel.y - actual.trigger.y - actual.trigger.height
              : side === "left"
                ? actual.trigger.x - actual.panel.x - actual.panel.width
                : actual.panel.x - actual.trigger.x - actual.trigger.width;
        assert(
          actual.position === "fixed" &&
            actual.rootPosition === "static" &&
            near(gap, 13),
          `원본 자동 배치 ${align}: ${JSON.stringify(actual)}`,
        );
        assert(
          actual.panel.x >= -1 &&
            actual.panel.x + actual.panel.width <= width + 1,
          `자동 배치는 화면 가로 경계 안에 둔다 ${align}`,
        );
        assert(
          side === "top" || side === "bottom"
            ? near(
                actual.caret.x + actual.caret.width / 2,
                actual.trigger.x + actual.trigger.width / 2,
              )
            : near(
                actual.caret.y + actual.caret.height / 2,
                actual.trigger.y + actual.trigger.height / 2,
              ),
          `자동 caret은 트리거 중심을 가리킨다 ${align}: ${JSON.stringify(actual)}`,
        );
        await close();
      }
      await select("AI 방향", "bottom-start");
      await checkbox("정렬 이동 지정").check();
      await page.getByRole("spinbutton", { name: "AI 정렬 이동" }).fill("-40");
      await open();
      const shifted = await measured();
      if (shifted.align === "bottom-start")
        assert(
          near(shifted.panel.x, shifted.trigger.x - 40),
          "명시적 정렬 이동이 작은 크기의 기본 -24를 덮는다",
        );
      await close();
      await checkbox("정렬 이동 지정").uncheck();
      await checkbox("사용자 CSS 간격").check();
      await open();
      const customGap = await measured(),
        customSide = customGap.align.split("-")[0];
      const distance =
        customSide === "top"
          ? customGap.trigger.y - customGap.panel.y - customGap.panel.height
          : customSide === "bottom"
            ? customGap.panel.y - customGap.trigger.y - customGap.trigger.height
            : customSide === "left"
              ? customGap.trigger.x - customGap.panel.x - customGap.panel.width
              : customGap.panel.x -
                customGap.trigger.x -
                customGap.trigger.width;
      assert(
        near(distance, 24),
        "호출자의 CSS popover 간격을 자동 배치에 반영한다",
      );
      assert(
        await caret().evaluate((node) =>
          [
            node.style.top,
            node.style.right,
            node.style.bottom,
            node.style.left,
          ].includes("-8px"),
        ),
        "호출자의 caret 높이를 음의 오프셋으로 사용한다",
      );
      await close();
      await checkbox("사용자 CSS 간격").uncheck();
      await page.getByTestId("ai-stage").evaluate((node) => {
        node.style.blockSize = "650px";
      });
      await checkbox("배치 경계 지정").check();
      await open();
      assert(
        (await panel().boundingBox()).width <= 368,
        "Element 배치 경계를 전달해도 본문 최대 너비를 유지한다",
      );
      await close();
      await checkbox("배치 경계 지정").uncheck();
      await page.getByTestId("ai-stage").evaluate((node) => {
        node.style.blockSize = "";
      });
      await checkbox("자동 배치").uncheck();
      for (const [deprecated, normalized] of [
        ["top-left", "top-start"],
        ["top-right", "top-end"],
        ["bottom-left", "bottom-start"],
        ["bottom-right", "bottom-end"],
        ["left-top", "left-start"],
        ["left-bottom", "left-end"],
        ["right-top", "right-start"],
        ["right-bottom", "right-end"],
      ]) {
        await select("AI 방향", deprecated);
        await open();
        assert(
          (await native().getAttribute("data-align")) === normalized &&
            (await measured()).position === "absolute",
          `이전 방향을 같은 정적 배치로 연결한다 ${deprecated}`,
        );
        await trigger().press("Escape");
        await isOpen(false);
      }
      await checkbox("자동 배치").check();
      await select("AI 방향", "bottom");
      await checkbox("경계").check();
      await checkbox("그림자").check();
      await open();
      assert(
        await panel().evaluate(
          (node) =>
            getComputedStyle(node).outlineWidth === "1px" &&
            getComputedStyle(node.parentElement).filter.includes("drop-shadow"),
        ),
        "원본 경계와 그림자 옵션을 적용한다",
      );
      await close();
      await checkbox("화살표").uncheck();
      await open();
      assert(!(await caret().isVisible()), "caret=false는 장식만 숨긴다");
      await close();
      await checkbox("화살표").check();
      await checkbox("Tab tip").check();
      await open();
      assert(
        await caret().isVisible(),
        "Tab tip에서도 caret=true인 고정 v11의 실제 우선순위를 유지한다",
      );
      await close();
      await checkbox("Tab tip").uncheck();
      await checkbox("긴 본문").check();
      await open();
      assert(
        (await panel().boundingBox()).width <= 368 &&
          (await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          )),
        "긴 내용은 원본 최대 너비 안에서 줄을 바꾼다",
      );
      await close();
      await checkbox("긴 본문").uncheck();
      await checkbox("원본 작업 배경 표식").check();
      await select("AI 방향", "top");
      await checkbox("자동 배치").uncheck();
      await open();
      assert(
        await caret().evaluate((node) => {
          const probe = document.createElement("span");
          probe.style.backgroundColor =
            "var(--cds-ai-popover-caret-bottom-background-actions)";
          document.body.append(probe);
          const expected = getComputedStyle(probe).backgroundColor;
          probe.remove();
          return (
            getComputedStyle(node, "::before").backgroundColor === expected &&
            getComputedStyle(node, "::after").display === "none"
          );
        }),
        "명시적인 작업 배경 표식의 caret 색상을 유지한다",
      );
      await close();
      await checkbox("자동 배치").check();
      await checkbox("원본 작업 배경 표식").uncheck();
      await checkbox("키보드 콜백 대체").check();
      await open();
      await input.focus();
      await input.press("Escape");
      await isOpen(true);
      assert(
        (await page.getByTestId("ai-events").textContent()).includes(
          "key:Escape",
        ),
        "전달한 native 키보드 콜백은 원본 내부 핸들러를 대체한다",
      );
      await close();
      await checkbox("키보드 콜백 대체").uncheck();
      await checkbox("Blur 콜백 대체").check();
      await open();
      await page.getByTestId("ai-outside").focus();
      await isOpen(true);
      await close();
      await checkbox("Blur 콜백 대체").uncheck();
      await select("AI 요소", "div");
      assert(
        (await native().evaluate((node) => node.tagName)) === "DIV",
        "as는 내부 root 요소를 바꾼다",
      );
      await checkbox("되돌리기").check();
      const revert = button("AI 입력으로 되돌리기");
      await revert.waitFor();
      assert(
        (await page.locator("#ai-inner-root").getAttribute("data-size")) ===
          "small",
        "되돌리기는 공유 Ghost IconButton의 32px 크기다",
      );
      await revert.click();
      assert(
        (await page.getByTestId("ai-state").textContent()).includes(
          "되돌리기 1",
        ) && (await trigger().count()) === 0,
        "되돌리기 콜백은 상태를 자동으로 바꾸지 않는다",
      );
      await page.getByTestId("ai-outside").focus();
      await page.getByTestId("ai-outside").press("Shift+Tab");
      await page
        .getByRole("tooltip", { name: "AI 입력으로 되돌리기", exact: true })
        .waitFor();
      await revert.press("Escape");
      await page
        .getByRole("tooltip", { name: "AI 입력으로 되돌리기", exact: true })
        .waitFor({ state: "hidden" });
      await checkbox("원래 클릭 콜백 대체").check();
      await revert.click();
      assert(
        (await page.getByTestId("ai-state").textContent()).includes(
          "되돌리기 1",
        ) &&
          (await page.getByTestId("ai-events").textContent()).includes(
            "native-click",
          ),
        "native onclick이 원본 되돌리기 콜백을 대체한다",
      );
      await checkbox("비활성 되돌리기").check();
      assert(
        await revert.isDisabled(),
        "되돌리기 버튼의 비활성 상태를 유지한다",
      );
      await checkbox("비활성 되돌리기").uncheck();
      await checkbox("처음 열기").evaluate((node) => {
        node.checked = true;
        node.dispatchEvent(new Event("change", { bubbles: true }));
      });
      await button("다시 만들기").click();
      await page
        .getByRole("tooltip", { name: "AI 입력으로 되돌리기", exact: true })
        .waitFor();
      await page.keyboard.press("Escape");
      await page
        .getByRole("tooltip", { name: "AI 입력으로 되돌리기", exact: true })
        .waitFor({ state: "hidden" });
      await checkbox("처음 열기").uncheck();
      await checkbox("되돌리기").uncheck();
      await select("방향", "rtl");
      await open();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "RTL에서도 자동 배치와 페이지 너비를 유지한다",
      );
      await page.screenshot({
        path: `output/playwright/ai-label-${width}-${theme}.png`,
      });
      reports.push({
        width,
        theme,
        sizes: sizes.length,
        placement: await native().getAttribute("data-align"),
      });
    }
  const reference = await (
    await page.request.get(
      "http://127.0.0.1:5178/references/carbon-reference/upstream/ai-label-react-1.118.0-static.json",
    )
  ).json();
  assert(
    reference.version === "1.118.0" &&
      reference.stylesVersion === "1.118.0" &&
      reference.cases.length === 96,
    "고정 원본의 96개 정적 배치 기준을 읽는다",
  );
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto(
    "http://127.0.0.1:5178/scripts/component-preview.html?component=ai-label",
  );
  await trigger().waitFor();
  const staticCases = await page.evaluate(async (reference) => {
    const frame = () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
    const checkbox = (name, checked) => {
      const input = [...document.querySelectorAll("label")]
        .find((node) => node.textContent.trim() === name)
        ?.querySelector("input");
      if (input && input.checked !== checked) {
        input.checked = checked;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };
    const near = (left, right) => Math.abs(left - right) < 0.02;
    for (const item of reference.cases) {
      checkbox("처음 열기", true);
      checkbox("자동 배치", false);
      checkbox("화살표", item.caret);
      checkbox("Tab tip", item.isTabTip);
      const select = document.querySelector('[aria-label="AI 방향"]');
      select.value = item.align;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      [...document.querySelectorAll("button")]
        .find((node) => node.textContent.trim() === "다시 만들기")
        .click();
      await frame();
      const root = document.querySelector('[data-testid="ai-inner-root"]');
      if (root.querySelector("button").getAttribute("aria-expanded") !== "true")
        throw new Error("정적 배치 예시는 처음 열린 상태여야 한다");
      root.dir = item.direction;
      const { anchor, surface, offset } = reference.fixture;
      root.style.cssText = `position:fixed;left:${anchor.x}px;top:${anchor.y}px;width:${anchor.width}px;height:${anchor.height}px;display:block;--cds-popover-offset:${offset}px;`;
      const panel = root.querySelector(".cf-ai-label-content");
      panel.style.cssText = `inline-size:${surface.width}px;block-size:${surface.height}px;`;
      const measure = (node) => {
        const box = node.getBoundingClientRect();
        return {
          x: box.x - anchor.x,
          y: box.y - anchor.y,
          w: box.width,
          h: box.height,
        };
      };
      const arrow = measure(root.querySelector(".cf-ai-label-caret"));
      const actual = {
        panel: measure(panel),
        radius: getComputedStyle(panel).borderRadius,
        arrow: arrow.w && arrow.h ? arrow : null,
      };
      const sameRect = (actual, expected) =>
        Object.keys(expected).every((key) => near(actual[key], expected[key]));
      if (
        !sameRect(actual.panel, item.expected.panel) ||
        actual.radius !== item.expected.radius ||
        !!actual.arrow !== !!item.expected.arrow ||
        (actual.arrow && !sameRect(actual.arrow, item.expected.arrow))
      )
        throw new Error(
          `고정 원본 정적 배치 불일치: ${JSON.stringify({ item, actual })}`,
        );
    }
    return reference.cases.length;
  }, reference);
  assert(errors.length === 0, errors.join("\n"));
  return { reports, staticCases, errors };
}
