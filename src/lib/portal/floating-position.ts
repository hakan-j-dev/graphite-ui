// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// 고정 Svelte 원본의 좌표와 방향 전환 계산이다. 화면 전환점이 아닌 실제 앵커·콘텐츠의 치수를 비교한다.
export type FloatingDirection = "bottom" | "top" | "left" | "right";
export type FloatingAlignment = "start" | "center" | "end";
export type RectLike = Pick<
  DOMRect,
  "top" | "bottom" | "left" | "right" | "width" | "height"
>;
export interface FloatingPositionOptions {
  anchorRect: RectLike;
  floatingRect: RectLike;
  viewport: {
    innerWidth: number;
    innerHeight: number;
    scrollX: number;
    scrollY: number;
  };
  direction: FloatingDirection;
  lockedDirection?: FloatingDirection;
  useFixedPosition?: boolean;
  intrinsicWidth?: boolean;
  intrinsicAlign?: FloatingAlignment;
  constrainToViewport?: boolean;
  rtl?: boolean;
  gapTop?: number;
  gapBottom?: number;
  horizontalGapLeft?: number;
  horizontalGapRight?: number;
  verticalAlignOffsetLeft?: number;
  verticalAlignOffsetRight?: number;
}
export interface FloatingPositionResult {
  top: number;
  left: number;
  width?: number;
  actualDirection: FloatingDirection;
  caretNudgePx?: number;
}

export function getFixedPositionOrigin(node: HTMLElement, zoom = 1) {
  // 일부 브라우저는 fixed 요소의 offsetParent를 제공하지 않는다.
  let containingBlock = node.offsetParent;
  if (!containingBlock) {
    for (
      let parent = node.parentElement;
      parent;
      parent = parent.parentElement
    ) {
      const style = getComputedStyle(parent);
      if (
        [
          style.transform,
          style.translate,
          style.rotate,
          style.scale,
          style.perspective,
          style.filter,
          style.backdropFilter,
        ].some((value) => value && value !== "none") ||
        /\b(layout|paint|strict|content)\b/.test(style.contain) ||
        style.contentVisibility === "auto" ||
        /\b(transform|translate|rotate|scale|perspective|filter|backdrop-filter|contain|content-visibility)\b/.test(
          style.willChange,
        )
      ) {
        containingBlock = parent;
        break;
      }
      if (parent.matches(":is(:modal, :popover-open)")) break;
    }
  }
  if (!containingBlock) return { top: 0, left: 0 };
  const bounds = containingBlock.getBoundingClientRect();
  return {
    top:
      bounds.top / zoom + containingBlock.clientTop - containingBlock.scrollTop,
    left:
      bounds.left / zoom +
      containingBlock.clientLeft -
      containingBlock.scrollLeft,
  };
}

export function floatingPosition({
  anchorRect: rect,
  floatingRect,
  viewport,
  direction,
  lockedDirection,
  useFixedPosition = false,
  intrinsicWidth = false,
  constrainToViewport = false,
  intrinsicAlign = "center",
  rtl = false,
  gapTop = 0,
  gapBottom = 0,
  horizontalGapLeft = 0,
  horizontalGapRight = 0,
  verticalAlignOffsetLeft = 0,
  verticalAlignOffsetRight = 0,
}: FloatingPositionOptions): FloatingPositionResult {
  const scrollYOffset = useFixedPosition ? 0 : viewport.scrollY;
  const scrollXOffset = useFixedPosition ? 0 : viewport.scrollX;
  const isVertical = direction === "top" || direction === "bottom";
  let actualDirection = direction;
  if (lockedDirection) actualDirection = lockedDirection;
  else if (isVertical) {
    const below = viewport.innerHeight - rect.bottom;
    const above = rect.top;
    if (direction === "bottom" && below < floatingRect.height && above > below)
      actualDirection = "top";
    else if (
      direction === "top" &&
      above < floatingRect.height &&
      below > above
    )
      actualDirection = "bottom";
  } else {
    const right = viewport.innerWidth - rect.right;
    const left = rect.left;
    if (
      direction === "right" &&
      right < floatingRect.width + horizontalGapRight &&
      left > right
    )
      actualDirection = "left";
    else if (
      direction === "left" &&
      left < floatingRect.width + horizontalGapLeft &&
      right > left
    )
      actualDirection = "right";
  }
  function intrinsicTop(offset: number) {
    if (intrinsicWidth) {
      if (intrinsicAlign === "start") return rect.top + scrollYOffset + offset;
      if (intrinsicAlign === "end")
        return rect.bottom + scrollYOffset - floatingRect.height + offset;
    }
    return (
      rect.top +
      scrollYOffset +
      rect.height / 2 -
      floatingRect.height / 2 +
      offset
    );
  }
  let top: number;
  let left: number;
  let width: number | undefined;
  if (actualDirection === "bottom") {
    top = rect.bottom + scrollYOffset + gapBottom;
    left = rect.left + scrollXOffset;
    width = rect.width;
  } else if (actualDirection === "top") {
    top = rect.top + scrollYOffset - floatingRect.height - gapTop;
    left = rect.left + scrollXOffset;
    width = rect.width;
  } else if (actualDirection === "right") {
    top = intrinsicTop(verticalAlignOffsetRight);
    left = rect.right + scrollXOffset + horizontalGapRight;
  } else {
    top = intrinsicTop(verticalAlignOffsetLeft);
    left = rect.left + scrollXOffset - floatingRect.width - horizontalGapLeft;
  }
  let caretNudgePx: number | undefined;
  if (
    intrinsicWidth &&
    (actualDirection === "top" || actualDirection === "bottom")
  ) {
    // 좌우 배치와 좌표는 물리 방향이며 세로 배치의 start/end만 글 방향을 따른다.
    left =
      intrinsicAlign === "center"
        ? rect.left + scrollXOffset + rect.width / 2
        : ((intrinsicAlign === "end") !== rtl ? rect.right : rect.left) +
          scrollXOffset;
    width = undefined;
    if (intrinsicAlign !== "center") caretNudgePx = rect.width / 2;
    if (constrainToViewport) {
      // 포털은 정렬에 따라 너비만큼 역이동한다. 이동한 뒤의 양쪽 경계를 제한한다.
      const shift =
        intrinsicAlign === "center"
          ? floatingRect.width / 2
          : (intrinsicAlign === "end") !== rtl
            ? floatingRect.width
            : 0;
      const start = scrollXOffset + shift;
      const end = start + Math.max(0, viewport.innerWidth - floatingRect.width);
      left = Math.min(Math.max(left, start), end);
    }
  }
  if (
    constrainToViewport &&
    intrinsicWidth &&
    (actualDirection === "left" || actualDirection === "right")
  ) {
    // 양쪽 모두 좁으면 부모 메뉴와 일부 겹치더라도 하위 항목을 화면 안에 둔다.
    const maxLeft =
      scrollXOffset + Math.max(0, viewport.innerWidth - floatingRect.width);
    const maxTop =
      scrollYOffset + Math.max(0, viewport.innerHeight - floatingRect.height);
    left = Math.min(Math.max(left, scrollXOffset), maxLeft);
    top = Math.min(Math.max(top, scrollYOffset), maxTop);
  }
  return {
    top,
    left,
    ...(width === undefined ? {} : { width }),
    actualDirection,
    caretNudgePx,
  };
}
