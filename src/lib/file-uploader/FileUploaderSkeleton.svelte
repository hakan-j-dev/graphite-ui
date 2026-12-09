<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";

  export type FileUploaderSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    hideLabelTitle?: boolean;
    hideLabelDescription?: boolean;
  };
</script>

<script lang="ts">
  import SkeletonText from "../skeleton/SkeletonText.svelte";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";

  let {
    hideLabelTitle = false,
    hideLabelDescription = false,
    class: className,
    ...rest
  }: FileUploaderSkeletonProps = $props();
</script>

<div
  {...rest}
  class={[
    "cf-file-uploader-skeleton cf-form-item type-body-compact-01 flex flex-auto flex-col items-start",
    className,
  ]}
>
  {#if !hideLabelTitle}<SkeletonText
      heading
      width="var(--cds-file-uploader-skeleton-title-size)"
    />{/if}
  {#if !hideLabelDescription}<SkeletonText
      width="var(--cds-file-uploader-skeleton-description-size)"
      class="mb-05"
    />{/if}
  <div
    aria-hidden="true"
    class={[
      "cf-file-button-skeleton overflow-hidden inline-(--cds-file-uploader-skeleton-button-size) min-block-size-lg",
      skeletonBaseClass,
    ]}
  >
    <span use:animateSkeleton class={skeletonShimmerClass}></span>
  </div>
</div>
