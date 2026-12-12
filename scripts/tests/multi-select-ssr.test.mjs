import assert from "node:assert/strict";
import { readFile, writeFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { parse } from "svelte/compiler";
import {
  multiSelectSemantic,
  multiSelectSSRCases,
} from "../../references/carbon-reference/multi-select-reference.mjs";
const root = fileURLToPath(new URL("../../", import.meta.url));
const referenceRoot = process.env.CAREFLOW_REFERENCE_ROOT ?? root;
async function environment(run) {
  const temporary = await mkdtemp(join(tmpdir(), "careflow-multiselect-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(referenceRoot, "src/lib") } },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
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
    await run({ temporary, server, render });
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
}
test("MultiSelect SSR은 고정 원본의 의미 속성을 유지하고 실제 선택 컨트롤의 오류 상태를 보강한다", async () =>
  environment(async ({ temporary, server, render }) => {
    const resultPaths = [];
    for (const original of [true, false]) {
      const path = original
        ? join(
            referenceRoot,
            "references/carbon-reference/node_modules/carbon-components-svelte/src/MultiSelect/MultiSelect.svelte",
          )
        : join(root, "src/lib/multi-select/MultiSelect.svelte");
      const pathFixture = join(temporary, `Probe-${original}.svelte`);
      const slots = original
        ? `<svelte:fragment slot="labelChildren"><strong>Custom label</strong></svelte:fragment><svelte:fragment slot="group" let:group let:items><span>{group}: {items.length}</span></svelte:fragment><span>{item.text}: {index}/{selected}/{highlighted}</span>`
        : `{#snippet labelChildren()}<strong>Custom label</strong>{/snippet}{#snippet group({group,items})}<span>{group}: {items.length}</span>{/snippet}{#snippet children({item,index,selected,highlighted})}<span>{item.text}: {index}/{selected}/{highlighted}</span>{/snippet}`;
      const script = `<script>import Control from ${JSON.stringify(path)};export let controlProps={};let selectedIds=controlProps.selectedIds??[];let value=controlProps.value??"";let open=controlProps.open??false;let highlightedId=controlProps.highlightedId??null;let sortedItems=[];</script>`;
      const control = `{#if controlProps.custom}<Control {...controlProps} bind:selectedIds bind:value bind:open bind:highlightedId bind:sortedItems ${original ? "let:item let:index let:selected let:highlighted" : ""}>${slots}</Control>{:else}<Control {...controlProps} bind:selectedIds bind:value bind:open bind:highlightedId bind:sortedItems />{/if}<output data-multiselect-binding>{JSON.stringify({selectedIds,value,open,highlightedId,sortedItems})}</output>`;
      await writeFile(pathFixture, script + control);
      resultPaths.push((await server.ssrLoadModule(pathFixture)).default);
    }
    for (const [index, props] of multiSelectSSRCases.entries()) {
      const controlProps = { ...props, id: "multiselect-contract" };
      const expected = render(resultPaths[0], { props: { controlProps } }).body;
      const actual = render(resultPaths[1], { props: { controlProps } }).body;
      try {
        const original = multiSelectSemantic(expected);
        if (props.invalid && !props.disabled && !props.readonly) {
          assert.ok(original.field);
          assert.equal(original.field["aria-invalid"], undefined);
          original.field["aria-invalid"] = "true";
        }
        // 부모가 비활성이면 열려 있던 옵션과 native 체크박스도 선택할 수 없다.
        if (props.disabled) {
          for (const option of original.options) {
            option.attrs["aria-disabled"] = "true";
            if (option.checkbox) option.checkbox.disabled = "";
          }
        }
        assert.deepEqual(multiSelectSemantic(actual), original);
      } catch (error) {
        await writeFile("/tmp/careflow-multiselect-expected.html", expected);
        await writeFile("/tmp/careflow-multiselect-actual.html", actual);
        throw new Error(`MultiSelect case${index}: ${JSON.stringify(props)}`, {
          cause: error,
        });
      }
    }
    for (const name of ["MultiSelectSkeleton", "FluidMultiSelectSkeleton"]) {
      const source = join(
        referenceRoot,
        "references/carbon-reference/node_modules/carbon-components-svelte/src/MultiSelect",
        name + ".svelte",
      );
      const own = join(root, "src/lib/multi-select", name + ".svelte");
      const Original = (await server.ssrLoadModule(source)).default,
        Ported = (await server.ssrLoadModule(own)).default;
      for (const props of [
        {},
        { id: "skeleton", title: "native", "data-native": "skeleton" },
      ])
        assert.deepEqual(
          multiSelectSemantic(render(Ported, { props }).body),
          multiSelectSemantic(render(Original, { props }).body),
        );
    }
    console.log(
      `${multiSelectSSRCases.length} states + Skeleton4 native states`,
    );
  }));
test("그룹 순서·선택 올리기·혼합 행의 계산은 고정 원본과 같다", async () =>
  environment(async ({ server }) => {
    const Original = await server.ssrLoadModule(
      join(
        referenceRoot,
        "references/carbon-reference/node_modules/carbon-components-svelte/src/ListBox/menu-groups.js",
      ),
    );
    const Ported = await server.ssrLoadModule(
      join(root, "src/lib/multi-select/multi-select-groups.ts"),
    );
    function semantic(rows) {
      return {
        rows: rows.rows.map((row) =>
          typeof row.id === "symbol"
            ? { group: row.group, items: row.items.map((item) => item.id) }
            : row.id,
        ),
        itemIndexByRow: rows.itemIndexByRow,
        rowIndexByItem: rows.rowIndexByItem,
        groupIndexByRow: rows.groupIndexByRow,
        headers: rows.headers.map((header) => ({
          group: header.group,
          items: header.items.map((item) => item.id),
        })),
      };
    }
    let vectors = 0;
    for (const count of [0, 1, 2, 4, 20, 121])
      for (const sort of [false, true])
        for (const selected of [false, true]) {
          const entries = Array.from({ length: count }, (_, index) => ({
            id: index,
            text: `Entry ${count - index}`,
            group:
              index % 5 === 0 ? undefined : ["A", "B", "A", "C"][index % 4],
            checked: selected && index % 3 === 0,
          }));
          const compare = sort
            ? (a, b) => a.text.localeCompare(b.text)
            : undefined;
          const a = Original.orderByGroup(
              [...entries],
              (item) => item.group,
              compare,
            ),
            b = Ported.orderByGroup(
              [...entries],
              (item) => item.group,
              compare,
            );
          assert.deepEqual(b, a);
          assert.deepEqual(
            Ported.hoistWithinGroups(b, (item) => item.checked),
            Original.hoistWithinGroups(a, (item) => item.checked),
          );
          const ar = Original.createGroupRows()(a),
            br = Ported.createGroupRows()(b);
          assert.deepEqual(semantic(br), semantic(ar));
          for (const start of [0, 1, 3, Math.max(0, ar.rows.length - 3)]) {
            const normalize = (runs) =>
              runs.map((run) => ({
                start: run.start,
                groupIndex: run.groupIndex,
                rows: run.rows.map((row) =>
                  typeof row.id === "symbol" ? `group:${row.group}` : row.id,
                ),
              }));
            assert.deepEqual(
              normalize(
                Ported.splitGroupRuns(
                  br.rows.slice(start, start + 7),
                  start,
                  br,
                ),
              ),
              normalize(
                Original.splitGroupRuns(
                  ar.rows.slice(start, start + 7),
                  start,
                  ar,
                ),
              ),
            );
            vectors++;
          }
        }
    console.log(`${vectors} grouped window vectors`);
  }));
test("고정 MultiSelect의 모든 공개 속성과 clear 메서드를 선언한다", async () => {
  const original = parse(
    await readFile(
      join(
        referenceRoot,
        "references/carbon-reference/node_modules/carbon-components-svelte/src/MultiSelect/MultiSelect.svelte",
      ),
      "utf8",
    ),
    { modern: true },
  );
  const source = await readFile(
    join(root, "src/lib/multi-select/MultiSelect.svelte"),
    "utf8",
  );
  const ported = parse(source, { modern: true });
  const sourceProps = original.instance.content.body
    .filter(
      (node) =>
        node.type === "ExportNamedDeclaration" &&
        node.declaration?.kind === "let",
    )
    .flatMap((node) =>
      node.declaration.declarations.map((decl) => decl.id.name),
    );
  const props = ported.instance.content.body
    .find(
      (node) =>
        node.type === "VariableDeclaration" &&
        node.declarations.some(
          (decl) =>
            decl.init?.type === "CallExpression" &&
            decl.init.callee.name === "$props",
        ),
    )
    .declarations[0].id.properties.filter((prop) => prop.type === "Property")
    .map((prop) => prop.key.name ?? prop.key.value);
  assert.deepEqual(
    sourceProps.filter((name) => !props.includes(name)),
    [],
  );
  assert.match(source, /export async function clear\(options/);
  console.log(`${sourceProps.length} pinned props and clear()`);
});
