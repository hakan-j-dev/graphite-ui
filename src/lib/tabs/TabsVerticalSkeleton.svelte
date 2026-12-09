<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type TabsVerticalSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & { count?: number };
</script>

<script lang="ts">
  import TabsSkeletonFrame from "./TabsSkeletonFrame.svelte";
  let props: TabsVerticalSkeletonProps = $props();
</script>

<TabsSkeletonFrame {...props} vertical />
