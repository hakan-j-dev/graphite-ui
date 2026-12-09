import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// 마크업의 장식·크기·연결·조작 순서를 프레임워크의 ID·클래스 표기와 분리한다.
export function modalAISemantic(html) {
  const root = { children: [], parent: null };
  const stack = [root];
  const elements = [];
  const voids = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
  ]);
  for (const token of html.matchAll(
    /<!--[\s\S]*?-->|<\/?([a-z][\w:-]*)\b((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g,
  )) {
    const [raw, tag, attributes, text] = token;
    if (raw.startsWith("<!--")) continue;
    if (text) {
      stack.at(-1).children.push({ text });
      continue;
    }
    if (raw.startsWith("</")) {
      while (stack.length > 1) if (stack.pop().tag === tag) break;
      continue;
    }
    const attrs = Object.fromEntries(
      [...attributes.matchAll(/\s*([^\s=/>]+)(?:="([^"]*)"|'([^']*)')?/g)].map(
        ([, name, double, single]) => [name, double ?? single ?? ""],
      ),
    );
    const node = {
      tag,
      attrs,
      classes: (attrs.class ?? "").split(/\s+/),
      parent: stack.at(-1),
      children: [],
    };
    stack.at(-1).children.push(node);
    elements.push(node);
    if (!voids.has(tag) && !raw.endsWith("/>")) stack.push(node);
  }
  const classIs = (node, ...classes) =>
    classes.some((name) => node.classes?.includes(name));
  const ancestor = (node, predicate) => {
    let current = node.parent;
    while (current && current !== root) {
      if (predicate(current)) return current;
      current = current.parent;
    }
  };
  const text = (node) =>
    node.tag === "svg" ? "" : (node.text ?? node.children.map(text).join(" "));
  const name = (node) => {
    const labelled = node.attrs["aria-labelledby"]
      ?.split(/\s+/)
      .map((id) => elements.find((item) => item.attrs.id === id))
      .filter(Boolean);
    const value = labelled?.length
      ? labelled.map(text).join(" ")
      : node.attrs["aria-label"] || text(node);
    return value.replace(/\s+/g, " ").trim();
  };
  const isLabel = (node) => classIs(node, "cds--ai-label", "cf-ai-label");
  const outer = elements.find((node) =>
    classIs(node, "cds--modal", "cf-modal"),
  );
  const decorator =
    classIs(outer, "cds--modal--decorator") ||
    "data-modal-decorator" in outer.attrs;
  const slug =
    classIs(outer, "cds--modal--slug") || "data-modal-slug" in outer.attrs;
  const labels = elements.filter(isLabel).map((node) => {
    const button = elements.find(
      (item) => item.tag === "button" && ancestor(item, isLabel) === node,
    );
    let size =
      button.classes
        .join(" ")
        .match(
          /(?:cds--ai-label__button--|type-ai-label-)(mini|2xs|xs|sm|md|lg|xl)(?=\s|$)/,
        )?.[1] ?? "revert";
    if (
      button.classes.some((value) =>
        [
          "cds--ai-label__button--inline",
          "cf-ai-label__button--inline",
        ].includes(value),
      )
    ) {
      const visual =
        button.classes
          .join(" ")
          .match(/type-ai-label-inline-(small|medium|large)(?=\s|$)/)?.[1] ??
        (["mini", "2xs", "xs", "sm"].includes(size)
          ? "small"
          : size === "md"
            ? "medium"
            : "large");
      size = "inline-" + visual;
    }
    const region = ancestor(node, (item) =>
      classIs(item, "cds--modal-header", "cf-modal__header"),
    )
      ? "header"
      : ancestor(node, (item) =>
            classIs(item, "cds--modal-content", "cf-modal__content"),
          )
        ? "body"
        : "container";
    return {
      size,
      region,
      name: name(button),
      expanded: button.attrs["aria-expanded"] ?? null,
      linkedContent:
        !!button.attrs["aria-controls"] &&
        elements.some(
          (item) => item.attrs.id === button.attrs["aria-controls"],
        ),
    };
  });
  return {
    decorator,
    slug,
    aiSurface: slug || (decorator && labels.length > 0),
    decoratorWrappers: elements.filter((node) =>
      classIs(node, "cds--modal--inner__decorator", "cf-modal__decorator"),
    ).length,
    labels,
    controls: elements
      .filter(
        (node) => node.tag === "button" && name(node) !== "Focus sentinel",
      )
      .map(name),
  };
}

export const modalAIReferenceCases = [
  ...["modal", "composed"].flatMap((component) =>
    [
      "none",
      "ai",
      "generic",
      "slug-ai",
      "slug-generic",
      "both",
      "nested",
      "body",
      "inline",
      "revert",
      "wrapper",
    ].map((mode) => ({ name: `${component} ${mode}`, component, mode })),
  ),
  { name: "수동형 AI", component: "modal", mode: "ai", passive: true },
  { name: "위험 AI", component: "modal", mode: "ai", danger: true },
  {
    name: "푸터 없는 AI 조합",
    component: "composed",
    mode: "ai",
    footer: false,
  },
];

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const runtime = process.argv[2];
  if (!runtime)
    throw new Error(
      "고정 @carbon/react 1.118.0 독립 참고 환경의 경로를 전달해 주세요.",
    );
  const require = createRequire(resolve(runtime, "package.json"));
  const pkg = JSON.parse(
    await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
  );
  if (
    pkg.version !== "1.118.0" ||
    pkg.gitHead !== "44f90d8d6b24889af06cee1422ceb37f58e40bed"
  )
    throw new Error("고정 Modal AI 원본의 버전·commit이 다릅니다.");
  const React = require("react");
  const h = React.createElement;
  const { renderToStaticMarkup } = require("react-dom/server");
  const {
    Modal,
    ComposedModal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    AILabel,
    AILabelContent,
    AILabelActions,
  } = require("@carbon/react");
  const cases = modalAIReferenceCases.map((item) => {
    const label = (aiText = "AI", nested = false) =>
      h(
        AILabel,
        {
          size: "xl",
          aiText,
          slugLabel: "생성 정보",
          ...(item.mode === "inline"
            ? { kind: "inline", textLabel: "생성 정보" }
            : {}),
          ...(item.mode === "revert"
            ? { revertActive: true, revertLabel: "AI 입력 복원" }
            : {}),
        },
        h(
          AILabelContent,
          null,
          h("p", null, "설명 본문"),
          nested
            ? h(
                AILabel,
                { size: "lg", aiText: "N", slugLabel: "중첩 정보" },
                h(AILabelContent, null, "중첩 설명"),
              )
            : null,
          h(AILabelActions, null, h("button", { type: "button" }, "설명 행동")),
        ),
      );
    const generic = () => h("button", { type: "button" }, "일반 장식");
    const decorator = ["none", "body", "slug-ai", "slug-generic"].includes(
      item.mode,
    )
      ? undefined
      : item.mode === "generic"
        ? generic()
        : item.mode === "wrapper"
          ? h("span", null, label())
          : label(
              item.mode === "both" ? "DECORATOR" : "AI",
              item.mode === "nested",
            );
    const slug =
      item.mode === "slug-generic"
        ? generic()
        : ["slug-ai", "both"].includes(item.mode)
          ? label("SLUG")
          : undefined;
    const body = h(
      React.Fragment,
      null,
      h("p", null, "본문"),
      item.mode === "body" ? label() : null,
      h("button", { type: "button" }, "본문 조작"),
    );
    const element =
      item.component === "modal"
        ? h(
            Modal,
            {
              open: true,
              modalHeading: "AI 모달",
              closeButtonLabel: "닫기",
              primaryButtonText: "확인",
              secondaryButtonText: "취소",
              preventCloseOnClickOutside: true,
              passiveModal: item.passive,
              danger: item.danger,
              decorator,
              slug,
            },
            body,
          )
        : h(
            ComposedModal,
            { open: true, "aria-label": "AI 모달", decorator, slug },
            h(ModalHeader, { title: "AI 모달", iconDescription: "닫기" }),
            h(ModalBody, null, body),
            item.footer === false
              ? null
              : h(ModalFooter, {
                  primaryButtonText: "확인",
                  secondaryButtonText: "취소",
                }),
          );
    return {
      ...item,
      semantic: modalAISemantic(renderToStaticMarkup(element)),
    };
  });
  const output = new URL(
    "./upstream/modal-ai-react-1.118.0-ssr.json",
    import.meta.url,
  );
  await writeFile(
    output,
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: pkg.gitHead,
        reactVersion: React.version,
        cases,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(fileURLToPath(output));
}
