<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import TextInputSkeleton from "../text-input/TextInputSkeleton.svelte";
  import SelectSkeleton from "../select/SelectSkeleton.svelte";
  let {
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div {...rest} class={["cf-time-picker-skeleton flex items-end", className]}>
  <div class="flex flex-col">
    <TextInputSkeleton />
  </div>
  <div class="mx-01">
    <SelectSkeleton hideLabel />
  </div>
  <div>
    <SelectSkeleton hideLabel />
  </div>
</div>
