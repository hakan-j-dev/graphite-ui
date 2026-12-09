<script lang="ts">
  import { getContext } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    checkboxGroupContext,
    type CheckboxGroupContext,
  } from "./checkbox-context.js";
  import { checkboxLabelClasses } from "./checkbox-appearance.js";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  let {
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> = $props();
  const context = getContext<CheckboxGroupContext | undefined>(
    checkboxGroupContext,
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  aria-hidden="true"
  {...attributes}
  class={[
    "cf-checkbox-skeleton relative min-inline-0",
    context?.orientation === "horizontal"
      ? "me-05 last:me-0"
      : "mb-[calc(var(--cds-spacing-03)-2px)] last:mb-[calc(var(--cds-spacing-02)-1px)]",
    checkboxLabelClasses,
    "cursor-default",
    className,
  ]}
>
  <span
    class={[
      skeletonBaseClass,
      "ms-[calc(var(--cds-spacing-03)-2px)] mt-[calc(var(--cds-spacing-01)/2)] block-05 inline-(--cds-choice-skeleton-label-width)",
    ]}><span use:animateSkeleton class={skeletonShimmerClass}></span></span
  >
</div>
