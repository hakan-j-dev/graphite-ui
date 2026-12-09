// 실제 비동기 복사·포털·인라인 애니메이션과 네이티브 폴백 수명을 검증한다.
export default async function checkCopyButton(page) {
  page.setDefaultTimeout(10000);
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const button = (name) => page.getByRole("button", { name, exact: true });
  const main = () => page.locator("#full-copy");
  const outside = () => page.getByTestId("copy-outside");
  const events = () => page.getByTestId("copy-events").textContent();
  const waitFeedback = async (open) =>
    page.waitForFunction(
      (expected) =>
        document
          .querySelector("#full-copy")
          ?.hasAttribute("data-feedback-open") === expected,
      open,
    );
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=copy-button",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await main().waitFor();
      assert(
        (await page.getByTestId("copy-state").textContent()).includes(
          "참조 BUTTON",
        ),
        "참조 바인딩",
      );
      for (const [size, dimension] of [
        ["sm", 32],
        ["md", 40],
        ["lg", 48],
        ["xl", 80],
      ]) {
        await page.getByLabel("복사 크기").selectOption(size);
        const rect = await main().boundingBox();
        assert(
          rect.width === dimension && rect.height === dimension,
          `크기 ${size}: ${JSON.stringify(rect)}`,
        );
      }
      await page.getByLabel("복사 크기").selectOption("md");
      await page.getByLabel("복사 종류").selectOption("ghost");
      await outside().focus();
      assert(
        await main().evaluate(
          (n) => getComputedStyle(n).backgroundColor === "rgba(0, 0, 0, 0)",
        ),
        "ghost 투명 배경",
      );
      await page.getByLabel("복사 종류").selectOption("primary");
      await main().focus();
      await page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: /^검증 복사$/ })
        .waitFor();
      await main().press("Enter");
      await page.waitForFunction(
        () =>
          document.querySelector("#full-copy").getAttribute("aria-busy") ===
          "true",
      );
      await main().press("Space");
      assert(
        (await page.getByTestId("copy-state").textContent()).includes(
          "호출 1, 값 CareFlow 복사 값",
        ),
        "동시 복사 중복 방지와 값 전달",
      );
      await button("복사 성공").click();
      await waitFeedback(true);
      await page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: /^복사 완료$/ })
        .waitFor();
      assert((await events()).includes("copy:null"), "성공 CustomEvent");
      await waitFeedback(false);
      await main().click();
      await button("복사 실패").click();
      await waitFeedback(true);
      assert(
        (await main().getAttribute("data-feedback-error")) === "true",
        "실패 상태",
      );
      await page
        .locator(".cf-tooltip-portal-content")
        .filter({ hasText: /^복사 실패 알림$/ })
        .waitFor();
      assert(
        (await events()).includes("copy:error:Error: 복사 거절"),
        "실패 원인 전달",
      );
      await waitFeedback(false);
      await button("피드백 아이콘 전환").click();
      const originalIcon = await main().locator("svg").innerHTML();
      await main().click();
      await button("복사 성공").click();
      await waitFeedback(true);
      assert(
        (await main().locator("svg").innerHTML()) !== originalIcon,
        "피드백 아이콘 교체",
      );
      await waitFeedback(false);
      await button("포털 전환").click();
      await button("기록 지우기").click();
      await main().click();
      await button("복사 성공").click();
      await waitFeedback(true);
      await main().locator(".cf-copy-feedback").waitFor({ state: "visible" });
      await waitFeedback(false);
      const animationLog = await events();
      assert(
        animationLog.includes("animationstart:show-feedback:") &&
          animationLog.includes("animationend:show-feedback:") &&
          animationLog.includes("animationstart:hide-feedback:") &&
          animationLog.includes("animationend:hide-feedback:"),
        "인라인 시작·종료 이벤트",
      );
      assert(
        animationLog.includes("::before:"),
        "가상 caret 애니메이션 이벤트",
      );
      await page.getByLabel("복사 위치").selectOption("top");
      await main().click();
      await button("복사 성공").click();
      await waitFeedback(true);
      assert(
        (await main().locator(".cf-copy-feedback").count()) === 0,
        "사용자 위치는 포털 피드백",
      );
      await waitFeedback(false);
      await page.getByLabel("복사 위치").selectOption("bottom");
      await button("비활성 전환").click();
      assert(await main().isDisabled(), "disabled 네이티브 버튼");
      await button("비활성 전환").click();
      await main().click();
      await button("마운트 전환").click();
      await button("복사 성공").click();
      await page.waitForTimeout(30);
      assert(
        (await page
          .locator(".cf-tooltip-portal-content")
          .filter({ hasText: /^복사 완료$/ })
          .count()) === 0,
        "unmount 뒤 비동기 결과로 열리지 않음",
      );
      assert(
        (await page.getByTestId("copy-state").textContent()).includes(
          "참조 없음",
        ),
        "참조 해제",
      );
      await button("마운트 전환").click();
      await button("대화상자 열기").click();
      await page.locator("#copy-modal").click();
      await button("대화상자 닫기").click();
      await button("복사 성공").click();
      await page.waitForTimeout(30);
      assert(
        (await page
          .locator(".cf-tooltip-portal-content")
          .filter({ hasText: /^대화상자 복사 완료$/ })
          .count()) === 0,
        "닫힌 Modal 비동기 결과 무시",
      );
      await outside().focus();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/copy-button-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, status: "passed" });
    }
  // 실제 Clipboard 경로, 거절 뒤 execCommand 폴백과 실패를 각각 확인한다.
  await page.evaluate(() => {
    window.__copyWrites = [];
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.__copyWrites.push(text);
        },
      },
    });
  });
  await page.locator("#copy-native").click();
  await page.waitForFunction(() => window.__copyWrites.length === 1);
  assert(
    (await page.evaluate(() => window.__copyWrites[0])) ===
      "native-clipboard-value",
    "Clipboard 전달",
  );
  await page.waitForFunction(
    () =>
      !document
        .querySelector("#copy-native")
        .hasAttribute("data-feedback-open"),
  );
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error("권한 거절");
    };
    document.execCommand = () => true;
  });
  await page.locator("#copy-native").focus();
  await page.locator("#copy-native").press("Enter");
  await page.waitForFunction(() =>
    document.querySelector("#copy-native").hasAttribute("data-feedback-open"),
  );
  assert(
    await page
      .locator("#copy-native")
      .evaluate((n) => n === document.activeElement),
    "폴백 뒤 원래 버튼 포커스 복구",
  );
  assert((await page.locator("textarea").count()) === 0, "임시 입력 제거");
  await page.waitForFunction(
    () =>
      !document
        .querySelector("#copy-native")
        .hasAttribute("data-feedback-open"),
  );
  await page.evaluate(() => (document.execCommand = () => false));
  await page.locator("#copy-native").click();
  await page.waitForFunction(() =>
    document
      .querySelector('[data-testid="copy-events"]')
      .textContent.includes("native:error"),
  );
  assert((await events()).includes("native:error"), "두 경로 실패 전달");
  await page.locator("#copy-empty").click();
  await page.waitForFunction(() =>
    document.querySelector("#copy-empty").hasAttribute("data-feedback-open"),
  );
  assert(
    !(await events()).includes("empty:copy"),
    "text 없는 기본 복사는 성공 이벤트 없이 피드백만 표시",
  );
  const fallbackSelection = await page.evaluate(async () => {
    const { copyText } = await import("/src/lib/copy-button/copy.ts");
    const field = document.createElement("input");
    field.value = "selected text";
    document.body.append(field);
    const results = [];
    for (const success of [true, false]) {
      document.execCommand = () => success;
      field.focus();
      field.setSelectionRange(2, 7, "backward");
      let rejected = false;
      try {
        await copyText("copied");
      } catch {
        rejected = true;
      }
      results.push({
        success,
        rejected,
        focused: document.activeElement === field,
        selection: [
          field.selectionStart,
          field.selectionEnd,
          field.selectionDirection,
        ],
      });
    }
    field.remove();
    const paragraph = document.createElement("p");
    paragraph.textContent = "selected document";
    document.body.append(paragraph);
    const range = document.createRange();
    range.setStart(paragraph.firstChild, 1);
    range.setEnd(paragraph.firstChild, 8);
    const selection = document.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.execCommand = () => true;
    await copyText("copied");
    const selectedText = selection.toString();
    paragraph.remove();
    selection.removeAllRanges();
    return { results, selectedText };
  });
  assert(
    fallbackSelection.results.every(
      (result) =>
        result.focused &&
        result.rejected === !result.success &&
        JSON.stringify(result.selection) === '[2,7,"backward"]',
    ),
    "폴백 성공·실패 모두 입력 포커스·선택 복구",
  );
  assert(fallbackSelection.selectedText === "elected", "폴백 문서 선택 복구");
  await button("Definition 포털 전환").click();
  await page.getByTestId("definition-action").click();
  assert(
    (await page.getByTestId("definition-count").textContent()) === "1",
    "포털 외곽은 통과시키고 Definition 내부 조작 유지",
  );
  await button("Definition 포털 전환").click();
  await button("기록 지우기").click();
  await page.evaluate(() => {
    document.querySelector("#full-copy").addEventListener(
      "animationstart",
      () => {
        setTimeout(
          () =>
            [...document.querySelectorAll("button")]
              .find((node) => node.textContent.trim() === "마운트 전환")
              .click(),
          20,
        );
      },
      { once: true },
    );
  });
  await main().click();
  await button("복사 성공").click();
  await main().waitFor({ state: "detached" });
  assert(
    (await events()).includes("animationcancel:show-feedback:"),
    "진행 중 unmount는 공개 animationcancel 전달",
  );
  const afterCancel = await events();
  await page.waitForTimeout(150);
  assert(
    (await events()) === afterCancel,
    "파괴 뒤 애니메이션 종료 이벤트 없음",
  );
  await button("마운트 전환").click();
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await button("기록 지우기").click();
  await main().click();
  await button("복사 성공").click();
  await waitFeedback(true);
  await waitFeedback(false);
  assert(
    (await events()).includes("animationend:show-feedback::0"),
    "동작 줄이기 즉시 종료",
  );
  await main().focus();
  assert(
    await main().evaluate((n) => getComputedStyle(n).outlineStyle !== "none"),
    "강제 색상 포커스",
  );
  await page.screenshot({
    path: "output/playwright/copy-button-rtl-forced.png",
    fullPage: true,
  });
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    clipboard: "passed",
    lifecycle: "passed",
    animation: "passed",
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    fallbackSelection,
    errors,
  };
}
