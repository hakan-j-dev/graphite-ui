<script lang="ts">
  const RANGE_INPUTS = 2,
    SINGLE_INPUT = 1;
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  let {
    range = false,
    short = false,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    range?: boolean;
    short?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div {...rest} class={["cf-date-picker-skeleton flex items-start", className]}>
  {#each Array.from({ length: range ? RANGE_INPUTS : SINGLE_INPUT }, (_, i) => i) as input (input)}<div
      class={[
        "flex flex-col",
        range
          ? "inline-(--cds-date-picker-range-width) first:me-(--cds-date-picker-range-gap)"
          : short
            ? "inline-(--cds-date-picker-short-width)"
            : "inline-(--cds-date-picker-simple-width)",
      ]}
    >
      <span
        class="relative mb-03 block block-(--cds-form-skeleton-label-height) inline-(--cds-form-skeleton-label-width) overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
        ><span
          use:animateSkeleton
          class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
        ></span></span
      >
      <div
        class="relative block-size-md inline-full overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
      >
        <span
          use:animateSkeleton
          class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
        ></span>
      </div>
    </div>{/each}
</div>
