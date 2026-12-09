<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  import { sliderRootClass, sliderTrackClass } from "./slider.js";

  const RANGE_HANDLE_POSITIONS = [0, 100];
  const SINGLE_HANDLE_POSITIONS = [50];
  let {
    hideLabel = false,
    range = false,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    hideLabel?: boolean;
    range?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={[
    range ? "cf-range-slider-skeleton" : "cf-slider-skeleton",
    sliderRootClass,
    className,
  ]}
>
  {#if !hideLabel}
    <span
      class="pointer-events-none relative mb-03 inline-(--cds-form-skeleton-label-width) block-(--cds-form-skeleton-label-height) overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
    >
      <span
        use:animateSkeleton
        class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
      ></span>
    </span>
  {/if}
  <div
    class={[
      "relative flex items-center select-none",
      range
        ? "gap-[calc(var(--cds-spacing-05)+var(--cds-spacing-02))]"
        : "gap-05",
    ]}
  >
    <span
      class="pointer-events-none relative inline-(--cds-slider-skeleton-range-label-size) block-04 overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
    >
      <span
        use:animateSkeleton
        class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
      ></span>
    </span>
    <div
      class={[
        "relative inline-full min-inline-(--cds-slider-min-inline-size) max-inline-(--cds-slider-max-inline-size) py-05",
      ]}
    >
      <div
        class={[
          sliderTrackClass,
          "inline-full block-01 -translate-y-1/2 bg-border-subtle before:inline-01 before:block-02 before:top-(--cds-slider-midpoint-offset) before:left-1/2 before:-translate-x-1/2",
        ]}
      ></div>
      <div
        class="absolute inline-full block-01 -translate-y-1/2 bg-layer-selected-inverse forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none"
      ></div>
      {#each range ? RANGE_HANDLE_POSITIONS : SINGLE_HANDLE_POSITIONS as position (position)}
        <div
          class="cf-slider-skeleton-thumb pointer-events-none absolute z-3 inline-(--cds-slider-thumb-size) block-(--cds-slider-thumb-size) rounded-max -translate-1/2 bg-layer-selected-inverse forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText]"
          style:left={`${position}%`}
        ></div>
      {/each}
    </div>
    <span
      class="pointer-events-none relative inline-(--cds-slider-skeleton-range-label-size) block-04 overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
    >
      <span
        use:animateSkeleton
        class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
      ></span>
    </span>
  </div>
</div>
