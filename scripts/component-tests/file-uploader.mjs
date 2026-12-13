export default async function check(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const state = async () =>
    JSON.parse(await page.getByTestId("uploader-state").textContent());
  const events = async () =>
    JSON.parse(await page.getByTestId("uploader-events").textContent());
  const button = (name) => page.getByRole("button", { name, exact: true });
  const input = () => page.getByTestId("uploader-main").locator("input");
  const choose = async (target, definitions) =>
    target.evaluate((node, definitions) => {
      const transfer = new DataTransfer();
      for (const [
        name,
        content = "abc",
        type = "text/plain",
        lastModified = 1,
      ] of definitions)
        transfer.items.add(new File([content], name, { type, lastModified }));
      node.files = transfer.files;
      node.dispatchEvent(new Event("change", { bubbles: true }));
    }, definitions);
  const drop = async (target, definitions) =>
    target.evaluate((node, definitions) => {
      const transfer = new DataTransfer();
      for (const [
        name,
        content = "abc",
        type = "text/plain",
        lastModified = 1,
      ] of definitions)
        transfer.items.add(new File([content], name, { type, lastModified }));
      node.dispatchEvent(
        new DragEvent("drop", {
          bubbles: true,
          cancelable: true,
          dataTransfer: transfer,
        }),
      );
    }, definitions);
  const formFiles = async (name, field) =>
    page
      .getByTestId(name)
      .evaluate(
        (form, field) =>
          new FormData(form).getAll(field).map((file) => file.name),
        field,
      );
  const results = [];
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await page.setViewportSize({ width, height: 900 });
      await page.reload();
      await page
        .getByRole("combobox", { name: "테마", exact: true })
        .selectOption(theme);
      await page.getByTestId("uploader-main").waitFor();
      assert(
        (await state()).ref &&
          (await state()).dropRef &&
          (await state()).buttonRef,
        "네이티브 입력 ref 바인딩",
      );
      assert(
        (await input().getAttribute("accept")) === ".txt,text/plain",
        "accept 배열의 네이티브 전달",
      );
      assert(
        (await page.getByTestId("button-input").getAttribute("accept")) ===
          ".txt",
        "accept 문자열의 네이티브 전달",
      );
      await input().evaluate((node) =>
        node.addEventListener(
          "click",
          (event) => {
            event.preventDefault();
            node.dataset.keyboardPicker = "opened";
          },
          { once: true },
        ),
      );
      await page
        .getByTestId("uploader-main")
        .locator("button")
        .first()
        .press("Enter");
      assert(
        (await input().getAttribute("data-keyboard-picker")) === "opened",
        "키보드 활성화가 네이티브 입력을 연다",
      );
      await input().setInputFiles({
        name: "picker.txt",
        mimeType: "text/plain",
        buffer: Buffer.from("picker"),
      });
      assert(
        (await state()).files.join() === "picker.txt",
        "키보드 파일 선택기 입력",
      );
      for (const selector of [
        ".cf-file-uploader-button",
        ".cf-file-selected",
      ]) {
        const height = await page
          .getByTestId("uploader-main")
          .locator(selector)
          .first()
          .evaluate((node) => node.getBoundingClientRect().height);
        assert(
          height === 40,
          `기본 업로드 버튼과 파일 행의 높이 일치 ${selector} ${height}`,
        );
      }
      await button("메서드 비우기").click();
      assert((await events()).includes("clear"), "clearFiles의 clear 이벤트");
      await button("이벤트 비우기").click();
      await choose(input(), [
        ["a.txt"],
        ["large.txt", "x".repeat(33)],
        ["b.txt", "b"],
      ]);
      assert(
        (await state()).files.join() === "a.txt,b.txt",
        "최대 크기 필터와 원래 순서",
      );
      assert(
        (await events()).includes("rejected:large.txt=size"),
        "크기 거절 사유",
      );
      assert((await events()).includes("add:a.txt,b.txt"), "새 파일 add 알림");
      assert(
        (await formFiles("uploader-form", "attachments")).join() ===
          "a.txt,b.txt",
        "허용 파일만 네이티브 폼에 동기화",
      );
      await choose(input(), [["a.txt"], ["c.txt"]]);
      assert(
        (await state()).files.join() === "a.txt,b.txt,c.txt",
        "기존 파일을 유지하면서 중복 거절",
      );
      assert(
        (await events()).includes("rejected:a.txt=duplicate"),
        "중복 거절 사유",
      );
      await button("순서 전환").click();
      await choose(input(), [["d.txt"]]);
      assert(
        (await state()).files.join() === "d.txt,a.txt,b.txt,c.txt",
        "prepend 순서",
      );
      await button("순서 전환").click();
      await choose(input(), [["aa.txt"]]);
      assert(
        (await state()).files.join() === "a.txt,aa.txt,b.txt,c.txt,d.txt",
        "사용자 정렬 함수",
      );
      await button("외부 파일 설정").click();
      const row = page
        .getByTestId("uploader-main")
        .locator(".cf-file-selected")
        .filter({ hasText: "external.txt" });
      await row.evaluate((node) => node.setAttribute("data-stable-row", "yes"));
      await page.getByTestId("uploader-form").evaluate((form) => form.reset());
      assert(
        (await state()).files.length === 2 &&
          (await input().evaluate((node) => node.files.length)) === 0,
        "네이티브 form.reset은 바인딩 목록과 별도 동작",
      );
      await button("외부 순서 반전").click();
      assert(
        (await row.getAttribute("data-stable-row")) === "yes",
        "재정렬 중 파일 행의 안정적인 키",
      );
      assert(
        (await formFiles("uploader-form", "attachments")).join() ===
          "error.txt,external.txt",
        "외부 바인딩과 네이티브 폼 순서",
      );
      await input().evaluate((node) =>
        node.addEventListener("click", (event) => event.preventDefault(), {
          once: true,
        }),
      );
      await page.getByTestId("uploader-main").locator("button").first().click();
      assert(
        (await input().evaluate((node) => node.files.length)) === 0,
        "선택기 재열기에서 같은 파일 선택을 위한 초기화",
      );
      await input().dispatchEvent("cancel");
      assert(
        (await formFiles("uploader-form", "attachments")).join() ===
          "error.txt,external.txt",
        "cancel 이벤트에서 원래 파일 목록 복원",
      );
      await button("개별 상태 전환").click();
      assert(
        (await page
          .getByTestId("uploader-main")
          .getByRole("img", { name: "external.txt complete", exact: true })
          .count()) === 1,
        "개별 완료 상태",
      );
      assert(
        (await page
          .getByTestId("uploader-main")
          .getByText("파일을 확인해 주세요", { exact: true })
          .count()) === 1,
        "개별 오류 문구",
      );
      await page
        .getByTestId("uploader-main")
        .getByRole("button", { name: "오류 error.txt 삭제", exact: true })
        .press("Enter");
      assert(
        (await state()).files.join() === "external.txt",
        "오류 파일 키보드 삭제",
      );
      await button("개별 상태 전환").click();
      await button("상태 전환").click();
      assert(
        (await page
          .getByTestId("uploader-main")
          .locator(".cf-loading")
          .count()) === 1,
        "업로드 중 Loading 연결",
      );
      await button("상태 전환").click();
      assert(
        (await page
          .getByTestId("uploader-main")
          .locator(".cf-file-complete")
          .count()) === 1,
        "전체 완료 상태",
      );
      await button("상태 전환").click();
      await button("크기 표시 전환").click();
      await button("크기 표시 전환").click();
      assert(
        (await page
          .getByTestId("uploader-main")
          .locator(".cf-file-size")
          .textContent()) === "1: 5 B",
        "사용자 파일 크기 표시 함수",
      );
      await button("레이블 스니펫 전환").click();
      assert(
        (await page.getByTestId("title-snippet").count()) === 1 &&
          (await page.getByTestId("description-snippet").count()) === 1,
        "제목과 설명 snippet",
      );
      await button("이벤트 비우기").click();
      await page
        .getByTestId("uploader-main")
        .getByRole("button", { name: "external.txt 삭제", exact: true })
        .press(" ");
      assert((await state()).files.length === 0, "Space로 마지막 파일 삭제");
      const clearEvents = await events();
      assert(
        clearEvents.includes("remove:external.txt") &&
          clearEvents.includes("change:") &&
          clearEvents.includes("clear"),
        "마지막 삭제의 remove/change/clear 알림",
      );
      await button("외부 파일 설정").click();
      await button("바인딩 비우기").click();
      assert(
        (await state()).files.length === 0 &&
          (await events()).includes("clear"),
        "바인딩 비우기의 알림",
      );
      await button("다중 전환").click();
      await choose(input(), [["one.txt"]]);
      await choose(input(), [["two.txt"]]);
      assert(
        (await state()).files.join() === "two.txt",
        "단일 선택은 앞선 파일 대체",
      );
      await button("비활성 전환").click();
      assert(await input().isDisabled(), "비활성 입력");
      assert(
        (await formFiles("uploader-form", "attachments")).length === 0,
        "비활성 입력은 폼에서 제외",
      );
      const zone = page.getByTestId("drop-zone");
      assert(
        (await zone.locator("input").getAttribute("aria-labelledby")) ===
          (await zone.locator("button").getAttribute("id")),
        "드롭의 숨긴 입력도 트리거 이름에 연결",
      );
      await drop(zone, [["disabled.txt"]]);
      assert((await state()).dropFiles.length === 0, "비활성 드롭 차단");
      assert(
        (await zone.locator("button").getAttribute("tabindex")) === "-1",
        "비활성 드롭의 탭 제외",
      );
      await button("비활성 전환").click();
      await choose(page.getByTestId("button-input"), [["standalone.txt"]]);
      assert(
        (
          await page.getByTestId("button-form").locator("button").textContent()
        ).trim() === "standalone.txt",
        "독립 버튼의 파일명 레이블",
      );
      await choose(page.getByTestId("button-input"), [["second.txt"]]);
      assert(
        (
          await page.getByTestId("button-form").locator("button").textContent()
        ).trim() === "2 files",
        "독립 버튼의 다중 레이블",
      );
      await choose(page.getByTestId("button-input"), [["second.txt"]]);
      assert((await state()).buttonFiles.length === 2, "독립 버튼의 중복 거절");
      await button("독립 버튼 비우기").click();
      assert(
        (
          await page.getByTestId("button-form").locator("button").textContent()
        ).trim() === "독립 파일 선택",
        "비운 버튼의 최초 레이블 복원",
      );
      await zone.evaluate((node) =>
        node.dispatchEvent(
          new DragEvent("dragover", {
            bubbles: true,
            cancelable: true,
            dataTransfer: new DataTransfer(),
          }),
        ),
      );
      assert(
        (await zone
          .locator(".cf-file-drop-container")
          .evaluate((node) => getComputedStyle(node).outlineColor)) !==
          "rgba(0, 0, 0, 0)",
        "드래그 진입 외곽선",
      );
      await zone.evaluate((node) =>
        node.dispatchEvent(
          new DragEvent("dragleave", {
            bubbles: true,
            cancelable: true,
            relatedTarget: node.querySelector("span"),
            dataTransfer: new DataTransfer(),
          }),
        ),
      );
      assert(
        (await zone
          .locator(".cf-file-drop-container")
          .evaluate((node) => getComputedStyle(node).outlineStyle)) === "solid",
        "자식으로 이동한 dragleave는 활성 상태 유지",
      );
      await drop(zone, [
        ["drop.txt"],
        ["too-large.txt", "x".repeat(33)],
        ["invalid.txt"],
        ["image.png", "png", "image/png"],
      ]);
      assert(
        (await state()).dropFiles.join() === "drop.txt,image.png",
        "크기·검증 함수와 고정판 accept의 native-only 계약",
      );
      assert(
        (await events()).some(
          (line) => line === "rejected:too-large.txt=size,invalid.txt=invalid",
        ),
        "드롭의 두 거절 원인",
      );
      assert(
        (await formFiles("drop-form", "dropped")).join() ===
          "drop.txt,image.png",
        "드롭 파일 폼 동기화",
      );
      await drop(zone, [["drop.txt"]]);
      assert((await state()).dropFiles.length === 2, "드롭 중복 거절");
      await drop(page.getByTestId("single-drop"), [["first.txt"]]);
      await drop(page.getByTestId("single-drop"), [
        ["last.txt"],
        ["extra.txt"],
      ]);
      assert(
        (await state()).singleFiles.join() === "last.txt",
        "단일 드롭의 대체",
      );
      await page
        .getByTestId("static-items")
        .getByRole("button", { name: "Remove file 삭제.txt", exact: true })
        .click();
      assert(
        (await events()).includes("delete:deletable"),
        "FileUploaderItem의 id 삭제 이벤트",
      );
      assert(
        (await page
          .getByTestId("filename-raw")
          .getByRole("img", { name: "Upload complete", exact: true })
          .count()) === 1,
        "빈 상태 설명의 기본값",
      );
      const heights = await page
        .getByTestId("button-variants")
        .locator("button:not(:disabled)")
        .evaluateAll((nodes) =>
          nodes.map((node) => ({
            label: node.textContent.trim(),
            height: node.getBoundingClientRect().height,
          })),
        );
      for (const { label, height } of heights) {
        const suffix = label.split("-").at(-1);
        assert(
          Math.abs(
            height -
              { small: 32, field: 40, default: 48, lg: 48, xl: 48 }[suffix],
          ) < 1,
          `${label} 버튼 높이`,
        );
      }
      assert(
        (await page
          .getByTestId("button-variants")
          .locator("button:disabled")
          .count()) === 7,
        "7가지 버튼 종류의 비활성",
      );
      const activeTokens = {
        primary: "button-primary-active",
        secondary: "button-secondary-active",
        tertiary: "button-tertiary-active",
        ghost: "background-active",
        danger: "button-danger-active",
        "danger-tertiary": "button-danger-active",
        "danger-ghost": "button-danger-active",
      };
      for (const [kind, token] of Object.entries(activeTokens)) {
        const target = page
          .getByTestId("button-variants")
          .locator("button")
          .filter({ hasText: new RegExp(`^${kind}-small\\s*$`) });
        await target.evaluate((node) =>
          node.nextElementSibling.addEventListener(
            "click",
            (event) => event.preventDefault(),
            { once: true },
          ),
        );
        await target.hover();
        await page.mouse.down();
        await target.evaluate(async (node) => {
          await Promise.all(
            node
              .getAnimations()
              .map((animation) => animation.finished.catch(() => {})),
          );
        });
        const values = await target.evaluate((node, token) => {
          const probe = document.createElement("span");
          probe.style.backgroundColor = `var(--cds-${token})`;
          document.body.append(probe);
          const expected = getComputedStyle(probe).backgroundColor;
          probe.remove();
          return {
            actual: getComputedStyle(node).backgroundColor,
            expected,
            iconMargin: getComputedStyle(node.querySelector("svg")).marginTop,
          };
        }, token);
        assert(
          values.actual === values.expected,
          `${kind}의 hover·focus·active 동시 상태 색상`,
        );
        assert(
          values.iconMargin === "0px",
          `${kind} 작은 버튼 아이콘의 원본 위치`,
        );
        await page.mouse.up();
      }
      const iconButton = page
        .getByTestId("icon-variants")
        .locator("button")
        .filter({ has: page.locator("svg") })
        .first();
      await iconButton.focus();
      assert(
        await iconButton.locator(".cf-file-button-tooltip").isVisible(),
        "아이콘 버튼의 키보드 설명",
      );
      const square = await iconButton.boundingBox();
      assert(square.width === square.height, "아이콘 전용 정사각 버튼");
      const hidden = page
        .getByTestId("icon-variants")
        .locator('button[aria-label="숨긴 설명 파일 선택"]');
      await hidden.focus();
      assert(
        (await hidden.locator(".cf-file-button-tooltip").count()) === 0 &&
          (await hidden.getAttribute("aria-label")) === "숨긴 설명 파일 선택",
        "툴팁 숨김과 접근성 이름 유지",
      );
      await button("Skeleton 레이블 전환").click();
      assert(
        (await page.getByTestId("uploader-skeleton").locator("p").count()) ===
          0,
        "Skeleton 레이블 숨김",
      );
      await button("Skeleton 레이블 전환").click();
      assert(
        (await page.getByTestId("uploader-skeleton").locator("p").count()) ===
          2,
        "Skeleton 두 레이블",
      );
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth + 1,
        ),
        "검증 화면의 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/file-uploader-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme, passed: true });
    }
  await page
    .getByRole("combobox", { name: "방향", exact: true })
    .selectOption("rtl");
  await button("외부 파일 설정").click();
  const rtlRow = page
    .getByTestId("uploader-main")
    .locator(".cf-file-selected")
    .first();
  const rtlName = await rtlRow.locator(".cf-file-filename-group").boundingBox();
  const rtlControl = await rtlRow.locator(".cf-file-state").boundingBox();
  assert(rtlName.x > rtlControl.x, "RTL 파일명과 상태 제어의 논리 배치");
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".cf-file-uploader-skeleton span")].every(
      (node) => node.getAnimations().length === 0,
    ),
  );
  await rtlRow.locator("button").focus();
  assert(
    (await rtlRow.evaluate((node) => getComputedStyle(node).outlineStyle)) ===
      "solid",
    "강제 색상 파일 행 외곽선",
  );
  assert(
    (await page
      .getByTestId("uploader-main")
      .locator("button")
      .first()
      .evaluate((node) => getComputedStyle(node).transitionProperty)) ===
      "none",
    "동작 줄이기 버튼 전환 정지",
  );
  await page.emulateMedia({
    forcedColors: "none",
    reducedMotion: "no-preference",
  });
  const cdp = await page.context().newCDPSession(page);
  for (const contrast of ["more", "less", "custom"]) {
    await cdp.send("Emulation.setEmulatedMedia", {
      media: "screen",
      features: [{ name: "prefers-contrast", value: contrast }],
    });
    await rtlRow.locator("button").focus();
    assert(
      (await rtlRow
        .locator("button")
        .evaluate((node) => getComputedStyle(node).outlineStyle)) === "dotted",
      `${contrast} 파일 삭제 포커스 점선`,
    );
    const invalid = page
      .getByTestId("static-items")
      .locator(".cf-file-selected")
      .filter({ hasText: "default.txt" });
    assert(
      (await invalid.evaluate(
        (node) => getComputedStyle(node).outlineStyle,
      )) === "dotted",
      `${contrast} 오류 행 점선`,
    );
  }
  await cdp.send("Emulation.setEmulatedMedia", { features: [] });
  await cdp.detach();
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    reducedMotion: "passed",
    forcedColors: "passed",
    contrast: "more, less, custom passed",
    errors,
  };
}
