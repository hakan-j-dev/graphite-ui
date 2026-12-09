<script lang="ts">
  import { getContext } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    radioButtonGroupContext,
    type RadioButtonGroupContext,
  } from "./radio-button-context.js";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  let {
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> = $props();
  const context = getContext<RadioButtonGroupContext | undefined>(
    radioButtonGroupContext,
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  aria-hidden="true"
  {...attributes}
  class={[
    "cf-radio-button-wrapper cf-radio-button-skeleton relative min-inline-0",
    context?.orientation === "vertical"
      ? "mb-[calc(var(--cds-spacing-03)-2px)]"
      : "not-last-of-type:me-05",
    className,
  ]}
>
  <span
    class={[
      "flex items-start justify-center inline-(--cds-choice-skeleton-label-width) block-(--cds-radio-skeleton-label-height)",
      skeletonBaseClass,
    ]}><span use:animateSkeleton class={skeletonShimmerClass}></span></span
  >
</div>
