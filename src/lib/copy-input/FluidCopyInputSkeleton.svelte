<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type FluidCopyInputSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  >;
</script>

<script lang="ts">
  import FluidTextInputSkeleton from "../text-input/FluidTextInputSkeleton.svelte";
  let { class: className, ...rest }: FluidCopyInputSkeletonProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<FluidTextInputSkeleton
  {...rest}
  class={["cf-fluid-copy-input-skeleton", className]}
/>
