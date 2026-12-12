// 고정 원본의 취소 가능한 닫기·타이머·큐와 CareFlow의 표시 정책을 조작한다.
export default async function checkNotification(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const option = (name) => page.getByRole("checkbox", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("notification-state").textContent());
  const events = async () =>
    JSON.parse(await page.getByTestId("notification-events").textContent());
  await page.clock.install();
  for (const width of [390, 671, 672, 768, 1055, 1056, 1280, 1583, 1584])
    for (const theme of [390, 768, 1280].includes(width)
      ? ["white", "g100"]
      : ["white"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=notification",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const inline = page.getByTestId("inline-notification"),
        toast = page.getByTestId("toast-notification"),
        action = page.getByTestId("notification-action");
      await inline.waitFor();
      for (const notice of [inline, toast]) {
        await notice.evaluate((n) =>
          Promise.all(n.getAnimations().map((a) => a.finished)),
        );
        const fits = await notice.evaluate((n) => {
          const title = n.querySelector("strong,h3");
          const text = document.createTextNode("긴 제목 " + "A".repeat(75));
          title.append(text);
          try {
            const box = n.getBoundingClientRect();
            const range = document.createRange();
            range.selectNodeContents(title);
            return (
              [...range.getClientRects()].every(
                (r) =>
                  r.left >= box.left &&
                  r.right <= box.right &&
                  r.bottom <= box.bottom,
              ) && n.scrollWidth <= n.clientWidth
            );
          } finally {
            text.remove();
          }
        });
        assert(
          fits,
          "긴 식별자를 포함한 알림 제목 줄바꿈 " +
            width +
            " " +
            (await notice.getAttribute("data-testid")),
        );
      }
      assert(
        (await inline.getAttribute("role")) === "alert" &&
          (await toast.getAttribute("role")) === "alert",
        "기본 낭독 역할",
      );
      assert(
        (await inline.getAttribute("aria-label")) === "네이티브 알림 이름" &&
          (await inline.getAttribute("class")).includes("preview-inline"),
        "네이티브 속성과 class",
      );
      assert(
        await toast.evaluate(
          (n) =>
            Math.abs(
              n.getBoundingClientRect().width -
                (innerWidth >= 1584 ? 352 : 288),
            ) < 1,
        ),
        "원본 Toast 기본 너비",
      );
      assert(
        await inline.evaluate(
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
        "원본 Inline 구간별 너비",
      );
      await option("전체 너비").check();
      assert(
        await toast.evaluate(
          (n) =>
            Math.abs(
              n.getBoundingClientRect().width -
                (n.parentElement.clientWidth -
                  parseFloat(
                    getComputedStyle(n.parentElement).paddingInlineStart,
                  ) -
                  parseFloat(
                    getComputedStyle(n.parentElement).paddingInlineEnd,
                  )),
            ) < 1,
        ),
        "fullWidth는 담는 영역을 채움",
      );
      await option("전체 너비").uncheck();
      for (const low of [false, true]) {
        await option("낮은 대비").setChecked(low);
        for (const kind of [
          "error",
          "info",
          "info-square",
          "success",
          "warning",
          "warning-alt",
        ]) {
          await page
            .getByLabel("알림 종류", { exact: true })
            .selectOption(kind);
          assert(
            (await inline.getAttribute("data-kind")) === kind &&
              (await toast.getAttribute("data-kind")) === kind,
            `종류 ${kind}`,
          );
          assert(
            await inline.evaluate((n) => {
              const css = getComputedStyle(n),
                icon = getComputedStyle(
                  n.querySelector("[data-notification-icon]"),
                );
              return (
                css.borderInlineStartWidth === "3px" &&
                css.borderInlineStartColor === icon.fill
              );
            }),
            "상태 띠와 아이콘 색",
          );
          if (kind.startsWith("warning"))
            assert(
              (await inline
                .locator('[data-icon-path="inner-path"]')
                .evaluate((n) => getComputedStyle(n).fill)) === "rgb(0, 0, 0)",
              "경고 내부 대비",
            );
        }
      }
      const layerColors = [];
      for (const layer of ["1", "2"]) {
        await page.getByLabel("알림 층", { exact: true }).selectOption(layer);
        await action.hover();
        await page.waitForTimeout(100);
        const colors = await action.evaluate((n) => {
          const probe = document.createElement("span");
          probe.style.backgroundColor =
            "var(--cds-notification-action-hover,var(--cds-layer-hover))";
          n.parentElement.append(probe);
          const expected = getComputedStyle(probe).backgroundColor;
          probe.remove();
          return { actual: getComputedStyle(n).backgroundColor, expected };
        });
        assert(
          colors.actual === colors.expected,
          `낮은 대비 행동 호버 ${theme}/${layer}: ${JSON.stringify(colors)}`,
        );
        layerColors.push(colors.actual);
      }
      if (theme === "g100")
        assert(
          layerColors[0] !== layerColors[1],
          "어두운 테마의 층별 행동 호버",
        );
      await action.click();
      assert((await state()).actionCount === 1, "공개 행동 버튼 클릭");
      assert(
        await action.evaluate(
          (n) => Math.abs(n.getBoundingClientRect().height - 32) < 1,
        ),
        "행동 버튼 크기",
      );
      await option("콘텐츠 snippet").check();
      assert(
        (await inline.locator("p em").textContent()) === "제목 snippet" &&
          (await toast.locator("time").textContent()) === "캡션 snippet" &&
          (await inline.getByTestId("inline-children").isVisible()),
        "제목·설명·캡션·기본·행동 snippet",
      );
      await option("닫기 숨김").check();
      assert(
        (await inline
          .getByRole("button", { name: "Close notification" })
          .count()) === 0 &&
          (await toast
            .getByRole("button", { name: "Close notification" })
            .count()) === 0,
        "닫기 숨김",
      );
      await option("닫기 숨김").uncheck();
      await option("닫기 취소").check();
      await inline.getByRole("button", { name: "Close notification" }).click();
      assert(
        (await state()).inlineOpen &&
          (await events()).some(
            (e) =>
              e.source === "inline" && e.timeout === false && e.open === true,
          ),
        "취소 가능한 수동 닫기와 바인딩 순서",
      );
      await option("닫기 취소").uncheck();
      await inline
        .getByRole("button", { name: "Close notification" })
        .press("Space");
      assert(!(await state()).inlineOpen, "Space 닫기");
      await toast
        .getByRole("button", { name: "Close notification" })
        .press("Enter");
      assert(!(await state()).toastOpen, "Enter 닫기");
      await button("알림 다시 열기").click();
      assert(
        (await inline.isVisible()) && (await toast.isVisible()),
        "외부 open 재열기",
      );
      assert(
        (await state()).nativeEvents.click > 0 &&
          (await state()).nativeEvents.enter > 0,
        "native mouse 이벤트",
      );
      await page.mouse.move(0, 0);
      await button("타이머 시작").click();
      await page.clock.runFor(1);
      await page.getByTestId("timer-notification").waitFor();
      await page.clock.runFor(1000);
      assert(
        !(await state()).timerOpen &&
          (await events()).some(
            (e) => e.source === "timer" && e.timeout === true,
          ),
        "시간 만료 닫기 detail",
      );
      await option("닫기 취소").check();
      await button("타이머 시작").click();
      await page.clock.runFor(1);
      await page.getByTestId("timer-notification").waitFor();
      await page.clock.runFor(1000);
      assert((await state()).timerOpen, "시간 만료 닫기 취소");
      await option("닫기 취소").uncheck();
      await option("호버·포커스 일시 정지").check();
      await button("타이머 시작").click();
      await page.clock.runFor(1);
      const timer = page.getByTestId("timer-notification");
      await timer.waitFor();
      await page.clock.runFor(300);
      await timer.hover();
      await page.clock.runFor(1200);
      assert((await state()).timerOpen, "호버 중 남은 시간 일시 정지");
      await page.mouse.move(0, 0);
      await page.clock.runFor(700);
      assert(!(await state()).timerOpen, "호버 이탈 뒤 남은 시간 재개");
      await button("타이머 시작").click();
      await page.clock.runFor(1);
      await timer.waitFor();
      await page.getByTestId("timer-action").focus();
      await page.clock.runFor(1200);
      assert((await state()).timerOpen, "공용 pauseOnHover의 포커스 일시 정지");
      await button("이벤트 비우기").focus();
      await page.clock.runFor(1000);
      assert(!(await state()).timerOpen, "포커스 이탈 재개");
      await button("타이머 시작").click();
      await page.clock.runFor(1);
      await timer.waitFor();
      await timer.hover();
      await page.getByTestId("timer-action").focus();
      await page.clock.runFor(1200);
      assert((await state()).timerOpen, "호버와 포커스 동시 일시 정지");
      await button("이벤트 비우기").focus();
      assert(
        await timer.evaluate((n) => n.matches(":hover")),
        "포인터가 알림 안에 유지됨",
      );
      await page.clock.runFor(1500);
      assert((await state()).timerOpen, "포커스 이탈 후 호버 중 알림 유지");
      await page.mouse.move(0, 0);
      await page.clock.runFor(1100);
      assert(!(await state()).timerOpen, "포인터와 포커스가 모두 나간 뒤 재개");
      await page
        .getByLabel("큐 위치", { exact: true })
        .selectOption("bottom-right");
      for (let i = 0; i < 4; i++) await button("큐 추가").click();
      const queue = page.locator(".cf-notification-queue");
      assert(
        JSON.stringify(await queue.locator("h3").allTextContents()) ===
          JSON.stringify(["preview-1", "preview-2", "preview-3"]),
        "하단 큐의 순서와 최대3개·오래된 제거",
      );
      await button("큐 중복 추가").click();
      assert(
        !(await queue.textContent()).includes("중복 제목"),
        "동일 ID 추가 무시",
      );
      await button("큐 수정").click();
      assert(
        (await queue.locator("#preview-2 h3").textContent()) ===
          "수정한 알림" &&
          (await queue.locator('[id="변경 불가"]').count()) === 0,
        "큐 update와 ID 보존",
      );
      await button("큐 제거").click();
      assert(
        (await queue.locator("h3").count()) === 2 &&
          (await state()).result === "true",
        "큐 remove 반환값",
      );
      await button("큐 제거").click();
      assert((await state()).result === "false", "없는 ID remove 반환값");
      await button("큐 비우기").click();
      assert((await queue.count()) === 0, "큐 clear");
      await page
        .getByLabel("큐 위치", { exact: true })
        .selectOption("top-right");
      for (let i = 0; i < 4; i++) {
        await button("큐 추가").focus();
        await page.keyboard.press("Enter");
      }
      assert(
        JSON.stringify(await queue.locator("h3").allTextContents()) ===
          JSON.stringify(["preview-7", "preview-6", "preview-5"]),
        "상단 큐 최신 알림 우선",
      );
      for (const position of [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ]) {
        await page
          .getByLabel("큐 위치", { exact: true })
          .selectOption(position);
        assert(
          (await queue.getAttribute("data-position")) === position,
          "큐 위치 바인딩",
        );
        assert(
          await queue.evaluate((n, position) => {
            const css = getComputedStyle(n);
            return (
              css.position === "fixed" &&
              css.zIndex === "9000" &&
              (position.startsWith("top")
                ? css.top === "16px"
                : css.bottom === "16px")
            );
          }, position),
          "큐 offset와 zIndex",
        );
      }
      await button("큐 비우기").focus();
      await page.keyboard.press("Enter");
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      assert(
        (await inline.evaluate((n) => getComputedStyle(n).direction)) === "rtl",
        "RTL 알림",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "페이지 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/notification-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, layerColors });
    }
  assert(errors.length === 0, `브라우저 오류·경고 ${errors.join(" | ")}`);
  return { results, errors };
}
