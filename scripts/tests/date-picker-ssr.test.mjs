import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// 날짜·시간 입력의 최초 서버 계약과 locale 순서를 고정 원본에 대조한다.
test("DatePicker와 TimePicker의 서버 입력·상태 계약은 고정 원본과 같다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-date-picker-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(root, "src/lib") } },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: {
      noExternal: [
        "svelte",
        "carbon-icons-svelte",
        "carbon-components-svelte",
        "@carbon/motion",
      ],
    },
  });
  const attributes = (html) =>
    [...html.matchAll(/<(input|select)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g)].map(
      ([, tag, raw]) => ({
        tag,
        ...Object.fromEntries(
          [...raw.matchAll(/\s([\w-]+)(?:="([^"]*)")?/g)]
            .filter(([, key]) => !["class", "style"].includes(key))
            .map(([, key, value]) => [key, value ?? true]),
        ),
      }),
    );
  const text = (html) =>
    html
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    for (const family of ["DatePicker", "TimePicker"]) {
      for (const source of [false, true]) {
        const base = source
          ? join(
              root,
              "references/carbon-reference/node_modules/carbon-components-svelte/src",
              family,
            )
          : join(
              root,
              "src/lib",
              family === "DatePicker" ? "date-picker" : "time-picker",
            );
        const helper =
          family === "DatePicker" ? "DatePickerInput" : "TimePickerSelect";
        const item = source
          ? join(
              root,
              "references/carbon-reference/node_modules/carbon-components-svelte/src/Select/SelectItem.svelte",
            )
          : join(root, "src/lib/select/SelectItem.svelte");
        const body =
          family === "DatePicker"
            ? `<Picker {...props}><Input id="test-date-from" name="date" labelText="날짜" helperText="도움말" {...input}/>{#if props.datePickerType==="range"}<Input id="test-date-to" name="dateTo" labelText="종료 날짜" {...input}/>{/if}</Picker>`
            : `<Picker {...props} id="test-time" name="time" labelText="시간" helperText="도움말"><Input id="test-period" name="period" labelText="오전 오후" value="PM"><Item value="AM"/><Item value="PM"/></Input><Input id="test-zone" name="zone" labelText="시간대" value={9}><Item value={0} text="UTC"/><Item value={9} text="KST"/></Input></Picker>`;
        await writeFile(
          join(cacheDir, `${family}${source ? "Source" : "Port"}.svelte`),
          `<script>import Picker from ${JSON.stringify(join(base, family + ".svelte"))};import Input from ${JSON.stringify(join(base, helper + ".svelte"))};${family === "TimePicker" ? `import Item from ${JSON.stringify(item)};` : ""}let {props,input={}}=$props();</script>${body}`,
        );
      }
      const { default: Port } = await server.ssrLoadModule(
        join(cacheDir, `${family}Port.svelte`),
      );
      const { default: Source } = await server.ssrLoadModule(
        join(cacheDir, `${family}Source.svelte`),
      );
      const cases =
        family === "DatePicker"
          ? [
              ...[
                "simple",
                "single",
                "range",
                "month",
                "year",
                "week",
                "multiple",
              ].map((datePickerType) => ({
                props: {
                  datePickerType,
                  value: "10/15/2026",
                  valueFrom: "10/12/2026",
                  valueTo: "10/16/2026",
                },
                input: {},
              })),
              { props: { fluid: true, datePickerType: "range" }, input: {} },
              ...[
                {
                  invalid: true,
                  invalidText: "오류",
                  warn: true,
                  warnText: "주의",
                },
                { warn: true, warnText: "주의" },
                { invalid: true, invalidText: "오류", disabled: true },
                { warn: true, warnText: "주의", readonly: true },
                { size: "sm" },
                { size: "xl" },
              ].map((input) => ({
                props: { datePickerType: "single" },
                input,
              })),
            ]
          : [
              {},
              ...[
                {
                  invalid: true,
                  invalidText: "오류",
                  warn: true,
                  warnText: "주의",
                },
                { warn: true, warnText: "주의" },
                { invalid: true, invalidText: "오류", disabled: true },
                { warn: true, warnText: "주의", readonly: true },
                { size: "sm" },
                { size: "xl" },
                { fluid: true },
                { fluid: true, invalid: true, invalidText: "오류" },
                { fluid: true, warn: true, warnText: "주의" },
              ].map((props) => ({ props })),
            ];
      for (const { props = {}, input = {} } of cases) {
        const own = render(Port, { props: { props, input } }).body;
        const source = render(Source, { props: { props, input } }).body;
        assert.deepEqual(
          attributes(own),
          attributes(source),
          `${family} 입력 속성 ${JSON.stringify({ props, input })}`,
        );
        assert.equal(
          text(own),
          text(source),
          `${family} 설명과 레이블 ${JSON.stringify({ props, input })}`,
        );
      }
    }
    const { isMonthBeforeYear } = await server.ssrLoadModule(
      "/src/lib/date-picker/locale.ts",
    );
    for (const locale of [
      "en-US",
      "ko-KR",
      "ja-JP",
      "hu-HU",
      "invalid_locale",
    ]) {
      let expected = true;
      try {
        const parts = new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "long",
        }).formatToParts(new Date(2000, 0, 1));
        expected =
          parts.findIndex((p) => p.type === "month") <
          parts.findIndex((p) => p.type === "year");
      } catch {
        // 고정 원본도 인식하지 못하는 locale은 월 우선으로 처리한다.
      }
      assert.equal(isMonthBeforeYear(locale), expected, locale);
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
