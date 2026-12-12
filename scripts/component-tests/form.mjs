// 네이티브 폼 의미·action 생명주기·그룹 상태와 Fluid 문맥을 실제 브라우저에서 확인한다.
export default async function checkForm(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const onError = (error) => errors.push(error.message);
  const onConsole = (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  };
  page.on("pageerror", onError);
  page.on("console", onConsole);
  const toggle = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const style = (locator) =>
    locator.evaluate((node) => {
      const css = getComputedStyle(node);
      return {
        margin: css.marginBottom,
        font: css.fontSize,
        line: css.lineHeight,
        color: css.color,
        display: css.display,
        direction: css.flexDirection,
        align: css.alignItems,
        flex: css.flex,
        position: css.position,
        top: css.top,
        left: css.left,
        right: css.right,
        height: css.height,
      };
    });
  const results = [];
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=form",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const group = page.getByTestId("form-group");
      const label = page.getByTestId("form-label");
      const name = page.locator("#form-name");
      await group.waitFor();
      assert(
        (await page.getByTestId("form-refs").textContent()) ===
          "기본 FORM, Fluid FORM",
        "양쪽 form DOM 참조 바인딩",
      );
      assert(
        (await page.getByTestId("form-actions").textContent()) ===
          "적용:처음:FORM | 적용:매개변수없음 | 적용:반환없음",
        "순서대로 action 한 번 적용",
      );
      assert(
        (await style(group)).margin === "32px",
        "Svelte FormGroup 기본 여백",
      );
      assert(
        (await group.getAttribute("aria-labelledby")) === "form-group-legend",
        "fieldset legend 연결",
      );
      const description = await group.getAttribute("aria-describedby");
      assert(
        description &&
          (await group.locator(`[id="${description}"]`).count()) === 1,
        "생성된 그룹 설명 연결",
      );
      assert(
        (await label.getAttribute("for")) === "form-name" &&
          !(await label.getAttribute("id")),
        "FormLabel id는 label for로 전달",
      );
      const labelCss = await style(label);
      assert(
        labelCss.font === "12px" &&
          labelCss.line === "16px" &&
          labelCss.margin === "8px",
        "원본 레이블 고유 행간과 여백",
      );
      const item = await style(page.getByTestId("form-item"));
      assert(
        item.display === "flex" &&
          item.direction === "column" &&
          ["flex-start", "flow-start"].includes(item.align) &&
          item.flex === "1 1 auto",
        "FormItem 원본 배치",
      );
      await label.click();
      assert(
        await name.evaluate((node) => document.activeElement === node),
        "레이블 클릭은 연결 입력에 포커스",
      );
      await name.fill("변경한 이름");
      await name.press("Enter");
      assert(
        (await page.getByTestId("form-events").textContent()).includes(
          "제출 1",
        ),
        "네이티브 Enter 제출 전달",
      );
      const data = await page
        .getByTestId("standard-form")
        .evaluate((node) => Object.fromEntries(new FormData(node)));
      assert(
        data.name === "변경한 이름" && data.note === "기본 메모",
        "native name과 FormData 유지",
      );
      await toggle("폼 초기화");
      assert(
        (await name.inputValue()) === "기본 이름",
        "네이티브 reset 값 복원",
      );
      assert(
        (await page.getByTestId("form-events").textContent()).includes(
          "초기화 1",
        ),
        "reset callback 전달",
      );
      await page.getByTestId("override-label").click();
      assert(
        await page
          .locator("#form-note")
          .evaluate((node) => document.activeElement === node),
        "명시한 for가 id 기본 연결을 재정의",
      );
      await name.fill("");
      await toggle("폼 제출");
      assert(
        (await page.getByTestId("form-events").textContent()).includes(
          "제출 1",
        ),
        "required 네이티브 제약 검증 유지",
      );
      await name.fill("유효");
      await toggle("그룹 오류 전환");
      assert(
        (await group.getAttribute("data-invalid")) === "true",
        "그룹 invalid 표시",
      );
      const warning = group.locator(".cf-form-group-message svg");
      assert((await warning.count()) === 1, "오류일 때만 경고 아이콘");
      const warningStyle = await warning.evaluate((node) => {
        const css = getComputedStyle(node);
        return [css.marginTop, css.marginRight, css.marginLeft, css.minWidth];
      });
      assert(
        JSON.stringify(warningStyle) ===
          JSON.stringify(["1px", "4px", "3px", "16px"]),
        "Svelte 메시지 아이콘 원본 치수",
      );
      await toggle("그룹 비활성 전환");
      assert(
        (await name.isDisabled()) &&
          (await page
            .getByRole("button", { name: "폼 제출", exact: true })
            .isDisabled()),
        "fieldset이 모든 자식 조작을 비활성화",
      );
      await name.evaluate((node) => node.focus());
      assert(
        !(await name.evaluate((node) => document.activeElement === node)),
        "비활성 fieldset 입력은 focus 불가",
      );
      await page.waitForFunction(() => {
        const node = document.querySelector('[data-testid="form-label"]');
        return (
          getComputedStyle(node).color ===
            getComputedStyle(document.documentElement)
              .getPropertyValue("--cds-text-disabled")
              .trim() ||
          getComputedStyle(node).color === "rgb(198, 198, 198)" ||
          getComputedStyle(node).color === "rgba(244, 244, 244, 0.25)"
        );
      });
      await toggle("그룹 비활성 전환");
      await toggle("그룹 설명 전환");
      assert(
        !(await group.getAttribute("aria-describedby")) &&
          (await group.locator(".cf-form-group-message").count()) === 0,
        "설명 해제 시 DOM과 연결 제거",
      );
      await toggle("그룹 설명 전환");
      await toggle("설명 연결 전환");
      assert(
        (await group.getAttribute("aria-describedby")) ===
          "external-description",
        "native aria-describedby override",
      );
      await toggle("그룹 여백 전환");
      assert((await style(group)).margin === "0px", "noMargin 동적 적용");
      await toggle("그룹 제목 전환");
      assert(
        (await group.locator("legend").count()) === 0,
        "빈 legendText에서 legend 미생성",
      );
      await toggle("그룹 제목 전환");
      await toggle("Action 매개변수 전환");
      assert(
        !(await page.getByTestId("form-actions").textContent()).includes(
          "변경",
        ),
        "action 배열 변경은 다시 적용하거나 update하지 않음",
      );
      await toggle("Form 마운트 전환");
      assert(
        (await page.getByTestId("form-actions").textContent()).endsWith(
          "해제:처음 | 해제:매개변수없음",
        ),
        "파괴 함수는 원본 순서대로 실행",
      );
      assert(
        (await page.getByTestId("form-refs").textContent()).startsWith(
          "기본 없음",
        ),
        "unmount 시 ref 해제",
      );
      await toggle("Form 마운트 전환");
      assert(
        (await page.getByTestId("form-actions").textContent()).endsWith(
          "적용:변경:FORM | 적용:매개변수없음 | 적용:반환없음",
        ),
        "재마운트 때 현재 action 매개변수로 적용",
      );
      assert(
        !(await page.getByTestId("form-actions").textContent()).includes(
          "업데이트",
        ),
        "원본에 없는 action update 호출 없음",
      );
      assert(
        (await style(page.getByTestId("fluid-group"))).margin === "0px",
        "FluidForm 그룹 여백 제거",
      );
      const fluidLabel = await style(page.getByTestId("fluid-label"));
      assert(
        fluidLabel.position === "absolute" &&
          fluidLabel.top === "13px" &&
          fluidLabel.left === "16px" &&
          fluidLabel.margin === "0px",
        "Fluid 레이블 원본 위치",
      );
      assert(
        (await style(page.locator('label[for="fluid-note"]'))).position ===
          "absolute",
        "TextArea Fluid 문맥",
      );
      assert(
        (await style(page.locator('label[for="fluid-number"]'))).position ===
          "absolute",
        "NumberInput Fluid 문맥",
      );
      assert(
        (await style(page.locator('label[for="fluid-select"]'))).position ===
          "absolute",
        "Select Fluid 문맥",
      );
      const dropdown = page.locator("#fluid-dropdown");
      assert((await style(dropdown)).height === "64px", "Dropdown Fluid 문맥");
      await page.locator("#fluid-note").fill("Fluid 입력 변경");
      await page.locator("#fluid-select").selectOption("b");
      await dropdown.click();
      await page
        .getByRole("listbox")
        .getByRole("option", { name: "둘째 항목", exact: true })
        .click();
      await toggle("Fluid 제출");
      assert(
        (await page.getByTestId("form-events").textContent()).includes(
          "Fluid 제출 1",
        ),
        "FluidForm native 제출 callback",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/form-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, status: "passed" });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  assert(
    (await style(page.getByTestId("fluid-label"))).right === "16px",
    "RTL의 Fluid 레이블은 오른쪽에서 16px",
  );
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.locator("#form-name").focus();
  assert(
    await page
      .locator("#form-name")
      .evaluate((node) => getComputedStyle(node).outlineStyle !== "none"),
    "고대비 포커스 표시",
  );
  await page.screenshot({
    path: "output/playwright/form-rtl-forced.png",
    fullPage: true,
  });
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  page.off("pageerror", onError);
  page.off("console", onConsole);
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    errors,
  };
}
