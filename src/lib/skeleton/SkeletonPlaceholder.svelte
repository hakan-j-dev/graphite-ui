<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "./skeleton.js";
  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    size?: number | string;
    width?: number | string;
    height?: number | string;
  };
  let { size, width, height, class: className, ...rest }: Props = $props();
  const length = (value: number | string | undefined) =>
    typeof value === "number" ? `${value}px` : value;
  const resolvedWidth = $derived(length(width ?? size));
  const resolvedHeight = $derived(length(height ?? size));
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  aria-hidden="true"
  {...rest}
  class={[
    "cf-skeleton-placeholder inline-(--cds-skeleton-placeholder-size) block-(--cds-skeleton-placeholder-size)",
    skeletonBaseClass,
    className,
  ]}
  style:width={resolvedWidth}
  style:height={resolvedHeight}
>
  <span use:animateSkeleton class={skeletonShimmerClass}></span>
</div>
