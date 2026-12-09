// 읽기 전용 입력·노출 방식·Fluid 문맥·폼 제출과 복사 계약을 검증한다.
export default async function checkCopyInput(page) {
  page.setDefaultTimeout(10000);
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const button = (name) => page.getByRole("button", { name, exact: true });
  const input = () => page.locator("#full-copy-input");
  const outside = () => page.getByTestId("copy-input-outside");
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=copy-input",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await input().waitFor();
      assert(
        (await input().getAttribute("readonly")) !== null,
        "읽기 전용 입력",
      );
      assert((await input().getAttribute("type")) === "password", "기본 가림");
      await input().focus();
      await page.waitForFunction(() => {
        const n = document.querySelector("#full-copy-input");
        return n.selectionStart === 0 && n.selectionEnd === n.value.length;
      });
      assert(
        (await input().getAttribute("type")) === "password",
        "revealMode 미지정은 포커스에도 가림",
      );
      assert(
        (await page.evaluate(() =>
          new FormData(document.querySelector("#copy-input-form")).get(
            "copied-field",
          ),
        )) === "CareFlow-secret-value",
        "폼 제출 값",
      );
      const described = await input().getAttribute("aria-describedby");
      assert(
        (await page.locator(`[id="${described}"]`).textContent()) ===
          "읽기 전용 복사 값 설명",
        "설명 ID 연결",
      );
      await page.getByLabel("표시 방식").selectOption("focus");
      await input().focus();
      assert((await input().getAttribute("type")) === "text", "focus 노출");
      await outside().focus();
      assert((await input().getAttribute("type")) === "password", "blur 가림");
      await page.getByLabel("표시 방식").selectOption("hover-focus");
      await input().hover();
      assert((await input().getAttribute("type")) === "text", "hover 노출");
      await button("입력 값 복사").hover();
      assert(
        (await input().getAttribute("type")) === "password",
        "고정 원본: 복사 버튼 hover는 노출 유지 안 함",
      );
      await button("입력 값 복사").click();
      await page.waitForFunction(
        () =>
          document.querySelector('[data-testid="copy-input-copied"]')
            .textContent === "CareFlow-secret-value",
      );
      assert(
        (await page.getByTestId("copy-input-events").textContent()).includes(
          "mouseenter:copy-button",
        ),
        "복사 버튼 마우스 이벤트",
      );
      for (const [size, height] of [
        ["sm", 32],
        ["xl", 48],
      ]) {
        await page.getByLabel("복사 입력 크기").selectOption(size);
        assert(
          (await input().boundingBox()).height === height,
          `입력 크기 ${size}`,
        );
        assert(
          (await button("입력 값 복사").boundingBox()).width === height,
          "복사 버튼 크기 연결",
        );
      }
      await button("값 변경").click();
      assert((await input().inputValue()) === "새 복사 값", "외부 값 바인딩");
      await page.waitForTimeout(230);
      await button("입력 값 복사").click();
      await page.waitForFunction(
        () =>
          document.querySelector('[data-testid="copy-input-copied"]')
            .textContent === "새 복사 값",
      );
      await button("비활성 전환").click();
      assert(
        (await input().isDisabled()) &&
          (await button("입력 값 복사").isDisabled()),
        "입력과 버튼 동시 비활성",
      );
      assert(
        (await page.evaluate(() =>
          new FormData(document.querySelector("#copy-input-form")).has(
            "copied-field",
          ),
        )) === false,
        "비활성은 폼 제외",
      );
      await button("비활성 전환").click();
      await button("인라인 전환").click();
      assert(
        (await page
          .locator(`[id="${await input().getAttribute("aria-describedby")}"]`)
          .textContent()) === "읽기 전용 복사 값 설명",
        "인라인 설명 ID 연결 보정",
      );
      assert(
        (await input().evaluate(
          (n) => n.closest(".cf-copy-input").dataset.inline,
        )) === "true",
        "인라인 배치",
      );
      await button("Fluid 전환").click();
      assert(
        (await input().evaluate(
          (n) => n.closest(".cf-copy-input").dataset.fluid,
        )) === undefined,
        "inline이 Fluid보다 우선",
      );
      await button("인라인 전환").click();
      assert(
        (await input().evaluate(
          (n) => n.closest(".cf-copy-input").dataset.fluid,
        )) === "true",
        "Fluid 배치",
      );
      assert(
        (await input().getAttribute("aria-describedby")) === null,
        "Fluid 설명 제외",
      );
      assert((await input().boundingBox()).height === 64, "Fluid 입력 높이");
      assert(
        (await page
          .locator("#context-copy-input")
          .evaluate((n) => n.closest(".cf-copy-input").dataset.fluid)) ===
          "true",
        "FluidForm 문맥",
      );
      await button("레이블 스니펫 전환").click();
      assert(
        (await page
          .locator('label[for="full-copy-input"] strong')
          .textContent()) === "사용자 레이블",
        "레이블 스니펫",
      );
      await button("레이블 숨김 전환").click();
      assert(
        (await page
          .locator('label[for="full-copy-input"]')
          .evaluate((n) => getComputedStyle(n).position)) === "absolute",
        "숨김 레이블",
      );
      assert(
        (await page.getByTestId("copy-input-skeleton").count()) === 1 &&
          (await page.getByTestId("fluid-copy-input-skeleton").count()) === 1,
        "두 Skeleton 속성 전달",
      );
      await button("마운트 전환").click();
      assert(
        (await page.getByTestId("copy-input-state").textContent()).includes(
          "참조 없음",
        ),
        "참조 해제",
      );
      await button("마운트 전환").click();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/copy-input-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, status: "passed" });
    }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await input().focus();
  assert(
    (await input().evaluate((n) => getComputedStyle(n).outlineStyle)) !==
      "none",
    "강제 색상 포커스",
  );
  await button("입력 값 복사").click();
  await page.screenshot({
    path: "output/playwright/copy-input-rtl-forced.png",
    fullPage: true,
  });
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    forcedColors: "passed",
    reducedMotion: "passed",
    errors,
  };
}
