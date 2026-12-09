<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  let {
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  class={[
    "cf-fluid-text-input-skeleton type-body-compact-01 relative flex flex-auto flex-col items-start block-10 inline-full bg-skeleton-background border-be border-skeleton-element forced-colors:bg-[CanvasText]",
    className,
  ]}
>
  <span
    class="absolute inset-bs-(--cds-fluid-input-skeleton-label-offset) inset-s-05 block-03 inline-1/2 overflow-hidden"
    ><span
      use:animateSkeleton
      class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
    ></span></span
  >
  <div
    class="absolute inset-bs-05 inset-s-05 block-03 inline-1/4 overflow-hidden"
  >
    <span
      use:animateSkeleton
      class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
    ></span>
  </div>
</div>
