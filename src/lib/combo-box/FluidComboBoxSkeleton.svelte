<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type FluidComboBoxSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  >;
</script>

<script lang="ts">
  import FluidDropdownSkeleton from "../dropdown/FluidDropdownSkeleton.svelte";
  let { class: className, ...attributes }: FluidComboBoxSkeletonProps =
    $props();
</script>

<!-- 두 Fluid skeleton의 원본 구조가 같으므로 같은 실제 본체를 사용한다. -->
<FluidDropdownSkeleton
  {...attributes}
  class={["cf-fluid-combo-box-skeleton", className]}
/>
