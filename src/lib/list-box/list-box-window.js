// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon Svelte 0.113.1의 목록 계산과 DOM 측정 수명을 유지한다.
import { tick } from "svelte";
import {
  createHeightMeasurer,
  VIRTUAL_INDEX_ATTRIBUTE,
} from "./list-box-height-measurer.js";
import { scrollIntoViewWithinMenu } from "./list-box-scroll.js";
import {
  getBoundedScrollTop,
  getMeasuredAverage,
  getMeasuredScrollCorrection,
  scrollHighlightedIntoView,
  scrollSelectedIntoView,
  virtualListState,
} from "./list-box-virtual.js";
import { getMenuItemHeight, getMenuMaxHeight } from "./list-box-utils.js";

const UNWRITTEN_SCROLL = -1;
const DEFAULT_OVERSCAN = 3;
const SCROLL_START = 0;
const READER_SCROLL_TOLERANCE = 1;

function withoutMeasured(virtualizeProp) {
  if (
    typeof virtualizeProp !== "object" ||
    virtualizeProp === null ||
    !("measured" in virtualizeProp)
  ) {
    return virtualizeProp;
  }

  const rest = { ...virtualizeProp };
  delete rest.measured;
  return rest;
}

export function createMenuWindow({ getContainer, onScrollTop, onState }) {
  let heights = [];
  let estimate;
  let knownKeys = [];
  let config = null;
  let itemCount = 0;
  let measured = false;
  let measuredWindow = false;
  let updating = false;
  let prevOptions = null;
  let pending = null;
  let prevWrittenScrollTop = UNWRITTEN_SCROLL;

  const measurer = createHeightMeasurer({ onMeasure: handleMeasured });

  function notifyChange() {
    if (updating || !prevOptions) return;
    onState?.(resolve(prevOptions));
  }

  function scrollTo(next) {
    const container = getContainer();
    if (!container) return;
    container.scrollTop = next;
    prevWrittenScrollTop = container.scrollTop;
    onScrollTop(prevWrittenScrollTop);
  }

  function measuredPosition(index, align, currentScrollTop, resolved) {
    if (align === "top") {
      return getBoundedScrollTop({
        index,
        itemHeight: resolved.itemHeight,
        containerHeight: resolved.containerHeight,
        itemCount,
        heights,
      });
    }

    return scrollHighlightedIntoView({
      highlightedIndex: index,
      currentScrollTop,
      itemCount,
      itemHeight: resolved.itemHeight,
      containerHeight: resolved.containerHeight,
      overscan: resolved.overscan ?? DEFAULT_OVERSCAN,
      maxItems: resolved.maxItems,
      heights,
    });
  }

  function requestMeasured(index, align) {
    const container = getContainer();
    if (!measuredWindow || !config || !container) return;

    if (index < 0) {
      pending = null;
      scrollTo(SCROLL_START);
      return;
    }

    const next = measuredPosition(index, align, container.scrollTop, config);
    if (next === null) prevWrittenScrollTop = container.scrollTop;
    else scrollTo(next);
    pending = {
      index,
      align,
      scrollTop: next ?? container.scrollTop,
      heights,
    };
  }

  function placeFromDom(index, align) {
    const container = getContainer();
    if (!container) return;

    if (index < 0) {
      scrollTo(SCROLL_START);
      return;
    }

    const option = container.querySelector(
      `[${VIRTUAL_INDEX_ATTRIBUTE}="${index}"]`,
    );
    if (!(option instanceof HTMLElement)) return;

    if (align === "top") {
      scrollTo(
        container.scrollTop +
          (option.getBoundingClientRect().top -
            container.getBoundingClientRect().top),
      );
      return;
    }

    const before = container.scrollTop;
    scrollIntoViewWithinMenu(option);
    if (container.scrollTop !== before) scrollTo(container.scrollTop);
  }

  function handleMeasured(next, previous) {
    heights = next;
    notifyChange();

    if (next.length === 0) return;

    const container = getContainer();
    if (!measuredWindow || !config || !container) return;
    noteScroll(container.scrollTop);

    // 새 실측 높이가 DOM에 반영되기 전에 이동하면 이전 스크롤 끝에서 잘린다.
    // 요청이 남아 있는 동안에는 일반 스크롤 보정보다 키보드 대상이 우선한다.
    if (pending) {
      const request = pending;
      void tick().then(() => {
        if (pending !== request || getContainer() !== container) return;
        requestMeasured(request.index, request.align);
        settle();
      });
      return;
    }

    const correction = getMeasuredScrollCorrection({
      scrollTop: container.scrollTop,
      itemCount,
      itemHeight: config.itemHeight,
      containerHeight: config.containerHeight,
      heights: next,
      previousHeights: previous,
    });

    if (correction !== 0) {
      scrollTo(Math.max(0, container.scrollTop + correction));
    }

    settle();
  }

  function settle() {
    const container = getContainer();
    if (!pending || !measuredWindow || !config || !container) return;
    noteScroll(container.scrollTop);
    if (!pending) return;

    if (pending.heights !== heights) {
      const previousScrollTop = pending.scrollTop;
      const next = measuredPosition(
        pending.index,
        pending.align,
        container.scrollTop,
        config,
      );
      pending = { ...pending, scrollTop: next ?? previousScrollTop, heights };

      if (next !== null && next !== previousScrollTop) {
        scrollTo(next);
        return;
      }
    }

    const option = container.querySelector(
      `[${VIRTUAL_INDEX_ATTRIBUTE}="${pending.index}"]`,
    );
    if (!(option instanceof HTMLElement)) return;

    scrollIntoViewWithinMenu(option);
    scrollTo(container.scrollTop);
  }

  function noteCollection(items, getKey) {
    if (isSameCollection(items, getKey)) return;
    knownKeys = getKey ? Array.from(items, getKey) : items;
    reset();
  }

  function isSameCollection(items, getKey) {
    if (knownKeys === items) return true;
    if (knownKeys.length !== items.length) return false;

    for (let index = 0; index < items.length; index++) {
      const key = getKey ? getKey(items[index], index) : items[index];
      if (knownKeys[index] !== key) return false;
    }

    return true;
  }

  function update(options) {
    prevOptions = options;
    return resolve(options);
  }

  function resolve({
    items,
    getKey,
    shouldVirtualize,
    virtualize: virtualizeProp,
    wrapOptions = false,
    size = "md",
    fluid = false,
    scrollTop,
  }) {
    updating = true;
    try {
      if (shouldVirtualize && wrapOptions) noteCollection(items, getKey);

      const state = virtualListState({
        items,
        scrollTop,
        shouldVirtualize,
        virtualize: withoutMeasured(virtualizeProp),
        defaults: {
          itemHeight: getMenuItemHeight(size, { fluid }),
          measured: wrapOptions,
        },
        heights,
        estimate,
      });

      config = state.config;
      itemCount = items.length;
      measured = Boolean(config?.measured);
      measuredWindow = measured && Boolean(state.data?.isVirtualized);

      return {
        itemsToRender: state.itemsToRender,
        isVirtualized: Boolean(state.data?.isVirtualized),
        startIndex: state.data?.startIndex ?? 0,
        offsetY: state.data?.offsetY ?? 0,
        totalHeight: state.data?.totalHeight ?? 0,
        menuMaxHeight: config
          ? `${config.containerHeight}px`
          : getMenuMaxHeight(size),
        isWindowed: Boolean(config),
        isMeasured: measured,
      };
    } finally {
      updating = false;
    }
  }

  function scrollIntoView(index, align) {
    if (!config) return;

    if (measured) {
      if (measuredWindow) {
        requestMeasured(index, align);
        return;
      }

      pending = null;
      placeFromDom(index, align);
      return;
    }

    const container = getContainer();
    if (!container) return;

    if (align === "top") {
      scrollTo(
        scrollSelectedIntoView({
          selectedIndex: index,
          itemCount,
          itemHeight: config.itemHeight,
          containerHeight: config.containerHeight,
        }),
      );
      return;
    }

    if (index < 0) return;

    const next = scrollHighlightedIntoView({
      highlightedIndex: index,
      currentScrollTop: container.scrollTop,
      itemCount,
      itemHeight: config.itemHeight,
      containerHeight: config.containerHeight,
      overscan: config.overscan ?? DEFAULT_OVERSCAN,
      maxItems: config.maxItems,
    });

    if (next !== null) scrollTo(next);
  }

  function sync() {
    if (measured) return tick().then(syncMeasurement);
    syncMeasurement();
  }

  function syncMeasurement() {
    measurer.sync(measuredWindow ? getContainer() : null);
    settle();
  }

  function noteScroll(scrollTop) {
    if (Math.abs(scrollTop - prevWrittenScrollTop) > READER_SCROLL_TOLERANCE) {
      pending = null;
    }
  }

  function cancelRequest() {
    pending = null;
  }

  function reset() {
    pending = null;

    const average = getMeasuredAverage(heights);
    if (average !== null && average !== estimate) {
      estimate = average;
      notifyChange();
    }

    measurer.clear();
  }

  function destroy() {
    pending = null;
    measurer.disconnect();
  }

  return {
    update,
    scrollIntoView,
    sync,
    noteScroll,
    cancelRequest,
    reset,
    destroy,
  };
}

export function scheduleHighlightScroll({
  open,
  shouldVirtualize,
  highlightedIndex,
  prevHighlightedIndex,
  listRef,
  isMeasured,
  highlightOrigin,
  menuWindow,
}) {
  if (!(
    open &&
    shouldVirtualize &&
    highlightedIndex !== prevHighlightedIndex &&
    highlightedIndex >= 0 &&
    listRef
  )) {
    return prevHighlightedIndex;
  }

  tick().then(() => {
    if (!listRef || highlightedIndex < 0) return;
    if (isMeasured && highlightOrigin === "pointer") {
      menuWindow.cancelRequest();
      return;
    }
    menuWindow.scrollIntoView(highlightedIndex, "nearest");
  });

  return highlightedIndex;
}
