import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
import test from "node:test";
import {
  checkGeneratedCss,
  checkSnapshot,
  createSnapshot,
  extractGrid,
  extractLayerSets,
  extractUiShellTypography,
  extractComponentUtilities,
  extractToastShadow,
  extractShapeIndicatorTypography,
  extractStatusTokens,
} from "../export-tokens.mjs";
import { generateRuntimeCss } from "../runtime-css.mjs";
import { readJson, referenceRoot, verifyPackageMetadata } from "../verify.mjs";

const require = createRequire(new URL("package.json", referenceRoot));

test("상태 표시의 전체 팔레트와 글자 선택은 원본을 보존하고 변경된 원본은 거부한다", async () => {
  const [shape, status] = await Promise.all([
    readFile(
      new URL(
        "node_modules/@carbon/styles/scss/components/shape-indicator/_shape-indicator.scss",
        referenceRoot,
      ),
      "utf8",
    ),
    readFile(
      new URL(
        "node_modules/@carbon/styles/scss/components/icon-indicator/_tokens.scss",
        referenceRoot,
      ),
      "utf8",
    ),
  ]);
  const snapshot = await createSnapshot();
  const light = {
    statusBlue: "#0043ce",
    statusGray: "#6f6f6f",
    statusGreen: "#24a148",
    statusOrange: "#ff832b",
    statusOrangeOutline: "#ba4e00",
    statusPurple: "#8a3ffc",
    statusRed: "#da1e28",
    statusYellow: "#f1c21b",
    statusYellowOutline: "#8e6a00",
  };
  const dark = {
    ...light,
    statusBlue: "#4589ff",
    statusGray: "#8d8d8d",
    statusGreen: "#42be65",
    statusOrangeOutline: "#ff832b",
    statusPurple: "#a56eff",
    statusRed: "#fa4d56",
    statusYellowOutline: "#f1c21b",
  };
  for (const theme of ["white", "g10", "g90", "g100"]) {
    assert.deepEqual(
      Object.fromEntries(
        Object.entries(snapshot.themes.values[theme].components).filter(
          ([name]) => name.startsWith("status"),
        ),
      ),
      theme === "white" || theme === "g10" ? light : dark,
    );
  }
  assert.equal(
    snapshot.typography.components.values.shapeIndicator12.fontSize,
    "0.75rem",
  );
  assert.equal(
    snapshot.typography.components.values.shapeIndicator14.fontSize,
    "0.875rem",
  );
  for (const size of [12, 14])
    assert.equal(
      snapshot.typography.components.values[`shapeIndicator${size}`].lineHeight,
      "unset",
    );
  assert.throws(
    () =>
      extractShapeIndicatorTypography(
        shape.replace("line-height: unset", "line-height: 1.5"),
        require("@carbon/type").styles,
      ),
    /원본 글자 규격/,
  );
  assert.throws(
    () =>
      extractStatusTokens(
        status.replaceAll("status.$status-purple", "status.$missing"),
        require("@carbon/themes").statusTokens,
      ),
    /원본을 읽을 수 없습니다/,
  );
});

test("알림과 상태 표시의 테마별 원본 토큰과 Toast 그림자를 생성한다", async () => {
  const snapshot = await createSnapshot();
  const css = generateRuntimeCss(snapshot);
  assert.equal(snapshot.themes.values.white.components.statusBlue, "#0043ce");
  assert.equal(snapshot.themes.values.g100.components.statusBlue, "#4589ff");
  assert.equal(snapshot.themes.values.white.components.statusGray, "#6f6f6f");
  assert.equal(snapshot.themes.values.g100.components.statusGray, "#8d8d8d");
  assert.equal(snapshot.themes.values.white.components.statusGreen, "#24a148");
  assert.equal(snapshot.themes.values.g100.components.statusGreen, "#42be65");
  assert.equal(
    snapshot.themes.values.white.components.notificationBackgroundError,
    "#fff1f1",
  );
  assert.equal(
    snapshot.themes.values.g100.components.notificationBackgroundError,
    "#262626",
  );
  assert.match(
    css["colors.css"],
    /--color-status-blue: var\(--cds-status-blue\)/,
  );
  assert.match(
    css["foundations.css"],
    /--cds-toast-notification-shadow: 0 2px 6px 0 rgb\(0, 0, 0, 0\.2\)/,
  );
  assert.throws(() => extractToastShadow("box-shadow: $changed;"), /원본 형식/);
});

