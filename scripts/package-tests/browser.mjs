// 저장소 밖의 Svelte 앱에서 배포 CSS, 바인딩, 키보드, 포털과 테마를 함께 확인한다.
export default async function check(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.reload();
  await page.getByRole("heading", { name: "독립 Svelte 앱" }).waitFor();
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ["white", "g100"]) {
      await page.evaluate((theme) => {
        document.documentElement.dataset.theme = theme;
      }, theme);
      const result = await page.evaluate(() => {
        const button = [...document.querySelectorAll("button")].find((node) =>
          node.textContent?.includes("대화상자 열기"),
        );
        const input = document.querySelector("input#name");
        if (!button || !input) throw new Error("검증할 컴포넌트가 없습니다.");
        return {
          background: getComputedStyle(document.body).backgroundColor,
          button: getComputedStyle(button).backgroundColor,
          height: input.getBoundingClientRect().height,
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      if (
        result.overflow ||
        result.height < 30 ||
        result.button !== "rgb(15, 98, 254)"
      )
        throw new Error(
          `독립 CSS 검증 실패: ${width}, ${theme}, ${JSON.stringify(result)}`,
        );
      if (
        result.background !==
        (theme === "white" ? "rgb(255, 255, 255)" : "rgb(22, 22, 22)")
      )
        throw new Error(`테마 전환 실패: ${theme}`);
    }
  }
  await page.getByLabel("이름", { exact: true }).fill("독립 설치");
  await page.getByRole("checkbox", { name: "동의" }).focus();
  await page.keyboard.press("Space");
  const dropdown = page.getByRole("combobox");
  await dropdown.focus();
  await dropdown.press("ArrowDown");
  await page.getByRole("option", { name: "두 번째" }).click();
  await page.getByLabel("날짜", { exact: true }).click();
  await page.locator(".flatpickr-calendar.open").waitFor();
  await page
    .locator(
      ".flatpickr-calendar.open .flatpickr-day:not(.prevMonthDay):not(.nextMonthDay):not(.flatpickr-disabled)",
    )
    .filter({ hasText: /^15$/ })
    .click();
  await page.getByRole("button", { name: "상세" }).click();
  if (
    !(await page
      .getByText("패키지의 접기와 펼치기", { exact: true })
      .isVisible())
  )
    throw new Error("Accordion 펼치기 실패");
  const trigger = page.getByRole("button", { name: "대화상자 열기" });
  await trigger.focus();
  await trigger.press("Enter");
  await page.waitForFunction(() => {
    const root = document.querySelector("[data-modal-root]");
    const surface = root?.querySelector("[data-modal-container]");
    return (
      root?.getAttribute("data-visible") === "true" &&
      surface &&
      getComputedStyle(root).opacity === "1" &&
      !surface
        .getAnimations()
        .some((animation) => animation.playState === "running")
    );
  });
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => {
    const root = document.querySelector("[data-modal-root]");
    const surface = root?.querySelector("[data-modal-container]");
    return (
      root?.hasAttribute("inert") &&
      !root.hasAttribute("data-present") &&
      surface &&
      !surface
        .getAnimations()
        .some((animation) => animation.playState === "running")
    );
  });
  if (!(await trigger.evaluate((node) => node === document.activeElement)))
    throw new Error("Modal 포커스 복원 실패");
  await trigger.focus();
  await trigger.press("Enter");
  await page.waitForFunction(() => {
    const root = document.querySelector("[data-modal-root]");
    const surface = root?.querySelector("[data-modal-container]");
    return (
      root?.getAttribute("data-visible") === "true" &&
      surface &&
      getComputedStyle(root).opacity === "1" &&
      !surface
        .getAnimations()
        .some((animation) => animation.playState === "running")
    );
  });
  await page.getByRole("button", { name: "저장", exact: true }).click();
  await page.waitForFunction(() => {
    const root = document.querySelector("[data-modal-root]");
    const surface = root?.querySelector("[data-modal-container]");
    return (
      root?.hasAttribute("inert") &&
      !root.hasAttribute("data-present") &&
      surface &&
      !surface
        .getAnimations()
        .some((animation) => animation.playState === "running")
    );
  });
  const output = await page.getByLabel("입력 결과").textContent();
  if (!/^독립 설치\|true\|two\|\d{4}-\d{2}-15\|true$/.test(output ?? ""))
    throw new Error(`바인딩 결과 불일치: ${output}`);
  if (errors.length) throw new Error(errors.join("\n"));
  return {
    responsive: [390, 768, 1280],
    themes: ["white", "g100"],
    output,
    errors,
  };
}
