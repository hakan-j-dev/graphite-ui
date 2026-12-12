// 공용 헤더·본문을 고정 Svelte 원본과 같은 상태 전이로 실제 Chromium에서 대조한다.
export default async function checkHeaderContent(page) {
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
  const state = async () =>
    JSON.parse(await page.getByTestId("header-content-state").textContent());
  const check = (name) => page.getByRole("checkbox", { name, exact: true });
  const header = () => page.locator('header[aria-label="헤더 회사"]');
  const trigger = () => header().getByRole("button");
  const content = () => page.locator("#header-content-main");
  const waitOpen = async (open) =>
    page.waitForFunction(
      (open) =>
        JSON.parse(
          document.querySelector('[data-testid="header-content-state"]')
            .textContent,
        ).open === open,
      open,
    );
  const waitWidth = async (expected) =>
    page.waitForFunction((expected) => {
      const node = document.querySelector("#header-content-main");
      return (
        node &&
        Math.abs(
          Number.parseFloat(getComputedStyle(node).marginLeft) - expected,
        ) < 1
      );
    }, expected);
  const snapshots = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      const variants = [];
      for (const original of [true, false]) {
        await page.setViewportSize({ width, height: 1000 });
        await page.goto(
          `http://127.0.0.1:5178/scripts/component-preview.html?component=${original ? "original-" : ""}header-content`,
        );
        await page.getByLabel("테마", { exact: true }).selectOption(theme);
        await page.getByTestId("header-content-state").waitFor();
        await waitOpen(width >= 1056);
        const initial = await state();
        assert(
          initial.header &&
            initial.hamburger &&
            initial.ref === "header-brand" &&
            initial.mobile === width < 1056,
          "헤더·탐색 전역 문맥의 최초 연결",
        );
        assert(
          (await trigger().count()) === Number(width < 1056),
          "모바일에만 자동 메뉴 표시",
        );
        assert(
          initial.menuRef === (width < 1056 ? "BUTTON" : null),
          "햄버거 ref store의 표시 수명",
        );
        await waitWidth(width < 1056 ? 0 : 256);
        const rtlNoMargin = async () => {
          await page.getByLabel("방향", { exact: true }).selectOption("rtl");
          const margins = await content().evaluate((node) => ({
            left: getComputedStyle(node).marginLeft,
            right: getComputedStyle(node).marginRight,
          }));
          assert(
            margins.left === "0px" && margins.right === "0px",
            `RTL의 본문 여백 해제 ${JSON.stringify(margins)}`,
          );
          await check("호출자 시작 여백").check();
          const caller = await content().evaluate((node) => ({
            left: getComputedStyle(node).marginLeft,
            right: getComputedStyle(node).marginRight,
          }));
          assert(
            caller.left === "0px" && caller.right === "16px",
            "RTL 호출자의 margin-inline-start 우선권 보존",
          );
          await check("호출자 시작 여백").uncheck();
        };
        if (width < 1056) {
          await rtlNoMargin();
          await trigger().click();
          await waitOpen(true);
          await rtlNoMargin();
          await trigger().click();
          await waitOpen(false);
          await rtlNoMargin();
          await page.getByLabel("방향", { exact: true }).selectOption("ltr");
        }
        const brand = page.locator("#header-brand");
        const skip = page.getByTestId("header-skip");
        assert(
          (await skip.textContent()) === "Skip to main content" &&
            (await skip.getAttribute("data-native")) === "skip" &&
            (await skip.getAttribute("title")) === "본문 건너뛰기",
          "공개 건너뛰기 기본 문구와 네이티브 속성",
        );
        await skip.focus();
        assert(await skip.isVisible(), "포커스한 건너뛰기 링크 표시");
        await page.keyboard.press("Enter");
        assert(
          page.url().endsWith("#header-content-main") &&
            (await content().evaluate(
              (node) => node === document.activeElement,
            )),
          "건너뛰기 링크의 네이티브 Enter와 본문 포커스",
        );
        const utilities = await page
          .getByTestId("header-child")
          .evaluate((node) => ({
            display: getComputedStyle(node.parentElement).display,
            justify: getComputedStyle(node.parentElement).justifyContent,
            grow: getComputedStyle(node.parentElement).flexGrow,
          }));
        assert(
          utilities.display === "flex" &&
            ["flex-end", "flow-end"].includes(utilities.justify) &&
            utilities.grow === "1",
          "공개 전역 도구의 flex 배치",
        );
        assert(
          (await brand.getAttribute("data-native")) === "anchor" &&
            (await brand.getAttribute("title")) === "이름 링크" &&
            (await brand.getAttribute("class")).includes("preview-header-name"),
          "네이티브 속성은 이름 링크에 전달",
        );
        assert(
          (await header().getAttribute("data-native")) === null &&
            (await brand.getAttribute("aria-label")) === "이름 링크",
          "헤더 이름과 링크 이름 분리",
        );
        assert(
          (await brand.locator("[data-company]").textContent()).trim() ===
            "회사" &&
            (await brand.locator("[data-platform]").textContent()) === "제품",
          "회사·제품 snippet",
        );
        await brand.click();
        await brand.focus();
        await page.keyboard.press("Enter");
        assert(
          (await state()).clicks === 2,
          "이름 링크의 포인터·Enter 이벤트 전달",
        );
        assert(
          (await brand.evaluate(
            (node) => getComputedStyle(node).borderTopWidth,
          )) === "2px",
          "이름 링크 키보드 포커스",
        );
        const textStyle = await brand.evaluate((node) => ({
          size: getComputedStyle(node).fontSize,
          weight: getComputedStyle(node).fontWeight,
          line: getComputedStyle(node).lineHeight,
          spacing: getComputedStyle(node).letterSpacing,
        }));
        assert(
          textStyle.size === "14px" &&
            textStyle.weight === "600" &&
            textStyle.line === "20px" &&
            textStyle.spacing === "0.1px",
          "이름 링크의 원본 글자 역할",
        );
        assert(
          (await content().getAttribute("tabindex")) === "-1" &&
            (await content().getAttribute("data-native")) === "main" &&
            (await content().evaluate((node) =>
              getComputedStyle(node).getPropertyValue("--caller-value").trim(),
            )) === "kept",
          "본문 네이티브 속성·스타일 전달",
        );
        assert(
          (await content().evaluate(
            (node) => getComputedStyle(node).marginTop,
          )) === "48px",
          "헤더 아래 본문 위치",
        );
        // 같은 구간의 작은 창 너비 변화는 사용자 선택을 바꾸지 않는다.
        if (width >= 1056) await check("상시 메뉴").check();
        await trigger().focus();
        await page.keyboard.press("Space");
        const manual = !(width >= 1056);
        await waitOpen(manual);
        if (!manual) {
          await rtlNoMargin();
          await page.getByLabel("방향", { exact: true }).selectOption("ltr");
        }
        await page.setViewportSize({ width: width + 1, height: 1000 });
        assert(
          (await state()).open === manual,
          "같은 구간의 resize는 수동 상태 보존",
        );
        await page.setViewportSize({ width, height: 1000 });
        await trigger().focus();
        await page.keyboard.press("Enter");
        await waitOpen(!manual);
        // 상시 모드의 명시적 클릭은 다음 전환점 교차에서 한 번 유지된다.
        await check("상시 메뉴").check();
        await trigger().click();
        const beforeCross = (await state()).open;
        const other = width >= 1056 ? 768 : 1280;
        await page.setViewportSize({ width: other, height: 1000 });
        await page.waitForFunction(
          (mobile) =>
            JSON.parse(
              document.querySelector('[data-testid="header-content-state"]')
                .textContent,
            ).mobile === mobile,
          other < 1056,
        );
        assert(
          (await state()).open === beforeCross,
          "상시 메뉴의 첫 교차는 명시적 선택 유지",
        );
        await page.setViewportSize({ width, height: 1000 });
        await waitOpen(false);
        assert(
          (await trigger().getAttribute("aria-expanded")) === "false",
          "두 번째 교차에서 상시 기본 접힘",
        );
        await check("상시 메뉴").uncheck();
        // 고정 lg보다 큰 전환점에서도 렌더한 햄버거를 CSS로 숨기지 않는다.
        await page
          .getByLabel("확장 기준", { exact: true })
          .selectOption("1312");
        await page.setViewportSize({ width: 1280, height: 1000 });
        await waitOpen(false);
        assert(
          await trigger().isVisible(),
          "사용자 전환점 1312에서 1280 메뉴 표시",
        );
        await trigger().click();
        await waitOpen(true);
        await page.setViewportSize({ width: 1281, height: 1000 });
        assert(
          (await state()).open,
          "모바일 구간의 미세 resize는 열린 메뉴 유지",
        );
        await page
          .getByRole("button", { name: "외부 열림 전환", exact: true })
          .click();
        await waitOpen(false);
        await page.setViewportSize({ width: 1311, height: 1000 });
        assert(
          (await trigger().count()) === 1 && !(await state()).open,
          "사용자 전환점 직전의 닫힘 유지",
        );
        await page.setViewportSize({ width: 1312, height: 1000 });
        await waitOpen(true);
        assert(
          (await trigger().count()) === 0,
          "사용자 전환점 경계의 펼침과 햄버거 제거",
        );
        await page
          .getByLabel("확장 기준", { exact: true })
          .selectOption("1056");
        await page.setViewportSize({ width: 1055, height: 1000 });
        await waitOpen(false);
        await page.setViewportSize({ width: 1056, height: 1000 });
        await waitOpen(true);
        assert(
          (await trigger().count()) === 0,
          "lg 경계에서 기본 펼침·햄버거 제거",
        );
        await check("기본 펼침").uncheck();
        await page.setViewportSize({ width: 1055, height: 1000 });
        await waitOpen(false);
        await page.setViewportSize({ width: 1056, height: 1000 });
        await waitOpen(false);
        await check("상시 메뉴").check();
        await trigger().click();
        await waitOpen(true);
        await check("조절 너비").check();
        await waitWidth(312);
        assert(
          (await state()).storeWidth === 312 &&
            (await content().evaluate((node) =>
              getComputedStyle(node)
                .getPropertyValue("--ccs-side-nav-width")
                .trim(),
            )) === "312px",
          "조절 너비 store가 본문에 전달",
        );
        await check("조절 너비").uncheck();
        await check("레일").check();
        await trigger().click();
        await waitOpen(false);
        await waitWidth(48);
        assert((await state()).rail, "접힌 레일의 본문 여백 유지");
        await check("레일").uncheck();
        await waitWidth(0);
        await check("사용 아이콘").check();
        const closedIcon = await trigger().locator("svg").innerHTML();
        await trigger().click();
        await waitOpen(true);
        assert(
          (await trigger().locator("svg").innerHTML()) !== closedIcon,
          "사용자 메뉴·닫기 아이콘 전환",
        );
        await check("고전 헤더").check();
        assert(
          (await header().evaluate(
            (node) => getComputedStyle(node).backgroundColor,
          )) === "rgb(22, 22, 22)",
          "classic 헤더의 g100 배경",
        );
        await page.setViewportSize({ width, height: 1000 });
        await header().screenshot({
          path: `output/playwright/header-content-${original ? "original-" : ""}${width}-${theme}.png`,
        });
        await check("헤더 마운트").uncheck();
        await page.waitForFunction(
          () =>
            !JSON.parse(
              document.querySelector('[data-testid="header-content-state"]')
                .textContent,
            ).header,
        );
        assert(
          (await state()).ref === null && (await state()).menuRef === null,
          "헤더 제거 시 이름·햄버거 ref와 전역 header 정리",
        );
        const final = await state();
        variants.push({
          initial,
          final: {
            header: final.header,
            ref: final.ref,
            menuRef: final.menuRef,
          },
          textStyle,
        });
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          "문서 가로 넘침 없음",
        );
        results.push({ width, theme, original });
      }
      assert(
        JSON.stringify(variants[0]) === JSON.stringify(variants[1]),
        `고정 원본 상태·본문 대조 ${width}/${theme}: ${JSON.stringify(variants)}`,
      );
      snapshots.push({ width, theme, ...variants[1] });
    }
  assert(errors.length === 0, `브라우저 오류·경고: ${errors.join(" | ")}`);
  return { results, snapshots, errors };
}
