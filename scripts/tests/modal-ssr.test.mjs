import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 의미 구조와 상태·이름·콘텐츠를 고정 원본의 서버 결과와 직접 대조한다.
test("Modal 계열의 서버 계약은 고정 Svelte 원본과 같다", async (t) => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-modal-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte", "@carbon/motion"] },
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  function attributes(value) {
    return Object.fromEntries(
      [...value.matchAll(/([^\s=/>]+)(?:="([^"]*)")?/g)]
        .filter(
          ([, name]) =>
            !["class", "style"].includes(name) && !name.startsWith("data-"),
        )
        .map(([, name, value]) => [name.toLowerCase(), value ?? ""]),
    );
  }
  function plain(value) {
    return value
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function semantic(html) {
    const tags = [
      ...html.matchAll(/<([a-z][\w:-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g),
    ].map(([, tag, raw]) => ({ tag, raw, attrs: attributes(raw) }));
    const identifiers = new Map(
      tags
        .filter((item) => item.attrs.id)
        .map((item, index) => [item.attrs.id, `id-${index}`]),
    );
    function normalize(attrs) {
      return Object.fromEntries(
        Object.entries(attrs).map(([key, value]) => [
          key,
          ["id", "aria-labelledby", "aria-describedby", "form", "for"].includes(
            key,
          )
            ? value
                .split(" ")
                .map((id) => identifiers.get(id) ?? `missing:${id}`)
                .join(" ")
            : value,
        ]),
      );
    }
    const body = tags.find(
      (item) =>
        /class="[^"\n]*\bbx--modal-content\b/.test(item.raw) ||
        /\bdata-modal-body(?:\s|=|$)/.test(item.raw),
    );
    const bodyAttributes = normalize(body?.attrs ?? {});
    // 탭 진입은 실제 스크롤·포커스 action에서 연결하므로 원본 SSR의 0과 구분해 확인한다.
    const bodyTabIndex = bodyAttributes.tabindex;
    delete bodyAttributes.tabindex;
    return {
      root: normalize(tags[0].attrs),
      visible:
        /(?:\s|")is-visible(?:\s|")/.test(tags[0].raw) ||
        /\bdata-visible="true"/.test(tags[0].raw),
      dialog: normalize(
        tags.find((item) =>
          ["dialog", "alertdialog", "alert"].includes(item.attrs.role),
        )?.attrs ?? {},
      ),
      headings: [
        ...html.matchAll(
          /<(h[23])\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/h[23]>/g,
        ),
      ].map(([, tag, attrs, content]) => ({
        tag,
        attrs: normalize(attributes(attrs)),
        text: plain(content),
      })),
      body: bodyAttributes,
      buttons: tags
        .filter((item) => item.tag === "button")
        .map((item) => normalize(item.attrs)),
      text: plain(html),
      bodyTabIndex,
    };
  }
  const content =
    '<p>본문 <strong>내용</strong></p><form id="modal-form"><label for="modal-name">이름</label><input id="modal-name" name="name" value="유지한 값" /></form>';
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const fixtureFiles = { modal: [], composed: [] };
    for (const original of [true, false]) {
      const source = original
        ? join(
            root,
            "references/carbon-reference/node_modules/carbon-components-svelte/src",
          )
        : join(root, "src/lib/modal");
      const modalPath = original
        ? `${source}/Modal/Modal.svelte`
        : `${source}/Modal.svelte`;
      const composedPath = original ? `${source}/ComposedModal/` : `${source}/`;
      const modalFixture = join(temporary, `Modal-${original}.svelte`);
      const heading = original
        ? '<span slot="heading">사용자 <strong>제목</strong></span>'
        : "{#snippet heading()}<span>사용자 <strong>제목</strong></span>{/snippet}";
      const label = original
        ? '<span slot="label">사용자 라벨</span>'
        : "{#snippet label()}<span>사용자 라벨</span>{/snippet}";
      await writeFile(
        modalFixture,
        `<script>import Modal from ${JSON.stringify(modalPath)};import Icon from ${JSON.stringify(fileURLToPath(import.meta.resolve("carbon-icons-svelte/lib/Send.svelte")))};let {props,slots=false,icon=false}=$props();</script>
        <Modal {...props} primaryButtonIcon={icon?Icon:undefined}>
          ${heading}${label}
          ${content}
        </Modal>`,
      );
      fixtureFiles.modal.push(
        (await server.ssrLoadModule(modalFixture)).default,
      );
      const composedFixture = join(temporary, `Composed-${original}.svelte`);
      await writeFile(
        composedFixture,
        `<script>import Modal from ${JSON.stringify(`${composedPath}ComposedModal.svelte`)};import Header from ${JSON.stringify(`${composedPath}ModalHeader.svelte`)};import Body from ${JSON.stringify(`${composedPath}ModalBody.svelte`)};import Footer from ${JSON.stringify(`${composedPath}ModalFooter.svelte`)};let {props={},header={},body={},footer={},custom=false}=$props();</script>
        <Modal {...props}><Header {...header}><span>머리글 내용</span></Header><Body {...body}>${content}</Body><Footer {...footer}>{#if custom}<button type="button">추가 행동</button>{/if}</Footer></Modal>`,
      );
      fixtureFiles.composed.push(
        (await server.ssrLoadModule(composedFixture)).default,
      );
    }
    const modalCases = [
      {},
      { open: true },
      { size: "xs" },
      { size: "sm" },
      { size: "lg" },
      { danger: true },
      { alert: true },
      { passiveModal: true },
      { alert: true, passiveModal: true },
      { fullWidth: true },
      { hideCloseButton: true },
      { modalLabel: "상위 이름" },
      { modalAriaLabel: "별도 이름" },
      { "aria-label": "네이티브 이름", modalAriaLabel: "별도 이름" },
      { modalLabel: "상위 이름", "aria-label": "네이티브 이름" },
      { modalLabel: "", modalAriaLabel: "빈 라벨 다음 이름" },
      { hasForm: true },
      { hasScrollingContent: true },
      { hasScrollingContent: true, modalLabel: "스크롤 이름" },
      { hasForm: true, hasScrollingContent: true, formId: "modal-form" },
      { primaryButtonDisabled: true },
      {
        primaryButtonLoading: true,
        primaryButtonLoadingDescription: "저장 중",
      },
      {
        secondaryButtonLoading: true,
        secondaryButtonLoadingDescription: "취소 중",
      },
      { secondaryButtons: [{ text: "대안", disabled: true }] },
      {
        secondaryButtons: [
          { text: "나가기", kind: "ghost" },
          { text: "임시 저장" },
        ],
      },
      {
        secondaryButtons: [
          {
            text: "임시 저장",
            loading: true,
            loadingDescription: "임시 저장 중",
          },
        ],
      },
    ];
    for (const [index, options] of modalCases.entries()) {
      const props = {
        id: "server-modal",
        modalHeading: "기본 제목",
        primaryButtonText: "저장",
        secondaryButtonText: "취소",
        "data-native": "modal",
        ...options,
      };
      const rendered = fixtureFiles.modal.map((Fixture) =>
        semantic(
          render(Fixture, { props: { props, slots: true, icon: index === 1 } })
            .body,
        ),
      );
      const original = rendered[0],
        own = rendered[1];
      assert.equal(
        original.bodyTabIndex,
        options.hasScrollingContent ? "0" : undefined,
        `원본 스크롤 Tab ${index}`,
      );
      assert.equal(own.bodyTabIndex, undefined, `마운트 전 action ${index}`);
      delete original.bodyTabIndex;
      delete own.bodyTabIndex;
      assert.deepEqual(own, original, `Modal ${JSON.stringify(options)}`);
    }
    const composedCases = [
      {},
      { props: { "aria-label": undefined } },
      {
        props: { "aria-label": undefined },
        header: { label: "자동 라벨 이름" },
      },
      { props: { "aria-label": undefined, alert: true } },
      { props: { open: true } },
      { props: { alert: true } },
      { props: { fullWidth: true, danger: true, size: "xs" } },
      { header: { label: "라벨 이름" } },
      { header: { title: "" } },
      { header: { hideCloseButton: true, iconDescription: "창 닫기" } },
      { body: { hasForm: true } },
      { body: { hasScrollingContent: true } },
      { body: { hasScrollingContent: true, "aria-label": "별도 스크롤 이름" } },
      {
        body: {
          hasScrollingContent: true,
          "aria-labelledby": "custom-label",
          id: "custom-body",
        },
        props: { alert: true },
      },
      { footer: { primaryButtonText: "", secondaryButtonText: "" } },
      { footer: { primaryButtonDisabled: true, danger: true } },
      {
        footer: {
          primaryButtonLoading: true,
          primaryButtonLoadingDescription: "처리 중",
        },
      },
      {
        footer: {
          secondaryButtonLoading: true,
          secondaryButtonLoadingDescription: "취소 중",
        },
      },
      {
        footer: {
          secondaryButtons: [
            { text: "나가기", kind: "ghost" },
            { text: "임시 저장", loading: true },
          ],
        },
      },
      { custom: true },
    ];
    for (const [index, options] of composedCases.entries()) {
      const props = {
        ...options,
        props: {
          id: "composed-root",
          "aria-label": "조합 이름",
          ...options.props,
        },
        header: { title: "조합 제목", ...options.header },
        body: options.body ?? {},
        footer: {
          primaryButtonText: "저장",
          secondaryButtonText: "취소",
          ...options.footer,
        },
      };
      const rendered = fixtureFiles.composed.map((Fixture) =>
        semantic(render(Fixture, { props }).body),
      );
      const original = rendered[0],
        own = rendered[1];
      assert.equal(
        original.bodyTabIndex,
        options.body?.hasScrollingContent ? "0" : undefined,
        `원본 조합 스크롤 Tab ${index}`,
      );
      assert.equal(
        own.bodyTabIndex,
        undefined,
        `조합의 마운트 전 action ${index}`,
      );
      delete original.bodyTabIndex;
      delete own.bodyTabIndex;
      assert.deepEqual(
        own,
        original,
        `ComposedModal ${JSON.stringify(options)}`,
      );
    }
    await t.test(
      "모바일 네 행동은 서버에서도 기존 DOM 순서와 종류를 유지한다",
      () => {
        const Fixture = fixtureFiles.modal.at(-1);
        const html = render(Fixture, {
          props: {
            props: {
              open: true,
              danger: true,
              primaryButtonText: "삭제",
              secondaryButtons: [
                { text: "나가기", kind: "ghost" },
                {
                  text: "다른 곳에 저장",
                  kind: "danger-tertiary",
                  disabled: true,
                },
                { text: "나중에" },
              ],
            },
          },
        }).body;
        const actions = [
          ...html.matchAll(/<button\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g),
        ]
          .map(([, raw]) => raw)
          .filter((raw) => /\bdata-modal-(secondary|primary)\b/.test(raw));
        assert.deepEqual(
          actions.map((raw) => raw.match(/\bdata-button-kind="([^"]+)"/)?.[1]),
          ["ghost", "danger-tertiary", "secondary", "danger"],
        );
        const [cancel, disabledAction, otherAction, main] = actions;
        assert.match(
          html,
          /cf-button-group[^"]* col-span-4 [^"]*mobile:grid-flow-row mobile:grid-cols-1 mobile:auto-rows-auto/,
        );
        assert.doesNotMatch(html, /mobile:col-start-|mobile:col-span-/);
        assert.match(html, /mobile:\*:order-2/);
        assert.match(cancel, /order-3/);
        assert.match(cancel, /bg-button-secondary!/);
        assert.match(disabledAction, /data-button-disabled="true"/);
        assert.match(disabledAction, /text-text-disabled!/);
        assert.match(otherAction, /text-link-primary!/);
        assert.match(main, /order-1/);
        assert.match(main, /text-button-danger-secondary!/);
      },
    );
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
