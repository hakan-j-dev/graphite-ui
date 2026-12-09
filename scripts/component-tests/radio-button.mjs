export default async function checkRadioButton(page) {
  const errors = [];
  const warnings = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    if (message.type() === "warning") warnings.push(message.text());
  });
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const control = (name) => page.getByRole("checkbox", { name, exact: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const radio = (name) => page.getByRole("radio", { name, exact: true });
  const clickLabel = (name) => page.getByText(name, { exact: true }).click();
  const select = (name, value) =>
    page.getByRole("combobox", { name, exact: true }).selectOption(value);
  const state = async () =>
    JSON.parse(await page.getByTestId("radio-state").textContent());
  const frames = () =>
    page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  const group = page.getByTestId("controlled-radio-group");
  const alpha = page.locator("#radio-alpha");
  const beta = radio("라디오 둘째");
  const gamma = radio("라디오 셋째");
  await page.reload();
  await page.getByTestId("radio-state").waitFor();
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 900 });
      await select("테마", theme);
      await select("방향", "ltr");
      await button("라디오 초기화").click();
      await frames();
      assert(
        (await state()).selected === null &&
          (await state()).groupChanges.length === 0,
        "empty initial selection emits no group change",
      );
      assert(
        (await group.getAttribute("class")).includes("radio-group-native"),
        "native group class",
      );
      assert(
        (await alpha.getAttribute("name")) === "radio-main",
        "group name overrides child name",
      );
      assert(
        (await alpha.getAttribute("aria-describedby")) ===
          "helper-controlled-radio-group",
        "helper description",
      );
      assert(
        (await group.locator("fieldset").getAttribute("aria-orientation")) ===
          "horizontal",
        "source horizontal default",
      );
      await button("라디오 앞 조작").focus();
      await page.keyboard.press("Tab");
      assert(
        await alpha.evaluate((node) => document.activeElement === node),
        "native Tab enters group once",
      );
      await page.keyboard.press("Space");
      assert(
        (await state()).selected === "alpha" &&
          (await state()).groupChanges.length === 1,
        "Space selects once",
      );
      assert(
        await group
          .locator(".cf-radio-button-appearance")
          .evaluateAll(
            (nodes) =>
              nodes.filter(
                (node) => getComputedStyle(node, "::before").display !== "none",
              ).length === 1,
          ),
        "only the selected native radio has a visible dot",
      );
      await page.keyboard.press("ArrowRight");
      assert(
        (await state()).selected === "beta" && (await beta.isChecked()),
        "native right selects next",
      );
      await page.keyboard.press("ArrowDown");
      assert((await state()).selected === "gamma", "native down selects next");
      await page.keyboard.press("Tab");
      assert(
        await button("라디오 폼 제출").evaluate(
          (node) => document.activeElement === node,
        ),
        "Tab exits group in one stop",
      );
      await control("두 번째 라디오 비활성").check();
      await alpha.focus();
      await page.keyboard.press("ArrowRight");
      assert(await gamma.isChecked(), "native arrows skip disabled child");
      await control("두 번째 라디오 비활성").uncheck();
      await control("선택 해제 허용").check();
      await clickLabel("라디오 셋째");
      assert(
        (await state()).selected === null && !(await gamma.isChecked()),
        "allowDeselect clears selected native DOM",
      );
      await clickLabel("라디오 첫째");
      await clickLabel("라디오 첫째");
      assert(
        (await state()).selected === null && !(await alpha.isChecked()),
        "allowDeselect repeat click remains empty",
      );
      await control("선택 해제 허용").uncheck();
      await clickLabel("라디오 첫째");
      await control("라디오 그룹 읽기 전용").check();
      const readonlyCount = (await state()).groupChanges.length;
      await clickLabel("라디오 둘째");
      await beta.focus();
      await page.keyboard.press("Space");
      await button("라디오 폼 reset").click();
      await frames();
      assert(
        (await state()).selected === "alpha" && (await alpha.isChecked()),
        "readonly pointer keyboard and reset preserve value",
      );
      assert(
        (await state()).groupChanges.length === readonlyCount,
        "readonly emits no group change",
      );
      assert(
        (await group.locator("fieldset").getAttribute("aria-readonly")) ===
          "true",
        "fieldset readonly aria",
      );
      assert(
        (await group.locator("fieldset").getAttribute("aria-describedby")) ===
          "readonly-controlled-radio-group",
        "group readonly description",
      );
      await button("라디오 외부 선택").click();
      assert(
        (await alpha.isChecked()) && !(await beta.isChecked()),
        "readonly external selected preserves displayed store",
      );
      await control("라디오 그룹 읽기 전용").uncheck();
      assert(
        await beta.isChecked(),
        "readonly release applies external selection",
      );
      await control("두 번째 라디오 읽기 전용").check();
      assert(
        (await beta.getAttribute("aria-describedby")).includes("readonly-"),
        "child readonly description",
      );
      await clickLabel("라디오 첫째");
      await clickLabel("라디오 둘째");
      assert(
        await alpha.isChecked(),
        "child readonly prevents pointer selection",
      );
      await control("두 번째 라디오 읽기 전용").uncheck();
      await control("라디오 그룹 경고").check();
      assert(
        await page.locator("#warn-controlled-radio-group").isVisible(),
        "warning message",
      );
      await control("라디오 그룹 오류").check();
      assert(
        (await page.locator("#error-controlled-radio-group").isVisible()) &&
          !(await page.locator("#warn-controlled-radio-group").count()),
        "invalid precedes warning",
      );
      assert(
        (await group.locator("fieldset").getAttribute("aria-invalid")) ===
          "true",
        "invalid group aria",
      );
      await page
        .getByRole("textbox", { name: "라디오 그룹 id", exact: true })
        .fill("changed-radio-group");
      assert(
        (await alpha.getAttribute("aria-describedby")) ===
          "error-changed-radio-group",
        "dynamic ID propagates to children",
      );
      await control("라디오 그룹 비활성").check();
      assert(
        (await alpha.isDisabled()) && (await beta.isDisabled()),
        "fieldset disables all children",
      );
      assert(
        (await group.locator("fieldset").getAttribute("aria-invalid")) ===
          null &&
          (await page.locator("#helper-changed-radio-group").isVisible()),
        "disabled suppresses validation and preserves helper",
      );
      await control("라디오 그룹 비활성").uncheck();
      await control("라디오 그룹 오류").uncheck();
      await control("라디오 그룹 경고").uncheck();
      await control("라디오 그룹 도움말").uncheck();
      assert(
        (await alpha.getAttribute("aria-describedby")) === null,
        "no orphan status description",
      );
      await control("라디오 그룹 도움말").check();
      await control("라디오 그룹 필수").check();
      await button("라디오 외부 비우기").click();
      assert(
        !(await alpha.evaluate((node) => node.form.checkValidity())),
        "native required group validity",
      );
      await clickLabel("라디오 둘째");
      assert(
        await alpha.evaluate((node) => node.form.checkValidity()),
        "any selected radio satisfies required group",
      );
      await control("라디오 그룹 필수").uncheck();
      await page
        .getByRole("textbox", { name: "라디오 그룹 name", exact: true })
        .fill("changed-radio-name");
      await button("라디오 폼 제출").click();
      assert(
        JSON.stringify((await state()).submission) ===
          '[["changed-radio-name","beta"]]',
        "native FormData",
      );
      await control("라디오 reset 취소").check();
      await button("라디오 폼 reset").click();
      await frames();
      assert((await state()).selected === "beta", "canceled reset ignored");
      await control("라디오 reset 취소").uncheck();
      const beforeReset = (await state()).groupChanges.length;
      await button("라디오 폼 reset").click();
      await frames();
      assert(
        (await state()).selected === null && !(await beta.isChecked()),
        "native reset reconciles selected",
      );
      assert(
        (await state()).groupChanges.length === beforeReset,
        "reset emits no group change",
      );
      await clickLabel("라디오 첫째");
      assert(
        (await state()).selected === "alpha",
        "click after reset selects correctly",
      );
      await control("숫자 라디오 값").check();
      await button("라디오 외부 비우기").click();
      await clickLabel("라디오 첫째");
      assert((await state()).selected === 0, "numeric zero preserved");
      await button("라디오 외부 선택").click();
      assert(
        (await state()).selected === 1 && (await beta.isChecked()),
        "numeric external selected preserved",
      );
      await control("라디오 사용자 콘텐츠").check();
      await control("라디오 범례 숨기기").check();
      await control("라디오 라벨 숨기기").check();
      assert(
        (await page
          .getByRole("radiogroup", { name: "사용자 라디오 범례", exact: true })
          .count()) === 1,
        "custom hidden legend retains accessible group name",
      );
      assert(
        (await radio("사용자 라디오 라벨").count()) === 1,
        "custom hidden label remains accessible",
      );
      await control("라디오 범례 숨기기").uncheck();
      await control("라디오 라벨 숨기기").uncheck();
      await control("라디오 사용자 콘텐츠").uncheck();
      await select("라디오 배치", "vertical");
      await select("라디오 그룹 라벨 위치", "left");
      assert(
        (await group.locator("fieldset").getAttribute("aria-orientation")) ===
          "vertical",
        "vertical aria",
      );
      assert(
        await group
          .locator(".cf-radio-button-label")
          .evaluateAll((nodes) =>
            nodes.every(
              (node) => getComputedStyle(node).flexDirection === "row-reverse",
            ),
          ),
        "group label left",
      );
      await select("라디오 그룹 라벨 위치", "right");
      await select("라디오 자식 라벨 위치", "left");
      assert(
        (await group
          .locator(".cf-radio-button-label")
          .first()
          .evaluate((node) => getComputedStyle(node).flexDirection)) ===
          "row-reverse",
        "child label left",
      );
      await select("라디오 자식 라벨 위치", "right");
      await control("긴 라디오 라벨").check();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `long vertical labels do not overflow ${width}/${theme}`,
      );
      const appearance = group.locator(".cf-radio-button-appearance").first();
      const size = await appearance.evaluate((node) => ({
        width: node.getBoundingClientRect().width,
        height: node.getBoundingClientRect().height,
      }));
      assert(size.width === 18 && size.height === 18, "v11 appearance is 18px");
      await button("라디오 참조 포커스").click();
      assert(
        await alpha.evaluate((node) => document.activeElement === node),
        "ref exposes native focus",
      );
      assert(
        (await appearance.evaluate(
          (node) => getComputedStyle(node).outlineWidth,
        )) === "2px",
        "native focus outline",
      );
      await clickLabel("독립 둘째");
      assert(
        !(await state()).implicitA && (await state()).implicitB,
        "standalone same-name binding synchronization",
      );
      await control("두 번째 이름 분리").check();
      await clickLabel("독립 첫째");
      assert(
        (await state()).implicitA && (await state()).implicitB,
        "name change separates standalone registry",
      );
      await control("두 번째 이름 분리").uncheck();
      assert(
        !(await state()).implicitA && (await state()).implicitB,
        "rejoining checked member claims registry",
      );
      await control("독립 라디오 읽기 전용").check();
      await button("독립 라디오 reset").click();
      await frames();
      assert((await state()).implicitB, "standalone readonly reset retained");
      await control("독립 라디오 읽기 전용").uncheck();
      await button("독립 라디오 reset").click();
      await frames();
      assert(
        !(await state()).implicitA && !(await state()).implicitB,
        "standalone reset synchronizes both bindings",
      );
      await radio("이름 없는 첫째").press("Space");
      await radio("이름 없는 둘째").press("Space");
      assert(
        (await state()).independentA && (await state()).independentB,
        "nameless standalone controls stay independent",
      );
      await clickLabel("원본 계약 폼 B");
      await radio("네이티브 폼 B").check();
      assert(
        !(await state()).crossA && (await state()).crossB,
        "fixed source name registry crosses native form boundary",
      );
      assert(
        (await radio("네이티브 폼 A").isChecked()) &&
          (await radio("네이티브 폼 B").isChecked()),
        "native comparison preserves independent forms",
      );
      await button("자식 checked로 다시 생성").click();
      await frames();
      assert(
        (await state()).initialized === "second" &&
          (await radio("초기 둘째").isChecked()),
        "child initial checked initializes group",
      );
      const fallbackNames = await page
        .getByTestId("initialized-radio-group")
        .locator("input")
        .evaluateAll((nodes) => nodes.map((node) => node.name));
      assert(
        fallbackNames[0] && fallbackNames[0] === fallbackNames[1],
        "unnamed group supplies shared fallback name",
      );
      await radio("초기 둘째").press("ArrowUp");
      assert(
        (await state()).initialized === "first",
        "native keyboard works with fallback name",
      );
      assert(
        await group.locator("input").evaluateAll((nodes) =>
          nodes.every((node) =>
            (node.getAttribute("aria-describedby") ?? "")
              .split(/\s+/)
              .filter(Boolean)
              .every((id) => document.getElementById(id)),
          ),
        ),
        "descriptions resolve to rendered elements",
      );
      await button("라디오 마운트 전환").click();
      assert(
        (await alpha.count()) === 0,
        "unmount clears refs and registry members",
      );
      await button("라디오 마운트 전환").click();
      await alpha.waitFor();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `no page overflow ${width}/${theme}`,
      );
      results.push({
        width,
        theme,
        keyboard: true,
        forms: true,
        typedValues: true,
        standaloneRegistry: true,
      });
    }
  await button("라디오 초기화").click();
  await select("방향", "rtl");
  await clickLabel("라디오 첫째");
  await alpha.press("ArrowRight");
  assert(
    (await state()).selected === "gamma",
    "RTL follows native right arrow wrap to the previous item",
  );
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "RTL no page overflow",
  );
  await select("방향", "ltr");
  const skeleton = page.getByTestId("radio-skeleton");
  assert(
    (await skeleton.evaluate(
      (node) => node.getAnimations({ subtree: true }).length,
    )) === 1,
    "public skeleton animation",
  );
  await skeleton.click();
  assert(
    (await state()).events.includes("skeleton-click"),
    "skeleton forwards native click",
  );
  await page.emulateMedia({
    reducedMotion: "reduce",
    forcedColors: "active",
    contrast: "more",
  });
  await page.waitForFunction(
    () =>
      document
        .querySelector('[data-testid="radio-skeleton"]')
        .getAnimations({ subtree: true }).length === 0,
  );
  await alpha.focus();
  assert(
    (await group
      .locator(".cf-radio-button-appearance")
      .first()
      .evaluate((node) => getComputedStyle(node).outlineWidth)) === "2px",
    "forced color keyboard focus remains visible",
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
