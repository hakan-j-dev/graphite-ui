import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { aiLabelSemantic } from "./ai-label-reference.mjs";

export const tagAIReferenceCases = [
  { mode: "decorator", props: {} },
  { mode: "slug", props: {} },
  { mode: "both", props: {} },
  { mode: "none", props: {} },
  ...["sm", "default", "lg"].map((size) => ({
    mode: "decorator",
    props: { size },
  })),
  { mode: "decorator", props: { filter: true } },
  { mode: "decorator", props: { disabled: true, filter: true } },
  ...["selectable", "filter", "operational"].map((kind) => ({
    mode: "decorator",
    props: { class: `cds--tag--${kind}` },
  })),
];
export function tagAISemantic(html) {
  const root = /class="[^"]*(?:cds--ai-label|cf-ai-label)(?:\s|")/.test(html);
  if (!root) return { hasAI: false };
  const semantic = aiLabelSemantic(html);
  return {
    hasAI: true,
    inline: /(?:cds--ai-label|cf-ai-label)__button--inline(?:\s|")/.test(html),
    small:
      /(?:cds--ai-label|cf-ai-label)__button--sm(?:\s|")/.test(html) ||
      /type-ai-label-inline-small/.test(html),
    button: semantic.button,
    toggletip: semantic.toggletip,
    linkedContent: semantic.linkedContent,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const require = createRequire(resolve(process.argv[2], "package.json"));
  const pkg = JSON.parse(
    await readFile(require.resolve("@carbon/react/package.json"), "utf8"),
  );
  if (pkg.version !== "1.118.0")
    throw new Error("고정 @carbon/react 1.118.0 원본이 필요합니다.");
  const React = require("react"),
    h = React.createElement;
  const { renderToStaticMarkup } = require("react-dom/server");
  const Tag = require("@carbon/react/lib/components/Tag/Tag.js").default;
  const {
    AILabel,
    AILabelContent,
  } = require("@carbon/react/lib/components/AILabel/index.js");
  const cases = tagAIReferenceCases.map((item) => {
    const props = { ...item.props, id: "tag-ai-contract" };
    if (props.class) {
      props.className = props.class;
      delete props.class;
    }
    if (props.size === "default") props.size = "md";
    const ai = h(
      AILabel,
      { size: "xl", kind: "default", textLabel: "생성", slugLabel: "설명" },
      h(AILabelContent, null, h("p", null, "AI 분류 근거")),
    );
    const older = h(
      AILabel,
      { size: "lg", aiText: "이전 AI", slugLabel: "이전 설명" },
      h(AILabelContent, null, "이전 본문"),
    );
    const html = renderToStaticMarkup(
      h(
        Tag,
        {
          ...props,
          decorator: item.mode === "none" ? undefined : ai,
          slug: ["slug", "both"].includes(item.mode) ? older : undefined,
        },
        "AI 분류",
      ),
    );
    return { ...item, semantic: tagAISemantic(html) };
  });
  await writeFile(
    new URL("./upstream/tag-ai-react-1.118.0-ssr.json", import.meta.url),
    JSON.stringify(
      {
        source: "@carbon/react",
        version: pkg.version,
        gitHead: "44f90d8d6b24889af06cee1422ceb37f58e40bed",
        cases,
      },
      null,
      2,
    ) + "\n",
  );
}