test("필터 칩의 네 테마 색상과 고유 치수를 원본에서 생성한다", async () => {
  const snapshot = await createSnapshot();
  const { tagTokens } = require("@carbon/themes");
  for (const theme of ["white", "g10", "g90", "g100"])
    for (const [name, values] of Object.entries(tagTokens))
      assert.equal(
        snapshot.themes.values[theme].components[name],
        values[theme === "white" ? "whiteTheme" : theme],
      );
  const css = generateRuntimeCss(snapshot);
  assert.match(
    css["colors.css"],
    /--color-tag-background-gray: var\(--cds-tag-background-gray\)/,
  );
  assert.match(css["foundations.css"], /--cds-tag-size-sm: 1\.125rem;/);
  assert.match(css["foundations.css"], /--cds-tag-max-width: 13rem;/);
  assert.match(
    css["foundations.css"],
    /--cds-tag-close-spacing-sm: 0\.3125rem;/,
  );
  assert.match(css["foundations.css"], /--cds-tag-close-outline-padding: 1px;/);
});

test("화면 읽기 보조 스타일과 Popover 그림자를 원본에서 추출하고 잘못된 원본은 거부한다", async () => {
  const hidden = await readFile(
    new URL(
      "node_modules/@carbon/styles/scss/utilities/_visually-hidden.scss",
      referenceRoot,
    ),
    "utf8",
  );
  const popover = await readFile(
    new URL(
      "node_modules/@carbon/styles/scss/components/popover/_popover.scss",
      referenceRoot,
    ),
    "utf8",
  );
  const result = extractComponentUtilities(hidden, popover);
  assert.equal(result.utilities["carbon-visually-hidden"].margin, "-1px");
  assert.match(
    result.properties["--cds-popover-drop-shadow"],
    /var\(--cds-spacing-01\)/,
  );
  assert.equal(
    result.properties["--cds-definition-tooltip-offset"],
    "0.625rem",
  );
  assert.equal(result.properties["--cds-popover-caret-width"], "0.75rem");
  assert.equal(result.properties["--cds-popover-caret-height"], "0.375rem");
  assert.throws(
    () =>
      extractComponentUtilities(
        hidden,
        popover.replace("$popover-caret-height:", "$changed-height:"),
      ),
    /원본 치수/,
  );
  assert.throws(
    () =>
      extractComponentUtilities(
        hidden.replace("@mixin visually-hidden", "@mixin changed"),
        popover,
      ),
    /원본 형식/,
  );
  assert.throws(
    () =>
      extractComponentUtilities(
        hidden,
        popover.replace("$popover-drop-shadow:", "$changed:"),
      ),
    /원본 형식/,
  );
});

test("UI shell 고유 글자 규격은 SCSS를 읽고 원본 형식이 바뀌면 실패한다", async () => {
  const header = await readFile(
    new URL(
      "node_modules/@carbon/styles/scss/components/ui-shell/header/_header.scss",
      referenceRoot,
    ),
    "utf8",
  );
  const nav = await readFile(
    new URL(
      "node_modules/@carbon/styles/scss/components/ui-shell/side-nav/_side-nav.scss",
      referenceRoot,
    ),
    "utf8",
  );
  const result = extractUiShellTypography(header, nav);
  assert.equal(result.values.uiShellLabel.lineHeight, "1.25rem");
  assert.equal(result.values.uiShellLabel.letterSpacing, "0.1px");
  assert.equal(result.values.uiShellLabelRegular.fontWeight, 400);
  assert.throws(
    () =>
      extractUiShellTypography(
        header,
        nav.replace("font-size: convert.to-rem(14px)", "font-size: $changed"),
      ),
    /크기 형식/,
  );
  assert.throws(
    () =>
      extractUiShellTypography(
        header,
        nav.replace("line-height: 1.25rem", "line-height: 2rem"),
      ),
    /규격이 달라/,
  );
});

