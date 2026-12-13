// 코드 원문·렌더 콘텐츠·행 수·스크롤과 공개 펼침 바인딩을 검증한다.
export default async function checkCodeSnippet(page) {
  page.setDefaultTimeout(10000);
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const button = (name) => page.getByRole("button", { name, exact: true });
  const root = () => page.getByTestId("full-snippet");
  const field = () => page.locator("#full-snippet");
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=code-snippet",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await button("펼치기").waitFor();
      assert(
        (await page.getByTestId("snippet-state").textContent()).includes(
          "PRE/BUTTON",
        ),
        "참조 바인딩",
      );
      assert(
        (await field().getAttribute("aria-readonly")) === "true" &&
          (await field().getAttribute("aria-multiline")) === "true",
        "읽기 전용 여러 줄 ARIA",
      );
      assert(
        (await field().evaluate((n) => getComputedStyle(n).maxHeight)) ===
          "64px",
        "접힘 최대 4행",
      );
      await field().focus();
      assert(
        (await field().evaluate((n) => getComputedStyle(n).maskImage)) ===
          "none",
        "포커스 시 코드 가림 제거",
      );
      await button("펼치기").focus();
      await button("펼치기").press("Enter");
      await page.waitForFunction(() =>
        document
          .querySelector('[data-testid="snippet-state"]')
          .textContent.includes("펼침 true"),
      );
      await page.waitForFunction(
        () =>
          getComputedStyle(document.querySelector("#full-snippet"))
            .maxHeight === "160px",
      );
      assert(
        (await button("접기").getAttribute("aria-expanded")) === "true",
        "펼침 ARIA",
      );
      await button("접기").click();
      await page.waitForFunction(
        () =>
          getComputedStyle(document.querySelector("#full-snippet"))
            .maxHeight === "64px",
      );
      await button("여러 줄 복사").click();
      await page.waitForFunction(() =>
        document
          .querySelector('[data-testid="snippet-copied"]')
          .textContent.includes("quantity24"),
      );
      const log = await page.getByTestId("snippet-events").textContent();
      assert(
        log.includes("expand") &&
          log.includes("collapse") &&
          log.includes("multi:copy") &&
          log.includes("multi:click"),
        "공개 콜백",
      );
      await field().evaluate((n) => {
        n.scrollTop = n.scrollHeight;
        n.dispatchEvent(new Event("scroll"));
      });
      await page.waitForFunction(() =>
        document.querySelector("#full-snippet").hasAttribute("data-fade-top"),
      );
      assert(
        (await field().getAttribute("data-fade-bottom")) === null,
        "스크롤 끝 하단 가림 해제",
      );
      await button("자동 줄바꿈 전환").click();
      assert(
        (await root()
          .locator("pre")
          .evaluate((n) => getComputedStyle(n).whiteSpace)) === "pre-wrap",
        "자동 줄바꿈",
      );
      await button("외부 펼침 전환").click();
      await button("짧은 내용 전환").click();
      await page.waitForFunction(() =>
        document
          .querySelector('[data-testid="snippet-state"]')
          .textContent.includes("펼침 false"),
      );
      assert(
        (await button("펼치기").count()) === 0 &&
          (await button("접기").count()) === 0,
        "짧은 내용 자동 접힘",
      );
      await button("짧은 내용 전환").click();
      await button("더 보기 전환").click();
      assert((await button("펼치기").count()) === 0, "더 보기 숨김");
      await button("더 보기 전환").click();
      await button("복사 숨김 전환").click();
      assert((await button("여러 줄 복사").count()) === 0, "복사 조작 숨김");
      assert(
        (await page
          .getByTestId("inline-snippet")
          .evaluate((n) => n.tagName)) === "SPAN",
        "숨긴 인라인은 텍스트",
      );
      await button("복사 숨김 전환").click();
      await button("인라인 복사").click();
      await page.waitForFunction(
        () =>
          document.querySelector('[data-testid="snippet-copied"]')
            .textContent === "복사 원본",
      );
      assert(
        (await page.locator("#inline-snippet").textContent()).trim() ===
          "표시 내용",
        "code prop 복사와 children 표시 분리",
      );
      await button("스니펫 복사").click();
      await page.waitForFunction(
        () =>
          document.querySelector('[data-testid="snippet-copied"]')
            .textContent === "슬롯 강조 코드",
      );
      await button("비활성 전환").click();
      assert(
        (await field().getAttribute("tabindex")) === null &&
          (await button("여러 줄 복사").isDisabled()),
        "비활성 조작 제거",
      );
      await button("비활성 전환").click();
      await button("스켈레톤 전환").click();
      assert(
        (await root().locator("button").count()) === 0,
        "스켈레톤 상호작용 제거",
      );
      await button("스켈레톤 전환").click();
      assert(
        (await page
          .getByTestId("single-skeleton")
          .evaluate((n) => getComputedStyle(n).height)) === "56px",
        "한 줄 스켈레톤 높이",
      );
      assert(
        (await page
          .getByTestId("multi-skeleton")
          .evaluate((n) => getComputedStyle(n).height)) === "98px",
        "여러 줄 스켈레톤 높이",
      );
      assert(
        (await page.getByTestId("inline-skeleton").locator("span").count()) ===
          0,
        "고정 원본 inline Skeleton 빈 분기",
      );
      await page.getByLabel("펼침 최대").fill("0");
      await button("펼치기").click();
      await page.waitForFunction(
        () =>
          getComputedStyle(document.querySelector("#full-snippet"))
            .maxHeight === "none",
      );
      await button("접기").click();
      await page.waitForFunction(
        () =>
          getComputedStyle(document.querySelector("#full-snippet"))
            .maxHeight === "64px",
      );
      await page.locator("h2").hover();
      await page.getByLabel("테마", { exact: true }).focus();
      await page.waitForFunction(
        () => !document.querySelector("[data-floating-portal]"),
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/code-snippet-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, status: "passed" });
    }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await field().focus();
  await button("펼치기").click();
  assert(
    (await field().evaluate((n) => getComputedStyle(n).transitionProperty)) ===
      "none",
    "동작 줄이기 전환 제거",
  );
  await page.screenshot({
    path: "output/playwright/code-snippet-rtl-forced.png",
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
