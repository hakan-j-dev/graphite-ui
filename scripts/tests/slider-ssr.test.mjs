import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createServer } from "vite";
import { svelte, vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// effect가 실행되지 않는 최초 서버 HTML에서도 입력·ARIA·트랙 값이 범위 안에 있어야 한다.
test("Slider 서버 렌더링은 범위와 두 값의 간격을 먼저 정규화한다", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const cacheDir = await mkdtemp(join(tmpdir(), "careflow-slider-ssr-"));
  const server = await createServer({
    root,
    configFile: false,
    cacheDir,
    publicDir: false,
    plugins: [svelte({ configFile: false, preprocess: vitePreprocess() })],
    resolve: { alias: { "#lib": join(root, "src/lib") } },
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    ssr: { noExternal: ["svelte", "carbon-icons-svelte"] },
  });
  try {
    const { render } = await server.ssrLoadModule("svelte/server");
    const { default: Slider } = await server.ssrLoadModule(
      "/src/lib/slider/Slider.svelte",
    );
    const { default: RangeSlider } = await server.ssrLoadModule(
      "/src/lib/slider/RangeSlider.svelte",
    );
    for (const [Component, props, expected] of [
      [Slider, { min: 20, max: 80 }, [20]],
      [Slider, { min: 20, max: 80, value: 95 }, [80]],
      [Slider, { min: 0, max: 1, step: 0.1, value: 0.35 }, [0.35]],
      [Slider, { min: 40, max: 40 }, [40]],
      [RangeSlider, { min: 20, max: 80 }, [20, 80]],
      [RangeSlider, { value: 80, valueUpper: 20 }, [20, 20]],
      [RangeSlider, { value: 60, valueUpper: 65, minGap: 20 }, [60, 80]],
      [RangeSlider, { value: 40, valueUpper: 60, minGap: 200 }, [0, 100]],
    ]) {
      const { body } = render(Component, { props });
      const values = [...body.matchAll(/aria-valuenow="([^"]+)"/g)].map(
        (match) => Number(match[1]),
      );
      const inputs = [
        ...body.matchAll(/<input\b[^>]*\bvalue="([^"]+)"[^>]*>/g),
      ].map((match) => Number(match[1]));
      assert.deepEqual(
        values,
        expected,
        `최초 ARIA 값: ${JSON.stringify(props)}`,
      );
      assert.deepEqual(
        inputs,
        expected,
        `최초 입력 값: ${JSON.stringify(props)}`,
      );
      assert.doesNotMatch(
        body,
        /scale[XY]\(-(?!0\))|scale[XY]\((?:NaN|Infinity)/,
        "정규화 전의 잘못된 트랙 비율을 출력하지 않는다",
      );
      assert.doesNotMatch(
        body,
        /cf-slider-value-tooltip|role="tooltip"/,
        "기본 표시에는 Tooltip wrapper를 추가하지 않는다",
      );
    }
    for (const [Component, props, values] of [
      [Slider, { value: 20 }, [20]],
      [Slider, { min: 20, max: 80, value: 95 }, [80]],
      [Slider, { value: 0.35, min: 0, max: 1, step: 0.1 }, [0.35]],
      [Slider, { value: 20, orientation: "vertical" }, [20]],
      [Slider, { value: 20, disabled: true }, [20]],
      [Slider, { value: 20, readonly: true }, [20]],
      [RangeSlider, { value: 20, valueUpper: 80 }, [20, 80]],
      [RangeSlider, { value: 80, valueUpper: 20 }, [20, 20]],
      [
        RangeSlider,
        { value: 20, valueUpper: 80, orientation: "vertical" },
        [20, 80],
      ],
      [RangeSlider, { value: 20, valueUpper: 80, disabled: true }, [20, 80]],
      [RangeSlider, { value: 20, valueUpper: 80, readonly: true }, [20, 80]],
    ]) {
      const { body } = render(Component, {
        props: {
          ...props,
          id: "hidden-slider",
          hideTextInput: true,
          formatValue: (value) => `${value}%`,
          helperText: "값 도움말",
          name: "lower",
          nameUpper: "upper",
        },
      });
      assert.equal(
        [...body.matchAll(/role="tooltip"/g)].length,
        values.length,
        "숨긴 입력의 핸들마다 값 설명을 제공한다",
      );
      assert.equal(
        [...body.matchAll(/role="tooltip"[^>]*aria-hidden="true"[^>]*hidden/g)]
          .length,
        values.length,
        "서버의 값 설명은 닫혀 있다",
      );
      assert.deepEqual(
        [...body.matchAll(/aria-valuenow="([^"]+)"/g)].map((match) =>
          Number(match[1]),
        ),
        values,
      );
      for (const value of values)
        assert.match(
          body,
          new RegExp(`>${value}%<`),
          "표시 함수가 서버 값 설명에 반영된다",
        );
      assert.equal(
        [...body.matchAll(/type="hidden"/g)].length,
        values.length,
        "숨긴 네이티브 입력의 폼 계약을 유지한다",
      );
      assert.match(
        body,
        /aria-describedby="(?:readonly-hidden-slider )?helper-hidden-slider"/,
        "기존 도움말·읽기 전용 설명 연결을 유지한다",
      );
    }
  } finally {
    await server.close();
    await rm(cacheDir, { recursive: true, force: true });
  }
});
