import assert from "node:assert/strict";
import test from "node:test";
import { floatingPosition } from "graphite-ui/floating-position.js";
import { floatingPosition as sourcePosition } from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/utils/floating-position.js";

test("부유 좌표는 고정 Svelte 원본의 방향·정렬·스크롤·간격 조합과 일치한다", () => {
  let count = 0;
  for (const [x, y, width, height] of [
    [5, 5, 16, 16],
    [350, 20, 32, 48],
    [80, 820, 160, 40],
    [1100, 750, 120, 56],
  ])
    for (const direction of ["top", "bottom", "left", "right"])
      for (const intrinsicAlign of ["start", "center", "end"])
        for (const intrinsicWidth of [false, true])
          for (const useFixedPosition of [false, true])
            for (const lockedDirection of [
              undefined,
              "top",
              "bottom",
              "left",
              "right",
            ])
              for (const gap of [0, 8, 13]) {
                const options = {
                  anchorRect: {
                    top: y,
                    bottom: y + height,
                    left: x,
                    right: x + width,
                    width,
                    height,
                  },
                  floatingRect: {
                    top: 0,
                    bottom: 120,
                    left: 0,
                    right: 240,
                    width: 240,
                    height: 120,
                  },
                  viewport: {
                    innerWidth: 1280,
                    innerHeight: 900,
                    scrollX: 14,
                    scrollY: 29,
                  },
                  direction,
                  intrinsicAlign,
                  intrinsicWidth,
                  useFixedPosition,
                  lockedDirection,
                  gapTop: gap,
                  gapBottom: gap + 1,
                  horizontalGapLeft: gap + 2,
                  horizontalGapRight: gap + 3,
                  verticalAlignOffsetLeft: -gap,
                  verticalAlignOffsetRight: gap,
                };
                assert.deepEqual(
                  floatingPosition(options),
                  sourcePosition(options),
                  JSON.stringify(options),
                );
                count++;
              }
  assert.equal(count, 2880);
});

test("세로 메뉴의 시작과 끝을 실제 화면 안에 둔다", () => {
  for (const rtl of [false, true])
    for (const x of [0, 358])
      for (const intrinsicAlign of ["start", "center", "end"])
        for (const useFixedPosition of [false, true]) {
          const position = floatingPosition({
            anchorRect: {
              left: x,
              right: x + 16,
              width: 16,
              height: 18,
              top: 0,
              bottom: 18,
            },
            floatingRect: {
              left: 0,
              right: 160,
              width: 160,
              height: 200,
              top: 0,
              bottom: 200,
            },
            viewport: {
              innerWidth: 390,
              innerHeight: 800,
              scrollX: 15,
              scrollY: 40,
            },
            direction: "bottom",
            intrinsicWidth: true,
            constrainToViewport: true,
            rtl,
            intrinsicAlign,
            useFixedPosition,
          });
          const shift =
            intrinsicAlign === "center"
              ? 80
              : (intrinsicAlign === "end") !== rtl
                ? 160
                : 0;
          const left = position.left - shift - (useFixedPosition ? 0 : 15);
          assert.ok(left >= 0 && left + 160 <= 390);
        }
});
