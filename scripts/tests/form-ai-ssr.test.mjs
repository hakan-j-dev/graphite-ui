import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import test from "node:test";
import {
  formAISemantic,
  formAIReferenceCases,
} from "../../references/carbon-reference/form-ai-reference.mjs";

const draftRoot = fileURLToPath(new URL("../../", import.meta.url));
const projectRoot = process.env.CAREFLOW_REPO_ROOT ?? draftRoot;
const multiDraft = process.env.CAREFLOW_MULTI_DRAFT_ROOT;
const require = createRequire(join(projectRoot, "package.json"));
const { createServer } = await import(
  pathToFileURL(require.resolve("vite")).href
);
const { svelte, vitePreprocess } = await import(
  pathToFileURL(require.resolve("@sveltejs/vite-plugin-svelte")).href
);

test("Form AI 조합은 개별 decorator를 전달하고 원본 native·ARIA·AI 의미를 유지한다", async () => {
  const reference = JSON.parse(
    await readFile(
      new URL(
        "../../references/carbon-reference/upstream/form-ai-react-1.118.0-ssr.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  assert.equal(reference.version, "1.118.0");
  assert.equal(reference.gitHead, "44f90d8d6b24889af06cee1422ceb37f58e40bed");
  assert.deepEqual(
    reference.cases.map((item) =>
      Object.fromEntries(
        Object.entries(item).filter(([key]) => key !== "semantic"),
      ),
    ),
    formAIReferenceCases,
  );
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-form-ai-ssr-"));
  const server = await createServer({
    root: projectRoot,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [
      {
        name: "careflow-form-multi-draft-fallback",
        enforce: "pre",
        resolveId(source, importer) {
          if (!multiDraft || !importer?.startsWith(multiDraft)) return;
          const mainImporter = importer.replace(multiDraft, projectRoot);
          if (
            !source.startsWith(".") &&
            !source.startsWith("/") &&
            !source.startsWith("#")
          )
            return this.resolve(source, mainImporter, { skipSelf: true });
          if (!source.startsWith(".")) return;
          const candidate = resolve(dirname(importer), source);
          if (
            existsSync(candidate) ||
            existsSync(candidate.replace(/\.js$/, ".ts"))
          )
            return;
          return resolve(dirname(mainImporter), source);
        },
      },
      svelte({ configFile: false, preprocess: vitePreprocess() }),
    ],
    resolve: {
      alias: [
        ...(multiDraft
          ? [
              {
                find: /^#lib\/components\/ui\/MultiSelect\.svelte$/,
                replacement: join(
                  multiDraft,
                  "src/lib/multi-select/MultiSelect.svelte",
                ),
              },
            ]
          : []),
        { find: "#lib", replacement: join(projectRoot, "src/lib") },
      ],
    },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: {
      middlewareMode: true,
      hmr: false,
      ws: false,
      fs: {
        allow: [projectRoot, draftRoot, ...(multiDraft ? [multiDraft] : [])],
      },
    },
    ssr: {
      noExternal: [
        "svelte",
        "carbon-icons-svelte",
        "@carbon/motion",
        "@floating-ui/dom",
      ],
    },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: Probe } = await server.ssrLoadModule(
      `/@fs${join(draftRoot, "preview/FormAIContractProbe.svelte")}`,
    );
    for (const item of reference.cases) {
      const html = render(Probe, { props: item }).body;
      const actual = formAISemantic(html);
      assert.deepEqual(actual, item.semantic, JSON.stringify(item));
      const expectedAI =
        item.scope === "all" ? 9 : item.scope === "one" ? 1 : 0;
      assert.equal(
        actual.controls.filter((control) => control.ai.hasAI).length,
        expectedAI,
      );
      assert.equal(
        actual.controls.find((control) => control.field === "manual").ai.hasAI,
        false,
      );
      assert.equal(actual.forms, 1);
      assert.equal(actual.leaked, false);
      const native = formAISemantic(html, true);
      assert.deepEqual(
        native.brokenReferences,
        [],
        "모든 실제 이름·도움말·오류 링크 대상이 존재한다",
      );
      assert.deepEqual(native.duplicateIds, [], "폼 조합의 ID가 겹치지 않는다");
      for (const name of ["dropdown", "multi", "filterable"]) {
        const control = native.nativeControls.find(
          (node) => node.name === name,
        );
        assert.equal(control.tag, "input");
        assert.equal(control.type, "hidden");
        assert.equal(control.value, "original");
        assert.equal(control.disabled, !!item.disabled);
      }
      const combo = native.nativeControls.find((node) => node.name === "combo");
      assert.equal(combo.id, "form-ai-combo");
      assert.equal(combo.type, "text");
      assert.equal(combo.value, "AI 제안");
      const select = native.nativeControls.find(
        (node) => node.name === "select",
      );
      assert.equal(select.tag, "select");
      assert.equal(
        native.nativeControls.some((node) =>
          ["multiQuery", "filterableQuery"].includes(node.name),
        ),
        false,
        "검색용 다중 선택 입력은 선택의 native name을 중복 제출하지 않는다",
      );
      const description = html.match(
        /aria-describedby="(form-group-message-[^"]+)"/,
      )?.[1];
      assert.ok(
        description && html.includes(`id="${description}"`),
        "고정 Svelte의 그룹 설명 연결이 실제 메시지를 참조한다",
      );
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
