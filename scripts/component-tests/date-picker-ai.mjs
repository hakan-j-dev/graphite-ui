// 실제 React 전체 스타일과 장식의 값·폼·키보드·설명 계약을 함께 확인한다.
export default async function checkDateNumberAI(page) {
  const component = "date";
  const name = component === "date" ? "날짜" : "숫자";
  const preview = component === "date" ? "date-picker-ai" : "number-input-ai";
  const prefix = component === "date" ? "date-ai" : "number-ai";
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const reference = await (
    await page.request.get(
      "http://127.0.0.1:5178/references/carbon-reference/upstream/date-number-ai-react-1.118.0-static.json",
    )
  ).json();
  const select = (label, value) =>
    page
      .getByRole("combobox", { name: label, exact: true })
      .selectOption(value);
  const toggle = (label, value) =>
    page.getByRole("checkbox", { name: label, exact: true }).setChecked(value);
  const button = (label) =>
    page.getByRole("button", { name: label, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId(`${prefix}-state`).textContent());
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
  const measure = (component) => {
    const input = document.getElementById(
      component === "number" ? "number-ai-first" : "date-ai-first",
    );
    const wrapper = input.closest(
      ".cds--number__input-wrapper,.cf-number-input-wrapper,.cds--date-picker-input__wrapper,.cf-date-picker-input-wrapper",
    );
    const label = wrapper.querySelector(".cds--ai-label,.cf-ai-label"),
      generic = wrapper.querySelector("[data-input-generic]"),
      decoration = label ?? generic;
    const field = getComputedStyle(input),
      container = getComputedStyle(wrapper),
      rect = input.getBoundingClientRect(),
      measured = decoration?.getBoundingClientRect(),
      trigger = label?.querySelector("button"),
      status = wrapper.querySelector(
        ".cds--number__invalid,[data-number-status]",
      ),
      statusRect = status?.getBoundingClientRect();
    const end = (item) =>
      field.direction === "rtl"
        ? item.left - rect.left
        : rect.right - item.right;
    const controls = [
      ...wrapper.querySelectorAll(
        ".cds--number__controls>button,.cf-number-controls>button",
      ),
    ].map((node) => {
      const style = getComputedStyle(node);
      const pseudo = (name) => {
        const value = getComputedStyle(node, name);
        return value.content === "none" || value.display === "none"
          ? null
          : {
              width: value.width,
              height: value.height,
              end: value.insetInlineEnd,
              background: value.backgroundColor,
            };
      };
      return {
        background: style.backgroundColor,
        shadow:
          style.boxShadow.replace(
            /(?:rgba\(0, 0, 0, 0\) 0px 0px 0px 0px,? ?)+/g,
            "",
          ) || "none",
        before: pseudo("::before"),
        after: pseudo("::after"),
      };
    });
    return {
      controls,
      image: field.backgroundImage,
      border:
        field.borderBottomWidth === "0px" ? null : field.borderBottomColor,
      paddingEnd: field.paddingInlineEnd,
      height: rect.height,
      wrapperImage: component === "number" ? container.backgroundImage : null,
      decoration: measured
        ? {
            position: getComputedStyle(decoration).position,
            inlineOffset:
              getComputedStyle(decoration).position === "absolute"
                ? end(measured)
                : field.direction === "rtl"
                  ? rect.right - measured.right
                  : measured.left - rect.left,
            top: measured.top - rect.top,
            width: measured.width,
            height: measured.height,
            before: getComputedStyle(decoration, "::before").display,
          }
        : null,
      mini: trigger
        ? {
            width: trigger.getBoundingClientRect().width,
            height: trigger.getBoundingClientRect().height,
          }
        : null,
      statusEnd: statusRect ? end(statusRect) : null,
    };
  };
  const compare = (actual, expected, path, item) => {
    if (typeof expected === "number") {
      assert(
        Math.abs(actual - expected) <= 0.5,
        `${JSON.stringify(item)} ${path}: ${actual} != ${expected}`,
      );
      return;
    }
    if (expected && typeof expected === "object") {
      for (const [key, value] of Object.entries(expected))
        compare(actual?.[key], value, `${path}.${key}`, item);
      return;
    }
    assert(
      actual === expected,
      `${JSON.stringify(item)} ${path}: ${actual} != ${expected}`,
    );
  };
  for (const width of [1280, 390, 768])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(
        `http://127.0.0.1:5178/scripts/component-preview.html?component=${preview}`,
      );
      await select("테마", theme);
      const region = page.getByTestId(`${prefix}-form`);
      const field = () =>
        region
          .locator(
            component === "date"
              ? ".cf-date-picker-input:not([type=hidden])"
              : "[data-number-input-field]",
          )
          .first();
      await field().waitFor();
      await settle();
      let count = 0;
      for (const item of reference.cases.filter(
        (item) =>
          item.component === component &&
          item.theme === theme &&
          (width === 1280 ||
            (item.type === "single" &&
              !item.props.size &&
              !item.props.readonly)),
      )) {
        await page.mouse.move(1, 1);
        await page.evaluate(() => document.activeElement?.blur());
        await select(`${name} 장식`, item.mode);
        await toggle("Fluid", item.fluid);
        if (component === "date") await select("날짜 종류", item.type);
        else await select("숫자 크기", item.props.size ?? "md");
        for (const [key, label] of [
          ["disabled", "비활성"],
          ["readonly", "읽기 전용"],
          ["invalid", "오류"],
          ["warn", "경고"],
        ])
          await toggle(label, !!item.props[key]);
        await page.evaluate(
          (dir) => (document.documentElement.dir = dir),
          item.dir,
        );
        if (item.interaction?.startsWith("input-focus")) await field().focus();
        if (item.interaction?.endsWith("hover"))
          await region
            .locator(".cf-number-controls>button")
            .nth(item.interaction.includes("decrement") ? 0 : 1)
            .hover();
        if (
          item.interaction?.endsWith("focus") &&
          item.interaction !== "input-focus"
        )
          await region
            .locator(".cf-number-controls>button")
            .nth(item.interaction.includes("decrement") ? 0 : 1)
            .focus();
        await settle();
        const expected = structuredClone(item.expected);
        // 고정 Svelte의 기존 아이콘 여백은 React AI 추가분과 별도로 확인한다.
        if (
          component === "date" &&
          !item.fluid &&
          expected.image === "none" &&
          (item.type !== "simple" || item.props.invalid || item.props.warn)
        )
          expected.paddingEnd = `${reference.svelteIconPadding[item.type === "range" ? "rangeIcon" : "icon"]}px`;
        // 기존 Svelte의 일반 읽기 전용 EditOff를 AI 앞에 유지하는 조합이다.
        if (component === "number" && item.props.readonly && !item.fluid) {
          const height = expected.height,
            gap = expected.decoration.inlineOffset - 2 * height;
          const iconGap = Math.min(16, Math.max(8, height - 24));
          expected.paddingEnd = `${2 * height + 2 * gap + 48 + iconGap}px`;
          expected.statusEnd = 2 * height + 2 * gap + 16 + iconGap;
          expected.decoration.before = "block";
        }
        compare(
          await page.evaluate(measure, component),
          expected,
          "paint",
          item,
        );
        count++;
      }
      await page.evaluate(() => (document.documentElement.dir = "ltr"));
      await select(`${name} 장식`, "ai");
      if (component === "date") await select("날짜 종류", "single");
      else await select("숫자 크기", "md");
      for (const label of [
        "Fluid",
        "비활성",
        "읽기 전용",
        "오류",
        "경고",
        "수정 표시",
      ])
        await toggle(label, false);
      const original = await field().elementHandle(),
        initial = await state();
      for (const mode of ["none", "generic", "ai", "slug", "ai"]) {
        await select(`${name} 장식`, mode);
        assert(
          await field().evaluate(
            (node, original) => node === original,
            original,
          ),
          `${name} 장식 전환 후 입력 DOM 유지`,
        );
        assert(
          (await state()).value === initial.value &&
            (await state()).inputs === initial.inputs &&
            (await state()).changes === initial.changes,
          `${name} 장식만으로 값·이벤트 불변`,
        );
        if (component === "date")
          assert(
            (await state()).sameInstance &&
              (await state()).sameKeys &&
              (await state()).sameConstructor,
            "날짜 장식 전환 후 flatpickr 정체성과 원형 유지",
          );
      }
      const explain = region.getByRole("button", {
        name: `AI ${name} 생성 근거`,
        exact: true,
      });
      await explain.focus();
      await explain.press("Enter");
      await region
        .locator(".cf-ai-label-content")
        .waitFor({ state: "visible" });
      const panel = region.locator(`[data-${component}-ai-panel-input]`);
      assert(
        await panel.evaluate(
          (node) => getComputedStyle(node).backgroundImage === "none",
        ),
        "AI 설명 안의 일반 입력에는 장식 표면을 전파하지 않음",
      );
      await button(`${name} 제안 확인`).click();
      assert(
        (await state()).actions === 1 &&
          (await state()).value === initial.value,
        "설명 작업은 값과 분리",
      );
      await explain.press("Escape");
      assert(
        await explain.evaluate((node) => document.activeElement === node),
        "설명 Escape 후 트리거 포커스",
      );
      if (component === "date") {
        await field().fill("10/28/2026");
        await field().blur();
        const before = await state();
        await region
          .getByRole("button", { name: "AI 날짜 복원", exact: true })
          .press("Enter");
        assert(
          (await state()).value === "10/29/2026" &&
            (await state()).reverts === 1,
          "호출자가 날짜 기준값 복원",
        );
        assert(
          (await state()).inputs === before.inputs &&
            (await state()).changes === before.changes,
          "날짜 복원이 가짜 input·change를 만들지 않음",
        );
        await toggle("표시 형식", true);
        assert(
          (
            await field().evaluate(
              (node) => getComputedStyle(node).backgroundImage,
            )
          ).includes("linear-gradient"),
          "flatpickr altInput으로 이동한 입력의 AI 표면 유지",
        );
        await toggle("표시 형식", false);
        await toggle("지우기", true);
        const clearBaseline = await state();
        for (const fluid of [false, true]) {
          await toggle("Fluid", fluid);
          for (const status of ["오류", "경고"]) {
            await toggle("오류", status === "오류");
            await toggle("경고", status === "경고");
            for (const edited of [false, true]) {
              await toggle("수정 표시", edited);
              const measured = await region.evaluate((node) => {
                const input = node.querySelector(
                  "input.cf-date-picker-input:not([type=hidden])",
                );
                const ai = node.querySelector(".cf-ai-label button");
                const clear = node.querySelector(
                  "button[aria-label='Clear date']",
                );
                const status = [
                  ...node.querySelectorAll(
                    ".cf-date-picker-input-wrapper>span",
                  ),
                ].find((item) => item.querySelector("svg"));
                const rects = [ai, clear, status].map((item) =>
                  item.getBoundingClientRect(),
                );
                const overlaps = rects.some((a, i) =>
                  rects.some(
                    (b, j) =>
                      j > i &&
                      a.left < b.right &&
                      a.right > b.left &&
                      a.top < b.bottom &&
                      a.bottom > b.top,
                  ),
                );
                return {
                  overlaps,
                  end: input.getBoundingClientRect().right - rects[0].right,
                  padding: getComputedStyle(input).paddingInlineEnd,
                };
              });
              assert(
                !measured.overlaps &&
                  measured.end === 64 &&
                  measured.padding === (edited ? "104px" : "88px"),
                "지우기·상태·AI 조합의 정확한 한정 배치",
              );
              assert(
                (await state()).value === clearBaseline.value &&
                  (await state()).inputs === clearBaseline.inputs &&
                  (await state()).changes === clearBaseline.changes,
                "상태·AI 배치 전환은 날짜 값·이벤트 불변",
              );
            }
          }
        }
        await toggle("수정 표시", false);
        const inputsBeforeClear = (await state()).inputs;
        await region
          .getByRole("button", { name: "Clear date", exact: true })
          .click();
        assert(
          (await state()).value === "" &&
            (await state()).inputs === inputsBeforeClear + 1,
          "AI와 상태가 함께 있어도 기존 지우기와 native input 유지",
        );
        assert(
          await region.locator(".cf-ai-label button").evaluate((ai) => {
            const input = document.getElementById("date-ai-first");
            return (
              input.getBoundingClientRect().right -
                ai.getBoundingClientRect().right ===
              40
            );
          }),
          "지우기 버튼이 사라지면 원본 AI 위치 복귀",
        );
        await toggle("오류", false);
        await toggle("경고", false);
        await toggle("지우기", false);
        await toggle("Fluid", false);
        await toggle("수정 표시", false);
        for (const type of [
          "simple",
          "single",
          "range",
          "month",
          "year",
          "week",
          "multiple",
        ]) {
          await select("날짜 종류", type);
          await settle();
          assert(
            (
              await field().evaluate(
                (node) => getComputedStyle(node).backgroundImage,
              )
            ).includes("linear-gradient"),
            `${type} 날짜 AI 표면`,
          );
        }
        await select("날짜 종류", "single");
        await field().focus();
        await field().press("ArrowDown");
        await page
          .locator(".flatpickr-calendar.open")
          .waitFor({ state: "visible" });
        await page.keyboard.press("Escape");
      } else {
        await field().fill("9");
        await field().blur();
        assert(
          (await state()).log.at(-1).detail === 9 &&
            (await state()).log.at(-1).bound === 9,
          "숫자 이벤트는 갱신한 바인딩과 일치",
        );
        const before = await state();
        await region
          .getByRole("button", { name: "AI 숫자 복원", exact: true })
          .press("Space");
        assert(
          (await state()).value === 7 &&
            (await state()).reverts === 1 &&
            (await state()).inputs === before.inputs &&
            (await state()).changes === before.changes,
          "호출자의 숫자 복원과 기존 이벤트 소유권",
        );
        for (const [label, expected] of [
          ["숫자 0 바인딩", 0],
          ["숫자 null 바인딩", null],
        ]) {
          await button(label).click();
          const before = await state();
          for (const mode of ["slug", "ai", "revert", "none"]) {
            await select("숫자 장식", mode);
            await toggle("수정 표시", true);
            await toggle("수정 표시", false);
            assert(
              (await state()).value === expected &&
                (await state()).inputs === before.inputs &&
                (await state()).changes === before.changes,
              "0·null은 AI 전환으로 자동 복원되지 않음",
            );
            const submitted = await region.evaluate((form) =>
              new FormData(form).get("number-first"),
            );
            assert(
              submitted === (expected == null ? "" : "0"),
              "AI 상태만 바뀌어도 숫자 폼 값 유지",
            );
          }
        }
        await select("숫자 장식", "ai");
        await toggle("로케일", true);
        await button("숫자 외부 바인딩").click();
        assert(
          await region.evaluate(
            (form) => new FormData(form).get("number-first") === "1234.5",
          ),
          "로케일 표시와 숨은 원시 숫자 제출 유지",
        );
        assert(
          await region
            .locator("input[type=hidden]")
            .evaluate(
              (node) => getComputedStyle(node).backgroundImage === "none",
            ),
          "숨은 제출 입력에는 AI 스타일 없음",
        );
        await field().focus();
        await field().press("ArrowUp");
        assert(
          (await state()).value === 1235.5,
          "장식이 있는 텍스트 숫자의 기존 키보드 증감",
        );
        await toggle("로케일", false);
        await toggle("수정 표시", false);
        await region
          .getByRole("button", { name: "Increment number", exact: true })
          .click();
        assert((await state()).steppers === 1, "AI 숫자 증감 버튼 이벤트 유지");
      }
      await page.emulateMedia({
        forcedColors: "active",
        reducedMotion: "reduce",
      });
      await toggle("수정 표시", false);
      await select(`${name} 장식`, "ai");
      await region
        .getByRole("button", { name: `AI ${name} 생성 근거`, exact: true })
        .focus();
      assert(
        await region
          .locator(".cf-ai-label button")
          .first()
          .evaluate((node) => {
            const style = getComputedStyle(node);
            return (
              document.activeElement === node &&
              (style.outlineStyle !== "none" ||
                (style.borderStyle === "solid" &&
                  parseFloat(style.borderWidth) > 0 &&
                  style.borderColor !== "rgba(0, 0, 0, 0)"))
            );
          }),
        "고대비 AI 키보드 포커스",
      );
      await page.emulateMedia({
        forcedColors: "none",
        reducedMotion: "no-preference",
      });
      await toggle("Fluid", true);
      await settle();
      await page.screenshot({
        path: `/tmp/careflow-${preview}-${width}-${theme}.png`,
        fullPage: true,
      });
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth + 1,
        ),
        "문서 가로 넘침 없음",
      );
      await region
        .getByRole("button", { name: `AI ${name} 생성 근거`, exact: true })
        .click();
      await toggle("입력 표시", false);
      assert(
        (await page.locator(".cf-ai-label-content:visible").count()) === 0 &&
          (await page.locator(".flatpickr-calendar.open").count()) === 0,
        "열린 설명·달력 정리",
      );
      results.push({ width, theme, staticCases: count, interactions: "PASS" });
    }
  assert(errors.length === 0, JSON.stringify(errors));
  return { component, results, errors };
}
