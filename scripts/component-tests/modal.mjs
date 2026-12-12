// 원본 공개 계약과 CareFlow의 native 표면을 같은 실제 브라우저에서 조작한다.
export default async function checkModal(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const url =
    "http://127.0.0.1:5178/scripts/component-preview.html?component=modal";
  const root = page.locator("#source-modal");
  const surface = root.locator("[data-modal-container]");
  const body = root.locator("[data-modal-body]");
  const primary = root.locator("[data-modal-primary]");
  const secondary = root.locator("[data-modal-secondary]");
  const footer = root.locator("[data-modal-footer]");
  const closeButton = root.locator("[data-modal-close]");
  const MOBILE_BREAKPOINT_PX = 672;
  const FOOTER_ROW_PX = 64;
  const GEOMETRY_TOLERANCE_PX = 1;
  const button = (name) => page.getByRole("button", { name, exact: true });
  const setting = (name) => page.getByLabel(name, { exact: true });
  const state = async (name = "source") =>
    JSON.parse(await page.getByTestId(`modal-${name}-state`).textContent());
  const active = (node) =>
    node.evaluate((element) => document.activeElement === element);
  async function captureReady(node) {
    await node.evaluate(async (element) => {
      const animations = element
        .getAnimations({ subtree: true })
        .filter(
          (animation) => animation.effect?.getTiming().iterations !== Infinity,
        );
      await Promise.all(
        animations.map((animation) => animation.finished.catch(() => {})),
      );
    });
  }
  async function settled(id) {
    await page.waitForFunction((id) => {
      const root = document.getElementById(id);
      const surface = root?.querySelector("[data-modal-container]");
      return (
        root?.dataset.visible === "true" &&
        surface &&
        getComputedStyle(root).opacity === "1" &&
        getComputedStyle(surface).opacity === "1" &&
        ![...root.getAnimations(), ...surface.getAnimations()].some(
          (animation) => animation.playState === "running",
        )
      );
    }, id);
  }
  async function closed(id) {
    await page.waitForFunction((id) => {
      const root = document.getElementById(id);
      const surface = root?.querySelector("[data-modal-container]");
      return (
        root?.hasAttribute("inert") &&
        !root.hasAttribute("data-present") &&
        surface &&
        ![...root.getAnimations(), ...surface.getAnimations()].some(
          (animation) => animation.playState === "running",
        )
      );
    }, id);
    await page.evaluate(() => new Promise(requestAnimationFrame));
  }
  async function openSource() {
    await button("공용 모달 열기").click();
    await settled("source-modal");
  }
  async function closeSource() {
    await page.keyboard.press("Escape");
    await closed("source-modal");
  }
  async function openComposed() {
    await button("조합 모달 열기").click();
    await settled("composed-modal");
  }
  async function footerGeometry() {
    return footer.evaluate((node) => {
      const frame = (element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x, y, width, height };
      };
      return {
        frame: frame(node),
        rows: [
          ...node.querySelectorAll(
            "[data-modal-primary], [data-modal-secondary]",
          ),
        ].map((button) => {
          const style = getComputedStyle(button);
          return {
            ...frame(button),
            kind: button.dataset.buttonKind,
            text: button.textContent.trim(),
            paddingBlockStart: style.paddingBlockStart,
            paddingBlockEnd: style.paddingBlockEnd,
          };
        }),
      };
    });
  }
  const near = (actual, expected) =>
    Math.abs(actual - expected) < GEOMETRY_TOLERANCE_PX;
  async function checkFooterPair(width) {
    const { frame, rows } = await footerGeometry();
    const [left, right] = rows;
    const PAIR_COUNT = 2;
    const expectedBottomPadding =
      width < MOBILE_BREAKPOINT_PX ? "15px" : "32px";
    assert(
      rows.length === PAIR_COUNT &&
        left.kind === "secondary" &&
        right.kind === "primary" &&
        frame.height === FOOTER_ROW_PX &&
        rows.every(
          (row) =>
            near(row.y, frame.y) &&
            row.height === FOOTER_ROW_PX &&
            near(row.width, frame.width / PAIR_COUNT) &&
            row.paddingBlockStart === "14px" &&
            row.paddingBlockEnd === expectedBottomPadding,
        ) &&
        near(left.x, frame.x) &&
        near(right.x, left.x + left.width),
      `두 행동의 64px 높이와 패딩, 절반 너비 (${width}px) ${JSON.stringify(rows)}`,
    );
  }
  async function checkSingleFooter(width) {
    // 공용 예시의 보조 버튼을 옮겨 기존 개수 관찰과 단일 버튼의 배치를 확인한다.
    const geometry = await secondary.evaluate(async (node) => {
      const group = node.parentElement;
      const next = node.nextSibling;
      node.remove();
      try {
        await new Promise(requestAnimationFrame);
        const footer = group.closest("[data-modal-footer]");
        const primary = group.querySelector("[data-modal-primary]");
        const frame = footer.getBoundingClientRect();
        const row = primary.getBoundingClientRect();
        return {
          x: row.x - frame.x,
          width: row.width,
          height: row.height,
          footerWidth: frame.width,
          kind: primary.dataset.buttonKind,
        };
      } finally {
        group.insertBefore(node, next);
      }
    });
    const expectedWidth = geometry.footerWidth / 2;
    assert(
      geometry.kind === "primary" &&
        near(geometry.x, geometry.footerWidth - expectedWidth) &&
        near(geometry.width, expectedWidth) &&
        geometry.height === FOOTER_ROW_PX,
      `단일 주 행동의 64px 높이와 푸터 너비 (${width}px) ${JSON.stringify(geometry)}`,
    );
  }
  async function checkMultipleFooter(width, secondaryCount) {
    const { frame, rows } = await footerGeometry();
    const count = secondaryCount + 1;
    const detail = `행동 ${count}개의 배치 (${width}px) ${JSON.stringify(rows)}`;
    assert(rows.length === count, detail);
    if (count === 3 || width >= MOBILE_BREAKPOINT_PX) {
      const columnWidth = frame.width / 4;
      assert(
        frame.height >= FOOTER_ROW_PX &&
          rows.every(
            (row, index) =>
              near(row.x, frame.x + (4 - count + index) * columnWidth) &&
              near(row.y, frame.y) &&
              near(row.width, columnWidth) &&
              row.height === frame.height,
          ),
        detail,
      );
      return;
    }
    const cancel = rows[0];
    const main = rows.at(-1);
    const actions = rows.slice(1, -1);
    const visualOrder = [main, ...actions, cancel];
    assert(
      rows.map((row) => row.text).join() === "임시 저장,나중에,계속,저장" &&
        cancel.kind === "ghost" &&
        main.kind === "primary" &&
        actions.every((row) => row.kind === "secondary") &&
        visualOrder.every(
          (row, index) =>
            near(row.x, frame.x) &&
            near(row.y, frame.y + index * FOOTER_ROW_PX) &&
            near(row.width, frame.width) &&
            row.height === FOOTER_ROW_PX,
        ) &&
        frame.height === count * FOOTER_ROW_PX,
      detail,
    );
  }
  async function checkButtonColors(locator, expected) {
    const matches = await locator.evaluate((node, tokens) => {
      const styles = getComputedStyle(node);
      const probe = document.createElement("span");
      probe.hidden = true;
      document.body.append(probe);
      try {
        return Object.entries(tokens).every(([property, token]) => {
          probe.style.color = styles.getPropertyValue(`--cds-${token}`).trim();
          return (
            probe.style.color &&
            styles[property] === getComputedStyle(probe).color
          );
        });
      } finally {
        probe.remove();
      }
    }, expected);
    assert(matches, `모바일 행동의 색상 토큰 ${JSON.stringify(expected)}`);
  }
  async function checkMobileFooterStates() {
    const [cancel, , action] = await secondary.all();
    assert(await active(primary), "모바일 스택의 주 행동 초기 포커스");
    await page.keyboard.press("Shift+Tab");
    assert(await active(action), "모바일 스택의 역방향 Tab은 DOM 순서를 따름");
    await captureReady(footer);
    await checkButtonColors(action, { borderTopColor: "focus" });
    assert(
      (await action.evaluate((node) => getComputedStyle(node).boxShadow)) !==
        "none",
      "모바일 액션 행의 Carbon 포커스 링",
    );
    await closeButton.focus();
    await surface.locator("h3").hover();
    await captureReady(footer);
    await checkButtonColors(cancel, {
      backgroundColor: "button-secondary",
      color: "text-on-color",
    });
    await checkButtonColors(action, {
      color: "link-primary",
      borderTopColor: "border-subtle",
    });
    const padded = await primary.evaluate((node) => {
      const style = getComputedStyle(node);
      const icon = node.querySelector(".cf-button-icon");
      if (!icon) return false;
      const iconStyle = getComputedStyle(icon);
      return (
        parseFloat(style.paddingInlineEnd) >
          parseFloat(style.paddingInlineStart) &&
        iconStyle.color === style.color &&
        (iconStyle.fill === style.color ||
          iconStyle.fill.toLowerCase() === "currentcolor")
      );
    });
    assert(padded, "모바일 아이콘 여백과 글자색을 따르는 아이콘 채움");
    await action.hover();
    await captureReady(footer);
    await checkButtonColors(action, { backgroundColor: "layer-hover" });
    await page.mouse.down();
    try {
      await captureReady(footer);
      await checkButtonColors(action, { backgroundColor: "layer-active" });
      await surface.locator("h3").hover();
    } finally {
      await page.mouse.up();
    }
  }
  async function checkMobileWrappedLabel() {
    const label =
      "처리 전에 모든 변경 사항을 검토하고 내용이 올바른지 확인해 주세요";
    const measurement = await secondary.evaluate((node, text) => {
      const style = getComputedStyle(node);
      const labelNode = document.createTextNode(text.repeat(4));
      node.append(labelNode);
      try {
        return {
          symmetric:
            style.paddingInlineStart === "15px" &&
            style.paddingInlineEnd === "15px",
          height: node.getBoundingClientRect().height,
          footerHeight: node
            .closest("[data-modal-footer]")
            .getBoundingClientRect().height,
          visible:
            node.scrollHeight <= node.clientHeight &&
            node.scrollWidth <= node.clientWidth,
        };
      } finally {
        labelNode.remove();
      }
    }, label);
    assert(
      measurement.symmetric &&
        measurement.height > FOOTER_ROW_PX &&
        near(measurement.height, measurement.footerHeight) &&
        measurement.visible,
      "모바일의 아이콘 없는 긴 한글 행동은 여백이 대칭이고 행 전체가 늘어남",
    );
  }
  // 고정 원본은 키 핸들러의 click과 브라우저의 암묵적 제출을 모두 호출한다.
  // 실제 form 제출, submitter, 버튼 클릭과 컴포넌트 이벤트를 구분한다.
  async function checkLinkedForm(original) {
    const id = original ? "original" : "source";
    const field = page.locator("#" + id + "-modal-name");
    const primary = page.locator('button[form="' + id + '-modal-form"]');
    const read = original
      ? async () =>
          JSON.parse(
            await page.getByTestId("original-modal-state").textContent(),
          )
      : state;
    const expected = original ? 2 : 1;
    await field.evaluate((n) => (n.required = true));
    await primary.evaluate((button) => {
      button.dataset.clicks = "0";
      button.dataset.submissions = "[]";
      button.addEventListener(
        "click",
        () =>
          (button.dataset.clicks = String(Number(button.dataset.clicks) + 1)),
      );
      button.form.addEventListener(
        "submit",
        (event) =>
          (button.dataset.submissions = JSON.stringify([
            ...JSON.parse(button.dataset.submissions),
            event.submitter === button,
          ])),
      );
    });
    const snapshot = async () => ({
      ...(await read()),
      ...(await primary.evaluate((n) => ({
        clicks: Number(n.dataset.clicks),
        submissions: JSON.parse(n.dataset.submissions),
      }))),
    });
    for (const scenario of [
      "valid",
      "invalid",
      "composition",
      "229",
      "button",
    ]) {
      const valid = scenario !== "invalid";
      const count =
        scenario === "button"
          ? 1
          : ["composition", "229"].includes(scenario)
            ? 0
            : expected;
      const first = await snapshot();
      await field.fill(valid ? "변경한 원본 값" : "");
      assert(
        (await field.evaluate((n) => n.validity.valid)) === valid,
        "필수 입력의 유효성 " + scenario,
      );
      if (scenario === "composition")
        await field.dispatchEvent("keydown", {
          key: "Enter",
          isComposing: true,
        });
      else if (scenario === "229")
        await field.dispatchEvent("keydown", { key: "Enter", keyCode: 229 });
      else if (scenario === "button") await primary.click();
      else await field.press("Enter");
      const last = await snapshot();
      const submits = last.submissions.slice(first.submissions.length);
      const events = last.events
        .slice(first.events.length)
        .filter((e) => e === "submit" || e === "primary");
      assert(
        last.clicks - first.clicks === count,
        id + " 기본 버튼 클릭 " + scenario,
      );
      assert(
        events.join() === Array(count).fill("submit,primary").join(),
        id + " 제출·버튼 이벤트 " + scenario,
      );
      assert(
        submits.length === (valid ? count : 0) &&
          last.formSubmits - first.formSubmits === submits.length &&
          submits.every(Boolean),
        id + " 실제 폼 제출과 submitter " + scenario,
      );
    }
    await field.evaluate((n) => (n.required = false));
  }
  await page.goto(url.replace("component=modal", "component=original-modal"));
  await setting("고정 원본 폼 연결").check();
  await button("고정 원본 모달 열기").click();
  await checkLinkedForm(true);
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(url);
      await setting("테마").selectOption(theme);
      await button("공용 모달 열기").waitFor();
      assert(
        (await state()).events.length === 0,
        "초기 닫힘은 수명 이벤트를 내보내지 않음",
      );
      await openSource();
      assert(
        (await surface.evaluate((node) => node.tagName)) === "DIV",
        "원본 div 표면",
      );
      assert(
        (await root.getAttribute("data-native")) === "modal" &&
          (await root.getAttribute("class")).includes("source-custom-class") &&
          (await state()).ref === "DIV",
        "원본 루트 ref·클래스·속성",
      );
      assert(
        (await root.evaluate((node) =>
          node.style.getPropertyValue("--modal-preview-marker"),
        )) === "preserved",
        "사용자 style 보존",
      );
      assert(
        (await surface.getAttribute("aria-label")) === "공용 모달" &&
          (await surface.getAttribute("aria-modal")) === "true",
        "모달 접근성 이름",
      );
      assert(
        (await surface.locator("h3").textContent())
          .replace(/\s+/g, " ")
          .trim() === "사용자 제목",
        "heading snippet",
      );
      assert(await active(primary), "일반 확인의 주 행동 초기 포커스");
      const closeIcon = await closeButton.locator("svg").boundingBox();
      assert(
        closeIcon.width === 16 && closeIcon.height === 16,
        "웹 닫기 아이콘 16px",
      );
      await checkFooterPair(width);
      await checkSingleFooter(width);
      if (width < MOBILE_BREAKPOINT_PX) {
        const bounds = await surface.boundingBox();
        assert(
          near(bounds.y + bounds.height, 1100),
          "짧은 모바일 모달은 하단 정렬",
        );
        await checkMobileWrappedLabel();
      }
      assert(
        (await page.evaluate(() => document.body.style.overflow)) === "hidden",
        "배경 스크롤 잠금",
      );
      await page.keyboard.press("Tab");
      assert(await active(closeButton), "끝에서 첫 조작으로 Tab 순환");
      await page.keyboard.press("Shift+Tab");
      assert(await active(primary), "처음에서 끝으로 Shift+Tab 순환");
      await primary.click();
      assert(
        (await state()).events.slice(-2).join() === "submit,primary" &&
          (await state()).open,
        "주 행동 이벤트 순서와 원본 비자동 닫기",
      );
      await secondary.click();
      assert(
        (await state()).events.at(-1) === "secondary:취소:false" &&
          (await state()).open,
        "원본 Modal 보조는 이벤트만 전달",
      );
      assert((await state()).nativeClicks >= 2, "네이티브 click 전달");
      await closeSource();
      assert(
        (await state()).events.includes("close:escape-key:true:true"),
        "취소 가능한 닫기 직전 상태와 이유",
      );
      assert(
        await active(button("공용 모달 열기")),
        "퇴장 후 여는 조작으로 복귀",
      );
      assert(
        (await page.evaluate(() => document.body.style.overflow)) !== "hidden",
        "닫힌 뒤 배경 잠금 복원",
      );

      await openSource();
      await button("코드로 닫기").click();
      await closed("source-modal");
      assert(
        (await state()).events.includes("close:programmatic:false:false"),
        "프로그램 닫기 이벤트의 상태와 비취소 계약",
      );
      await setting("위험 모달").check();
      await openSource();
      assert(await active(secondary), "위험 확인은 취소에 초기 포커스");
      await closeButton.click();
      await closed("source-modal");
      assert(
        (await state()).events.includes("close:close-button:true:true"),
        "닫기 버튼 이유",
      );
      await setting("위험 모달").uncheck();
      await setting("초기 포커스").selectOption("custom");
      await openSource();
      assert(await active(button("지정 포커스")), "명시적인 초기 포커스");
      await closeSource();
      await setting("초기 포커스").selectOption("none");
      await openSource();
      assert(
        await active(button("공용 모달 열기")),
        "null은 원본 초기 포커스를 생략",
      );
      await button("지정 포커스").click();
      await closeSource();
      await setting("초기 포커스").selectOption("default");
      await setting("닫기 취소").check();
      await openSource();
      await page.keyboard.press("Escape");
      assert((await state()).open, "close.preventDefault는 열린 상태 유지");
      await button("닫기 취소 해제").click();
      await closeSource();

      await openSource();
      await root.click({ position: { x: 5, y: 5 } });
      await closed("source-modal");
      assert(
        (await state()).events.includes("close:outside-click:true:true"),
        "원본 기본 바깥 클릭 닫기",
      );
      await openSource();
      const bounds = await surface.boundingBox();
      await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + 30);
      await page.mouse.down();
      await page.mouse.move(5, 5);
      await page.mouse.up();
      assert((await state()).open, "안에서 시작한 드래그는 닫지 않음");
      await closeSource();
      await setting("바깥 닫기 차단").check();
      await openSource();
      await root.click({ position: { x: 5, y: 5 } });
      assert((await state()).open, "바깥 닫기 차단");
      assert(
        await active(primary),
        "바깥 클릭을 막아도 포커스와 Escape는 모달 안에 유지",
      );
      await closeSource();
      await setting("바깥 닫기 차단").uncheck();
      await setting("수동형 모달").check();
      await openSource();
      assert(
        (await root.locator("[data-modal-footer]").count()) === 0 &&
          (await active(closeButton)),
        "수동형의 무푸터와 닫기 초기 포커스",
      );
      await closeSource();
      await setting("수동형 모달").uncheck();

      await setting("원본 입력 표시").check();
      await setting("폼 연결").check();
      await openSource();
      const name = surface.getByLabel("원본 이름", { exact: true });
      assert(await active(name), "폼의 첫 입력 초기 포커스");
      await checkLinkedForm(false);
      const beforeTextarea = (await state()).events.filter(
        (e) => e === "submit",
      ).length;
      await surface.getByLabel("원본 메모", { exact: true }).fill("두 줄");
      await surface.getByLabel("원본 메모", { exact: true }).press("Enter");
      assert(
        (await state()).events.filter((event) => event === "submit").length ===
          beforeTextarea,
        "textarea Enter는 모달 제출하지 않음",
      );
      const dropdown = surface.getByRole("combobox", {
        name: "모달 선택",
        exact: true,
      });
      await dropdown.press("ArrowDown");
      await page
        .getByRole("listbox", { name: "모달 선택", exact: true })
        .waitFor();
      await dropdown.press("Escape");
      assert(
        (await state()).open === true &&
          (await dropdown.getAttribute("aria-expanded")) === "false",
        "첫 Escape는 열린 Dropdown 메뉴만 닫고 모달은 유지",
      );
      await dropdown.press("Escape");
      assert(!(await state()).open, "메뉴가 닫힌 뒤 다음 Escape는 모달을 닫음");
      await closed("source-modal");
      assert(
        (await state()).sourceValue === "변경한 원본 값",
        "닫고 다시 열어도 입력값 보존",
      );
      await setting("폼 연결").uncheck();
      await setting("Enter 제출").uncheck();
      await openSource();
      await name.press("Enter");
      assert(
        !(await state()).events.includes("submit"),
        "shouldSubmitOnEnter=false는 모달 이벤트를 생략",
      );
      await closeSource();
      await setting("Enter 제출").check();
      await setting("수동형 모달").check();
      await setting("폼 연결").check();
      await openSource();
      await name.press("Enter");
      assert(
        (await state()).events.slice(-2).join() === "submit,primary",
        "수동형+formId에서 없는 주 버튼은 원본 이벤트로 복귀",
      );
      await closeSource();
      await setting("수동형 모달").uncheck();
      await setting("폼 연결").uncheck();
      await setting("원본 입력 표시").uncheck();
      await setting("주 행동 비활성").check();
      await openSource();
      assert(await primary.isDisabled(), "비활성 주 행동");
      await surface.focus();
      await page.keyboard.press("Enter");
      assert(
        !(await state()).events.includes("submit"),
        "비활성 Enter 제출 차단",
      );
      await closeSource();
      await setting("주 행동 비활성").uncheck();
      await setting("주 행동 로딩").check();
      await setting("보조 행동 로딩").check();
      await openSource();
      assert(
        (await primary.isDisabled()) && (await secondary.isDisabled()),
        "독립적인 주·보조 로딩 잠금",
      );
      assert(
        (await primary.textContent()).includes("저장 처리 중") &&
          (await secondary.textContent()).includes("취소 처리 중"),
        "원본 InlineLoading 설명",
      );
      await closeButton.click();
      await closed("source-modal");
      await setting("주 행동 로딩").uncheck();
      await setting("보조 행동 로딩").uncheck();
      await setting("보조 행동 수").selectOption("2");
      await setting("주 행동 아이콘").check();
      await openSource();
      await checkMultipleFooter(width, 2);
      assert((await primary.locator("svg").count()) === 1, "주 행동 아이콘");

      await button("임시 저장").click();
      assert(
        (await state()).events.at(-1) === "secondary:임시 저장:false" &&
          (await state()).open,
        "배열 보조는 자동 닫지 않음",
      );
      await closeSource();
      if (width < MOBILE_BREAKPOINT_PX) {
        await setting("보조 행동 수").selectOption("3");
        await openSource();
        await checkMultipleFooter(width, 3);
        await checkMobileFooterStates();
        await closeSource();
        await setting("위험 모달").check();
        await openSource();
        assert(
          await active(secondary.nth(1)),
          "모바일 스택의 위험 모달은 기존 secondary 종류에 초기 포커스",
        );
        await checkButtonColors(primary, { color: "button-danger-secondary" });
        await closeSource();
        await setting("주 행동 비활성").check();
        await openSource();
        await checkButtonColors(primary, { color: "text-disabled" });
        assert(
          (await primary.evaluate(
            (node) => getComputedStyle(node).backgroundColor,
          )) === "rgba(0, 0, 0, 0)",
          "모바일 비활성 액션의 배경은 투명",
        );
        await closeSource();
        await setting("주 행동 비활성").uncheck();
        await setting("위험 모달").uncheck();
      }
      await setting("보조 행동 수").selectOption("1");
      await setting("주 행동 아이콘").uncheck();

      await setting("스크롤 본문").check();
      await setting("전체 본문").check();
      await setting("상위 라벨").check();
      await openSource();
      assert(
        (await surface.getAttribute("aria-label")) === "작업 문맥" &&
          (await surface.locator("h2").textContent()).trim() === "사용자 라벨",
        "label snippet과 원본 이름 우선순위",
      );
      assert(
        (await body.getAttribute("tabindex")) === "0" &&
          (await body.getAttribute("role")) === "region",
        "마운트된 원본 스크롤 영역의 탭 진입",
      );
      assert(
        (await body.evaluate((node) => getComputedStyle(node).padding)) ===
          "0px",
        "fullWidth 본문 여백 제거",
      );
      const beforeHeader = await surface
        .locator(".cf-modal__header")
        .boundingBox();
      const beforeFooter = await root
        .locator("[data-modal-footer]")
        .boundingBox();
      await body.focus();
      await page.keyboard.press("PageDown");
      assert(
        (await body.evaluate((node) => node.scrollTop)) > 0,
        "원본 본문 키보드 스크롤",
      );
      await surface.locator("#source-modal-last").focus();
      const lastVisible = await surface
        .locator("#source-modal-last")
        .evaluate(
          (node) =>
            node.getBoundingClientRect().bottom <=
            node.closest("[data-modal-body]").getBoundingClientRect().bottom +
              1,
        );
      assert(lastVisible, "포커스한 마지막 조작을 본문 안에 표시");
      const afterHeader = await surface
        .locator(".cf-modal__header")
        .boundingBox();
      const afterFooter = await root
        .locator("[data-modal-footer]")
        .boundingBox();
      assert(
        Math.abs(beforeHeader.y - afterHeader.y) < 1 &&
          Math.abs(beforeFooter.y - afterFooter.y) < 1,
        "본문만 스크롤하고 머리글·푸터 고정",
      );
      await settled("source-modal");
      await captureReady(surface);
      await page.screenshot({
        path: `output/playwright/modal-${width}-${theme}-source.png`,
        scale: "css",
      });
      await closeSource();
      await setting("전체 본문").uncheck();
      await setting("상위 라벨").uncheck();
      for (const [label, key] of [
        ["기본", "md"],
        ["xs", "xs"],
        ["sm", "sm"],
        ["lg", "lg"],
      ]) {
        await setting("모달 크기").selectOption({ label });
        await openSource();
        const ratios =
          width < 672
            ? { xs: 1, sm: 1, md: 1, lg: 1 }
            : width < 1056
              ? { xs: 0.48, sm: 0.6, md: 0.84, lg: 0.96 }
              : { xs: 0.32, sm: 0.42, md: 0.6, lg: 0.84 };
        const rect = await surface.boundingBox();
        assert(
          Math.abs(rect.width - width * ratios[key]) < 1,
          `원본 반응형 너비 ${width}/${key}/${rect.width}`,
        );
        const maxHeight =
          width < MOBILE_BREAKPOINT_PX
            ? 1
            : { xs: 0.48, sm: 0.72, md: 0.84, lg: 0.96 }[key];
        assert(
          near(rect.height, 1100 * maxHeight),
          `긴 모달의 최대 높이 ${width}/${key}/${rect.height}`,
        );
        assert(
          rect.height <= 1101 &&
            rect.x >= -1 &&
            rect.x + rect.width <= width + 1,
          "모달은 화면 안에 표시",
        );
        await closeSource();
      }
      await setting("모달 크기").selectOption({ label: "기본" });
      await setting("스크롤 본문").uncheck();
      await setting("닫기 숨김").check();
      await setting("긴급 모달").check();
      await openSource();
      assert(
        (await surface.getAttribute("role")) === "alertdialog" &&
          (await surface.getAttribute("aria-describedby")) ===
            (await body.getAttribute("id")),
        "긴급 대화상자의 본문 설명 연결",
      );
      assert((await closeButton.count()) === 0, "닫기 버튼 숨김");
      await closeSource();
      await setting("수동형 모달").check();
      await openSource();
      assert(
        (await surface.getAttribute("role")) === "alert" &&
          !(await surface.getAttribute("aria-describedby")),
        "수동형 긴급 알림 역할",
      );
      await surface.focus();
      await closeSource();
      await setting("수동형 모달").uncheck();
      await setting("긴급 모달").uncheck();
      await setting("닫기 숨김").uncheck();

      const composed = page.locator("#composed-modal");
      await openComposed();
      assert(
        await active(composed.getByLabel("조합 이름", { exact: true })),
        "조합의 첫 입력 포커스",
      );
      assert(
        (await composed
          .locator("[data-modal-container]")
          .getAttribute("aria-describedby")) === "composed-body",
        "조합 alert의 사용자 본문 ID 연결",
      );
      assert(
        (await state("composed")).ref === "DIV" &&
          (await state("composed")).bodyRef === "composed-body",
        "조합과 본문 ref",
      );
      assert(
        (await composed
          .locator("#composed-body")
          .getAttribute("aria-labelledby")) ===
          (await composed.locator("h2").getAttribute("id")),
        "조합 스크롤 제목 연결",
      );
      assert(
        (await composed.locator(".custom-primary").count()) === 1 &&
          (await composed.locator(".custom-close-icon").count()) === 1,
        "하위 부품 사용자 클래스",
      );
      await composed.locator("[data-modal-primary]").click();
      assert(
        (await state("composed")).events.slice(-2).join() ===
          "submit,primary" && (await state("composed")).open,
        "조합 주 행동의 부모 이벤트",
      );
      await composed.locator("[data-modal-secondary]").click();
      await closed("composed-modal");
      assert(
        (await state("composed")).events.includes("secondary:조합 취소:true") &&
          (await state("composed")).events.includes("close:close-button"),
        "조합 단일 보조의 취소 가능 이벤트와 자동 닫기",
      );
      await setting("보조 닫기 취소").check();
      await openComposed();
      await composed.locator("[data-modal-secondary]").click();
      assert((await state("composed")).open, "조합 보조 preventDefault");
      await button("보조 취소 해제").click();
      await composed.locator("[data-modal-secondary]").click();
      await closed("composed-modal");
      await setting("조합 보조 두 개").check();
      await openComposed();
      await button("조합 임시 저장").click();
      assert(
        (await state("composed")).events.at(-1) ===
          "secondary:조합 임시 저장:false" && (await state("composed")).open,
        "조합 배열 보조 비자동 닫기",
      );
      await page.keyboard.press("Escape");
      await closed("composed-modal");
      await setting("조합 보조 두 개").uncheck();
      await setting("조합 포커스 생략").check();
      await openComposed();
      assert(await active(button("조합 모달 열기")), "조합 null 초기 포커스");
      await composed.getByLabel("조합 이름", { exact: true }).click();
      await page.keyboard.press("Escape");
      await closed("composed-modal");
      await setting("조합 포커스 생략").uncheck();

      results.push({ width, theme });
    }
  await page.goto(`${url}&initial=1`);
  await settled("source-modal");
  assert(
    (await state()).events[0] === "open:true" && (await active(primary)),
    "처음부터 열린 모달의 이벤트·초기 포커스",
  );
  await closeSource();
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await setting("방향").selectOption("rtl");
  await openSource();
  assert(
    (await surface.evaluate(
      (node) => getComputedStyle(node).transitionDuration,
    )) === "0s",
    "동작 줄이기",
  );
  await page.keyboard.press("Tab");
  assert(await active(closeButton), "RTL 키보드 순환");
  await closeSource();
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  // 네이티브 dialog는 브라우저가 제공하는 배경과 cancel 이벤트도 확인한다.
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(url + "&native");
    const launcher = button("공용 모달 열기");
    await setting("바깥 닫기 차단").check();
    await openSource();
    const dialog = await surface.boundingBox();
    assert(
      await surface.evaluate((node) => node.matches("dialog:modal")),
      "네이티브 모달 표시",
    );
    if (width === 390)
      assert(near(dialog.y + dialog.height, 850), "네이티브 모바일 하단 정렬");
    await page.mouse.click(5, 5);
    assert(await active(primary), "네이티브 배경 클릭 뒤 포커스");
    await closeSource();
    assert(await active(launcher), "네이티브 모달을 닫으면 실행 버튼으로 복귀");
    await setting("바깥 닫기 차단").uncheck();
    await openSource();
    await page.mouse.click(5, 5);
    await closed("source-modal");
  }
  const boundaries = [];
  for (const width of [671, 672, 1055, 1056, 1311, 1312]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(url);
    await openSource();
    const rect = await surface.boundingBox();
    const ratio =
      width < MOBILE_BREAKPOINT_PX
        ? 1
        : width < 1056
          ? 0.84
          : width < 1312
            ? 0.6
            : 0.48;
    assert(
      Math.abs(rect.width - width * ratio) < 1,
      `원본 전환점 너비 ${width}`,
    );
    if (width <= MOBILE_BREAKPOINT_PX) {
      await checkFooterPair(width);
      await checkSingleFooter(width);
    }
    await closeSource();
    if (width <= MOBILE_BREAKPOINT_PX) {
      for (const secondaryCount of [2, 3]) {
        await setting("보조 행동 수").selectOption(String(secondaryCount));
        await openSource();
        await checkMultipleFooter(width, secondaryCount);
        await closeSource();
      }
    }
    boundaries.push(width);
  }
  assert(errors.length === 0, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return { checked: results, boundaries, errors };
}
