<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type RangeSliderSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & { hideLabel?: boolean };
</script>

<script lang="ts">
  import SliderSkeletonFrame from "./SliderSkeletonFrame.svelte";
  let props: RangeSliderSkeletonProps = $props();
</script>

<SliderSkeletonFrame {...props} range />
