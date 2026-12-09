<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  import type { TagSize } from "./tag-styles.js";
  export type TagSkeletonProps = Omit<
    HTMLAttributes<HTMLSpanElement>,
    "children"
  > & { size?: TagSize };
</script>

<script lang="ts">
  import { tagBase, tagSizes } from "./tag-styles.js";
  import {
    animateSkeleton,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  let {
    size = "default",
    class: className,
    ...rest
  }: TagSkeletonProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<span
  {...rest}
  class={[
    tagBase,
    tagSizes[size],
    "cf-tag-skeleton border-0 pointer-events-none relative inline-(--cds-tag-skeleton-width) overflow-hidden bg-skeleton-background text-text-primary p-0 shadow-none forced-colors:bg-[CanvasText] [@supports(hanging-punctuation:first)_and_(font:-apple-system-body)_and_(-webkit-appearance:none)]:transform-[translateZ(0)]",
    className,
  ]}
  ><span aria-hidden="true" use:animateSkeleton class={skeletonShimmerClass}
  ></span></span
>