test("기준값 검사에서 값 변조와 누락을 찾고 포맷 차이는 허용한다", async (context) => {
  const directory = await mkdtemp(join(tmpdir(), "careflow-carbon-reference-"));
  context.after(() => rm(directory, { recursive: true, force: true }));
  const output = join(directory, "tokens.json");
  const snapshot = await createSnapshot();
  await writeFile(output, JSON.stringify(snapshot));
  await checkSnapshot(output, snapshot);

  const changed = structuredClone(snapshot);
  changed.themes.values.white.colors.textPrimary = "#123456";
  await writeFile(output, JSON.stringify(changed));
  await assert.rejects(
    checkSnapshot(output, snapshot),
    /기준값이 설치 원본과 다릅니다/,
  );

  const incomplete = structuredClone(snapshot);
  delete incomplete.typography.fluid;
  await writeFile(output, JSON.stringify(incomplete));
  await assert.rejects(
    checkSnapshot(output, snapshot),
    /기준값이 설치 원본과 다릅니다/,
  );

  await rm(output);
  await assert.rejects(
    checkSnapshot(output, snapshot),
    /기준값 파일이 없습니다/,
  );
});

test("lock integrity와 실제 설치 버전이 달라지면 실패한다", async () => {
  const name = "@carbon/themes";
  const installed = await readJson(
    new URL(`node_modules/${name}/package.json`, referenceRoot),
  );
  const lock = await readJson(new URL("package-lock.json", referenceRoot));
  const locked = lock.packages[`node_modules/${name}`];
  const verify = (installedLock, actual) =>
    verifyPackageMetadata(
      name,
      installed.version,
      installed.version,
      locked,
      installedLock,
      actual,
    );
  assert.doesNotThrow(() => verify(locked, installed));
  assert.throws(
    () => verify(locked, { ...installed, version: "0.0.0" }),
    /패키지 버전 불일치/,
  );
  assert.throws(
    () => verify({ ...locked, integrity: "sha512-changed" }, installed),
    /npm integrity/,
  );
  assert.throws(
    () =>
      verifyPackageMetadata(
        name,
        `^${installed.version}`,
        installed.version,
        locked,
        locked,
        installed,
      ),
    /정확한 의존성 버전/,
  );
});

test("Grid 원본을 읽지 못하거나 새 breakpoint가 생기면 실패한다", async () => {
  const source = await readFile(
    new URL("node_modules/@carbon/grid/scss/_config.scss", referenceRoot),
    "utf8",
  );
  assert.equal(extractGrid(source, 16).breakpoints.md.width, "42rem");
  assert.throws(
    () => extractGrid(source.replace("convert.to-rem(672px)", "42rem"), 16),
    /breakpoint 형식/,
  );
  assert.throws(
    () =>
      extractGrid(
        source.replace(
          "$grid-breakpoints: (",
          "$grid-breakpoints: (\n unknown: (columns: 4, margin: 0, width: convert.to-rem(400px)),",
        ),
        16,
      ),
    /breakpoint 형식/,
  );
});

