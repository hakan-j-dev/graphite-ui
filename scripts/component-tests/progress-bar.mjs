// Playwright CLI의 실제 브라우저에서 공개 속성과 상태 전환을 검증한다.
export default async function checkProgressBar(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const captureError = (error) => errors.push(error.message);
  page.on("pageerror", captureError);
  const results = [];
  const controlled = page.getByTestId("controlled-progress");
  const root = controlled.locator(".cf-progress-bar");
  const track = controlled.getByRole("progressbar");
  const bar = controlled.locator(".cf-progress-bar__bar");
  const label = controlled.locator(".cf-progress-bar__label-text");
  const announcement = controlled.locator('[aria-live="polite"]');
  const select = (name, value) =>
    page.getByLabel(name, { exact: true }).selectOption(value);
  const verifyValueLayout = async (theme) => {
    for (const direction of ["ltr", "rtl"]) {
      await select("방향", direction);
      for (const kind of ["default", "inline", "indented"]) {
        const layouts = await page
          .getByTestId(`progress-${kind}`)
          .locator(".cf-progress-bar")
          .evaluateAll((nodes) =>
            nodes.map((node) => {
              const label = node.querySelector(".cf-progress-bar__label-text");
              const value = node.querySelector(".cf-progress-bar__value-text");
              const icon = node.querySelector(".cf-progress-bar__status-icon");
              const labelRect = label.getBoundingClientRect();
              const valueRect = value.getBoundingClientRect();
              const iconRect = icon?.getBoundingClientRect();
              const valueStyle = getComputedStyle(value);
              const row = value.parentElement;
              const rowRect = row.getBoundingClientRect();
              const rowStyle = getComputedStyle(row);
              return {
                status: node.dataset.status,
                left: rowRect.left + parseFloat(rowStyle.paddingLeft),
                right: rowRect.right - parseFloat(rowStyle.paddingRight),
                color: valueStyle.color,
                marginLeft: parseFloat(valueStyle.marginLeft),
                marginRight: parseFloat(valueStyle.marginRight),
                label: { left: labelRect.left, right: labelRect.right },
                value: { left: valueRect.left, right: valueRect.right },
                icon: iconRect && {
                  left: iconRect.left,
                  right: iconRect.right,
                },
              };
            }),
          );
        for (const layout of layouts) {
          const context = `${kind}/${layout.status}/${direction}`;
          assert(
            layout.color ===
              (theme === "white" ? "rgb(82, 82, 82)" : "rgb(198, 198, 198)"),
            `${context} 값 설명 보조색`,
          );
          if (layout.icon) {
            const gap =
              direction === "ltr"
                ? layout.icon.left - layout.label.right
                : layout.label.left - layout.icon.right;
            assert(Math.abs(gap - 16) < 0.5, `${context} 라벨 옆 상태 아이콘`);
          }
          const rtl = direction === "rtl";
          const endGap = rtl
            ? layout.value.left - layout.left
            : layout.right - layout.value.right;
          assert(Math.abs(endGap) < 0.5, `${context} 값의 실제 끝 위치`);
          const startMargin = rtl ? layout.marginRight : layout.marginLeft;
          const endMargin = rtl ? layout.marginLeft : layout.marginRight;
          assert(endMargin === 0, `${context} 값은 끝에 정렬`);
          if (kind !== "inline")
            assert(startMargin > 0, `${context} 라벨과 값 사이 자동 여백`);
        }
      }
    }
    await select("방향", "ltr");
  };
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=progress-bar",
      );
      await page.setViewportSize({ width, height: 1000 });
      await select("테마", theme);
      await track.waitFor();
      await verifyValueLayout(theme);
      assert((await track.getAttribute("aria-valuenow")) === "40", "현재 값");
      assert(
        (await track.getAttribute("aria-valuemax")) === "100",
        "기본 최댓값",
      );
      assert((await track.getAttribute("aria-valuemin")) === "0", "최솟값");
      assert((await track.getAttribute("aria-busy")) === "true", "활성 상태");
      assert(
        (await track.getAttribute("aria-valuetext")) === "40 / 100개",
        "값 설명",
      );
      assert(
        (await bar.getAttribute("style")).includes("scaleX(0.4)"),
        "결정 진행 비율",
      );
      assert(
        (await track.evaluate((node) => getComputedStyle(node).height)) ===
          "8px",
        "md 트랙 높이",
      );
      assert(
        (await root.getAttribute("data-custom")) === "forwarded",
        "네이티브 속성 전달",
      );
      assert(
        (await root.getAttribute("class")).includes("progress-custom-class"),
        "사용자 클래스 전달",
      );
      assert(
        (await root.evaluate((node) =>
          getComputedStyle(node)
            .getPropertyValue("--progress-preview-marker")
            .trim(),
        )) === "ready",
        "사용자 스타일 전달",
      );
      assert(
        (await announcement.textContent()) === "",
        "초기 상태 중복 알림 없음",
      );
      const names = await track.evaluate((node) => ({
        label: document
          .getElementById(node.getAttribute("aria-labelledby"))
          ?.textContent.trim(),
        description: node
          .getAttribute("aria-describedby")
          .split(" ")
          .map((id) => document.getElementById(id)?.textContent.trim())
          .join(" "),
      }));
      assert(
        names.label === "파일 전송" &&
          names.description.includes("파일을 보내고 있습니다."),
        "라벨과 도움말 연결",
      );
      assert(
        (await track.getAttribute("tabindex")) === null,
        "진행 막대 자체는 탭 정지 없음",
      );
      await page
        .getByRole("button", { name: "진행 25 증가", exact: true })
        .focus();
      await page.keyboard.press("Enter");
      assert(
        (await track.getAttribute("aria-valuenow")) === "65",
        "키보드로 외부 값 변경",
      );
      await track.click();
      assert(
        (await page.getByTestId("progress-events").textContent()).includes(
          "1회",
        ),
        "포인터 이벤트 전달",
      );
      await select("진행 크기", "sm");
      assert(
        (await track.evaluate((node) => getComputedStyle(node).height)) ===
          "4px",
        "sm 트랙 높이",
      );
      await select("진행 배치", "indented");
      assert(
        (await controlled
          .locator(".cf-progress-bar__label")
          .evaluate((node) => getComputedStyle(node).paddingInlineStart)) ===
          "16px",
        "들여쓴 라벨",
      );
      await page.getByLabel("라벨 숨김", { exact: true }).check();
      assert(
        (await label.getAttribute("class")).includes("sr-only"),
        "숨긴 라벨 접근성 유지",
      );
      await page.getByLabel("라벨 숨김", { exact: true }).uncheck();
      await page.getByLabel("사용자 콘텐츠", { exact: true }).check();
      assert(
        (await page.getByTestId("progress-label-snippet").textContent()) ===
          "사용자 작업 이름",
        "사용자 라벨 snippet",
      );
      assert(
        (
          await page.getByTestId("progress-value-snippet").textContent()
        ).includes("65개"),
        "사용자 값 snippet",
      );
      await page.getByLabel("값 설명 표시", { exact: true }).uncheck();
      assert(
        (await track.getAttribute("aria-valuetext")) === null,
        "빈 값 설명 생략",
      );
      assert(
        (await page.getByTestId("progress-value-snippet").count()) === 1,
        "빈 값 설명에도 snippet 표시",
      );
      await page.getByLabel("사용자 콘텐츠", { exact: true }).uncheck();
      assert(
        (await controlled.locator(".cf-progress-bar__value-text").count()) ===
          0,
        "빈 설명과 snippet 부재 시 값 영역 생략",
      );
      await select("진행 상태", "error");
      assert(
        (await track.getAttribute("aria-busy")) === "false",
        "오류 busy 해제",
      );
      assert(
        (await track.getAttribute("aria-valuenow")) === "65",
        "오류에서도 실제 값 보존",
      );
      assert(
        (await bar.getAttribute("style")).includes("scaleX(1)"),
        "오류 전체 폭",
      );
      assert((await announcement.textContent()) === "전송 오류", "오류 알림");
      assert(
        (await controlled
          .locator(".cf-progress-bar__status-icon")
          .getAttribute("aria-hidden")) === "true",
        "상태 아이콘 중복 낭독 방지",
      );
      const errorColor = await bar.evaluate((node) => ({
        actual: getComputedStyle(node).color,
        token: getComputedStyle(node)
          .getPropertyValue("--cds-support-error")
          .trim(),
      }));
      assert(
        errorColor.actual !== "" && errorColor.token !== "",
        "테마별 오류 색상",
      );
      await select("진행 상태", "finished");
      assert(
        (await track.getAttribute("aria-valuenow")) === "100",
        "완료 최댓값",
      );
      assert((await announcement.textContent()) === "전송 완료", "완료 알림");
      await select("진행 배치", "inline");
      assert(
        (await track.getAttribute("class")).includes("sr-only"),
        "인라인 완료 트랙 숨김",
      );
      assert(
        (
          await controlled
            .locator(".cf-progress-bar__helper-text")
            .getAttribute("class")
        ).includes("sr-only"),
        "인라인 도움말 시각적 숨김",
      );
      await select("진행 상태", "active");
      assert(
        !(await track.getAttribute("class")).includes("sr-only"),
        "인라인 재시작 트랙 표시",
      );
      assert(
        (await announcement.textContent()) === "",
        "활성 복귀 시 상태 알림 비움",
      );
      await select("진행 값 유형", "undefined");
      for (const attribute of [
        "aria-valuemin",
        "aria-valuemax",
        "aria-valuenow",
      ])
        assert(
          (await track.getAttribute(attribute)) === null,
          `부정 진행 ${attribute} 생략`,
        );
      const animation = await controlled
        .locator(".cf-progress-bar__indeterminate")
        .evaluate((node) => {
          const item = node.getAnimations()[0];
          return {
            duration: item.effect.getTiming().duration,
            frames: item.effect.getKeyframes(),
          };
        });
      assert(animation.duration === 1400, "원본 부정 진행 시간");
      assert(
        animation.frames[0].backgroundPositionX === "25%" &&
          animation.frames[1].backgroundPositionX === "-105%" &&
          animation.frames[1].offset === 0.8,
        "원본 부정 진행 키프레임",
      );
      await select("진행 값 유형", "number");
      assert(
        (await controlled
          .locator(".cf-progress-bar__indeterminate")
          .count()) === 0,
        "결정 진행 전환 시 반복 모션 제거",
      );
      await page.getByLabel("도움말 표시", { exact: true }).uncheck();
      assert(
        (await track.getAttribute("aria-describedby")) === null,
        "도움말 없는 활성 상태 설명 생략",
      );
      await page
        .getByRole("button", { name: "식별자 전환", exact: true })
        .click();
      assert(
        (await track.getAttribute("id")) === "renamed-progress" &&
          (await label.getAttribute("id")) === "renamed-progress-label",
        "id 갱신과 라벨 연결",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "긴 라벨과 도움말의 가로 넘침 없음",
      );
      results.push({ width, theme, result: "passed" });
    }
  }
  await select("진행 배치", "default");
  for (const [value, max, expected, upper] of [
    [-20, 100, 0, 100],
    [999, 200, 200, 200],
    [30, 0, 0, 0],
    [30, -10, 0, 0],
    [12.5, 50, 12.5, 50],
  ]) {
    await page.getByLabel("진행 값", { exact: true }).fill(String(value));
    await page.getByLabel("진행 최댓값", { exact: true }).fill(String(max));
    assert(
      (await track.getAttribute("aria-valuenow")) === String(expected) &&
        (await track.getAttribute("aria-valuemax")) === String(upper),
      "범위 밖 값과 사용자 최댓값 보정",
    );
  }
  for (const mode of ["nan", "infinity"]) {
    await select("진행 값 유형", mode);
    assert(
      (await track.getAttribute("aria-valuenow")) === "0",
      "유한하지 않은 진행 값",
    );
    await select("진행 최댓값 유형", mode);
    assert(
      (await track.getAttribute("aria-valuemax")) === "0",
      "유한하지 않은 최댓값",
    );
    await select("진행 상태", "finished");
    assert(
      (await track.getAttribute("aria-valuenow")) === "0",
      "유효하지 않은 최댓값의 완료 상태",
    );
    await select("진행 상태", "active");
    await select("진행 최댓값 유형", "number");
  }
  await select("진행 값 유형", "undefined");
  await select("방향", "rtl");
  const rtl = await controlled
    .locator(".cf-progress-bar__indeterminate")
    .evaluate((node) => node.getAnimations()[0].effect.getKeyframes());
  assert(
    rtl[0].backgroundPositionX === "-105%" &&
      rtl[1].backgroundPositionX === "25%",
    "RTL 반복 방향",
  );
  const origin = await bar.evaluate((node) => ({
    origin: getComputedStyle(node).transformOrigin,
    width: getComputedStyle(node).width,
  }));
  assert(origin.origin.startsWith(origin.width), "RTL 결정 진행 시작점");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(
    () =>
      document
        .querySelector(
          '[data-testid="controlled-progress"] .cf-progress-bar__indeterminate',
        )
        .getAnimations().length === 0,
  );
  assert(
    (await controlled
      .locator(".cf-progress-bar__indeterminate")
      .evaluate((node) => node.getAnimations().length)) === 0,
    "동작 줄이기 반복 모션 중단",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForFunction(
    () =>
      document
        .querySelector(
          '[data-testid="controlled-progress"] .cf-progress-bar__indeterminate',
        )
        .getAnimations().length === 1,
  );
  assert(
    (await controlled
      .locator(".cf-progress-bar__indeterminate")
      .evaluate((node) => node.getAnimations().length)) === 1,
    "동작 줄이기 해제 후 반복 모션 복원",
  );
  await page.emulateMedia({ forcedColors: "active" });
  assert(
    (await track.evaluate(
      (node) => getComputedStyle(node).forcedColorAdjust,
    )) === "none",
    "고대비 트랙 시스템 색 유지",
  );
  assert(
    (await bar.evaluate((node) => getComputedStyle(node).backgroundColor)) !==
      (await track.evaluate((node) => getComputedStyle(node).backgroundColor)),
    "고대비 트랙과 막대 구분",
  );
  await page.emulateMedia({ forcedColors: "none" });
  await page.getByRole("button", { name: "마운트 전환", exact: true }).click();
  assert((await root.count()) === 0, "제거 시 모션 정리");
  await page.getByRole("button", { name: "마운트 전환", exact: true }).click();
  await track.waitFor();
  assert(
    (await page
      .getByTestId("initial-finished")
      .locator('[aria-live="polite"]')
      .textContent()) === "",
    "초기 완료 중복 알림 없음",
  );
  assert(
    (await page
      .getByTestId("initial-error")
      .locator('[aria-live="polite"]')
      .textContent()) === "",
    "초기 오류 중복 알림 없음",
  );
  page.off("pageerror", captureError);
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    boundaries: "passed",
    rtl: "passed",
    reducedMotion: "passed",
    forcedColors: "passed",
    errors,
  };
}
