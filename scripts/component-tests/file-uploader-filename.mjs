// 실제 넘침 측정과 공용 기본 Tooltip을 상태·구간·방향별로 조작한다.
export default async function checkFilenameTooltip(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const item = () => page.getByTestId("filename-item");
  const trigger = () => item().locator("button.cf-file-filename-button");
  const tooltip = () => item().getByRole("tooltip", { includeHidden: true });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const check = (name) => page.getByRole("checkbox", { name, exact: true });
  const state = async () =>
    JSON.parse(await page.getByTestId("filename-state").textContent());
  const tooltipVisible = async (visible) =>
    page.waitForFunction((visible) => {
      const node = document.querySelector(
        '[data-testid="filename-item"] [role="tooltip"]',
      );
      return node && node.hidden !== visible;
    }, visible);
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=file-uploader-filename",
      );
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      await trigger().waitFor();
      const fullName = (await state()).name;
      assert(
        (await tooltip().textContent()) === fullName &&
          (await trigger().getAttribute("aria-labelledby")) ===
            (await tooltip().getAttribute("id")),
        "파일명과 전체 Tooltip 접근성 이름 연결",
      );
      assert(
        await trigger().evaluate(
          (node) =>
            node.querySelector("p").offsetWidth <
            node.querySelector("p").scrollWidth,
        ),
        "실제 잘린 파일명만 버튼으로 표시",
      );
      await trigger().hover();
      await tooltipVisible(true);
      let geometry = await tooltip().evaluate((node) => {
        const root = node.closest(".cf-tooltip"),
          rect = node.getBoundingClientRect(),
          anchor = root.getBoundingClientRect();
        const style = getComputedStyle(node);
        return {
          gap: rect.top - anchor.bottom,
          padding: style.padding,
          size: style.fontSize,
          line: style.lineHeight,
          max: style.maxInlineSize,
          background: style.backgroundColor,
        };
      });
      assert(
        Math.abs(geometry.gap - 12) < 1 &&
          geometry.padding === "16px" &&
          geometry.size === "14px" &&
          geometry.line === "20px" &&
          geometry.max === "288px",
        `공식 기본 Tooltip 외형 ${JSON.stringify(geometry)}`,
      );
      const anchor = await item().locator(".cf-tooltip").boundingBox();
      await page.mouse.move(
        anchor.x + anchor.width / 2,
        anchor.y + anchor.height + 3,
      );
      await page.waitForTimeout(400);
      assert(
        await tooltip().isVisible(),
        "트리거와 설명 사이의 원본 hover bridge 유지",
      );
      const box = await tooltip().boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height - 3);
      await page.waitForTimeout(400);
      assert(await tooltip().isVisible(), "Tooltip 본문 hover 유지");
      await page.mouse.move(width - 2, 950);
      await tooltipVisible(false);
      await trigger().focus();
      await tooltipVisible(true);
      await trigger().press("Escape");
      await tooltipVisible(false);
      assert(
        await trigger().evaluate((node) => node === document.activeElement),
        "Escape는 파일명에 포커스 유지",
      );
      await page.getByTestId("filename-before").focus();
      await page.keyboard.press("Tab");
      assert(
        await trigger().evaluate((node) => node === document.activeElement),
        "Tab으로 잘린 파일명 진입",
      );
      await tooltipVisible(true);
      await page.keyboard.press("Tab");
      await tooltipVisible(false);
      assert(
        await item()
          .locator(".cf-file-close")
          .evaluate((node) => node === document.activeElement),
        "파일명 다음 Tab은 기존 삭제 조작",
      );
      await page.keyboard.press("Shift+Tab");
      await trigger().press("Enter");
      await trigger().press("Space");
      assert((await state()).deletes === 0, "파일명 활성화는 삭제하지 않음");
      await button("짧은 파일명").click();
      await page.waitForFunction(
        () =>
          !document.querySelector(
            '[data-testid="filename-item"] button.cf-file-filename-button',
          ),
      );
      assert(
        (await item().locator(".cf-tooltip").count()) === 0 &&
          (await item().locator(".cf-file-filename").textContent()) ===
            "짧은.txt",
        "짧은 이름은 기존 p와 탭 순서 유지",
      );
      await page.getByTestId("filename-before").focus();
      await page.keyboard.press("Tab");
      assert(
        await item()
          .locator(".cf-file-close")
          .evaluate((node) => node === document.activeElement),
        "짧은 파일명에는 탭 정지 없음",
      );
      await button("기준 파일명").click();
      assert((await trigger().count()) === 0, "기준 이름은 넓은 영역에 들어옴");
      await check("파일명 영역 축소").check();
      await page.waitForFunction(() => {
        const name = document.querySelector(
          '[data-testid="filename-item"] .cf-file-filename',
        );
        return name && name.offsetWidth < name.scrollWidth;
      });
      assert(
        (await trigger().count()) === 0 &&
          (await item()
            .locator(".cf-file-filename")
            .evaluate((node) => node.offsetWidth < node.scrollWidth)),
        "이름 변경 없는 resize는 원본처럼 재측정하지 않음",
      );
      await button("이름 갱신").click();
      await trigger().waitFor();
      assert(
        (await tooltip().textContent()) === "배송내역-2026.csv",
        "이름 변경에서 다시 측정",
      );
      await check("파일명 영역 축소").uncheck();
      await button("긴 파일명").click();
      await trigger().waitFor();
      for (const size of ["default", "field", "small"]) {
        await page
          .getByLabel("파일 행 크기", { exact: true })
          .selectOption(size);
        for (const status of ["uploading", "complete", "edit"]) {
          await page
            .getByLabel("파일 상태", { exact: true })
            .selectOption(status);
          for (const invalid of [false, true]) {
            await check("파일 오류").setChecked(invalid);
            await trigger().focus();
            await tooltipVisible(true);
            assert(
              (await tooltip().textContent()) === fullName &&
                (await item().getByText("1.2 kB", { exact: true }).count()) ===
                  1,
              "모든 상태·오류·크기의 전체 파일명과 크기 표시 보존",
            );
            const wrap = await item()
              .locator(".cf-file-filename-wrap")
              .evaluate((node) => ({
                max: getComputedStyle(node).maxInlineSize,
                padding: getComputedStyle(node).paddingInlineStart,
              }));
            assert(
              wrap.max ===
                (invalid ? "248px" : width <= 410 ? "216px" : "280px"),
              `원본 파일명 wrap 너비 ${JSON.stringify(wrap)}`,
            );
            await trigger().press("Escape");
          }
        }
      }
      await check("파일 크기 표시").uncheck();
      assert(
        (await item().locator(".cf-file-size").count()) === 0,
        "파일 크기 끄기",
      );
      await check("파일 크기 표시").check();
      await check("파일 오류").uncheck();
      await page.getByLabel("방향", { exact: true }).selectOption("rtl");
      await trigger().focus();
      await tooltipVisible(true);
      const rtl = await item().evaluate((node) => {
        const name = node
            .querySelector(".cf-file-filename-group")
            .getBoundingClientRect(),
          state = node.querySelector(".cf-file-state").getBoundingClientRect(),
          tooltip = node
            .querySelector('[role="tooltip"]')
            .getBoundingClientRect(),
          anchor = node.querySelector(".cf-tooltip").getBoundingClientRect();
        return {
          nameRight: name.x > state.x,
          centers: Math.abs(
            tooltip.left + tooltip.width / 2 - (anchor.left + anchor.width / 2),
          ),
        };
      });
      assert(
        rtl.nameRight && rtl.centers < 1,
        `RTL 행과 Tooltip 중앙 정렬 ${JSON.stringify(rtl)}`,
      );
      await page.screenshot({
        path: `output/playwright/file-uploader-filename-${width}-${theme}.png`,
        fullPage: true,
      });
      await trigger().press("Escape");
      await page.getByLabel("방향", { exact: true }).selectOption("ltr");
      if (theme === "white")
        for (const boundary of [409, 410, 411]) {
          await page.setViewportSize({ width: boundary, height: 1000 });
          const max = await item()
            .locator(".cf-file-filename-wrap")
            .evaluate((node) => getComputedStyle(node).maxInlineSize);
          assert(
            max === (boundary <= 410 ? "216px" : "280px"),
            `원본 410px 이하 전환점 ${boundary}: ${max}`,
          );
        }
      await page.setViewportSize({ width, height: 1000 });
      await button("전체 업로더 설정").click();
      const fullUploader = page.getByTestId("filename-uploader");
      await fullUploader.locator("button.cf-file-filename-button").waitFor();
      assert(
        (await fullUploader.locator('[role="tooltip"]').textContent()) ===
          fullName,
        "전체 FileUploader도 같은 Row의 Tooltip 사용",
      );
      await trigger().focus();
      await tooltipVisible(true);
      await button("파일 행 마운트").click();
      assert((await item().count()) === 0, "열린 설명과 행 제거");
      await button("파일 행 마운트").click();
      await trigger().waitFor();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "검증 화면 가로 넘침 없음",
      );
      results.push({ width, theme });
    }
  assert(errors.length === 0, errors.join("\n"));
  return { results, errors };
}
