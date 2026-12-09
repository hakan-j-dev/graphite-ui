import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

test("선택 컨트롤의 서버 HTML은 초기 선택과 상태·설명 관계를 보존한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const temporary = await mkdtemp(join(tmpdir(), "careflow-choice-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir: join(temporary, "cache"),
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte", "@carbon/motion"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    for (const [name, props, match, absent] of [
      [
        "Checkbox",
        {
          id: "ssr-check",
          checked: true,
          labelText: "서버 체크",
          readonly: true,
        },
        /<input[^>]*checked/,
        /NaN|undefined/,
      ],
      [
        "Checkbox",
        {
          id: "ssr-error",
          invalid: true,
          invalidText: "서버 오류",
          labelText: "오류 체크",
        },
        /aria-describedby="error-ssr-error"/,
        /NaN|undefined/,
      ],
      ["CheckboxSkeleton", {}, /cf-checkbox-skeleton/, /<input/],
      [
        "RadioButton",
        {
          id: "ssr-radio",
          checked: true,
          labelText: "서버 라디오",
          readonly: true,
        },
        /aria-describedby="readonly-ssr-radio"/,
        /aria-readonly/,
      ],
      [
        "RadioButtonGroup",
        {
          id: "ssr-radiogroup",
          invalid: true,
          invalidText: "그룹 오류",
          legendText: "서버 그룹",
        },
        /role="radiogroup"/,
        /NaN|undefined/,
      ],
      ["RadioButtonSkeleton", {}, /cf-radio-button-skeleton/, /<input/],
    ]) {
      const { default: Component } = await server.ssrLoadModule(
        `/src/lib/${name.startsWith("Checkbox") ? "checkbox" : "radio-button"}/${name}.svelte`,
      );
      const { body } = render(Component, { props });
      assert.match(body, match, name);
      assert.doesNotMatch(body, absent, name);
    }
    const fixture = join(temporary, "Choice.svelte");
    await writeFile(
      fixture,
      `<script>
      import Checkbox from "${root}src/lib/checkbox/Checkbox.svelte";
      import CheckboxGroup from "${root}src/lib/checkbox/CheckboxGroup.svelte";
      import RadioButton from "${root}src/lib/radio-button/RadioButton.svelte";
      import RadioButtonGroup from "${root}src/lib/radio-button/RadioButtonGroup.svelte";
    </script>
    <CheckboxGroup selected={[0]} name="server-check" legendText="서버 체크 그룹"><Checkbox id="check-number" value={0} labelText="숫자"/><Checkbox id="check-string" value="0" labelText="문자"/></CheckboxGroup>
    <RadioButtonGroup selected={0} name="server-radio" legendText="서버 숫자 그룹"><RadioButton id="radio-number" value={0} labelText="숫자"/><RadioButton id="radio-string" value="0" labelText="문자"/></RadioButtonGroup>
    <CheckboxGroup id="ssr-group-helper" helperText="그룹 도움말"><Checkbox id="child-helper" helperText="자식 도움말"/></CheckboxGroup>
    <CheckboxGroup id="ssr-group-error" invalid invalidText="그룹 오류"><Checkbox id="child-error" invalidText="자식 오류"/></CheckboxGroup>
    <CheckboxGroup id="ssr-group-warn" warn warnText="그룹 경고"><Checkbox id="child-warn" warnText="자식 경고"/></CheckboxGroup>
    <RadioButtonGroup legendText="초기 자식 그룹"><RadioButton id="radio-first" value="first" labelText="첫째"/><RadioButton id="radio-second" value="second" checked labelText="둘째"/></RadioButtonGroup>`,
    );
    const { default: Fixture } = await server.ssrLoadModule(fixture);
    const { body } = render(Fixture);
    const inputs = new Map(
      [...body.matchAll(/<input\b[^>]*>/g)].map(([input]) => [
        input.match(/id="([^"]+)"/)?.[1],
        input,
      ]),
    );
    for (const id of ["check-number", "radio-number", "radio-second"])
      assert.match(inputs.get(id), /\schecked(?:\s|>|=)/, id);
    for (const id of ["check-string", "radio-string", "radio-first"])
      assert.doesNotMatch(inputs.get(id), /\schecked(?:\s|>|=)/, id);
    for (const [kind, child] of [
      ["helper", "child-helper"],
      ["error", "child-error"],
      ["warn", "child-warn"],
    ]) {
      assert.match(
        inputs.get(child),
        new RegExp(`${kind}-${child}`),
        "자식 설명 ID를 보존한다",
      );
      assert.match(
        body,
        new RegExp(`id="${kind}-${child}"`),
        "설명 대상 DOM을 보존한다",
      );
      assert.match(
        inputs.get(child),
        new RegExp(`${kind}-ssr-group-${kind}`),
        "실제 그룹 설명도 연결한다",
      );
    }
  } finally {
    await server.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
