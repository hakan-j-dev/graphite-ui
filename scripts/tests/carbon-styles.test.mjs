import assert from "node:assert/strict";
import test from "node:test";
import {
  assertCarbonReferences,
  assertCarbonStyles,
} from "../check-carbon-styles.mjs";

const css =
  ".example { color: var(--cds-text-primary); background: var(--cds-button-primary); }";
const policy = {
  roles: {
    ".example": {
      color: "var(--cds-text-primary)",
      background: "var(--cds-button-primary)",
    },
  },
};
const check = (value) => assertCarbonStyles(value, undefined, policy);
test("Carbon의 원본 토큰과 등록한 역할을 사용한다", () => check(css));
test("실제 토큰이어도 다른 역할의 조합을 거절한다", () =>
  assert.throws(() =>
    check(
      css.replace(
        "color: var(--cds-text-primary)",
        "color: var(--cds-text-inverse)",
      ),
    ),
  ));
test("원시 색상과 미등록 역할을 거절한다", () =>
  assert.throws(() => check(`${css}\n.unknown { color: #fff; }`)));
test("미등록 Carbon 토큰을 거절한다", () =>
  assert.throws(() => check(`${css}\n.bad { padding: var(--cds-missing); }`)));
test("원본 토큰 덮어쓰기를 거절한다", () =>
  assert.throws(() => check(`${css}\n:root { --cds-background: red; }`)));
test("필수 역할 매핑이 빠지면 거절한다", () =>
  assert.throws(() =>
    check(css.replace("background: var(--cds-button-primary);", "")),
  ));

test("제거한 이전 Carbon 별칭을 참조하면 거절한다", () => {
  for (const token of ["--cds-ui-01", "--cds-text-01", "--cds-interactive-01"])
    assert.throws(
      () => assertCarbonReferences(`.old { color: var(${token}); }`),
      /없는 토큰/,
    );
});

test("글자와 크기 CSS에서도 생성하지 않은 Carbon 토큰 참조를 거절한다", () => {
  const tokens = new Set(["--cds-size-lg"]);
  assertCarbonReferences(
    ":root { --cf-control-size: var(--cds-size-lg); }",
    tokens,
  );
  assert.throws(() =>
    assertCarbonReferences(
      ":root { --cf-icon-size: var(--cds-icon-size-missing); }",
      tokens,
    ),
  );
});
