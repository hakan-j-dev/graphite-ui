import assert from "node:assert/strict";
import test from "node:test";
import * as port from "graphite-ui/field-status.js";
import * as source from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/utils/field-status.js";

test("공용 입력 상태 설명은 오류·경고·Fluid·설명 존재 조합에서 고정 원본과 일치한다", () => {
  let cases = 0;
  for (let flags = 0; flags < 2048; flags++) {
    const bit = (n) => !!(flags & (1 << n));
    const visibility = {
      invalid: bit(0),
      warn: bit(1),
      disabled: bit(2),
      readonly: bit(3),
    };
    assert.deepEqual(
      port.resolveValidationVisibility(visibility),
      source.resolveValidationVisibility(visibility),
    );
    const state = {
      ...source.resolveValidationVisibility(visibility),
      helperText: bit(4) ? "도움말" : "",
      invalidText: bit(5) ? "오류" : "",
      warnText: bit(6) ? "경고" : "",
      isFluid: bit(7),
      includeErrorId: bit(8),
      requireInvalidText: bit(9),
      requireWarnText: bit(10),
      errorId: "error-field",
      warnId: "warn-field",
      helperId: "helper-field",
    };
    for (const hideWarnWhenFluid of [false, true]) {
      assert.equal(
        port.resolveStatusDescribedBy({ ...state, hideWarnWhenFluid }),
        source.resolveStatusDescribedBy({ ...state, hideWarnWhenFluid }),
      );
      cases++;
    }
  }
  assert.equal(cases, 4096);
  const fallback = {
    helperId: "helper-fallback",
    errorId: "error-fallback",
    warnId: "warn-fallback",
    readonlyId: "readonly-fallback",
  };
  for (const id of [undefined, "", "field", "renamed"])
    for (const backup of [undefined, fallback])
      assert.deepEqual(
        port.buildFieldIds(id, backup),
        source.buildFieldIds(id, backup),
      );
  for (const ids of [
    [],
    [undefined, false, ""],
    ["own", null, "helper"],
    ["duplicate", "duplicate"],
  ])
    assert.equal(port.joinDescribedBy(...ids), source.joinDescribedBy(...ids));
});
