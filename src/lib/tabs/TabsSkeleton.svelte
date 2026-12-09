<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  import type { TabsSize } from "./tabs.js";
  export type TabsSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & { count?: number; type?: "default" | "container"; size?: TabsSize };
</script>

<script lang="ts">
  import TabsSkeletonFrame from "./TabsSkeletonFrame.svelte";
  let props: TabsSkeletonProps = $props();
</script>

<TabsSkeletonFrame {...props} />
