import { platform, type Platform, type Rect } from "@floating-ui/dom";

export const DEFAULT_CSS_ZOOM = 1;

export function rectInLayoutPixels(
  { x, y, width, height }: Rect,
  zoom: number,
): Rect {
  return {
    x: x / zoom,
    y: y / zoom,
    width: width / zoom,
    height: height / zoom,
  };
}

export async function zoomAwarePlatform(
  element: HTMLElement,
): Promise<Platform> {
  const zoom = element.currentCSSZoom ?? DEFAULT_CSS_ZOOM;
  if (
    zoom === DEFAULT_CSS_ZOOM ||
    (await platform.getOffsetParent(element)) !==
      element.ownerDocument.defaultView
  )
    return platform;

  // 뷰포트에 고정된 요소의 기준 좌표와 잘림 경계를 요소의 배율에 맞춘다.
  return {
    ...platform,
    async getElementRects(args) {
      const rects = await platform.getElementRects.call(this, args);
      return { ...rects, reference: rectInLayoutPixels(rects.reference, zoom) };
    },
    async getClippingRect(args) {
      const rect = await platform.getClippingRect.call(this, args);
      return rectInLayoutPixels(rect, zoom);
    },
  };
}
