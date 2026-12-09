<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  import Calendar from "carbon-icons-svelte/lib/Calendar.svelte";
  const RANGE_INPUTS = 2,
    SINGLE_INPUT = 1;
  let {
    range = false,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    range?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  class={[
    "cf-fluid-date-picker-skeleton flex inline-full block-16 bg-skeleton-background forced-colors:bg-[CanvasText] border-b border-skeleton-element",
    className,
  ]}
>
  {#each Array.from({ length: range ? RANGE_INPUTS : SINGLE_INPUT }, (_, i) => i) as input (input)}
    <div
      class={[
        "relative min-inline-0 flex-1 block-full",
        range && "first:border-e first:border-skeleton-element",
      ]}
    >
      <span
        class="absolute inset-bs-05 inset-s-05 block-03 inline-1/4 overflow-hidden"
        ><span
          use:animateSkeleton
          class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
        ></span></span
      >
      <div
        class="absolute inset-bs-(--cds-date-picker-fluid-skeleton-value-offset) inset-s-05 block-03 inline-1/2 overflow-hidden"
      >
        <span
          use:animateSkeleton
          class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
        ></span>
      </div>
      <Calendar
        size={16}
        class="absolute inset-e-05 inset-be-03 -translate-y-1/2 fill-icon-primary"
      />
    </div>{/each}
</div>
