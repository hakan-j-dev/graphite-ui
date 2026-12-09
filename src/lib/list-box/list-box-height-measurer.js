// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon Svelte 0.113.1의 목록 계산과 DOM 측정 수명을 유지한다.
const NO_INDEX = -1;
export const VIRTUAL_INDEX_ATTRIBUTE = "data-virtual-index";

function readEntryHeight(entry) {
  const borderBox = entry.borderBoxSize?.[0];
  return borderBox ? borderBox.blockSize : entry.contentRect.height;
}

function readIndex(node) {
  const raw = node.getAttribute(VIRTUAL_INDEX_ATTRIBUTE);
  if (raw === null || raw === "") return NO_INDEX;
  const index = Number(raw);
  return Number.isInteger(index) && index >= 0 ? index : NO_INDEX;
}

export function createHeightMeasurer({ onMeasure }) {
  let heights = [];
  const observed = new Set();
  let observer = null;
  let batched = null;
  let frame = 0;

  function record(measurements) {
    let next = null;

    for (const [index, height] of measurements) {
      if (index < 0 || heights[index] === height) continue;
      if (next === null) next = heights.slice();
      next[index] = height;
    }

    if (next === null) return;

    const prevHeights = heights;
    heights = next;
    onMeasure(heights, prevHeights);
  }

  function flush() {
    frame = 0;
    const measurements = batched;
    batched = null;
    if (observer === null || measurements === null) return;
    record(measurements);
  }

  function handleResize(entries) {
    if (observer === null) return;

    for (const entry of entries) {
      if (!entry.target.isConnected || !observed.has(entry.target)) continue;
      const index = readIndex(entry.target);
      if (index < 0) continue;
      batched ??= new Map();
      batched.set(index, readEntryHeight(entry));
    }

    if (batched === null || frame !== 0) return;
    frame = requestAnimationFrame(flush);
  }

  function cancelBatch() {
    if (frame !== 0) cancelAnimationFrame(frame);
    frame = 0;
    batched = null;
  }

  function unobserveAll() {
    cancelBatch();
    observer?.disconnect();
    observed.clear();
  }

  function sync(container) {
    if (!container) {
      unobserveAll();
      return;
    }

    const elements = container.querySelectorAll(`[${VIRTUAL_INDEX_ATTRIBUTE}]`);
    if (typeof ResizeObserver === "undefined") {
      record(
        Array.from(elements, (element) => [
          readIndex(element),
          element.getBoundingClientRect().height,
        ]),
      );
      return;
    }

    if (observer === null) {
      observer = new ResizeObserver(handleResize);
    }

    const rendered = new Set(elements);

    for (const element of observed) {
      if (rendered.has(element)) continue;
      observer.unobserve(element);
      observed.delete(element);
    }

    for (const element of rendered) {
      if (observed.has(element)) continue;
      observer.observe(element);
      observed.add(element);
    }
  }

  function clear() {
    unobserveAll();

    if (heights.length === 0) return;

    const prevHeights = heights;
    heights = [];
    onMeasure(heights, prevHeights);
  }

  function disconnect() {
    unobserveAll();
    observer = null;
  }

  return { sync, clear, disconnect };
}
