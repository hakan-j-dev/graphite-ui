// 고정 원본의 선택·해제·닫기 계약과 실제 가상 목록을 세 구간에서 조작합니다.
export default async function checkDropdown(page) {
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  const errors = [];
  const results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  const checkMenuPosition = async (field) => {
    await page.waitForFunction(
      (fieldId) => {
        const trigger = document.getElementById(fieldId);
        const menuId = trigger?.getAttribute("aria-controls");
        const menu = menuId && document.getElementById(menuId);
        if (!menu) return false;
        const anchor = trigger.getBoundingClientRect();
        const list = menu.getBoundingClientRect();
        const tolerance = 1;
        return (
          list.height > 0 &&
          Math.abs(list.left - anchor.left) <= tolerance &&
          Math.abs(list.width - anchor.width) <= tolerance &&
          Math.min(
            Math.abs(list.top - anchor.bottom),
            Math.abs(list.bottom - anchor.top),
          ) <= tolerance &&
          list.top >= -tolerance &&
          list.bottom <= window.innerHeight + tolerance
        );
      },
      await field.getAttribute("id"),
      { timeout: 3000 },
    );
  };
  for (const width of [390, 768, 1280]) {
    for (const theme of ["white", "g100"]) {
      await page.goto(
        "http://127.0.0.1:5178/scripts/component-preview.html?component=dropdown",
      );
      await page.setViewportSize({ width, height: 900 });
      await page.getByLabel("테마", { exact: true }).selectOption(theme);
      const field = page.getByRole("combobox", {
        name: "기본 선택",
        exact: true,
      });
      await field.waitFor();
      const events = page.getByTestId("dropdown-events");
      const state = page.getByTestId("dropdown-state");
      await field.focus();
      await field.press("ArrowDown");
      assert(
        (await field.getAttribute("aria-activedescendant")).endsWith("-0"),
        "처음 열 때 선택 항목을 강조",
      );
      await field.press("ArrowDown");
      assert(
        (await field.getAttribute("aria-activedescendant")).endsWith("-1"),
        "비활성 항목도 방향키로 발견",
      );
      await field.press("Enter");
      assert(
        (await field.getAttribute("aria-expanded")) === "true",
        "비활성 항목 선택은 메뉴를 유지",
      );
      assert(
        (await state.textContent()).includes("값: alpha"),
        "비활성 항목 선택 차단",
      );
      await field.press("ArrowDown");
      await field.press("Enter");
      assert(
        (await state.textContent()).includes("값: gamma"),
        "방향키 선택 바인딩",
      );
      assert(
        (await events.textContent())
          .split("\n")
          .filter((line) => line !== "scrollend")
          .join("\n") === "select:gamma\nchange:gamma\nclose:select",
        "선택·호환 변경·닫기를 각각 한 번 알림",
      );
      await field.press("Space");
      await field.press("Space");
      assert(
        (await events.textContent())
          .split("\n")
          .filter((line) => line !== "scrollend")
          .join("\n") === "select:gamma\nchange:gamma\nclose:select",
        "같은 값 재선택은 새 선택·닫기 이벤트 없음",
      );
      await field.press("End");
      assert(
        (await field.getAttribute("aria-activedescendant")).endsWith("-6"),
        "닫힌 목록에서 End는 마지막으로 이동",
      );
      await field.press("Home");
      await field.press("Enter");
      assert((await state.textContent()).includes("값: alpha"), "Home 선택");
      await field.press("d");
      await field.press("Enter");
      assert(
        (await state.textContent()).includes("값: delta"),
        "문자 검색은 표시 문자열을 사용",
      );
      await field.press("Alt+ArrowDown");
      await field.press("Alt+ArrowUp");
      assert(
        (await field.getAttribute("aria-expanded")) === "false",
        "Alt 방향키 닫기",
      );
      await field.press("ArrowDown");
      await field.press("Tab");
      assert(
        (await field.getAttribute("aria-expanded")) === "false",
        "Tab은 선택을 유지하고 닫음",
      );
      await page
        .getByRole("button", { name: "선택 지우기", exact: true })
        .click();
      assert(
        (await state.textContent()).includes("값: undefined"),
        "닫기 버튼 해제",
      );
      assert(
        (await events.textContent()).includes("clear:click"),
        "해제 컨트롤의 원본 이벤트",
      );
      assert(
        await field.evaluate((node) => node === document.activeElement),
        "해제 뒤 필드 포커스 복귀",
      );
      await field.press("Enter");
      await field.press("ArrowUp");
      assert(
        (await field.getAttribute("aria-activedescendant")).endsWith("-6"),
        "선택 없는 열린 메뉴의 ArrowUp은 마지막 항목",
      );
      const clicksBeforeDisabled = await page
        .getByTestId("dropdown-wrapper-clicks")
        .textContent();
      await page
        .getByRole("listbox", { name: "기본 선택", exact: true })
        .getByRole("option", { name: "Beta 선택할 수 없는 항목", exact: true })
        .click({ force: true });
      assert(
        (await page.getByTestId("dropdown-wrapper-clicks").textContent()) ===
          clicksBeforeDisabled,
        "비활성 항목 클릭은 래퍼에 전달하지 않음",
      );
      await field.press("Escape");
      const menuIcon = field.locator("[data-dropdown-menu-icon]");
      assert(
        (await menuIcon.locator("svg").getAttribute("aria-label")) ===
          "메뉴 열기",
        "메뉴 아이콘 번역의 접근성 이름",
      );
      const clicksBeforeIcon = await page
        .getByTestId("dropdown-wrapper-clicks")
        .textContent();
      await menuIcon.click();
      assert(
        (await field.getAttribute("aria-expanded")) === "true",
        "메뉴 아이콘 클릭으로 열기",
      );
      assert(
        (await menuIcon.locator("svg").getAttribute("aria-label")) ===
          "메뉴 닫기",
        "열린 메뉴 아이콘 번역",
      );
      assert(
        (await page.getByTestId("dropdown-wrapper-clicks").textContent()) ===
          clicksBeforeIcon,
        "메뉴 아이콘 클릭 전파 계약",
      );
      await field.press("Escape");
      await field.press("Enter");
      await page
        .getByRole("listbox", { name: "기본 선택", exact: true })
        .getByRole("option", { name: "Gamma 세 번째 항목", exact: true })
        .hover();
      await field.press("q");
      await field.press("Enter");
      assert(
        (await state.textContent()).includes("값: gamma"),
        "검색 결과가 없어도 포인터 강조를 키보드 강조로 전환",
      );
      await page
        .getByRole("button", { name: "외부 Gamma 선택", exact: true })
        .click();
      await field.focus();
      await field.press("Delete");
      assert(
        (await state.textContent()).includes("값: undefined"),
        "키보드 해제",
      );
      await page
        .getByRole("button", { name: "외부 Gamma 선택", exact: true })
        .click();
      await page
        .getByRole("button", { name: "해제 후 열기", exact: true })
        .click();
      assert(
        (await field.getAttribute("aria-expanded")) === "true",
        "clear({open:true})로 다시 열기",
      );
      assert(
        !(await field.evaluate((node) => node === document.activeElement)),
        "clear({focus:false})는 호출 버튼 포커스 보존",
      );
      await page
        .getByRole("heading", { name: "Dropdown 전체 계약", exact: true })
        .click();
      assert(
        (await field.getAttribute("aria-expanded")) === "false",
        "바깥 클릭 닫기",
      );
      await page
        .getByRole("button", { name: "외부 열림 전환", exact: true })
        .click();
      assert(
        (await field.getAttribute("aria-expanded")) === "true",
        "외부 바인딩을 연 클릭으로 즉시 닫지 않음",
      );
      await field.focus();
      await field.press("Escape");
      await page
        .getByRole("button", { name: "외부 비활성 선택", exact: true })
        .click();
      await page
        .getByRole("button", { name: "폼 값 확인", exact: true })
        .click();
      assert(
        (await page.getByTestId("dropdown-form").textContent()) ===
          '[["choice",""]]',
        "비활성 선택의 네이티브 폼 값은 비어 있음",
      );
      await page
        .getByRole("button", { name: "외부 Gamma 선택", exact: true })
        .click();
      await page
        .getByRole("button", { name: "폼 값 확인", exact: true })
        .click();
      assert(
        (await page.getByTestId("dropdown-form").textContent()) ===
          '[["choice","gamma"]]',
        "네이티브 폼 값",
      );
      for (const [size, height] of [
        ["xs", 24],
        ["sm", 32],
        ["md", 40],
        ["lg", 48],
        ["xl", 48],
      ]) {
        const input = page.getByRole("combobox", {
          name: `크기 ${size}`,
          exact: true,
        });
        assert(
          (await input.boundingBox()).height === height,
          `원본 ${size} 높이`,
        );
      }
      const readonly = page.getByRole("combobox", {
        name: "읽기 전용",
        exact: true,
      });
      await readonly.click();
      await readonly.press("Space");
      assert(
        (await readonly.getAttribute("aria-expanded")) === "false",
        "읽기 전용 클릭·키보드 차단",
      );
      assert(
        (await readonly.getAttribute("aria-invalid")) === null,
        "읽기 전용은 오류를 숨김",
      );
      assert(
        await page
          .getByRole("combobox", { name: "비활성", exact: true })
          .isDisabled(),
        "실제 비활성 컨트롤",
      );
      for (const [name, expected] of [
        ["Fluid 기본", 64],
        ["Fluid 좁은 항목", 40],
      ]) {
        const fluid = page.getByRole("combobox", { name, exact: true });
        assert((await fluid.boundingBox()).height === 64, "Fluid 필드 높이");
        await fluid.click();
        assert(
          (
            await page
              .getByRole("listbox", { name, exact: true })
              .getByRole("option")
              .first()
              .boundingBox()
          ).height === expected,
          "Fluid 항목·condensed 높이",
        );
        await fluid.press("ArrowDown");
        await fluid.press("Enter");
      }
      const slotted = page.getByRole("combobox", {
        name: "사용자 레이블",
        exact: true,
      });
      await slotted.click();
      await slotted.press("End");
      assert(
        (
          await page
            .getByRole("listbox", { name: "사용자 렌더링", exact: true })
            .getByRole("option")
            .last()
            .textContent()
        ).includes("탐색 중"),
        "스니펫의 강조 문맥",
      );
      await slotted.press("Enter");
      assert(
        (await slotted.textContent()).includes("ETA 표시값"),
        "itemToString과 본문 스니펫의 책임 분리",
      );
      await page
        .getByRole("button", { name: "모달 열기", exact: true })
        .click();
      const dialog = page.getByRole("dialog", { name: "드롭다운 모달" });
      const modal = dialog.getByRole("combobox", {
        name: "모달 자동 포털",
        exact: true,
      });
      const search = dialog.getByRole("combobox", {
        name: "모달 검색 포털",
        exact: true,
      });
      for (const zoom of ["1", "1.25"]) {
        await dialog.evaluate((node, zoom) => {
          node.style.zoom = zoom;
          node.style.transform = "translateY(12px)";
        }, zoom);
        await modal.click();
        assert(
          await page
            .getByRole("listbox", { name: "모달 자동 포털", exact: true })
            .evaluate((node) => node.matches(":popover-open")),
          "모달 안에서 자동 최상위 레이어",
        );
        await checkMenuPosition(modal);
        await modal.press("End");
        await modal.press("Enter");
        await search.press("ArrowDown");
        await checkMenuPosition(search);
        await search.press("Enter");
      }
      await page
        .getByRole("button", { name: "모달 닫기", exact: true })
        .click();
      const large = page.getByRole("combobox", {
        name: "천 개 항목",
        exact: true,
      });
      await large.click();
      const largeList = page.getByRole("listbox", {
        name: "천 개 항목",
        exact: true,
      });
      assert(
        (await largeList.getByRole("option").count()) < 30,
        "천 개 항목의 실제 DOM 가상화",
      );
      assert(
        await largeList
          .getByRole("option", { name: "항목 0750", exact: true })
          .isVisible(),
        "먼 선택값을 열 때 표시",
      );
      await large.press("End");
      await large.press("Enter");
      assert(
        (await page.getByTestId("virtual-value").textContent()) === "999",
        "가상 목록 마지막 항목 선택",
      );
      await large.click();
      await large.press("Home");
      await largeList.evaluate((node) => {
        node.scrollTop = node.scrollHeight;
        node.dispatchEvent(new Event("scroll"));
      });
      assert(
        (await events.textContent()).includes("virtual:scrollend"),
        "가상 목록 근접 끝 이벤트",
      );
      await large.press("Escape");
      await page
        .getByRole("button", { name: "목록 길이 변경", exact: true })
        .click();
      await large.click();
      assert(
        (await largeList.getByRole("option").count()) === 5,
        "짧아진 목록에 이전 가상 범위를 남기지 않음",
      );
      await large.press("Escape");
      const measured = page.getByRole("combobox", {
        name: "줄바꿈 실측 목록",
        exact: true,
      });
      await measured.click();
      await measured.press("End");
      await measured.press("Enter");
      assert(
        (await page.getByTestId("measured-value").textContent()) === "219",
        "줄바꿈 실측 목록의 마지막 선택",
      );
      const plain = page.getByRole("combobox", {
        name: "가상화 끄기",
        exact: true,
      });
      await plain.click();
      assert(
        (await page
          .getByRole("listbox", { name: "가상화 끄기", exact: true })
          .getByRole("option")
          .count()) === 110,
        "virtualize=false는 전체 DOM 유지",
      );
      await plain.press("Escape");
      const mutable = page.getByRole("combobox", {
        name: "같은 배열 변경",
        exact: true,
      });
      await mutable.click();
      const mutableList = page.getByRole("listbox", {
        name: "같은 배열 변경",
        exact: true,
      });
      await mutable.press("End");
      await mutableList.evaluate((node) => {
        node.scrollTop = node.scrollHeight;
        node.dispatchEvent(new Event("scroll"));
      });
      assert(
        (await page.getByTestId("mutable-scrollend").textContent()) === "1",
        "초기 목록 끝 신호",
      );
      // 예시의 배열 변경 버튼은 바깥 클릭 전파를 멈춰 열린 목록에 데이터를 추가한다.
      await page
        .getByRole("button", { name: "같은 배열 추가", exact: true })
        .click();
      await mutableList.evaluate((node) => {
        node.scrollTop = node.scrollHeight;
        node.dispatchEvent(new Event("scroll"));
      });
      assert(
        (await page.getByTestId("mutable-scrollend").textContent()) === "2",
        "같은 배열 push 이후 끝 신호 재활성",
      );
      await mutable.press("End");
      await page
        .getByRole("button", { name: "같은 배열 축소", exact: true })
        .click();
      assert(
        (await mutableList.getByRole("option").count()) === 3,
        "같은 배열 splice 이후 렌더 범위 갱신",
      );
      assert(
        (await mutable.getAttribute("aria-activedescendant")) === null,
        "축소 후 범위 밖 강조 제거",
      );
      await mutable.press("ArrowUp");
      assert(
        (await mutable.getAttribute("aria-activedescendant")).endsWith("-2"),
        "축소된 메뉴 마지막 항목 이동",
      );
      await mutable.press("Escape");
      const fluidSkeleton = page.getByTestId("fluid-dropdown-skeleton");
      assert(
        (await fluidSkeleton.boundingBox()).height === 64,
        "FluidDropdownSkeleton 전체 높이",
      );
      const bars = fluidSkeleton.locator(":scope > div > span");
      assert((await bars.count()) === 2, "Fluid Skeleton 레이블과 값 두 막대");
      assert(
        (await bars.first().evaluate((node) => getComputedStyle(node).top)) ===
          "16px",
        "Fluid Skeleton 첫 막대 위치",
      );
      assert(
        (await bars.last().evaluate((node) => getComputedStyle(node).top)) ===
          "36px",
        "Fluid Skeleton 두 번째 막대 위치",
      );
      await fluidSkeleton.click();
      assert(
        (await page
          .getByTestId("fluid-dropdown-skeleton-events")
          .textContent()) === "1",
        "Fluid Skeleton 래퍼 이벤트 전달",
      );
      const longLabel = page.locator('label[for="dropdown-fluid-long"]');
      assert(
        (await longLabel.evaluate(
          (node) => getComputedStyle(node).textOverflow,
        )) !== "ellipsis",
        "Fluid 긴 레이블을 잘라 숨기지 않음",
      );
      if (width === 390) {
        assert(
          await longLabel.evaluate(
            (node) => node.scrollWidth > node.clientWidth,
          ),
          "좁은 Fluid 레이블의 실제 넘침",
        );
        await longLabel.evaluate(
          (node) => (node.scrollLeft = node.scrollWidth),
        );
        assert(
          await longLabel.evaluate((node) => node.scrollLeft > 0),
          "긴 Fluid 레이블 가로 스크롤",
        );
      }
      const overflow = page.getByRole("combobox", {
        name: "잘린 항목 전체 문구",
        exact: true,
      });
      await overflow.click();
      const overflowLabel = page
        .getByRole("listbox", { name: "잘린 항목 전체 문구", exact: true })
        .locator("[data-option-label]");
      if (width === 390)
        assert(
          (await overflowLabel.getAttribute("title")).includes(
            "매우 긴 선택 항목",
          ),
          "줄임 표시 항목의 전체 title",
        );
      await overflow.press("Escape");
      const semanticIcon = page.getByRole("combobox", {
        name: "의미 있는 아이콘 슬롯",
        exact: true,
      });
      await semanticIcon.click();
      assert(
        (await page
          .getByRole("listbox", { name: "의미 있는 아이콘 슬롯", exact: true })
          .getByRole("option", { name: "상품 품절", exact: true })
          .count()) === 1,
        "아이콘 snippet의 의미를 보조 기술에 보존",
      );
      await semanticIcon.press("Escape");
      assert(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
        "긴 문구와 인라인에서 문서 가로 넘침 없음",
      );
      results.push({
        width,
        theme,
        contract: "passed",
        virtualization: "passed",
      });
    }
  }
  await page.getByLabel("방향", { exact: true }).selectOption("rtl");
  const inline = page.getByRole("combobox", { name: "정렬", exact: true });
  await inline.click();
  await inline.press("Home");
  await inline.press("Enter");
  assert((await inline.textContent()).includes("Alpha"), "RTL 선택");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  // matchMedia의 change 전달 뒤 실제 애니메이션이 취소됐는지 기다립니다.
  await page.waitForFunction(
    () =>
      matchMedia("(prefers-reduced-motion: reduce)").matches &&
      Array.from(
        document.querySelectorAll(
          ".cf-dropdown-skeleton span, .cf-fluid-dropdown-skeleton span",
        ),
      ).every((node) => node.getAnimations().length === 0),
    undefined,
    { timeout: 2000 },
  );
  const animations = await page
    .locator(".cf-dropdown-skeleton span, .cf-fluid-dropdown-skeleton span")
    .evaluateAll(
      (nodes) => nodes.flatMap((node) => node.getAnimations()).length,
    );
  assert(animations === 0, "동작 줄이기에서 skeleton 정지");
  const field = page.getByRole("combobox", { name: "기본 선택", exact: true });
  await page.mouse.move(0, 0);
  await field.focus();
  await field.press("Home");
  await field.press("Enter");
  assert((await field.textContent()).includes("Alpha"), "고대비 키보드 선택");
  await page.emulateMedia({
    reducedMotion: "no-preference",
    forcedColors: "none",
  });
  assert(errors.length === 0, errors.join("\n"));
  return {
    results,
    rtl: "passed",
    reducedMotion: "passed",
    forcedColors: "passed",
    errors,
  };
}
