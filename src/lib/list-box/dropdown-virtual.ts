// Svelte 원본은 항목이 이 수보다 많으면 virtualize를 지정하지 않아도 가상화한다.
const AUTO_VIRTUALIZE_MIN_ITEMS = 100;

// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// Carbon Svelte 0.113.1의 고정·실측 목록 계산을 Svelte 5에서 공유합니다.
export type DropdownVirtualize =
  | boolean
  | {
      itemHeight?: number;
      containerHeight?: number;
      overscan?: number;
      threshold?: number;
      maxItems?: number;
    };

export function dropdownWindow({
  count,
  scrollTop,
  height,
  virtualize,
  measured,
  heights,
}: {
  count: number;
  scrollTop: number;
  height: number;
  virtualize?: DropdownVirtualize;
  measured: boolean;
  heights: readonly (number | undefined)[];
}) {
  const configured =
    virtualize !== false &&
    (virtualize !== undefined || count > AUTO_VIRTUALIZE_MIN_ITEMS);
  const config = {
    itemHeight: height,
    containerHeight: 300,
    overscan: 3,
    threshold: 100,
    maxItems: undefined as number | undefined,
    ...(typeof virtualize === "object" ? virtualize : {}),
  };
  const samples = measured
    ? heights
        .slice(0, count)
        .filter(
          (value): value is number =>
            value !== undefined && Number.isFinite(value) && value >= 0,
        )
    : [];
  const estimate = samples.length
    ? samples.reduce((sum, value) => sum + value, 0) / samples.length
    : config.itemHeight;
  const offsets = new Float64Array(count + 1);
  for (let index = 0; index < count; index++) {
    offsets[index + 1] =
      offsets[index] +
      (measured ? (heights[index] ?? estimate) : config.itemHeight);
  }
  const total = offsets[count];
  const active =
    configured &&
    count >= config.threshold &&
    config.itemHeight > 0 &&
    total > 0;
  let first = 0;
  let last = count;
  if (active) {
    const position = Math.min(
      Math.max(0, scrollTop),
      Math.max(0, total - config.containerHeight),
    );
    let low = 0;
    let high = count;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (offsets[mid + 1] <= position) low = mid + 1;
      else high = mid;
    }
    first = Math.max(0, low - config.overscan);
    low = first;
    high = count;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (offsets[mid] < position + config.containerHeight) low = mid + 1;
      else high = mid;
    }
    last = Math.min(count, low + config.overscan);
    if (config.maxItems && last - first > config.maxItems)
      last = first + config.maxItems;
  }
  return { configured, active, first, last, offsets, total, config };
}
