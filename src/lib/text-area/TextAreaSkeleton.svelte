<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  let {
    hideLabel = false,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    hideLabel?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={[
    "cf-text-area-skeleton type-body-compact-01 flex flex-auto flex-col items-start",
    className,
  ]}
>
  {#if !hideLabel}
    <span
      class="pointer-events-none relative mb-03 block block-(--cds-form-skeleton-label-height) inline-(--cds-form-skeleton-label-width) overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
    >
      <span
        use:animateSkeleton
        class="absolute inset-0 bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
      ></span>
    </span>
  {/if}
  <div
    class="pointer-events-none relative block-(--cds-text-area-skeleton-height) inline-full overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
  >
    <span
      use:animateSkeleton
      class="absolute inset-0 bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
    ></span>
  </div>
</div>
