<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  let {
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={["cf-fluid-dropdown-skeleton relative inline-full", className]}
>
  <div
    class="relative block-10 inline-full bg-skeleton-background border-be border-skeleton-element forced-colors:bg-[CanvasText]"
  >
    <span
      class="pointer-events-none absolute inset-bs-05 inset-s-05 block-03 inline-1/4 overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
      ><span
        use:animateSkeleton
        class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
      ></span></span
    >
    <span
      class="pointer-events-none absolute inset-bs-(--cds-fluid-input-skeleton-label-offset) inset-s-05 block-03 inline-1/2 overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
      ><span
        use:animateSkeleton
        class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
      ></span></span
    >
  </div>
</div>
