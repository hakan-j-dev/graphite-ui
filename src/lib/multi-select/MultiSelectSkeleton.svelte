<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type MultiSelectSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  >;
</script>

<script lang="ts">
  import ComboBoxSkeleton from "../combo-box/ComboBoxSkeleton.svelte";
  let { class: className, ...attributes }: MultiSelectSkeletonProps = $props();
</script>

<!-- 고정 MultiSelect·ComboBox Skeleton의 같은 native 필드를 공유한다. -->
<ComboBoxSkeleton
  {...attributes}
  class={["cf-multi-select-skeleton", className]}
/>
