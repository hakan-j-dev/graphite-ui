<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import SkeletonText from "../skeleton/SkeletonText.svelte";
  import { paginationSizeValues, type PaginationSize } from "./pagination.js";
  let {
    size = "md",
    class: className,
    style,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    size?: PaginationSize;
  } = $props();
  const textClasses =
    "[&.cf-skeleton-text]:mb-0 [&.cf-skeleton-text]:me-05 mobile:hidden";
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  data-pagination-size={size}
  class={[
    "cf-pagination cf-pagination-skeleton type-body-compact-01 box-border flex items-center justify-between min-block-(--pagination-control-size) bg-layer text-text-primary border-bs border-border-subtle inline-[calc(100%-var(--cds-pagination-inline-size-adjustment))] [.cf-data-table-container+&]:border-bs-0",
    className,
  ]}
  style={(style ?? "") +
    ";--pagination-control-size:" +
    paginationSizeValues[size]}
>
  <div class="cf-pagination-left flex items-center block-full pr-05 md:px-05">
    <SkeletonText
      width="var(--cds-pagination-skeleton-label-inline-size)"
      class={textClasses}
    />
    <SkeletonText
      width="var(--cds-pagination-skeleton-select-inline-size)"
      class={textClasses}
    />
    <SkeletonText
      width="var(--cds-pagination-skeleton-range-inline-size)"
      class={textClasses}
    />
  </div>
  <div
    class="cf-pagination-right cf-pagination-inline flex items-center block-full"
  >
    <SkeletonText
      width="var(--cds-pagination-skeleton-label-inline-size)"
      class={textClasses}
    />
  </div>
</div>
