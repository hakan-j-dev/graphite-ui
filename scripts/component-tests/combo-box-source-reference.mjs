// 같은 조작을 실제 고정 Svelte와 이식본에 적용하고 binding·DOM·native callback 순서를 비교한다.
export default async function checkComboBoxSourceReference(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    comparisons = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const field = () => page.locator("#source-combo");
  const activate = async (id) => {
    const node = page.locator(`#${id}`);
    await node.focus();
    await node.press("Enter");
  };
  const snapshot = () =>
    page.evaluate(() => {
      const input = document.querySelector("#source-combo");
      return {
        state: JSON.parse(document.querySelector("#source-state").textContent),
        events: JSON.parse(
          document.querySelector("#source-events").textContent,
        ),
        input: {
          value: input.value,
          defaultValue: input.defaultValue,
          start: input.selectionStart,
          end: input.selectionEnd,
          expanded: input.getAttribute("aria-expanded"),
          active: input.getAttribute("aria-activedescendant"),
          autocomplete: input.getAttribute("aria-autocomplete"),
        },
        focus: document.activeElement?.id,
        options: [...document.querySelectorAll('[role="option"]')].map(
          (node) => ({
            id: node.id,
            hidden: node.hidden,
            selected: node.getAttribute("aria-selected"),
            index: node
              .querySelector("[data-source-item]")
              ?.getAttribute("data-index"),
            highlighted: node
              .querySelector("[data-source-item]")
              ?.getAttribute("data-highlighted"),
          }),
        ),
      };
    });
  const cases = [
    {
      name: "keyboard-disabled",
      settings: {},
      run: async () => {
        await field().focus();
        await field().press("ArrowDown");
        await field().press("ArrowDown");
        await field().press("Enter");
      },
    },
    {
      name: "keyboard-select",
      settings: {},
      run: async () => {
        await field().focus();
        await field().press("ArrowDown");
        await field().press("End");
        await field().press("Enter");
      },
    },
    {
      name: "pointer-select",
      settings: {},
      run: async () => {
        await field().click();
        await page.locator("#source-combo-apricot").click();
      },
    },
    {
      name: "tab-select",
      settings: {},
      run: async () => {
        await field().click();
        await field().press("Home");
        await field().press("Tab");
      },
    },
    {
      name: "typed-match",
      settings: {},
      run: async () => {
        await field().fill("gAmMa");
        await field().press("Enter");
      },
    },
    {
      name: "home-end-closed",
      settings: { value: "Alpha", allowCustomValue: true },
      run: async () => {
        await field().focus();
        await field().press("End");
        await field().press("Home");
      },
    },
    {
      name: "escape",
      settings: { selectedId: "alpha", value: "Alpha" },
      run: async () => {
        await field().click();
        await field().press("Escape");
      },
    },
    {
      name: "external-id",
      settings: {},
      run: async () => {
        await activate("source-alpha");
        await activate("source-disabled-id");
        await activate("source-unknown-id");
      },
    },
    {
      name: "typeahead-partial-prefix-runtime",
      settings: { typeahead: true },
      run: async () => {
        await field().fill("a");
      },
    },
    {
      name: "typeahead-arrow-right-runtime",
      settings: { typeahead: true },
      run: async () => {
        await field().fill("a");
        await field().press("ArrowRight");
      },
    },
    {
      name: "typeahead-custom-contains",
      settings: { typeahead: true, filter: "contains" },
      run: async () => {
        await field().fill("pi");
      },
    },
    {
      name: "typeahead-after-dynamic-enable-and-clear",
      settings: { selectedId: "gamma", value: "Gamma" },
      run: async () => {
        await page.locator("#source-typeahead").check();
        await activate("source-clear");
        await field().fill("a");
      },
    },
    {
      name: "typeahead-real-key-input",
      settings: { typeahead: true },
      run: async () => {
        await field().focus();
        await field().pressSequentially("a");
      },
    },
    {
      name: "typeahead-exact-label-tab",
      settings: { typeahead: true },
      run: async () => {
        await field().fill("Alpha");
        await field().press("Tab");
      },
    },
    {
      name: "auto-highlight-navigation",
      settings: { firstMatch: true },
      run: async () => {
        await field().fill("a");
        await field().press("ArrowDown");
      },
    },
    {
      name: "hide-filter",
      settings: { filter: "prefix", hide: true },
      run: async () => {
        await field().fill("Ga");
      },
    },
    {
      name: "clear-filter-restore",
      settings: {
        selectedId: "alpha",
        value: "Alpha",
        clearFilterOnOpen: true,
      },
      run: async () => {
        await activate("source-open");
        await activate("source-close");
      },
    },
    {
      name: "clear-method",
      settings: { selectedId: "alpha", value: "Alpha" },
      run: async () => {
        await activate("source-clear");
      },
    },
    {
      name: "clear-reopen",
      settings: { selectedId: "alpha", value: "Alpha" },
      run: async () => {
        await activate("source-clear-open");
      },
    },
    {
      name: "custom-value-tab",
      settings: { allowCustomValue: true },
      run: async () => {
        await field().fill("사용자 입력");
        await field().press("Tab");
      },
    },
    {
      name: "caller-input-normalizer",
      settings: { normalize: true },
      run: async () => {
        await field().fill("alpha");
      },
    },
    {
      name: "select-on-focus",
      settings: {
        selectedId: "alpha",
        value: "Alpha",
        selectTextOnFocus: true,
      },
      run: async () => {
        await field().focus();
      },
    },
    {
      name: "native-form-data",
      settings: { selectedId: "alpha", value: "Alpha" },
      run: async () => {
        await activate("source-submit");
      },
    },
    {
      name: "csr-reset",
      settings: { selectedId: "alpha", value: "Alpha" },
      run: async () => {
        await activate("source-reset");
      },
    },
    {
      name: "cancel-reset",
      settings: { selectedId: "alpha", value: "Alpha" },
      run: async () => {
        await page.locator("#source-prevent-reset").check();
        await activate("source-reset");
      },
    },
  ];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const item of cases) {
        const pair = [];
        for (const original of [true, false]) {
          await page.goto(
            "http://127.0.0.1:5178/scripts/component-preview.html?component=combo-box-source-reference",
          );
          await page.getByLabel("테마", { exact: true }).selectOption(theme);
          await page.waitForFunction(
            () => typeof window.renderSourceCombo === "function",
          );
          await page.evaluate(
            ({ original, settings }) =>
              window.renderSourceCombo({ original, settings }),
            { original, settings: item.settings },
          );
          await field().waitFor();
          await item.run();
          await page.waitForTimeout(40);
          pair.push(await snapshot());
        }
        assert(
          JSON.stringify(pair[1]) === JSON.stringify(pair[0]),
          `${item.name}/${width}/${theme}\n${JSON.stringify(pair, null, 2)}`,
        );
        comparisons.push({ width, theme, name: item.name });
      }
    }
  const hydration = [];
  for (const original of [true, false]) {
    const url = `http://127.0.0.1:5178/output/playwright/combo-box-source-hydration/${original ? "original" : "ported"}.html`;
    assert(
      (await (await page.request.get(url)).text()).includes('value="Alpha"'),
      "서버 HTML의 실제 초기 value 속성",
    );
    await page.goto(url);
    await page.waitForFunction(() => window.comboHydrated);
    assert(
      await field().evaluate(
        (node) => node.defaultValue === "" && node.value === "Alpha",
      ),
      "고정 원본의 Svelte 5 바인딩이 hydration에서 defaultValue를 비우고 현재 값은 유지",
    );
    await field().fill("임시 입력");
    await page.evaluate(() =>
      document.querySelector("#source-combo-form").reset(),
    );
    await page.waitForFunction(
      () =>
        JSON.parse(document.querySelector("#source-state").textContent)
          .value === "",
    );
    hydration.push(await snapshot());
  }
  assert(
    JSON.stringify(hydration[1]) === JSON.stringify(hydration[0]),
    `SSR reset 대조\n${JSON.stringify(hydration, null, 2)}`,
  );
  assert(errors.length === 0, errors.join("\n"));
  return {
    comparisons: comparisons.length,
    hydration: hydration.length,
    errors,
  };
}
