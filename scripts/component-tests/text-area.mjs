// Playwright CLI의 실제 Chromium에서 공개 입력과 예시 상태 조작을 반복한다.
export default async function checkTextArea(page) {
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  const errors = [];
  const results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=text-area",
      );
      await page.setViewportSize({ width, height: 900 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const area = page.getByTestId("controlled-area");
      await area.waitFor();
      const dimensions = await area.evaluate((node) => {
        const style = getComputedStyle(node);
        return {
          rows: node.rows,
          height: node.getBoundingClientRect().height,
          padding: style.paddingTop,
          resize: style.resize,
        };
      });
      assert(
        dimensions.rows === 4 && Math.abs(dimensions.height - 100) < 1,
        "기본 네 줄 높이",
      );
      assert(
        dimensions.padding === "11px" && dimensions.resize === "vertical",
        "원본 여백과 세로 크기 조절",
      );
      assert(
        (await area.getAttribute("aria-describedby")) ===
          "helper-controlled-area",
        "도움말 연결",
      );
      await area.click();
      await area.pressSequentially("abc");
      await page.keyboard.press("Enter");
      await area.pressSequentially("def");
      await button("폼 값 확인").click();
      assert((await area.inputValue()) === "abc\ndef", "Enter 줄바꿈과 입력");
      assert(
        (await page.getByTestId("form-data").textContent()).includes(
          "abc\\ndef",
        ),
        "네이티브 폼 값 전달",
      );
      const events = JSON.parse(
        await page.getByTestId("event-counts").textContent(),
      );
      assert(
        events.inputCount > 0 &&
          events.changeCount > 0 &&
          events.focusCount > 0 &&
          events.blurCount > 0 &&
          events.keyCount > 0 &&
          events.pointerCount > 0 &&
          events.beforeCount > 0,
        "네이티브 입력·포커스·키·포인터 전달",
      );
      await button("외부 값 지정").click();
      assert(
        (await area.inputValue()) === "외부에서 받은 값",
        "외부 value 바인딩",
      );
      await button("포커스 전체 선택 전환").click();
      await button("참조로 포커스").click();
      const selected = await area.evaluate((node) => [
        node.selectionStart,
        node.selectionEnd,
        node.value.length,
        document.activeElement === node,
      ]);
      assert(
        selected[0] === 0 && selected[1] === selected[2] && selected[3],
        "ref와 selectTextOnFocus",
      );
      await button("null 지정").click();
      assert((await area.inputValue()) === "", "null은 빈 textarea로 표시");
      await area.fill("초기화될 내용");
      await area.evaluate((n) => {
        n.form.addEventListener("reset", (event) => event.preventDefault(), {
          once: true,
        });
        n.form.reset();
      });
      assert(
        (await area.inputValue()) === "초기화될 내용" &&
          (await page.getByTestId("controlled-value").textContent()) ===
            '"초기화될 내용"',
        "취소한 reset은 값과 바인딩을 유지",
      );
      await button("폼 초기화").click();
      await page.waitForTimeout(20);
      assert((await area.inputValue()) === "", "네이티브 폼 초기화");
      assert(
        (await page.getByTestId("controlled-value").textContent()) === '""',
        "초기화 바인딩 동기화",
      );

      await button("경고 전환").click();
      assert(
        (await area.getAttribute("aria-describedby")) ===
          "warn-controlled-area",
        "경고 설명 연결",
      );
      await button("오류 전환").click();
      assert(
        (await area.getAttribute("aria-invalid")) === "true",
        "오류 접근성 상태",
      );
      assert(
        (await area.getAttribute("aria-errormessage")) ===
          "error-controlled-area",
        "오류 메시지 연결",
      );
      assert(
        (await page.locator("#warn-controlled-area").count()) === 0,
        "오류가 경고보다 우선",
      );
      await area.focus();
      await page.waitForTimeout(100);
      assert(
        await area.evaluate((node) => {
          const sample = document.createElement("span");
          sample.style.color = "var(--cds-focus)";
          node.parentElement.append(sample);
          const expected = getComputedStyle(sample).color;
          sample.remove();
          return getComputedStyle(node).outlineColor === expected;
        }),
        "오류에서도 포커스 테두리 우선",
      );
      await button("비활성 전환").click();
      assert(await area.isDisabled(), "비활성 입력");
      assert(
        (await area.getAttribute("aria-invalid")) === null,
        "비활성 오류 억제",
      );
      await button("폼 값 확인").click();
      assert(
        !(await page.getByTestId("form-data").textContent()).includes(
          "description",
        ),
        "비활성 폼 값 제외",
      );
      await button("비활성 전환").click();
      await button("읽기 전용 전환").click();
      assert(
        (await area.getAttribute("readonly")) !== null &&
          (await area.getAttribute("aria-invalid")) === null,
        "읽기 전용 오류 억제",
      );
      await area.focus();
      await page.keyboard.type("차단");
      assert((await area.inputValue()) === "", "읽기 전용 값 유지");
      await button("읽기 전용 전환").click();
      await button("Fluid 전환").click();
      const fluidWrapper = area.locator("..");
      assert(
        (await fluidWrapper.getAttribute("data-invalid")) === "true",
        "Fluid 오류 컨테이너",
      );
      assert(
        await fluidWrapper.locator("#error-controlled-area").isVisible(),
        "Fluid 내부 오류 메시지",
      );
      assert(
        (await area.evaluate((node) => getComputedStyle(node).resize)) ===
          "none",
        "Fluid 오류에서 크기 조절 잠금",
      );
      await button("오류 전환").click();
      assert(
        await fluidWrapper.locator("#warn-controlled-area").isVisible(),
        "Fluid 내부 경고 메시지",
      );
      await button("경고 전환").click();
      assert(
        (await page.locator("#helper-controlled-area").count()) === 0,
        "Fluid 도움말 숨김",
      );
      assert(
        (await page
          .locator("#context-area")
          .locator("xpath=ancestor::*[@data-fluid][1]")
          .getAttribute("data-fluid")) === "true",
        "FluidForm 문맥 상속",
      );

      const limited = page.getByTestId("limited-area");
      await button("복합 문자 지정").click();
      assert(
        (await page.locator("#counter-limited-area").textContent()) ===
          "10글자 중 3글자",
        "가족 이모지·결합 문자·한글 글자 수",
      );
      await button("초과값 지정").click();
      assert(
        (await limited.inputValue()) === "0123456789초과",
        "외부 초과값 보존",
      );
      assert(
        (await limited.getAttribute("aria-invalid")) === "true",
        "초과값 접근성 오류",
      );
      await button("제한 입력 비우기").click();
      await limited.focus();
      await page.keyboard.insertText("0123456789초과");
      assert(
        (await limited.inputValue()) === "0123456789",
        "긴 삽입을 남은 글자 수에 맞춤",
      );
      assert(
        await page
          .getByText("입력 한도에 도달했습니다.", { exact: true })
          .isVisible(),
        "사용자 지정 한도 알림",
      );
      await limited.evaluate((node) => node.setSelectionRange(2, 5));
      await page.keyboard.insertText("👨‍👩‍👧‍👦é가나다");
      assert(
        (await limited.inputValue()) === "01👨‍👩‍👧‍👦é가56789",
        "선택한 범위 치환과 복합 글자 경계",
      );
      assert(
        (await limited.getAttribute("aria-describedby")) ===
          "counter-limited-area",
        "계수기 설명 연결",
      );
      const native = page.locator("#native-limit-area");
      assert(
        (await native.getAttribute("data-custom")) === "textarea" &&
          (await native.getAttribute("maxlength")) === "3",
        "네이티브 속성 전달 위치",
      );
      assert(
        (await native.evaluate((node) => getComputedStyle(node).resize)) ===
          "both",
        "cols의 resize를 네이티브 style로 재정의",
      );
      await native.fill("");
      await native.pressSequentially("abcd");
      assert((await native.inputValue()) === "abc", "네이티브 maxlength 제한");
      assert(
        (await page
          .locator("#columns-area")
          .evaluate((node) => getComputedStyle(node).resize)) === "none",
        "cols 기본 크기 조절 잠금",
      );
      assert(
        (await page
          .getByRole("textbox", { name: "직접 만든 레이블", exact: true })
          .count()) === 1,
        "labelChildren 접근성 이름",
      );
      assert(
        (await page
          .getByRole("textbox", { name: "숨긴 레이블", exact: true })
          .count()) === 1,
        "숨긴 레이블 이름 유지",
      );

      const growing = page.getByTestId("growing-area");
      await button("여러 줄 지정").click();
      await page.waitForTimeout(80);
      let growState = await growing.evaluate((node) => ({
        height: node.getBoundingClientRect().height,
        overflow: getComputedStyle(node).overflowY,
        scroll: node.scrollHeight,
        client: node.clientHeight,
      }));
      assert(
        Math.abs(growState.height - 100) < 1 &&
          growState.overflow === "auto" &&
          growState.scroll > growState.client,
        "maxRows 네 줄에서 스크롤",
      );
      await button("최대 행 전환").click();
      await page.waitForTimeout(80);
      growState = await growing.evaluate((node) => ({
        height: node.getBoundingClientRect().height,
        overflow: getComputedStyle(node).overflowY,
      }));
      assert(
        growState.height > 200 && growState.overflow === "hidden",
        "제한 없는 자동 높이",
      );
      await button("짧은 글 지정").click();
      await page.waitForTimeout(80);
      assert(
        Math.abs((await growing.boundingBox()).height - 60) < 1,
        "rows 최소 높이로 축소",
      );
      await button("자동 높이 전환").click();
      await page.waitForTimeout(40);
      assert(
        (await growing.evaluate((node) => node.style.height)) === "",
        "grow 종료 후 직접 높이 제거",
      );
      assert(
        (await growing.evaluate((node) => getComputedStyle(node).resize)) ===
          "vertical",
        "grow 종료 후 수동 크기 조절 복구",
      );
      const skeleton = page.getByTestId("area-skeleton");
      const skeletonHeight = await skeleton
        .locator(":scope > div")
        .evaluate((node) => node.getBoundingClientRect().height);
      assert(skeletonHeight === 100, "일반 Skeleton 원본 높이");
      assert(
        (await page
          .getByTestId("area-skeleton-hidden")
          .locator(":scope > span")
          .count()) === 0,
        "Skeleton 레이블 생략",
      );
      await skeleton.click();
      await page.getByTestId("fluid-area-skeleton").click();
      assert(
        (await page.getByTestId("skeleton-count").textContent()) === "2",
        "Skeleton 포인터 이벤트 전달",
      );
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "좁은 화면과 긴 메시지 가로 넘침 없음",
      );
      results.push({
        width,
        theme,
        input: "passed",
        count: "passed",
        grow: "passed",
        fluid: "passed",
        skeleton: "passed",
      });
    }
  }
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.evaluate(() => navigator.clipboard.writeText("붙여넣기 확인"));
  const pasted = page.getByTestId("controlled-area");
  await pasted.fill("");
  await pasted.press("ControlOrMeta+V");
  assert(
    (await pasted.inputValue()) === "붙여넣기 확인",
    "시스템 클립보드 붙여넣기",
  );
  const pastedEvents = JSON.parse(
    await page.getByTestId("event-counts").textContent(),
  );
  assert(pastedEvents.pasteCount > 0, "네이티브 paste 이벤트 전달");
  const composing = await page.getByTestId("limited-area").evaluate((node) => {
    const event = new InputEvent("beforeinput", {
      inputType: "insertCompositionText",
      data: "조합",
      isComposing: true,
      bubbles: true,
      cancelable: true,
    });
    node.dispatchEvent(event);
    return event.defaultPrevented;
  });
  assert(!composing, "조합 중 beforeinput 경로를 차단하지 않음");
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  const rtl = await page.locator("#fluid-area").evaluate((node) => {
    const component = node.closest(".cf-text-area");
    const label = component.querySelector("label").getBoundingClientRect();
    const counter = component
      .querySelector(".cf-text-area-counter")
      .getBoundingClientRect();
    return label.x > counter.x;
  });
  assert(rtl, "RTL에서 Fluid 레이블과 계수기 방향");
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.locator("#controlled-area").focus();
  const skeletonAnimations = await page
    .locator(".cf-text-area-skeleton span, .cf-fluid-text-area-skeleton span")
    .evaluateAll((nodes) =>
      nodes.reduce((count, node) => count + node.getAnimations().length, 0),
    );
  assert(skeletonAnimations === 0, "동작 줄이기에서 Skeleton 모션 중단");
  assert(
    await page
      .locator("#controlled-area")
      .evaluate((node) => document.activeElement === node),
    "고대비·RTL에서 키보드 포커스 유지",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  assert(errors.length === 0, errors.join("\n"));
  return { results, rtl: "passed", reducedMotion: "passed", errors };
}
