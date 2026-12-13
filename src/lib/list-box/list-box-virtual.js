// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon Svelte 0.113.1의 목록 계산과 DOM 측정 수명을 유지한다.
const BISECT_SHIFT = 1;
function isMeasuredHeight(height) {
  return typeof height === "number" && height >= 0 && Number.isFinite(height);
}

export function getMeasuredAverage(heights, count = heights?.length ?? 0) {
  let measuredCount = 0;
  let measuredTotal = 0;

  for (let index = 0; index < count; index++) {
    const height = heights?.[index];
    if (isMeasuredHeight(height)) {
      measuredCount += 1;
      measuredTotal += height;
    }
  }

  return measuredCount > 0 ? measuredTotal / measuredCount : null;
}

function getEstimatedHeight({ itemCount, heights, itemHeight }) {
  return getMeasuredAverage(heights, itemCount) ?? itemHeight;
}

function isUsableEstimate(estimate) {
  return (
    typeof estimate === "number" && estimate > 0 && Number.isFinite(estimate)
  );
}

function accumulateOffsets({ itemCount, heights, itemHeight }) {
  const estimate = getEstimatedHeight({ itemCount, heights, itemHeight });
  const offsets = new Float64Array(itemCount + 1);

  for (let index = 0; index < itemCount; index++) {
    const height = heights?.[index];
    offsets[index + 1] =
      offsets[index] + (isMeasuredHeight(height) ? height : estimate);
  }

  return { offsets, totalHeight: offsets[itemCount] };
}

function capToMaxItems(startIndex, endIndex, maxItems) {
  if (maxItems && endIndex - startIndex > maxItems) {
    return startIndex + maxItems;
  }

  return endIndex;
}

function upperBound(offsets, size, target) {
  let low = 0;
  let high = size;

  while (low < high) {
    const mid = (low + high) >> BISECT_SHIFT;
    if (offsets[mid] > target) high = mid;
    else low = mid + 1;
  }

  return low;
}

function lowerBound(offsets, size, target) {
  let low = 0;
  let high = size;

  while (low < high) {
    const mid = (low + high) >> BISECT_SHIFT;
    if (offsets[mid] >= target) high = mid;
    else low = mid + 1;
  }

  return low;
}

function measuredVisibleRange({
  accumulated,
  scrollTop,
  containerHeight,
  itemCount,
  overscan,
  maxItems,
}) {
  if (!(accumulated.totalHeight > 0)) {
    return { startIndex: 0, endIndex: itemCount };
  }

  const { offsets } = accumulated;
  const size = itemCount + 1;
  const firstVisible =
    Math.min(itemCount, upperBound(offsets, size, scrollTop)) - 1;

  const startIndex = Math.max(0, firstVisible - overscan);
  const endIndex = Math.min(
    itemCount,
    lowerBound(offsets, size, scrollTop + containerHeight) + overscan,
  );

  return {
    startIndex,
    endIndex: capToMaxItems(startIndex, endIndex, maxItems),
  };
}

export function getVisibleRange({
  scrollTop,
  itemHeight,
  containerHeight,
  itemCount,
  overscan = 3,
  maxItems = undefined,
  heights = undefined,
}) {
  if (heights) {
    return measuredVisibleRange({
      accumulated: accumulateOffsets({ itemCount, heights, itemHeight }),
      scrollTop,
      containerHeight,
      itemCount,
      overscan,
      maxItems,
    });
  }
  if (!(itemHeight > 0)) {
    return { startIndex: 0, endIndex: itemCount };
  }

  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    itemCount,
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan,
  );

  return {
    startIndex,
    endIndex: capToMaxItems(startIndex, endIndex, maxItems),
  };
}

export function virtualize({
  items,
  itemHeight,
  containerHeight,
  scrollTop,
  overscan = 3,
  maxItems = undefined,
  threshold = 100,
  measured = false,
  heights = undefined,
}) {
  if (items.length < threshold || itemHeight <= 0) {
    return {
      visibleItems: items,
      startIndex: 0,
      endIndex: items.length,
      offsetY: 0,
      totalHeight: itemHeight > 0 ? items.length * itemHeight : 0,
      isVirtualized: false,
    };
  }

  const accumulated = measured
    ? accumulateOffsets({ itemCount: items.length, heights, itemHeight })
    : null;
  const totalHeight = accumulated
    ? accumulated.totalHeight
    : items.length * itemHeight;
  const maxScroll = Math.max(0, totalHeight - containerHeight);
  const clampedScrollTop = Math.min(Math.max(0, scrollTop), maxScroll);

  const { startIndex, endIndex } = accumulated
    ? measuredVisibleRange({
        accumulated,
        scrollTop: clampedScrollTop,
        containerHeight,
        itemCount: items.length,
        overscan,
        maxItems,
      })
    : getVisibleRange({
        scrollTop: clampedScrollTop,
        itemHeight,
        containerHeight,
        itemCount: items.length,
        overscan,
        maxItems,
      });

  const offsetY = accumulated
    ? accumulated.offsets[startIndex]
    : startIndex * itemHeight;

  return {
    visibleItems: items.slice(startIndex, endIndex),
    startIndex,
    endIndex,
    offsetY,
    totalHeight,
    isVirtualized: true,
  };
}

