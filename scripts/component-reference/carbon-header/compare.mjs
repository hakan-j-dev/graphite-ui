// 실제 CSS와 키보드 상태를 비교한다. 원본끼리 기준이 다른 조합은 근거를 결과 화면에 남긴다.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const dir = "output/playwright/carbon-header/";
const read = (path) => JSON.parse(readFileSync(dir + path + ".json", "utf8"));
const hasBefore = existsSync(dir + "before/pixels.json");
const modes = ["global", "nav", "default", "action", "search"];
function load(folder) {
  const pairs = [];
  for (const mode of modes) {
    const kind = ["action", "search"].includes(mode) ? "svelte" : "react";
    const reference = read(folder + mode + "-" + kind);
    const actual = read(folder + mode + "-graphite");
    for (const source of [reference, actual])
      assert.deepEqual(source.errors, []);
    assert.deepEqual(
      reference.samples.map((r) => r.key),
      actual.samples.map((r) => r.key),
    );
    reference.samples.forEach((r, i) => pairs.push([r, actual.samples[i]]));
  }
  return pairs;
}
const normalizeShadow = (value) =>
  value.replace(/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(?:, )?/g, "") || "none";

// 계산 스타일의 sRGB 색을 사용한다. 반투명 hover는 실제 헤더 배경 위에 합성한다.
function contrast(metric, header) {
  const parse = (color) => color.match(/[0-9.]+/g).map(Number);
  const bg = parse(header.background);
  const overlay = parse(metric.background);
  const opacity = overlay[3] ?? 1;
  const blended = bg
    .slice(0, 3)
    .map((v, i) => overlay[i] * opacity + v * (1 - opacity));
  const luminance = (rgb) =>
    rgb.slice(0, 3).reduce((acc, value, i) => {
      const c = value / 255;
      return (
        acc +
        [0.2126, 0.7152, 0.0722][i] *
          (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  const a = luminance(parse(metric.color)),
    b = luminance(blended);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function compare(folder) {
  const pairs = load(folder);
  const pixels = read(folder + "pixels");
  const output = [];
  for (const [reference, actual] of pairs) {
    const { key, mode, theme, width, state, kind } = reference;
    const original = (mode, state) =>
      pairs.find(([r]) => r.key === [mode, theme, width, state].join("-"))[0]
        .metrics;
    const data = {
      key,
      mode,
      theme,
      width,
      state,
      kind,
      source: folder + reference.file,
      image: folder + actual.file,
      metrics: [reference.metrics, actual.metrics],
      errors: [],
      notes: [],
      pixels: pixels[key],
      checked: 0,
    };
    const check = (component, property, expected, received, reason) => {
      if (reason) data.notes.push([component, property, reason]);
      data.checked++;
      if (expected !== received)
        data.errors.push([component, property, expected, received]);
    };
    for (const [name, value] of Object.entries(reference.frame))
      check("header", name, value, actual.frame[name]);
    check("header", "overflow", 0, actual.frame.overflow);
    for (const [name, m] of Object.entries(reference.metrics)) {
      const n = actual.metrics[name];
      assert.ok(m, key + " " + name + " 원본 없음");
      if (!n) {
        check(name, "present", true, false);
        continue;
      }
      // 웹 Sub-menu Selected 색상, 검색 레이블·포커스와 좁은 헤더의 조합 계약을 먼저 판정한다.
      const overrides = {};
      const mobileSearch =
        mode === "search" &&
        width < 672 &&
        ["results", "cleared"].includes(state);
      if (mode === "nav" && state === "dropdown" && name === "dropdown") {
        const primary =
          theme === "g100" ? "rgb(244, 244, 244)" : "rgb(22, 22, 22)";
        overrides.color = overrides.fill = primary;
        overrides.background =
          theme === "g100" ? "rgb(38, 38, 38)" : "rgb(244, 244, 244)";
        data.notes.push([
          name,
          "color",
          "웹 Sub-menu Selected의 layer, text-primary, icon-primary 적용. React는 secondary",
        ]);
      }
      if (name === "search") {
        overrides.text = "검색";
        if (state === "escape") {
          overrides.focus = true;
          overrides.border =
            theme === "g100" ? "rgb(255, 255, 255)" : "rgb(15, 98, 254)";
          overrides.outline = "solid";
        }
        data.notes.push([
          name,
          "text",
          "검색 이름은 labelText를 사용하고 Escape로 접으면 실행 버튼에 포커스를 복원",
        ]);
      }
      if (mobileSearch && name === "brand") overrides.height = 0;
      const compareProps = (keys) => {
        for (const k of keys) {
          assert.notEqual(
            m[k],
            undefined,
            key + " 원본 측정 누락 " + name + "." + k,
          );
          check(name, k, overrides[k] ?? m[k], n[k]);
        }
      };
      compareProps([
        "height",
        "y",
        "iconWidth",
        "iconHeight",
        "fill",
        "focus",
        "disabled",
        "expanded",
        "pressed",
        "text",
      ]);
      // Svelte와 v11의 제품명 여백 차이는 줄어든 입력 폭과 결과 목록 폭에 동일하게 반영되어야 한다.
      if (mobileSearch) {
        const [left, size] = {
          brand: [0, 0],
          search: [0, 48],
          input: [48, width - 96],
          result: [1, width - 2],
        }[name];
        check(
          name,
          "x",
          left,
          n.x,
          "좁은 헤더는 검색을 열면 제품명과 탐색 버튼을 숨기고 전역 도구 앞의 폭 사용",
        );
        check(name, "width", size, n.width);
      } else if (mode === "search" && ["results", "cleared"].includes(state)) {
        const desktopBrand = pairs.find(
          ([r]) =>
            r.mode === "global" &&
            r.theme === theme &&
            r.width === 1280 &&
            r.state === "base",
        )[0].metrics.brand;
        const gap =
          folder === "before/"
            ? original("global", "base").brand.width - desktopBrand.width
            : actual.metrics.brand.width - reference.metrics.brand.width;
        if (Number.isFinite(gap) && name !== "brand") {
          check(
            name,
            "x",
            m.x + gap,
            n.x,
            "같은 화면에서 측정한 제품명 폭 차이를 반영",
          );
          check(
            name,
            "width",
            m.width - (name === "search" ? 0 : gap),
            n.width,
          );
        } else if (name === "brand") {
          check(
            name,
            "width",
            original("global", "base").brand.width,
            n.width,
            "v11 제품명",
          );
        } else compareProps(["width", "x"]);
      } else if (mode === "action" && name !== "panel") {
        if (name === "text" && n.focus) {
          check(
            name,
            "width",
            original("action", "base").text.width,
            n.width,
            "포커스 테두리가 굵어져도 기본 너비와 옆 도구 위치 유지. Svelte는 2px 늘어남",
          );
        } else if (name === "mixed") {
          check(
            name,
            "width",
            true,
            Math.abs(m.width - n.width) <= 1,
            "한글 공백의 소수점 너비가 달라 반올림 오차 1px까지 허용",
          );
        } else compareProps(["width"]);
        check(name, "left", true, Math.abs(m.x - n.x) <= 1);
      } else compareProps(["width", "x"]);
      if (mode === "default") {
        check(name, "current", "true", m.current);
        check(
          name,
          "current",
          "page",
          n.current,
          "React isCurrentPage는 true, Svelte isSelected는 page",
        );
        check(
          name,
          "color",
          original("nav", "base").current.color,
          n.color,
          "같은 page 설정끼리 비교",
        );
      } else {
        compareProps(["current"]);
        if (["text", "mixed"].includes(name)) {
          const ratio = contrast(n, actual.frame);
          n.contrast = ratio.toFixed(2);
          m.contrast = contrast(m, reference.frame).toFixed(2);
          check(name, "contrast", true, ratio >= 4.5);
          check(
            name,
            "color",
            original("global", "base").brand.color,
            n.color,
            "본문과 같은 글자색을 상속하는 Svelte 결함을 피하고 헤더의 기본 글자색을 사용",
          );
        } else if (
          !["global", "disabled", "menu", "icon", "search", "nav"].includes(
            name,
          )
        )
          compareProps(["color"]);
      }
      if (
        !["menu", "disabled", "global", "icon", "search", "nav"].includes(name)
      ) {
        compareProps(["weight"]);
        if (mode === "action" && name === "panel")
          check(
            name,
            "font",
            original("global", "open").panel.font,
            n.font,
            "v11 패널",
          );
        else compareProps(["font"]);
      }
      if (
        ["textHover", "hover"].includes(state) &&
        ["action", "search"].includes(mode)
      ) {
        check(
          name,
          "background",
          original("global", "hover").global.background,
          n.background,
          "v11의 헤더 hover 토큰",
        );
      } else if (mode === "action" && name === "text" && state === "open") {
        check(
          name,
          "background",
          original("global", "open").global.background,
          n.background,
          "v11 열린 버튼",
        );
      } else if (name === "result") {
        check(
          name,
          "background",
          theme === "g100" ? "rgb(51, 51, 51)" : "rgb(232, 232, 232)",
          n.background,
          "v11 layer-hover",
        );
      } else compareProps(["background"]);
      if (name !== "nav" && !(name === "search" && state === "cleared"))
        compareProps(["border", "outline"]);
      check(
        name,
        "shadow",
        normalizeShadow(m.shadow),
        normalizeShadow(n.shadow),
      );
      if (!folder && name === "brand") compareProps(["rendering", "smoothing"]);
      if (!folder && name === "panel" && mode === "global")
        compareProps(["line"]);
      if (!["action", "search"].includes(mode)) compareProps(["transition"]);
      if (
        (mode === "action" && name !== "panel") ||
        ["input", "result"].includes(name)
      )
        compareProps(["transition"]);
    }
    assert.ok(data.pixels, key + " 픽셀 측정 누락");
    if (mode === "search" && ["hover", "cleared"].includes(state) && !folder) {
      const hover = state === "hover";
      if (hover)
        data.alternate = read("search-react").samples.find(
          (r) => r.key === key,
        ).file;
      check(
        "search",
        "searchPositioned",
        0,
        data.pixels.searchPositioned,
        hover
          ? "IBM 전역 버튼의 검색 아이콘과 같은 배경입니다. Svelte 검색은 아래 여백이 2px라 아이콘이 1px 높습니다. 그 위치를 맞춘 뒤 48×48px을 다시 비교했습니다."
          : "제품명 너비에 따라 변한 검색 버튼 위치를 맞춘 뒤 48×48px을 다시 비교했습니다.",
      );
    }
    for (const [name, changed] of Object.entries(data.pixels.controls)) {
      if (
        (name === "dropdown" && state === "dropdown") ||
        (name === "search" && state === "escape")
      ) {
        data.notes.push([
          name,
          "pixels",
          "색상과 포커스 차이를 위 웹 규격으로 검사. 원본 픽셀 차이는 별도 기록",
        ]);
      } else if (name === "search" && ["hover", "cleared"].includes(state)) {
        data.notes.push([
          name,
          "pixels",
          "v11의 hover 색상과 제품명 여백 적용. Svelte 화면 차이는 별도 표시",
        ]);
      } else check(name, "pixels", 0, changed);
    }
    if (data.pixels.total > 0) {
      const note =
        mode === "default"
          ? "기본 선택 속성이 달라 글자 색상이 다릅니다."
          : mode === "global" && ["hover", "focus"].includes(state)
            ? "설명 풍선 가장자리에 픽셀 차이가 남습니다."
            : mode === "global" && state === "open"
              ? "패널 안의 글자 표시가 다릅니다."
              : mode === "nav" && state === "dropdown"
                ? "웹에서 지정한 펼친 메뉴의 글자와 아이콘 색 및 그림자 영역에 차이가 남습니다."
                : mode === "action"
                  ? "한글 공백 너비에 따라 아이콘과 문구가 1px 이동합니다. 어두운 배경의 문구와 선택 색상은 위 기준을 따릅니다."
                  : mode === "search" && state === "results"
                    ? "첫 검색 결과의 배경은 v11을 따릅니다. 검색 글자와 목록에도 차이가 남습니다."
                    : null;
      if (note) data.notes.push(["header", "pixels", note]);
    }
    output.push(data);
  }
  assert.equal(output.length, 152);
  return output;
}
const results = compare("");
const prior = hasBefore ? compare("before/") : [];
for (const item of results) {
  const before = prior.find((b) => b.key === item.key);
  if (before)
    item.before = {
      image: before.image,
      metrics: before.metrics[1],
      errors: before.errors,
      pixels: before.pixels,
    };
}
writeFileSync(dir + "results.json", JSON.stringify(results, null, 2) + "\n");
const images = {};
for (const r of results)
  for (const file of [r.source, r.image, r.before?.image, r.alternate].filter(
    Boolean,
  )) {
    images[file] =
      "data:image/png;base64," + readFileSync(dir + file).toString("base64");
  }
const template = readFileSync(
  new URL("./report.html", import.meta.url),
  "utf8",
);
writeFileSync(
  dir + "index.html",
  template.replace("/* 측정 */ null", () =>
    JSON.stringify({ results, images }),
  ),
);
const failed = results.filter((r) => r.errors.length);
console.log(
  "헤더 상태",
  results.length,
  "측정",
  results.reduce((n, r) => n + r.checked, 0),
  "실패",
  failed.length,
);
if (failed.length) {
  for (const r of failed.slice(0, 8)) console.error(r.key, r.errors);
  throw new Error("헤더 대조 실패. " + dir + "index.html을 확인하세요.");
}
