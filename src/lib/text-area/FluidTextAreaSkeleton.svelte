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
  class={[
    "cf-fluid-text-area-skeleton type-body-compact-01 flex flex-auto flex-col items-start bg-skeleton-background border-be border-skeleton-element p-05 forced-colors:bg-[CanvasText]",
    className,
  ]}
>
  <span
    class="pointer-events-none relative mb-04 block block-03 inline-(--cds-form-skeleton-label-width) overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
  >
    <span
      use:animateSkeleton
      class="absolute inset-0 bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
    ></span>
  </span>
  <div
    class="pointer-events-none relative block-10 inline-4/5 overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
  >
    <span
      use:animateSkeleton
      class="absolute inset-bs-0 inset-s-0 block-03 inline-full bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
    ></span>
  </div>
</div>
