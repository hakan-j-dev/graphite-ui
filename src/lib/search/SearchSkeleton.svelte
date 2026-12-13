<script lang="ts">
  import { animateSkeleton } from "../skeleton/skeleton.js";
  import { searchHeights, type SearchSkeletonProps } from "./search.js";
  let {
    size = "lg",
    hideLabel = false,
    class: className,
    ...rest
  }: SearchSkeletonProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  class={["cf-search-skeleton inline-full", searchHeights[size], className]}
>
  {#if !hideLabel}<span
      class="relative mb-03 block block-(--cds-form-skeleton-label-height) inline-(--cds-form-skeleton-label-width) overflow-hidden bg-skeleton-background"
      ><span use:animateSkeleton class="absolute inset-0 bg-skeleton-element"
      ></span></span
    >{/if}
  <div
    class="relative inline-full block-(--search-height) overflow-hidden bg-skeleton-background forced-colors:bg-[CanvasText]"
  >
    <span
      use:animateSkeleton
      class="absolute inset-0 bg-skeleton-element forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
    ></span>
  </div>
</div>
