<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type FluidMultiSelectSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  >;
</script>

<script lang="ts">
  import FluidDropdownSkeleton from "../dropdown/FluidDropdownSkeleton.svelte";
  let { class: className, ...attributes }: FluidMultiSelectSkeletonProps =
    $props();
</script>

<!-- 고정 Fluid 목록 Skeleton의 실제 본체와 모션을 공유한다. -->
<FluidDropdownSkeleton
  {...attributes}
  class={["cf-fluid-multi-select-skeleton", className]}
/>
