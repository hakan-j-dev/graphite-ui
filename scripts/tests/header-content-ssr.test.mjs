import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 헤더·본문의 초기 상태와 네이티브 의미 구조를 고정 Svelte 원본과 대조한다.
function semantic(html) {
  const styledHtml = html;
  // 제품 이름을 한 줄로 자르는 표현 전용 래퍼만 제외하고 같은 링크 의미를 확인한다.
  html = html.replace('<span class="truncate">', "");
  html = html.replace(/class="[^"]*"/g, "");
  html = html.replace(/<svg\b[^]*?<\/svg>/g, "");
  return {
    elements: [
      ...html.matchAll(/<(header|main|a|button|span|output)\b([^>]*)>/g),
    ].map(([, tag, attrs]) => ({
      tag,
      attrs: [
        ...attrs.matchAll(
          /(?:^|\s)(id|href|aria-label|aria-expanded|title|target|rel|tabindex|data-native)(?:="([^"]*)")?(?=\s|\/|$)/g,
        ),
      ]
        .map(([, key, value]) => [key, value ?? true])
        .sort(),
    })),
    text: html
      .replace(/<!--[^]*?-->/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
    // 호출자의 style과 원본 directive의 소유권을 별도로 대조한다.
    style: Object.fromEntries(
      [...styledHtml.matchAll(/<main\b[^>]*style="([^"]*)"/g)].flatMap(
        ([, style]) =>
          style.split(";").flatMap((entry) => {
            const split = entry.indexOf(":");
            if (split < 0) return [];
            const key = entry.slice(0, split).trim(),
              value = entry.slice(split + 1).trim();
            return [
              "margin-left",
              "--ccs-side-nav-width",
              "--caller-value",
              "padding",
            ].includes(key)
              ? [[key, value]]
              : [];
          }),
      ),
    ),
  };
}

test("Header와 Content의 서버 계약은 고정 Svelte 원본과 같다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-header-content-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "@carbon/motion"] },
  });
  let count = 0;
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { contentCallerStyle } = await server.ssrLoadModule(
      root + "src/lib/ui-shell/content-style.ts",
    );
    for (const [input, expected] of [
      [
        '--caller-value:"alpha; margin-left:2px; omega";margin-left:99px;color:var(--x,";")',
        '--caller-value:"alpha; margin-left:2px; omega";color:var(--x,";")',
      ],
      ["/* a; b */ margin-left:2px;--caller-value:kept", "--caller-value:kept"],
      [
        "--CCS-SIDE-NAV-WIDTH:kept;MARGIN-LEFT:2px;--ccs-side-nav-width:3px",
        "--CCS-SIDE-NAV-WIDTH:kept",
      ],
      [
        '--caller-value:"escaped\\";still quoted";margin-left:2px',
        '--caller-value:"escaped\\";still quoted"',
      ],
    ])
      assert.equal(contentCallerStyle(input), expected);
    const cases = [
      {},
      { platformName: "제품" },
      { companyName: "회사" },
      { companyName: "회사", platformName: "제품" },
      {
        platformName: "제품",
        href: "mailto:test@example.com",
        id: "native",
        target: "_blank",
        rel: "custom",
        "data-native": "anchor",
      },
      { platformName: "제품", "aria-label": "링크 이름" },
      {
        platformName: "제품",
        uiShellAriaLabel: "헤더 이름",
        "aria-label": "링크 이름",
      },
      { companyName: "회사", uiShellAriaLabel: "헤더 이름" },
      { isSideNavOpen: true },
      { persistentHamburgerMenu: true },
      {
        persistentHamburgerMenu: true,
        isSideNavOpen: true,
        ariaLabelMenu: "탐색 전환",
      },
      { expandedByDefault: false, platformName: "제품" },
      { theme: "classic", platformName: "제품" },
      { snippets: "company" },
      { snippets: "platform" },
      { snippets: "both", companyName: "기본 회사", platformName: "기본 제품" },
      { snippets: "skip" },
      { id: "unused", "aria-label": "빈 헤더" },
    ];
    for (const name of ["Header", "Content"]) {
      const variants =
        name === "Header"
          ? cases
          : [
              {},
              { id: "other", tabindex: -1, "aria-label": "본문" },
              { style: "--caller-value:kept;padding:12px" },
              ...[false, true].flatMap((collapsed) =>
                [false, true].flatMap((rail) =>
                  [false, true].map((mobile) => ({ collapsed, rail, mobile })),
                ),
              ),
              {
                width: 312,
                style:
                  "--caller-value:kept;margin-left:99px;--ccs-side-nav-width:999px",
              },
              {
                collapsed: true,
                style:
                  "margin-left:99px;--ccs-side-nav-width:999px;padding:12px",
              },
            ];
      for (const variant of variants) {
        const {
          snippets,
          collapsed = false,
          rail = false,
          mobile = false,
          width,
          ...props
        } = variant;
        const results = [];
        for (const original of [true, false]) {
          const base =
            root +
            (original
              ? "references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/"
              : "src/lib/ui-shell/");
          const store =
            root +
            (original
              ? "references/carbon-reference/node_modules/carbon-components-svelte/src/UIShell/nav-store.js"
              : "src/lib/ui-shell/ui-shell-nav.ts");
          const file = join(temporary, `case-${count}-${original}.svelte`);
          const named = (slot, content) =>
            original
              ? `<svelte:fragment slot="${slot}">${content}</svelte:fragment>`
              : `{#snippet ${slot}()}${content}{/snippet}`;
          const slots = [
            ["company", "<strong>사용 회사</strong>"],
            ["platform", "<em>사용 제품</em>"],
            ["skipToContent", '<a href="#main-content">본문 이동</a>'],
          ]
            .filter(([slot]) =>
              snippets === "both"
                ? slot !== "skipToContent"
                : snippets === "skip"
                  ? slot === "skipToContent"
                  : snippets === slot,
            )
            .map(([slot, text]) => named(slot, text))
            .join("");
          await writeFile(
            file,
            `<script>import Item from "${base}${name}.svelte";import * as nav from "${store}";nav.isSideNavCollapsed.set(${collapsed});nav.isSideNavRail.set(${rail});nav.isSideNavMobile.set(${mobile});nav.sideNavWidth.set(${width});nav.shouldRenderHamburgerMenu.set(false);let open=${!!props.isSideNavOpen};</script><Item {...${JSON.stringify(props)}}${name === "Header" ? " bind:isSideNavOpen={open}" : ""}>${slots}${name === "Content" ? "본문 내용" : "<span>일반 자식</span>"}</Item>${name === "Header" ? "<output>{open}</output>" : ""}`,
          );
          const { default: Fixture } = await server.ssrLoadModule(file);
          results.push(semantic(render(Fixture).body));
        }
        // 버튼 이름은 aria-label로 유지하고 중복된 브라우저 title은 포털 설명으로 대체한다.
        if (variant.persistentHamburgerMenu) {
          const button = results[0].elements.find((el) => el.tag === "button");
          const attrs = Object.fromEntries(button.attrs);
          assert.equal(attrs.title, attrs["aria-label"]);
          button.attrs = button.attrs.filter(([name]) => name !== "title");
        }
        assert.deepEqual(
          results[1],
          results[0],
          name + " " + JSON.stringify(variant),
        );
        count++;
      }
    }
    assert.equal(count, 31);
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
