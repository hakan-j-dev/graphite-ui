import assert from "node:assert/strict";
import test from "node:test";
import { platform } from "@floating-ui/dom";
import {
  DEFAULT_CSS_ZOOM,
  rectInLayoutPixels,
  zoomAwarePlatform,
} from "../../src/lib/internal/floating-ui-platform.ts";

test("확대된 화면의 좌표와 치수를 레이아웃 픽셀로 변환한다", () => {
  const rect = Object.freeze({ x: -15, y: 37.5, width: 100, height: 62.5 });

  assert.deepEqual(rectInLayoutPixels(rect, DEFAULT_CSS_ZOOM), rect);
  assert.deepEqual(rectInLayoutPixels(rect, 1.25), {
    x: -12,
    y: 30,
    width: 80,
    height: 50,
  });
});

test("뷰포트 기준 확대만 Floating UI의 기준 요소와 잘림 경계를 변환한다", async (t) => {
  const viewport = {};
  const containingBlock = {};
  const ownerDocument = { defaultView: viewport };
  t.mock.method(platform, "getOffsetParent", (element) => element.offsetParent);

  assert.equal(await zoomAwarePlatform({ ownerDocument }), platform);
  assert.equal(
    await zoomAwarePlatform({
      ownerDocument,
      currentCSSZoom: DEFAULT_CSS_ZOOM,
    }),
    platform,
  );
  assert.equal(
    await zoomAwarePlatform({
      ownerDocument,
      offsetParent: containingBlock,
      currentCSSZoom: 1.25,
    }),
    platform,
  );

  const reference = { x: 25, y: 50, width: 150, height: 40 };
  const floating = { x: 0, y: 0, width: 120, height: 32 };
  const clipping = { x: 0, y: 25, width: 1250, height: 800 };
  t.mock.method(platform, "getElementRects", () => ({ reference, floating }));
  t.mock.method(platform, "getClippingRect", () => clipping);
  const zoomed = await zoomAwarePlatform({
    ownerDocument,
    offsetParent: viewport,
    currentCSSZoom: 1.25,
  });

  const rects = await zoomed.getElementRects({});
  assert.deepEqual(rects.reference, { x: 20, y: 40, width: 120, height: 32 });
  assert.equal(rects.floating, floating);
  assert.deepEqual(await zoomed.getClippingRect({}), {
    x: 0,
    y: 20,
    width: 1000,
    height: 640,
  });
});
