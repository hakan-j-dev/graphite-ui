// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon Svelte 0.113.1의 목록 계산과 DOM 측정 수명을 유지한다.
export const DEFAULT_SCROLL_END_THRESHOLD = 32;

export function isScrollNearEnd({
  scrollTop,
  scrollHeight,
  clientHeight,
  threshold = DEFAULT_SCROLL_END_THRESHOLD,
}) {
  if (scrollHeight <= clientHeight) return false;
  return scrollTop + clientHeight >= scrollHeight - threshold;
}

export function createScrollEndTracker({
  threshold = DEFAULT_SCROLL_END_THRESHOLD,
} = {}) {
  let armed = true;
  let prevItemCount;

  function noteItemCount(itemCount) {
    if (prevItemCount !== undefined && itemCount > prevItemCount) {
      armed = true;
    }
    prevItemCount = itemCount;
  }

  return {
    noteItemCount,

    observe(metrics) {
      if (typeof metrics.itemCount === "number") {
        noteItemCount(metrics.itemCount);
      }

      const nearEnd = isScrollNearEnd({
        scrollTop: metrics.scrollTop,
        scrollHeight: metrics.scrollHeight,
        clientHeight: metrics.clientHeight,
        threshold,
      });

      if (!nearEnd) {
        if (metrics.scrollHeight > metrics.clientHeight) {
          armed = true;
        }
        return null;
      }

      if (!armed) return null;
      armed = false;
      return {
        scrollTop: metrics.scrollTop,
        scrollHeight: metrics.scrollHeight,
        clientHeight: metrics.clientHeight,
      };
    },

    reset() {
      armed = true;
      prevItemCount = undefined;
    },
  };
}
