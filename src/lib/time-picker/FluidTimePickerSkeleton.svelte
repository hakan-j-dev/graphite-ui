<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import FluidTextInputSkeleton from "../text-input/FluidTextInputSkeleton.svelte";
  import FluidSelectSkeleton from "../select/FluidSelectSkeleton.svelte";
  let {
    isOnlyTwo = false,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    isOnlyTwo?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  class={[
    "cf-fluid-time-picker-skeleton flex inline-full",
    !isOnlyTwo &&
      "[&>*:nth-child(1)]:basis-1/4 [&>*:nth-child(2)]:basis-1/4 [&>*:last-child]:basis-1/2",
    isOnlyTwo && "*:basis-1/2",
    className,
  ]}
>
  <FluidTextInputSkeleton /><FluidSelectSkeleton
  />{#if !isOnlyTwo}<FluidSelectSkeleton />{/if}
</div>
