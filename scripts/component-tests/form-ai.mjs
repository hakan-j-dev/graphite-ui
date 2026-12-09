// AI 장식 범위와 기존 폼의 값·검증·제출·초기화 소유권을 함께 확인한다.
export default async function checkFormAI(page) {
  const fields = [
    "text",
    "area",
    "number",
    "date",
    "dropdown",
    "combo",
    "multi",
    "filterable",
    "select",
  ];
  const labels = {
    text: "텍스트 값",
    area: "여러 줄 값",
    number: "숫자 값",
    date: "날짜 값",
    dropdown: "드롭다운 값",
    combo: "콤보박스 값",
    multi: "다중 선택 값",
    filterable: "검색 다중 선택 값",
    select: "셀렉트 값",
  };
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [],
    results = [];
  const onError = (error) => errors.push(error.message);
  const onConsole = (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  };
  page.on("pageerror", onError);
  page.on("console", onConsole);
  const toggle = (label, value) =>
    page.getByRole("checkbox", { name: label, exact: true }).setChecked(value);
  const scope = (value) =>
    page.locator(`input[name="form-ai-scope"][value="${value}"]`).check();
  const individual = (value) =>
    page
      .getByRole("combobox", { name: "개별 AI 입력", exact: true })
      .selectOption(value);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("form-ai-state").textContent());
  const region = () => page.getByTestId("form-ai-form");
  const field = (key) => page.locator(`#form-ai-${key}`);
  const checkManual = async () => {
    const input = region().getByRole("checkbox", {
      name: "일반 체크 항목",
      exact: true,
    });
    if (!(await input.isChecked())) {
      await input.focus();
      await input.press("Space");
    }
    assert(await input.isChecked(), "일반 Checkbox의 native 키보드 선택");
  };
  const settle = () =>
    page.evaluate(async () => {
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
  const load = async (theme, fluid, mode = "all") => {
    await page.goto(
      "http://127.0.0.1:5178/scripts/component-preview.html?component=form-ai",
    );
    await page
      .getByRole("combobox", { name: "테마", exact: true })
      .selectOption(theme);
    await toggle("Fluid 폼", fluid);
    await scope(mode);
    await field("text").waitFor();
    await settle();
  };
  const nativeData = () =>
    region().evaluate((node) => {
      const data = new FormData(node);
      return Object.fromEntries(
        [...new Set(data.keys())].map((name) => [name, data.getAll(name)]),
      );
    });
  const verifyARIA = async () => {
    const failures = await region().evaluate((form) => {
      const failures = [];
      for (const node of form.querySelectorAll(
        "[aria-labelledby],[aria-describedby],[aria-errormessage]",
      ))
        for (const name of [
          "aria-labelledby",
          "aria-describedby",
          "aria-errormessage",
        ])
          for (const id of (node.getAttribute(name) ?? "")
            .split(/\s+/)
            .filter(Boolean))
            if (!document.getElementById(id))
              failures.push(`${node.id || node.tagName}:${name}:${id}`);
      return failures;
    });
    assert(
      failures.length === 0,
      `설명과 오류의 실제 연결 ${failures.join(", ")}`,
    );
  };
  const verifyScope = async (mode, target = "text") => {
    await individual(target);
    await scope(mode);
    await settle();
    for (const key of [...fields, "manual"]) {
      const container = region().locator(`[data-form-ai-field="${key}"]`);
      const expected =
        key !== "manual" &&
        (mode === "all" || (mode === "one" && key === target));
      assert(
        (await container.locator(".cf-ai-label").count()) === Number(expected),
        `${key}의 명시적 AI 범위 ${mode}/${target}`,
      );
      if (expected) {
        const dimensions = await container
          .locator(".cf-ai-label button")
          .first()
          .evaluate((node) => ({
            width: node.getBoundingClientRect().width,
            height: node.getBoundingClientRect().height,
          }));
        assert(
          dimensions.width === 16 && dimensions.height === 16,
          `${key}의 입력별 mini 장식`,
        );
      }
    }
    assert(
      await region().evaluate(
        (node) =>
          getComputedStyle(node).backgroundImage === "none" &&
          !node.hasAttribute("decorator") &&
          !node.hasAttribute("aiLabel"),
      ),
      "폼 자체에는 AI 상태나 표면을 주입하지 않음",
    );
    await verifyARIA();
  };
  const captureReset = async (theme, fluid, mode) => {
    await load(theme, fluid, mode);
    await button("외부 값 대입").click();
    await field("text").fill("초기화 직전 텍스트");
    await checkManual();
    const before = await state();
    await button("폼 초기화").click();
    await settle();
    const after = await state();
    assert(
      after.resets === 1 && after.submits === 0 && after.reverts.length === 0,
      "native reset은 제출이나 AI 복원 호출을 만들지 않음",
    );
    assert(
      after.inputs === before.inputs && after.changes === before.changes,
      "reset은 가짜 input·change를 만들지 않음",
    );
    return {
      values: after.values,
      edited: after.edited,
      data: await nativeData(),
      dom: await region().evaluate((form) =>
        [
          ...form.querySelectorAll("input:not([type=hidden]),textarea,select"),
        ].map((node) => ({
          id: node.id,
          name: node.name,
          type: node.type,
          value: node.value,
          checked: node.type === "checkbox" ? node.checked : undefined,
        })),
      ),
    };
  };
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"])
      for (const fluid of [false, true]) {
        await page.setViewportSize({ width, height: 1100 });
        await load(theme, fluid);
        assert(
          (await state()).ref && (await page.locator("form").count()) === 1,
          "기본·Fluid 모두 단일 native form과 ref 유지",
        );
        const originals = Object.fromEntries(
          await Promise.all(
            fields.map(async (key) => [key, await field(key).elementHandle()]),
          ),
        );
        const initial = await state();
        for (const [mode, target] of [
          ["none", "text"],
          ["all", "text"],
          ...fields.map((key) => ["one", key]),
          ["all", "text"],
        ]) {
          await verifyScope(mode, target);
          for (const key of fields)
            assert(
              await field(key).evaluate(
                (node, original) => node === original,
                originals[key],
              ),
              `${key} 장식 전환 뒤 input DOM 유지`,
            );
          const current = await state();
          assert(
            JSON.stringify(current.values) === JSON.stringify(initial.values) &&
              current.inputs === 0 &&
              current.changes === 0 &&
              current.submits === 0 &&
              current.resets === 0,
            "장식 전환은 값과 폼 이벤트를 바꾸지 않음",
          );
        }
        for (const key of fields) {
          const trigger = region().getByRole("button", {
            name: `AI ${labels[key]} 설명`,
            exact: true,
          });
          await trigger.focus();
          await trigger.press("Enter");
          await region().locator(".cf-ai-label-content:visible").waitFor();
          const before = await state();
          await region()
            .getByRole("button", { name: "제안 근거 확인", exact: true })
            .click();
          const after = await state();
          assert(
            after.explains === before.explains + 1 &&
              after.submits === 0 &&
              JSON.stringify(after.values) === JSON.stringify(before.values),
            `${key} 설명 작업은 호출자 콜백이며 제출·값 변경과 분리`,
          );
          await trigger.press("Escape");
          assert(
            await trigger.evaluate((node) => document.activeElement === node),
            `${key} 설명 Escape 뒤 포커스 반환`,
          );
        }
        for (const [key, value] of [
          ["text", "변경한 텍스트"],
          ["area", "변경한 여러 줄"],
          ["number", "9"],
          ["date", "2026-10-28"],
        ]) {
          await field(key).fill(value);
          await field(key).blur();
        }
        await field("dropdown").click();
        await region()
          .getByRole("listbox")
          .getByRole("option", { name: "직접 선택", exact: true })
          .click();
        await field("combo").fill("직접");
        await region()
          .getByRole("listbox")
          .getByRole("option", { name: "직접 선택", exact: true })
          .click();
        await field("multi").click();
        await page.locator("#form-ai-multi-edited").click();
        await field("multi").press("Escape");
        await field("filterable").fill("직접");
        assert(
          !(await state()).edited.filterable,
          "다중 선택 검색어 입력은 생성된 선택을 수정하지 않음",
        );
        await page.locator("#form-ai-filterable-edited").click();
        await field("filterable").press("Escape");
        await field("select").selectOption("edited");
        await settle();
        const chosenData = await nativeData();
        assert(
          chosenData.dropdown[0] === "edited" &&
            chosenData.combo[0] === "직접 선택" &&
            chosenData.multi.includes("edited") &&
            chosenData.filterable.includes("edited") &&
            chosenData.select[0] === "edited",
          "기존 ID·검색어·다중 hidden name과 native select의 실제 제출 값 유지",
        );
        const edited = await state();
        assert(
          fields.every((key) => edited.edited[key]),
          "각 입력의 기존 이벤트로 호출자가 수정 여부를 기록",
        );
        for (const key of fields) {
          const before = await state();
          await region()
            .getByRole("button", {
              name: `${labels[key]} AI 복원`,
              exact: true,
            })
            .click();
          await settle();
          const after = await state();
          assert(
            after.reverts.at(-1) === key &&
              after.edited[key] === false &&
              JSON.stringify(after.values[key]) ===
                JSON.stringify(initial.values[key]),
            `${key}는 호출자가 요청한 해당 값만 복원`,
          );
          for (const other of fields.filter((other) => other !== key))
            assert(
              JSON.stringify(after.values[other]) ===
                JSON.stringify(before.values[other]),
              `${key} 복원은 ${other} 값을 유지`,
            );
          assert(
            after.inputs === before.inputs &&
              after.changes === before.changes &&
              after.submits === 0 &&
              after.resets === 0,
            `${key} 복원은 가짜 입력·폼 이벤트를 만들지 않음`,
          );
        }
        assert(
          (await state()).values.comboId === initial.values.comboId,
          "ComboBox 복원은 호출자가 선택 ID와 표시 검색어를 함께 반영",
        );
        const restoredData = await nativeData();
        assert(
          restoredData.dropdown[0] === "original" &&
            restoredData.combo[0] === "AI 제안" &&
            JSON.stringify(restoredData.multi) ===
              JSON.stringify(["original"]) &&
            JSON.stringify(restoredData.filterable) ===
              JSON.stringify(["original"]) &&
            restoredData.select[0] === "original",
          "개별 복원 후에도 기존 native 제출 구조 유지",
        );
        await field("text").fill("");
        await button("폼 제출").click();
        assert(
          (await state()).submits === 0 &&
            (await state()).invalidFields.includes("text") &&
            (await field("text").getAttribute("aria-invalid")) === "true",
          "native required 실패를 호출자가 기존 오류 prop으로 표시",
        );
        await verifyARIA();
        await field("text").fill("제출한 텍스트");
        await field("text").press("Enter");
        assert(
          (await state()).submits === 1 &&
            (await state()).payload.text[0] === "제출한 텍스트",
          "기존 Enter 제출과 native FormData 유지",
        );
        await toggle("그룹 비활성", true);
        assert(
          (await field("text").isDisabled()) &&
            (await button("폼 제출").isDisabled()) &&
            Object.keys(await nativeData()).length === 0,
          "fieldset은 입력·AI 버튼·제출과 native 데이터 포함을 제어",
        );
        for (const node of await region().locator(".cf-ai-label button").all())
          assert(
            await node.isDisabled(),
            "disabled fieldset 안의 AI 조작 비활성",
          );
        await toggle("그룹 비활성", false);
        await toggle("지원 입력 읽기 전용", true);
        for (const key of fields)
          assert(
            await field(key).evaluate(
              (node) =>
                node.readOnly === true ||
                node.getAttribute("aria-readonly") === "true",
            ),
            `${key} 기존 읽기 전용 전달`,
          );
        await checkManual();
        assert(
          (await state()).values.manual,
          "AI를 지원하지 않는 일반 Checkbox는 기존 호출자 상태 유지",
        );
        await toggle("지원 입력 읽기 전용", false);
        await button("외부 값 대입").click();
        assert((await state()).values.number === 0, "외부 숫자 0 바인딩 유지");
        await button("숫자 null 대입").click();
        const empty = await state();
        for (const mode of ["none", "one", "all"]) {
          await scope(mode);
          const current = await state();
          assert(
            current.values.number === null &&
              current.inputs === empty.inputs &&
              current.changes === empty.changes,
            "AI 범위 변경은 null을 생성 초기값으로 복원하지 않음",
          );
        }
        await scope("all");
        await page
          .getByRole("combobox", { name: "방향", exact: true })
          .selectOption("rtl");
        await page.emulateMedia({
          forcedColors: "active",
          reducedMotion: "reduce",
        });
        const accessibleTrigger = region().getByRole("button", {
          name: "AI 여러 줄 값 설명",
          exact: true,
        });
        await accessibleTrigger.focus();
        assert(
          await accessibleTrigger.evaluate((node) => {
            const css = getComputedStyle(node);
            return (
              document.activeElement === node &&
              (css.outlineStyle !== "none" ||
                (css.borderStyle === "solid" &&
                  parseFloat(css.borderWidth) > 0))
            );
          }),
          "강제 색상·동작 줄이기의 AI 키보드 포커스",
        );
        await page.emulateMedia({
          forcedColors: "none",
          reducedMotion: "no-preference",
        });
        await page
          .getByRole("combobox", { name: "방향", exact: true })
          .selectOption("ltr");
        await settle();
        assert(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <=
              document.documentElement.clientWidth + 1,
          ),
          "기본·Fluid 폼의 문서 가로 넘침 없음",
        );
        await page.screenshot({
          path: `/tmp/careflow-form-ai-${width}-${theme}-${fluid ? "fluid" : "default"}.png`,
          fullPage: true,
        });
        await accessibleTrigger.click();
        await toggle("폼 표시", false);
        assert(
          (await page.locator(".cf-ai-label-content:visible").count()) === 0 &&
            !(await state()).ref,
          "열린 설명과 form ref의 제거 정리",
        );
        const allReset = await captureReset(theme, fluid, "all"),
          noneReset = await captureReset(theme, fluid, "none");
        assert(
          JSON.stringify(allReset) === JSON.stringify(noneReset),
          "AI 유무와 무관하게 같은 기존 native·Svelte reset 결과 유지",
        );
        results.push({
          width,
          theme,
          fluid,
          scopes: "none/all/each",
          native: "PASS",
          ownership: "PASS",
        });
      }
  page.off("pageerror", onError);
  page.off("console", onConsole);
  assert(errors.length === 0, errors.join("\n"));
  return { fields, results, errors };
}