test("런타임 CSS는 네 테마, 원본 Layer, 유동 글자 전환점과 Grid를 보존한다", async () => {
  const snapshot = await createSnapshot();
  const generated = generateRuntimeCss(snapshot);
  assert.match(
    generated["colors.css"],
    /@media \(prefers-color-scheme: dark\)/,
  );
  for (const theme of ["white", "g10", "g90", "g100"])
    assert.ok(generated["colors.css"].includes(`[data-theme="${theme}"]`));
  assert.match(
    generated["colors.css"],
    /--cds-border-subtle: var\(--cds-border-subtle-00\)/,
  );
  assert.match(generated["colors.css"], /--cds-field: var\(--cds-field-03\)/);
  assert.doesNotMatch(generated["type.css"], /undefined|NaN/);
  assert.match(generated["type.css"], /@utility type-fluid-heading-05/);
  assert.match(
    generated["type.css"],
    /--cds-fluid-heading-05-font-size: calc\(2rem \+ 0.25 \* \(\(100vw - 20rem\) \/ 22\)\)/,
  );
  for (const id of ["01", "02"])
    assert.ok(
      generated["type.css"].includes(
        `--cds-helper-text-${id}-font-weight: 400;`,
      ),
    );
  const points = [
    ...generated["type.css"].matchAll(/@media \(min-width: ([\d.]+)rem\)/g),
  ].map((match) => Number(match[1]));
  assert.deepEqual(points, [42, 66, 82, 99]);
  assert.match(generated["foundations.css"], /--breakpoint-md: 42rem/);
  assert.match(generated["foundations.css"], /--cds-size-xl: 4rem/);
  assert.match(generated["foundations.css"], /--cds-icon-size-02: 1.25rem/);
  assert.match(generated["foundations.css"], /@utility grid-2x-column/);
});

test("생성 CSS의 변조와 누락도 검사를 실패시킨다", async (context) => {
  const directory = await mkdtemp(join(tmpdir(), "careflow-carbon-css-"));
  context.after(() => rm(directory, { recursive: true, force: true }));
  const file = join(directory, "type.css");
  const generated = generateRuntimeCss(await createSnapshot())["type.css"];
  await writeFile(file, generated);
  await checkGeneratedCss(file, generated);
  await writeFile(
    file,
    generated.replace(
      "--cds-body-02-font-size: 1rem",
      "--cds-body-02-font-size: 9rem",
    ),
  );
  await assert.rejects(
    checkGeneratedCss(file, generated),
    /생성 CSS가 원본과 다릅니다/,
  );
  await rm(file);
  await assert.rejects(
    checkGeneratedCss(file, generated),
    /생성 CSS가 없습니다/,
  );
});

test("해석할 수 없는 Layer 원본 구조는 추측하지 않는다", () => {
  assert.throws(
    () => extractLayerSets("$-default-layer-sets: ( layer: (unexpected),\n);"),
    /Layer 토큰 집합 형식/,
  );
});

test("고정 행간은 웹 규격을 적용하고 비교용 IBM 배포 CSS 수치와 구분한다", async () => {
  const snapshot = await createSnapshot();
  const { fixed, fluid, browserSource, fontFamilies } = snapshot.typography;
  const source = await readFile(
    new URL(`node_modules/${browserSource}`, referenceRoot),
    "utf8",
  );
  const css = generateRuntimeCss(snapshot)["type.css"];
  const type = require("@carbon/type");
  const token = (key) =>
    source.match(new RegExp(`--cds-${key}:\\s*([^;]+);`))[1].trim();
  const changed = [];
  for (const [name, style] of Object.entries(fixed)) {
    const key =
      name.replace(/[A-Z]|[0-9]+/g, (part) => "-" + part.toLowerCase()) +
      "-line-height";
    assert.equal(style.lineHeight, Number(token(key)), name);
    if (style.lineHeight !== type.styles[name].lineHeight) changed.push(name);
    const expected =
      {
        heading06: 50 / 42,
        productiveHeading06: 50 / 42,
        heading07: 64 / 54,
        productiveHeading07: 64 / 54,
      }[name] ?? token(key);
    assert.ok(css.includes(`--cds-${key}: ${expected};`), name);
  }
  assert.deepEqual(changed, [
    "expressiveHeading01",
    "heading07",
    "productiveHeading07",
  ]);
  assert.equal(fontFamilies.mono, token("code-01-font-family"));
  assert.equal(fontFamilies.serif, token("quotation-01-font-family"));
  assert.equal(fluid.fluidQuotation01.fontFamily, fontFamilies.serif);
  assert.equal(fontFamilies.sans, type.fontFamilies.sans);
  assert.match(css, /--cds-body-01-font-family: var\(--font-sans\);/);
});