export const DEFAULT_VIRTUAL_LIST_CONFIG = {
  itemHeight: 40,
  containerHeight: 300,
  overscan: 3,
  threshold: 100,
  maxItems: undefined,
  measured: false,
};

export function virtualListState({
  items,
  scrollTop,
  shouldVirtualize,
  virtualize: virtualizeProp,
  defaults = {},
  heights = undefined,
  estimate = undefined,
}) {
  const resolved = shouldVirtualize
    ? {
        ...DEFAULT_VIRTUAL_LIST_CONFIG,
        ...defaults,
        ...(typeof virtualizeProp === "object" ? virtualizeProp : {}),
      }
    : null;
  const config =
    resolved?.measured && resolved.itemHeight > 0 && isUsableEstimate(estimate)
      ? { ...resolved, itemHeight: estimate }
      : resolved;

  const data = config
    ? virtualize({ items, scrollTop, heights, ...config })
    : null;

  const itemsToRender = data?.isVirtualized ? data.visibleItems : items;

  return { config, data, itemsToRender };
}

export function getBoundedScrollTop({
  index,
  itemHeight,
  containerHeight,
  itemCount,
  heights = undefined,
}) {
  if (heights) {
    const { offsets, totalHeight } = accumulateOffsets({
      itemCount,
      heights,
      itemHeight,
    });
    const maxScroll = Math.max(0, totalHeight - containerHeight);
    const position = offsets[Math.max(0, Math.min(index, itemCount))];
    return Math.max(0, Math.min(position, maxScroll));
  }

  const maxScroll = Math.max(0, itemCount * itemHeight - containerHeight);
  return Math.max(0, Math.min(index * itemHeight, maxScroll));
}

export function scrollHighlightedIntoView({
  highlightedIndex,
  currentScrollTop,
  itemCount,
  itemHeight,
  containerHeight,
  overscan = 3,
  maxItems = undefined,
  heights = undefined,
}) {
  const { startIndex: visibleStartIndex, endIndex: visibleEndIndex } =
    getVisibleRange({
      scrollTop: currentScrollTop,
      itemHeight,
      containerHeight,
      itemCount,
      overscan,
      maxItems,
      heights,
    });

  if (
    highlightedIndex < visibleStartIndex ||
    highlightedIndex >= visibleEndIndex
  ) {
    return getBoundedScrollTop({
      index: highlightedIndex,
      itemHeight,
      containerHeight,
      itemCount,
      heights,
    });
  }

  return null;
}

export function scrollSelectedIntoView({
  selectedIndex,
  itemCount,
  itemHeight,
  containerHeight,
  heights = undefined,
}) {
  if (selectedIndex < 0) return 0;

  return getBoundedScrollTop({
    index: selectedIndex,
    itemHeight,
    containerHeight,
    itemCount,
    heights,
  });
}

function getScrollCorrection({
  index,
  itemCount,
  itemHeight,
  heights,
  previousHeights,
  accumulatedBefore,
}) {
  const anchor = Math.max(0, Math.min(index, itemCount));
  if (anchor === 0) return 0;

  const after = accumulateOffsets({ itemCount, heights, itemHeight });
  const before =
    accumulatedBefore ??
    accumulateOffsets({ itemCount, heights: previousHeights, itemHeight });

  return after.offsets[anchor] - before.offsets[anchor];
}

export function getMeasuredScrollCorrection({
  scrollTop,
  itemCount,
  itemHeight,
  containerHeight,
  heights,
  previousHeights,
}) {
  const accumulatedBefore = previousHeights
    ? accumulateOffsets({ itemCount, heights: previousHeights, itemHeight })
    : undefined;

  const { startIndex } = accumulatedBefore
    ? measuredVisibleRange({
        accumulated: accumulatedBefore,
        scrollTop,
        containerHeight,
        itemCount,
        overscan: 0,
      })
    : getVisibleRange({
        scrollTop,
        itemHeight,
        containerHeight,
        itemCount,
        overscan: 0,
      });

  return getScrollCorrection({
    index: startIndex,
    itemCount,
    itemHeight,
    heights,
    previousHeights,
    accumulatedBefore,
  });
}

export function resetVirtualScrollOnClose() {
  return 0;
}
