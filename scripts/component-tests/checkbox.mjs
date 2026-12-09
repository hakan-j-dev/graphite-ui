export default async function checkCheckbox(page) {
  const errors = [];
  const warnings = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    if (message.type() === "warning") warnings.push(message.text());
  });
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const control = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const select = (name, value) =>
    page.getByRole("combobox", { name, exact: true }).selectOption(value);
  const state = async () =>
    JSON.parse(await page.getByTestId("checkbox-state").textContent());
  const frames = () =>
    page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  const single = page.getByTestId("controlled-checkbox-input");
  const label = page.locator('label[for="checkbox-single"]');
  await page.reload();
  await page.getByTestId("checkbox-state").waitFor();
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 900 });
      await select("테마", theme);
      await select("방향", "ltr");
      await button("체크박스 초기화").click();
      await frames();
      assert(!(await single.isChecked()), "default unchecked");
      assert(
        JSON.stringify((await state()).childChecks) === '["number:true"]',
        "initial group membership dispatches one source check",
      );
      assert(
        (await state()).groupChanges.length === 0,
        "no initial group change",
      );
      await label.click();
      assert(
        (await single.isChecked()) &&
          JSON.stringify((await state()).checks) === "[true]",
        "pointer label updates one check",
      );
      assert(
        (await state()).events.filter((item) => item === "change").length === 1,
        "one native change",
      );
      await single.press("Space");
      assert(!(await single.isChecked()), "Space unchecks");
      await control("부분 선택").check();
      assert(
        await single.evaluate((node) => node.indeterminate),
        "indeterminate binding",
      );
      await single.press("Space");
      assert(
        (await state()).checked && !(await state()).indeterminate,
        "Space clears mixed state and checks",
      );
      await button("체크박스 참조 포커스").click();
      assert(
        await single.evaluate((node) => document.activeElement === node),
        "bound ref focuses native input",
      );
      assert(
        (await label.evaluate(
          (node) => getComputedStyle(node, "::before").outlineWidth,
        )) === "2px",
        "focus outline",
      );
      await control("Checkbox 읽기 전용").check();
      const beforeReadonly = (await state()).checks.length;
      await label.click();
      await single.press("Space");
      await button("Checkbox 폼 reset").click();
      await frames();
      assert(
        (await state()).checked &&
          (await state()).checks.length === beforeReadonly,
        "readonly pointer keyboard and reset preserve value",
      );
      assert(
        (await single.getAttribute("aria-readonly")) === "true",
        "readonly aria",
      );
      assert(
        (await page.locator("#readonly-checkbox-single").textContent()) ===
          "Read-only",
        "source readonly default",
      );
      await control("Checkbox 읽기 전용").uncheck();
      await control("Checkbox 오류").check();
      await control("Checkbox 경고").check();
      assert(
        (await single.getAttribute("aria-invalid")) === "true",
        "invalid aria",
      );
      assert(
        (await single.getAttribute("aria-describedby")).includes(
          "error-checkbox-single",
        ),
        "invalid description",
      );
      assert(
        (await page.locator("#error-checkbox-single").textContent()) ===
          "독립 오류",
        "invalid wins warning",
      );
      await control("Checkbox 비활성").check();
      assert(await single.isDisabled(), "native disabled");
      assert(
        (await single.getAttribute("aria-invalid")) === null,
        "disabled suppresses validation",
      );
      assert(
        (await single.getAttribute("aria-describedby")).includes(
          "helper-checkbox-single",
        ),
        "disabled helper remains",
      );
      await control("Checkbox 비활성").uncheck();
      await control("Checkbox 오류").uncheck();
      assert(
        (await single.getAttribute("aria-describedby")).includes(
          "warn-checkbox-single",
        ),
        "warning description",
      );
      await control("Checkbox 경고").uncheck();
      await control("Checkbox 필수").check();
      await control("외부 checked").uncheck();
      assert(
        !(await single.evaluate((node) => node.checkValidity())),
        "native required validation",
      );
      await control("외부 checked").check();
      assert(
        await single.evaluate((node) => node.checkValidity()),
        "required satisfied",
      );
      await control("Checkbox 필수").uncheck();
      await page.getByText("외부 폼 체크박스", { exact: true }).click();
      for (const [value, native] of [
        ["0", "0"],
        ["", "on"],
        ["null", "on"],
      ]) {
        await select("Checkbox 값", {
          label: value === "0" ? "숫자 0" : value === "" ? "빈 문자열" : "null",
        });
        await button("Checkbox 폼 제출").click();
        const submitted = (await state()).submission;
        assert(
          submitted.some(
            ([key, item]) => key === "single-choice" && item === native,
          ),
          `native submitted value ${native}`,
        );
        assert(
          submitted.some(
            ([key, item]) => key === "outside-choice" && item === "outside",
          ),
          "external form association",
        );
      }
      await control("폼 reset 취소").check();
      await button("Checkbox 폼 reset").click();
      await frames();
      assert(
        (await state()).checked && (await state()).externalChecked,
        "canceled reset ignored",
      );
      await control("폼 reset 취소").uncheck();
      const beforeReset = (await state()).checks.length;
      await button("Checkbox 폼 reset").click();
      await frames();
      assert(
        !(await state()).checked && !(await state()).externalChecked,
        "native reset syncs checked and external form",
      );
      assert(
        (await state()).checks.length === beforeReset,
        "standalone reset emits no check",
      );
      await label.click();
      assert(
        (await state()).checked,
        "first click after reset is not inverted",
      );
      await page
        .getByRole("textbox", { name: "Checkbox 제목", exact: true })
        .fill("직접 제목");
      assert(
        (await label.getAttribute("title")) === "직접 제목",
        "explicit title preserved",
      );
      await control("라벨 숨기기").check();
      assert(
        (await control("검증용 체크박스").count()) === 1,
        "hidden label remains accessible",
      );
      await control("라벨 숨기기").uncheck();
      await control("Checkbox 사용자 콘텐츠").check();
      assert(
        await page.getByTestId("checkbox-custom-label").isVisible(),
        "custom label snippet",
      );
      const beforeDecorator = (await state()).checked;
      await page.getByTestId("checkbox-decorator").click();
      assert(
        (await state()).checked === beforeDecorator,
        "decorator is outside toggle label",
      );
      await control("Checkbox 사용자 콘텐츠").uncheck();
      await control("외부 여백 제거").check();
      assert(
        (await page
          .getByTestId("controlled-checkbox")
          .evaluate((node) => getComputedStyle(node).marginBottom)) === "0px",
        "noMargin compatibility",
      );
      await control("장식 입력").check();
      assert(
        (await single.evaluate((node) => getComputedStyle(node).display)) ===
          "none",
        "decorative input hidden",
      );
      await control("장식 입력").uncheck();
      await control("Checkbox skeleton prop").check();
      assert(
        (await single.count()) === 0,
        "skeleton prop replaces native input",
      );
      await control("Checkbox skeleton prop").uncheck();
      await control("긴 Checkbox 라벨").check();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `long label does not overflow ${width}/${theme}`,
      );

      const numeric = control("숫자 항목");
      const string = control("문자 항목");
      assert(
        (await numeric.isChecked()) && !(await string.isChecked()),
        "numeric value distinguished from string",
      );
      assert(
        (await page.locator("#helper-checkbox-number").count()) === 1 &&
          !(await page.locator("#helper-checkbox-number").isVisible()),
        "group child helper exists for its description and follows v11 hiding",
      );
      await control("자식 경고").check();
      assert(
        (await page.locator("#warn-checkbox-number").count()) === 1 &&
          !(await page.locator("#warn-checkbox-number").isVisible()),
        "group child warning exists and follows v11 hiding",
      );
      await control("자식 오류").check();
      assert(
        (await page.locator("#error-checkbox-number").count()) === 1 &&
          !(await page.locator("#error-checkbox-number").isVisible()),
        "group child error wins warning and follows v11 hiding",
      );
      assert(
        (await page
          .locator('label[for="checkbox-number"]')
          .getAttribute("data-invalid")) === null,
        "v11 group border overrides child invalid",
      );
      assert(
        (await numeric.getAttribute("aria-describedby")).includes(
          "error-checkbox-number",
        ),
        "child description contains its own error",
      );
      await control("자식 오류").uncheck();
      await control("자식 경고").uncheck();
      const beforeGroup = (await state()).groupChanges.length;
      await page.getByText("두 번째 항목", { exact: true }).click();
      assert(
        JSON.stringify((await state()).groupSelected) === "[1,2]",
        "group membership adds numeric value",
      );
      assert(
        (await state()).groupChanges.length === beforeGroup + 1,
        "one group change per selection",
      );
      assert(
        (await state()).childChecks.filter((item) => item === "two:true")
          .length === 1,
        "one child check per selection",
      );
      await button("그룹 외부 값").click();
      assert(
        !(await numeric.isChecked()) && (await string.isChecked()),
        "external typed group binding",
      );
      await control("그룹 읽기 전용").check();
      await button("그룹 외부 비우기").click();
      assert(
        await string.isChecked(),
        "readonly group holds internal display on external selected change",
      );
      await control("그룹 읽기 전용").uncheck();
      assert(
        !(await string.isChecked()),
        "readonly release applies external selection",
      );
      await control("그룹 오류").check();
      await control("그룹 경고").check();
      await page
        .getByRole("textbox", { name: "CheckboxGroup id", exact: true })
        .fill("changed-checkbox-group");
      assert(
        (await numeric.getAttribute("aria-describedby")).includes(
          "error-changed-checkbox-group",
        ),
        "child uses dynamic group status ID",
      );
      assert(
        (await page.getByText("자식 오류 메시지", { exact: true }).count()) ===
          1 &&
          !(await page
            .getByText("자식 오류 메시지", { exact: true })
            .isVisible()),
        "group validation preserves child message DOM and v11 hiding",
      );
      await control("그룹 비활성").check();
      assert(await numeric.isDisabled(), "group fieldset disables children");
      assert(
        (await numeric.getAttribute("aria-invalid")) === null,
        "disabled group suppresses child invalid",
      );
      await control("그룹 비활성").uncheck();
      await control("그룹 오류").uncheck();
      assert(
        (await numeric.getAttribute("aria-describedby")).includes(
          "warn-changed-checkbox-group",
        ),
        "group warning description",
      );
      await control("그룹 경고").uncheck();
      await control("그룹 필수").check();
      assert(
        await page
          .getByTestId("controlled-checkbox-group")
          .locator('input[type="checkbox"]')
          .evaluateAll((nodes) => nodes.every((node) => node.required)),
        "source required propagates to every child",
      );
      await control("그룹 필수").uncheck();
      await page
        .getByRole("textbox", { name: "CheckboxGroup name", exact: true })
        .fill("changed-choice");
      assert(
        (await numeric.getAttribute("name")) === "changed-choice",
        "group name overrides child name",
      );
      await select("CheckboxGroup 배치", "horizontal");
      await control("그룹 사용자 콘텐츠").check();
      await control("범례 숨기기").check();
      assert(
        (await page
          .getByRole("group", {
            name: "사용자 그룹 범례",
            exact: true,
          })
          .count()) === 1,
        "custom hidden legend remains group name",
      );
      assert(
        await page
          .getByTestId("controlled-checkbox-group")
          .getByTestId("checkbox-decorator")
          .evaluate((node) => !node.closest("legend")),
        "장식 버튼은 범례의 이름 밖에 놓인다",
      );
      await control("범례 숨기기").uncheck();
      await control("그룹 사용자 콘텐츠").uncheck();
      await button("자식 값 타입 변경").click();
      await button("그룹 외부 값").click();
      assert(
        (await numeric.isChecked()) && (await string.isChecked()),
        "dynamic child value updates membership",
      );
      await button("그룹 폼 제출").click();
      assert(
        (await state()).submission.every(([key]) => key === "changed-choice"),
        "group native name submitted",
      );
      await button("그룹 폼 reset").click();
      await frames();
      assert(
        (await state()).groupSelected.length === 0,
        "group reset reconciles all members",
      );
      await page.getByText("배열 B", { exact: true }).click();
      assert(
        JSON.stringify((await state()).standalone) === '["a","b"]',
        "standalone array binding",
      );
      await page.getByText("배열 A", { exact: true }).click();
      assert(
        !(await control("배열 A 중복값").isChecked()),
        "same value duplicate shares membership",
      );
      assert(
        await single.evaluate((node) =>
          node
            .getAttribute("aria-describedby")
            .split(/\s+/)
            .every((id) => document.getElementById(id)),
        ),
        "descriptions resolve to existing elements",
      );
      await button("체크박스 마운트 전환").click();
      assert((await single.count()) === 0, "unmount removes native input");
      await button("체크박스 마운트 전환").click();
      await single.waitFor();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `no page overflow ${width}/${theme}`,
      );
      results.push({ width, theme, keyboard: true, forms: true, group: true });
    }
  await button("체크박스 초기화").click();
  await select("방향", "rtl");
  await control("외부 checked").check();
  assert(
    (await label.evaluate(
      (node) => getComputedStyle(node, "::after").marginInlineStart,
    )) === "-1px",
    "RTL source margin",
  );
  assert(
    (
      await label.evaluate(
        (node) => getComputedStyle(node, "::after").transform,
      )
    ).startsWith("matrix3d"),
    "RTL selected transform",
  );
  await single.press("Space");
  assert(!(await single.isChecked()), "RTL Space");
  await select("방향", "ltr");
  const skeleton = page.getByTestId("checkbox-skeleton");
  assert(
    (await skeleton.evaluate(
      (node) => node.getAnimations({ subtree: true }).length,
    )) === 1,
    "public skeleton animation",
  );
  await skeleton.click();
  assert(
    (await state()).events.includes("skeleton-click"),
    "skeleton native click",
  );
  await page.emulateMedia({
    reducedMotion: "reduce",
    forcedColors: "active",
    contrast: "more",
  });
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-testid="checkbox-skeleton"]')
        .getAnimations({ subtree: true }).length === 0,
  );
  await single.focus();
  assert(
    (await label.evaluate(
      (node) => getComputedStyle(node, "::before").outlineWidth,
    )) === "2px",
    "forced colors focus",
  );
  assert(
    await skeleton.evaluate(
      (node) =>
        getComputedStyle(node.firstElementChild).backgroundColor !==
        getComputedStyle(node.firstElementChild.firstElementChild)
          .backgroundColor,
    ),
    "forced colors skeleton layers differ",
  );
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
    contrast: "no-preference",
  });
  assert(errors.length === 0, errors.join("\n"));
  assert(warnings.length === 0, warnings.join("\n"));
  return {
    results,
    rtl: true,
    reducedMotion: true,
    forcedColors: true,
    errors,
    warnings,
  };
}
