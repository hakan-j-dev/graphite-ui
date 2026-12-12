// 실제 고정 Svelte와 같은 호출 문맥에서 레이아웃·글자·네이티브 전달을 비교한다.
export default async function checkLayoutPrimitives(page) {
  const errors = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  const assert = (value, label) => {
    if (!value) throw new Error(label);
  };
  const base =
    "http://127.0.0.1:5178/scripts/component-preview.html?component=";
  const typographyReference = await page.evaluate(async () => {
    const response = await fetch(
      "/references/carbon-reference/upstream/text-typography-v11.json",
    );
    if (!response.ok)
      throw new Error("고정 v11 글자 비교 기준을 읽지 못했습니다.");
    const reference = await response.json();
    // Svelte의 공개 역할과 JS 보간은 그대로 둔다. 브라우저에 선언되는 값은 IBM 배포 CSS에서 읽는다.
    const compiled = await fetch(
      "/references/carbon-reference/node_modules/@carbon/styles/css/styles.css?direct",
    );
    if (!compiled.ok) throw new Error("IBM 배포 CSS를 읽지 못했습니다.");
    const css = await compiled.text();
    const token = (name) => {
      const candidates = new Set(
        [
          ...css.matchAll(new RegExp("--cds-" + name + ":\\s*([^;]+);", "g")),
        ].map((m) => m[1].trim()),
      );
      if (candidates.size !== 1)
        throw new Error("IBM CSS 값 확인 필요: " + name);
      return candidates.values().next().value;
    };
    const overridden = [];
    for (const [name, role] of Object.entries(reference.roles)) {
      if (role.kind === "fixed") {
        const line = Number(token(name + "-line-height"));
        if (!Number.isFinite(line))
          throw new Error("IBM 행간 확인 필요: " + name);
        if (line !== role.base.lineHeight) overridden.push(name);
        role.base.lineHeight =
          {
            "productive-heading-06": 50 / 42,
            "productive-heading-07": 64 / 54,
          }[name] ?? line;
      }
      if (role.base.fontFamily) {
        const family = token(name + "-font-family");
        if (family !== role.base.fontFamily) overridden.push(name);
        role.base.fontFamily = family;
      }
    }
    reference.overridden = overridden.sort();
    return reference;
  });
  assert(typographyReference.roleCount === 34, "실제 Text 공개 역할 34개");
  assert(
    typographyReference.overridden.join(",") ===
      "code-01,code-02,expressive-heading-01,productive-heading-07,quotation-01,quotation-02",
    "Svelte Text의 34개 역할 중 IBM JS와 CSS가 다른 행간 2개·글꼴 4개 확인",
  );
  const settle = () =>
    page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
    });
  const open = async (original, width, theme, direction = "ltr") => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(
      base +
        (original
          ? "original-layout-primitives-reference"
          : "layout-primitives-reference"),
    );
    await page.waitForFunction(
      () => typeof window.renderLayoutPrimitive === "function",
    );
    await page.getByLabel("테마", { exact: true }).selectOption(theme);
    await page.getByLabel("방향", { exact: true }).selectOption(direction);
    // ch 단위와 자간은 두 구현에 같은 기본 글꼴을 적용한 뒤 비교한다.
    await page.evaluate(() =>
      document.documentElement.style.setProperty(
        "--font-family-sans",
        "system-ui, sans-serif",
      ),
    );
    await settle();
  };
  const render = async (settings) => {
    await page.evaluate(
      (settings) => window.renderLayoutPrimitive(settings),
      settings,
    );
    await settle();
  };
  const read = () =>
    page.locator("[data-layout-reference]").evaluate(
      (frame, { roles: roleSources, textColors }) => {
        const root = frame.firstElementChild;
        const rect = (node) => {
          if (node.getClientRects().length === 0)
            return { x: 0, y: 0, width: 0, height: 0 };
          const box = node.getBoundingClientRect(),
            host = frame.getBoundingClientRect();
          return {
            x: box.x - host.x,
            y: box.y - host.y,
            width: box.width,
            height: box.height,
          };
        };
        const visible = (node) =>
          getComputedStyle(node).display !== "none" &&
          node.getClientRects().length > 0;
        const generic = (node) => {
          const css = getComputedStyle(node);
          const properties = [
            "display",
            "position",
            "boxSizing",
            "paddingTop",
            "paddingRight",
            "paddingBottom",
            "paddingLeft",
            "marginTop",
            "marginRight",
            "marginBottom",
            "marginLeft",
            "minWidth",
            "maxWidth",
            "minHeight",
            "maxHeight",
            "flexDirection",
            "alignItems",
            "justifyContent",
            "alignSelf",
            "flexGrow",
            "flexWrap",
            "gap",
            "gridTemplateColumns",
            "overflowX",
            "overflowY",
            "top",
            "bottom",
            "left",
            "right",
            "backgroundColor",
            "boxShadow",
            "color",
            "direction",
          ];
          const paint = Object.fromEntries(
            properties.map((name) => [name, css[name]]),
          );
          // Tailwind의 투명한 0 크기 기본 그림자는 실제로 그려지는 그림자에서 제외한다.
          paint.boxShadow = paint.boxShadow.replaceAll(
            "rgba(0, 0, 0, 0) 0px 0px 0px 0px, ",
            "",
          );
          paint.border = ["Top", "Right", "Bottom", "Left"].map((side) => ({
            width: css[`border${side}Width`],
            style:
              css[`border${side}Width`] === "0px"
                ? null
                : css[`border${side}Style`],
            color:
              css[`border${side}Width`] === "0px"
                ? null
                : css[`border${side}Color`],
          }));
          return {
            tag: node.tagName,
            visible: visible(node),
            rect: rect(node),
            paint,
          };
        };
        // Svelte 제목의 반올림된 행간은 웹 Type sets의 42/50과 구분한다.
        for (const title of root.querySelectorAll("h1:not(.cf-heading)")) {
          if (getComputedStyle(title).fontSize === "42px")
            title.style.lineHeight = String(50 / 42);
        }
        const text = (node) => {
          const css = getComputedStyle(node);
          return {
            tag: node.tagName,
            text: node.textContent.trim(),
            rect: rect(node),
            font: Object.fromEntries(
              [
                "fontFamily",
                "fontSize",
                "fontWeight",
                "fontStyle",
                "lineHeight",
                "letterSpacing",
                "color",
                "textWrap",
                "whiteSpace",
                "overflowWrap",
                "direction",
                "textOverflow",
                "webkitLineClamp",
                "display",
                "overflow",
                "maxWidth",
              ].map((name) => [name, css[name]]),
            ),
          };
        };
        const mode =
          root?.matches("section,main,article") && root.querySelector("header")
            ? "header"
            : "other";
        if (mode === "header") {
          const header = root.querySelector("header");
          return {
            header: generic(header),
            slots: [...root.querySelectorAll("[data-slot]")].map((node) => ({
              name: node.dataset.slot,
              rect: rect(node),
              text: node.textContent.trim(),
            })),
            heading: text(header.querySelector("h1,h2,h3,h4,h5,h6")),
          };
        }
        if (root.querySelector("h1,h2,h3,h4,h5,h6"))
          return {
            sectionTag: root.tagName,
            ignoredId: root.id,
            headings: [...root.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(text),
          };
        if (root.querySelector("[data-slot=text]")) {
          const result = { ...generic(root), text: text(root) };
          const sourceRole = [...root.classList]
            .filter((name) => name.startsWith("bx--type-"))
            .map((name) => name.slice("bx--type-".length))
            .find((role) => Object.hasOwn(roleSources, role));
          if (sourceRole) {
            // 고정 Svelte의 v10 글자 수치와 채택한 v11 기초는 구분한다.
            // 원본 노드는 유지하고 별도 복제본에서 공식 v11 역할의 치수를 읽는다.
            const reference = root.cloneNode(true);
            const source = roleSources[sourceRole];
            const declarations = { ...source.base };
            for (const rule of source.media)
              if (matchMedia(rule.query).matches)
                Object.assign(declarations, rule.declarations);
            reference.style.fontSize = String(declarations.fontSize);
            reference.style.lineHeight = String(declarations.lineHeight);
            if (declarations.fontFamily)
              reference.style.fontFamily = declarations.fontFamily;
            const sourceColor = [...root.classList]
              .find((name) => name.startsWith("bx--type-text-"))
              ?.slice("bx--type-text-".length);
            if (sourceColor && sourceColor !== "success")
              reference.style.color =
                textColors[document.documentElement.dataset.theme][sourceColor];
            frame.append(reference);
            const currentRole = text(reference);
            result.text.font = currentRole.font;
            result.paint.color = currentRole.font.color;
            for (const dimension of ["width", "height"]) {
              result.rect[dimension] = currentRole.rect[dimension];
              result.text.rect[dimension] = currentRole.rect[dimension];
            }
            reference.remove();
          }
          return result;
        }
        return generic(root);
      },
      {
        roles: typographyReference.roles,
        textColors: typographyReference.textColors,
      },
    );
  const compare = (expected, actual, path = "layout") => {
    if (typeof expected === "number" && typeof actual === "number") {
      assert(
        Math.abs(expected - actual) <= 0.15,
        `${path}: ${expected} != ${actual}`,
      );
    } else if (
      expected &&
      actual &&
      typeof expected === "object" &&
      typeof actual === "object"
    ) {
      assert(
        Object.keys(expected).join() === Object.keys(actual).join(),
        path + "의 구조",
      );
      for (const key of Object.keys(expected))
        compare(expected[key], actual[key], path + "." + key);
    } else
      assert(
        expected === actual,
        `${path}: ${JSON.stringify(expected)} != ${JSON.stringify(actual)}`,
      );
  };
  const box = (controlProps) => ({ mode: "box", controlProps });
  // inherit는 이전 전체 CSS의 전역 p 규격을 피하고 같은 부모 문맥에서 대조한다.
  const textCase = (controlProps) => ({
    mode: "text",
    controlProps:
      controlProps.type === "inherit"
        ? { tag: "div", ...controlProps }
        : controlProps,
  });
  const stack = (controlProps) => ({ mode: "stack", controlProps });
  const cases = [
    box({}),
    ...[
      "background",
      "layer-01",
      "layer-02",
      "layer-03",
      "layer-accent",
      "field",
      "inverse",
      "brand",
    ].map((fill) => box({ fill })),
    ...Array.from({ length: 13 }, (_, index) =>
      box({
        padding: index + 1,
        margin: index + 1,
        height: index + 1,
        minHeight: index + 1,
        maxHeight: index + 1,
        top: index + 1,
        gap: index + 1,
        display: "flex",
      }),
    ),
    ...["all", "top", "right", "bottom", "left"].map((borderSide) =>
      box({
        border: "subtle",
        borderStyle: "dashed",
        borderWidth: 3,
        borderSide,
        shadow: true,
      }),
    ),
    ...["strong", "interactive", "disabled"].map((border) =>
      box({ border, borderWidth: "2px" }),
    ),
    box({
      padding: 5,
      paddingX: 3,
      paddingY: 7,
      paddingTop: 2,
      paddingLeft: 4,
      margin: 7,
      marginX: 3,
      marginRight: 2,
      marginBottom: 0,
    }),
    box({
      padding: "2rem",
      paddingX: 3,
      paddingTop: "3px",
      margin: "auto",
      marginY: "1rem",
      marginLeft: 0,
    }),
    box({
      display: "grid",
      columns: 3,
      gap: 3,
      width: 280,
      minWidth: "20ch",
      maxWidth: 400,
      fullWidth: true,
    }),
    box({
      display: "inline-flex",
      direction: "column",
      align: "center",
      justify: "space-around",
      alignSelf: "end",
      wrap: "wrap-reverse",
      grow: true,
      width: "20rem",
      height: "3rem",
      gap: "7px",
    }),
    box({
      display: "flex",
      direction: "row",
      align: "end",
      justify: "space-evenly",
      alignSelf: "baseline",
      wrap: "wrap",
      minHeight: "viewport",
      maxHeight: "120vh",
      position: "relative",
      top: 0,
      right: 2,
      left: "3px",
      bottom: 13,
    }),
    box({
      height: "viewport",
      position: "sticky",
      top: "1rem",
      overflow: "hidden",
      overflowX: "auto",
      overflowY: "scroll",
    }),
    box({
      style: "padding:3px;width:180px;--test-layout:kept;opacity:.7",
      padding: 3,
      width: "20ch",
    }),
    ...[
      "caption-01",
      "caption-02",
      "label-01",
      "label-02",
      "helper-text-01",
      "helper-text-02",
      "body-short-01",
      "body-short-02",
      "body-long-01",
      "body-long-02",
      "code-01",
      "code-02",
      "heading-01",
      "heading-02",
      "productive-heading-01",
      "productive-heading-02",
      "productive-heading-03",
      "productive-heading-04",
      "productive-heading-05",
      "productive-heading-06",
      "productive-heading-07",
      "expressive-paragraph-01",
      "expressive-heading-01",
      "expressive-heading-02",
      "expressive-heading-03",
      "expressive-heading-04",
      "expressive-heading-05",
      "expressive-heading-06",
      "quotation-01",
      "quotation-02",
      "display-01",
      "display-02",
      "display-03",
      "display-04",
      "inherit",
    ].map((type) => textCase({ type })),
    ...[
      "primary",
      "secondary",
      "placeholder",
      "helper",
      "on-color",
      "inverse",
      "error",
      "success",
      "link",
      "disabled",
    ].map((color) => textCase({ color })),
    ...["mono", "sans", "serif", "sans-condensed", "sans-hebrew"].map(
      (family) => textCase({ type: "inherit", family }),
    ),
    ...["light", "regular", "semibold"].map((weight) =>
      textCase({ weight, italic: true }),
    ),
    ...[0, 1, 2, 3].map((lines) =>
      textCase({
        lines,
        clamp: "front",
        maxWidth: "8ch",
        wrap: "break-word",
        balance: true,
        pretty: true,
        fullWidth: true,
      }),
    ),
    textCase({
      tag: "span",
      type: "inherit",
      lines: 1,
      clamp: "end",
      maxWidth: 80,
      wrap: "nowrap",
    }),
    ...[undefined, 1, 2].flatMap((lines) =>
      [
        {},
        { balance: true },
        { pretty: true },
        { balance: true, pretty: true },
      ].map((options) =>
        textCase({ lines, wrap: "nowrap", maxWidth: "8ch", ...options }),
      ),
    ),
    ...[1, 2, 3, 4, 5, 6].map((level) => ({
      mode: "section",
      controlProps: { level, id: "ignored-source" },
    })),
    ...Array.from({ length: 14 }, (_, gap) => stack({ gap })),
    ...["start", "center", "end", "stretch", "baseline"].map((align) =>
      stack({ align, orientation: "horizontal", inline: true }),
    ),
    ...[
      "start",
      "center",
      "end",
      "space-between",
      "space-around",
      "space-evenly",
    ].map((justify) => stack({ justify, wrap: "wrap", gap: "5px" })),
    stack({
      as: true,
      href: "#layout",
      gap: "1rem",
      style: "opacity:.7;color:inherit",
      orientation: "horizontal",
      wrap: "wrap-reverse",
    }),
    ...[false, true, "full-width"].flatMap((grid) =>
      ["default", "sm"].map((size) => ({
        mode: "header",
        controlProps: { grid, size },
      })),
    ),
    ...["background", "layer-01", "layer-02"].map((fill) => ({
      mode: "header",
      controlProps: {
        fill,
        sticky: true,
        stickyOffset: "3rem",
        hideDivider: true,
        style:
          "--ccs-page-header-padding-block:2rem;--ccs-page-header-row-gap:1.5rem",
      },
    })),
  ];
  const baseline = [];
  for (const theme of ["white", "g100"])
    for (const direction of ["ltr", "rtl"]) {
      await open(true, 1280, theme, direction);
      for (const settings of cases) {
        await render(settings);
        baseline.push({ theme, direction, settings, expected: await read() });
      }
    }
  let index = 0;
  for (const theme of ["white", "g100"])
    for (const direction of ["ltr", "rtl"]) {
      await open(false, 1280, theme, direction);
      for (const settings of cases) {
        await render(settings);
        compare(
          baseline[index++].expected,
          await read(),
          JSON.stringify({ theme, direction, settings }),
        );
      }
    }
  // 원본의 여덟 표시 경계와 Grid의 최대 너비 경계는 실제 viewport에서 확인한다.
  for (const width of [
    390, 671, 672, 673, 768, 1055, 1056, 1057, 1280, 1311, 1312, 1313, 1583,
    1584, 1585, 2200,
  ]) {
    const boundaryCases = [
      box({ hideBelow: "md" }),
      box({ hideAbove: "sm" }),
      box({ hideBelow: "lg" }),
      box({ hideAbove: "md" }),
      box({ hideBelow: "xlg" }),
      box({ hideAbove: "lg" }),
      box({ hideBelow: "max" }),
      box({ hideAbove: "xlg" }),
      box({ hideBelow: "sm", hideAbove: "max" }),
      { mode: "header", controlProps: { grid: true } },
      { mode: "header", controlProps: { grid: "full-width" } },
    ];
    const expected = [];
    await open(true, width, "white");
    for (const settings of boundaryCases) {
      await render(settings);
      expected.push(await read());
    }
    await open(false, width, "white");
    for (let caseIndex = 0; caseIndex < boundaryCases.length; caseIndex++) {
      await render(boundaryCases[caseIndex]);
      compare(
        expected[caseIndex],
        await read(),
        JSON.stringify({ width, settings: boundaryCases[caseIndex] }),
      );
    }
  }
  // 대표 화면에서는 실제 포커스·클릭·키보드와 호출자 갱신·ref 정리를 조작한다.
  for (const width of [390, 768, 1280])
    for (const theme of ["white", "g100"]) {
      await open(false, width, theme);
      await page.evaluate(() => {
        window.layoutNativeEvents = [];
        window.renderLayoutPrimitive({
          mode: "box",
          controlProps: {
            tag: "button",
            type: "button",
            id: "layout-native",
            "aria-label": "박스 행동",
            padding: 5,
            onclick: (event) => window.layoutNativeEvents.push(event.type),
            onkeydown: (event) => window.layoutNativeEvents.push(event.key),
          },
        });
      });
      const native = page.locator("#layout-native");
      await native.waitFor();
      await native.focus();
      await page.keyboard.press("Enter");
      assert(
        JSON.stringify(await page.evaluate(() => window.layoutNativeEvents)) ===
          '["Enter","click"]',
        "Box 네이티브 키보드·클릭 순서",
      );
      assert(
        (await page.locator("[data-layout-ref]").textContent()) === "BUTTON",
        "Box ref",
      );
      await native.evaluate((node) => (window.layoutNativeNode = node));
      await page.evaluate(() =>
        window.updateLayoutPrimitive({
          mode: "box",
          controlProps: {
            tag: "button",
            type: "button",
            id: "layout-native",
            padding: 3,
            fill: "layer-01",
            style: "--caller-layout:kept",
          },
        }),
      );
      await settle();
      assert(
        await native.evaluate((node) => node === window.layoutNativeNode),
        "같은 Box 태그의 외부 갱신은 native 요소 유지",
      );
      await page.evaluate(() =>
        window.updateLayoutPrimitive({
          mode: "box",
          controlProps: { tag: "article", id: "layout-native", padding: 3 },
        }),
      );
      await settle();
      assert(
        (await page.locator("[data-layout-ref]").textContent()) === "ARTICLE",
        "동적 태그 ref 갱신",
      );
      await page.evaluate(() => window.removeLayoutPrimitive());
      await settle();
      assert(
        (await page.locator("[data-layout-ref]").textContent()) === "none",
        "Box 제거 ref 정리",
      );
      await render({
        mode: "box",
        controlProps: {
          tag: "select",
          id: "layout-native-select",
          "aria-label": "박스 선택",
        },
      });
      await page.locator("#layout-native-select").selectOption("second");
      assert(
        (await page.locator("[data-layout-ref]").textContent()) === "SELECT" &&
          (await page.locator("#layout-native-select").inputValue()) ===
            "second",
        "동적 select 태그의 실제 DOM ref와 네이티브 선택",
      );
      await render({ mode: "section", controlProps: { level: 3 } });
      assert(
        (await page.locator("[data-layout-reference] h3").count()) === 1,
        "Section 초기 수준",
      );
      await page.evaluate(() =>
        window.updateLayoutPrimitive({
          mode: "section",
          controlProps: { level: 2, tag: "article" },
        }),
      );
      await settle();
      assert(
        (await page.locator("[data-layout-reference]>article h3").count()) ===
          1,
        "원본의 최초 제목 문맥 유지",
      );
      await render({
        mode: "text",
        controlProps: {
          lines: 1,
          clamp: "front",
          maxWidth: "8ch",
          color: "success",
        },
      });
      await page.evaluate(() =>
        window.updateLayoutPrimitive({
          mode: "text",
          controlProps: { lines: 3, maxWidth: "8ch" },
        }),
      );
      await settle();
      assert(
        (await page
          .locator("[data-slot=text]")
          .evaluate(
            (node) => getComputedStyle(node.parentElement).webkitLineClamp,
          )) === "3",
        "여러 줄 말줄임 외부 갱신",
      );
      await page.evaluate(() =>
        window.updateLayoutPrimitive({
          mode: "text",
          controlProps: { type: "inherit" },
        }),
      );
      await settle();
      assert(
        (await page
          .locator("[data-slot=text]")
          .evaluate((node) =>
            node.parentElement.style.getPropertyValue("--ccs-truncate-lines"),
          )) === "",
        "말줄임 변수 해제",
      );
      await page.evaluate(() =>
        window.renderLayoutPrimitive({
          mode: "stack",
          controlProps: {
            as: true,
            href: "#layout-only",
            id: "layout-link",
            onclick: (event) => {
              event.preventDefault();
              window.layoutNativeEvents.push("stack");
            },
            gap: "1rem",
            style: "--stack-caller:kept",
          },
        }),
      );
      await settle();
      await page.locator("#layout-link").focus();
      await page.keyboard.press("Enter");
      assert(
        (await page.evaluate(() => window.layoutNativeEvents)).at(-1) ===
          "stack",
        "Stack as의 호출자 native 이벤트",
      );
      assert(
        (await page.locator("[data-layout-ref]").textContent()) === "none",
        "Stack as는 호출자가 요소를 소유함",
      );
      await render({
        mode: "header",
        controlProps: { size: "sm", grid: true, sticky: true, stickyOffset: 3 },
      });
      await page.locator("[data-slot=actions]").focus();
      await page.keyboard.press("Enter");
      assert(
        (await page.locator("[data-layout-ref]").textContent()) === "HEADER",
        "PageHeader ref",
      );
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth + 1,
        ),
        "문서 가로 넘침 없음",
      );
      await page.screenshot({
        path: `output/playwright/layout-primitives-${width}-${theme}.png`,
        fullPage: true,
      });
      results.push({ width, theme });
    }
  assert(errors.length === 0, errors.join(" | "));
  return {
    staticCases: cases.length * 4,
    boundaryCases: 16 * 11,
    results,
    errors,
  };
}
