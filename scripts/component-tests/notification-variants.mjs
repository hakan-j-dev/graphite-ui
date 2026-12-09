// 공식 React 고정판에서 Svelte로 옮긴 두 변형의 이름·행동·포커스를 확인한다.
export default async function checkNotificationVariants(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const option = (name) => page.getByRole("checkbox", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("variant-state").textContent());
  for (const width of [390, 671, 672, 768, 1055, 1056, 1280, 1583, 1584])
    for (const theme of [390, 768, 1280].includes(width)
      ? ["white", "g10", "g90", "g100"]
      : ["white"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=notification-variants",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const callout = page.getByTestId("callout"),
        actionable = page.getByTestId("actionable-notification");
      await callout.waitFor();
      assert(
        await callout.evaluate(
          (n) =>
            Math.abs(
              n.getBoundingClientRect().width -
                (innerWidth < 672
                  ? 288
                  : innerWidth < 1056
                    ? 608
                    : innerWidth < 1584
                      ? 736
                      : 832),
            ) < 1,
        ),
        "Callout의 원본 구간별 너비",
      );
      assert(
        (await callout.getAttribute("role")) === null &&
          (await callout.getAttribute("aria-live")) === null &&
          (await callout
            .getByRole("button", { name: "Close notification" })
            .count()) === 0,
        "Callout은 기본 자동 낭독·닫기 없음",
      );
      assert(
        (await callout
          .getByRole("button", { name: "안내 확인" })
          .getAttribute("aria-describedby")) === "callout-title",
        "Callout 행동의 설명 연결",
      );
      await callout.getByRole("button", { name: "안내 확인" }).click();
      assert((await state()).calloutCount === 1, "Callout 행동");
      await button("행동 알림 열기").click();
      const action = button("내용 확인"),
        close = button("행동 알림 닫기");
      await actionable.waitFor();
      assert(
        (await actionable.getAttribute("role")) === "alertdialog" &&
          (await action.evaluate((n) => document.activeElement === n)),
        "Actionable 역할과 초기 행동 포커스",
      );
      assert(
        (await actionable
          .locator(`#${await actionable.getAttribute("aria-labelledby")}`)
          .textContent()) === "변경을 확인하세요",
        "제목 이름 연결",
      );
      assert(
        await actionable.getByRole("img", { name: "확인할 상태" }).isVisible(),
        "상태 아이콘 설명",
      );
      assert(
        await actionable.evaluate(
          (n) => Math.abs(n.getBoundingClientRect().width - 288) < 1,
        ),
        "Toast 형태 너비",
      );
      assert(
        (await close.evaluate((n) => getComputedStyle(n).position)) ===
          "absolute",
        "Toast 형태 닫기 위치",
      );
      await page.waitForTimeout(100);
      assert(
        await action.evaluate((n) => {
          const probe = document.createElement("span");
          probe.style.color =
            "var(--cds-notification-action-tertiary-inverse-text)";
          probe.style.backgroundColor =
            "var(--cds-notification-action-tertiary-inverse)";
          n.parentElement.append(probe);
          const expected = getComputedStyle(probe),
            actual = getComputedStyle(n);
          const matches =
            actual.color === expected.color &&
            actual.backgroundColor === expected.backgroundColor &&
            actual.boxShadow.includes("0px 0px 0px 2px inset");
          probe.remove();
          return matches;
        }),
        "고대비 Toast 행동의 원본 포커스 색과 이중 경계",
      );
      await button("행동 알림 열기").focus();
      await action.hover();
      await page.waitForTimeout(100);
      assert(
        await action.evaluate((n) => {
          const probe = document.createElement("span");
          probe.style.backgroundColor =
            "var(--cds-notification-action-tertiary-inverse-hover)";
          n.parentElement.append(probe);
          const matches =
            getComputedStyle(n).backgroundColor ===
            getComputedStyle(probe).backgroundColor;
          probe.remove();
          return matches;
        }),
        "고대비 Toast 행동의 원본 호버 색",
      );
      await page.screenshot({
        path: `output/playwright/notification-actionable-toast-${width}-${theme}.png`,
        fullPage: true,
      });
      await action.click();
      assert(
        (await state()).count === 1 && (await state()).open,
        "행동 실행과 열린 상태 보존",
      );
      await close.focus();
      await page.keyboard.press("Tab");
      assert(
        await actionable
          .getByRole("link", { name: "본문 링크" })
          .evaluate((n) => document.activeElement === n),
        "마지막 Tab을 첫 조작으로 순환",
      );
      await page.keyboard.press("Shift+Tab");
      assert(
        await close.evaluate((n) => document.activeElement === n),
        "첫 Shift+Tab을 마지막 조작으로 순환",
      );
      await option("닫기 취소").check();
      await close.click();
      assert(
        (await state()).open &&
          (await state()).events.join("|").endsWith("button:click|close:click"),
        "닫기 콜백 순서와 false 반환 취소",
      );
      await option("닫기 취소").uncheck();
      await action.focus();
      await page.keyboard.press("Escape");
      assert(
        !(await state()).open &&
          (await state()).events
            .join("|")
            .endsWith("button:keydown|close:keydown"),
        "Escape 닫기 콜백",
      );
      await option("Escape 닫기").uncheck();
      await button("행동 알림 열기").click();
      await action.focus();
      await page.keyboard.press("Escape");
      assert((await state()).open, "closeOnEscape=false");
      await option("닫기 숨김").check();
      assert((await close.count()) === 0, "Actionable 닫기 숨김");
      await option("닫기 숨김").uncheck();
      await option("인라인 형태").check();
      assert(
        (await actionable.getAttribute("data-inline")) === "true",
        "인라인 형태 바인딩",
      );
      assert(
        await actionable.evaluate(
          (n) =>
            Math.abs(
              n.getBoundingClientRect().width -
                (innerWidth < 672
                  ? 288
                  : innerWidth < 1056
                    ? 608
                    : innerWidth < 1584
                      ? 736
                      : 832),
            ) < 1,
        ),
        "인라인 구간별 너비",
      );
      assert(
        (await close.evaluate((n) => getComputedStyle(n).position)) ===
          (width < 672 ? "absolute" : "static"),
        "인라인 형태 닫기 구간별 위치",
      );
      assert(
        await action.evaluate(
          (n) => Math.abs(n.getBoundingClientRect().height - 32) < 1,
        ),
        "인라인 ghost 행동 크기",
      );
      await option("낮은 대비").check();
      for (const kind of [
        "error",
        "info",
        "info-square",
        "success",
        "warning",
        "warning-alt",
      ]) {
        await page.getByLabel("알림 종류", { exact: true }).selectOption(kind);
        assert(
          (await actionable.getAttribute("data-kind")) === kind &&
            (await callout.getAttribute("data-kind")) === kind,
          "원본 상태 종류",
        );
      }
      await option("제목 표시").uncheck();
      assert(
        (await actionable
          .locator(`#${await actionable.getAttribute("aria-labelledby")}`)
          .textContent()) === "계속하려면 내용을 확인하세요",
        "제목이 없으면 설명으로 이름 연결",
      );
      await option("일반 상태 역할").check();
      await close.focus();
      await page.keyboard.press("Tab");
      assert(
        await actionable
          .getByRole("link", { name: "본문 링크" })
          .evaluate((n) => document.activeElement !== n),
        "다른 role은 포커스를 순환하지 않음",
      );
      await button("외부에서 닫기").click();
      await option("초기 포커스").uncheck();
      await button("행동 알림 열기").click();
      assert(
        await button("행동 알림 열기").evaluate(
          (n) => document.activeElement === n,
        ),
        "hasFocus=false 초기 포커스 유지",
      );
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        (await actionable.evaluate((n) => getComputedStyle(n).direction)) ===
          "rtl",
        "RTL",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/notification-variants-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, `브라우저 오류·경고: ${errors.join(" | ")}`);
  return { results, errors };
}
