<script lang="ts" module>
  export type { TabsVerticalProps, CarbonTabsContext } from "./tabs.js";
</script>

<script lang="ts">
  import TabsRoot from "./TabsRoot.svelte";
  import type { TabsVerticalProps } from "./tabs.js";

  const FIRST_TAB_INDEX = 0;
  let {
    selected = $bindable(FIRST_TAB_INDEX),
    selectedId = $bindable<string | undefined>(undefined),
    size = "xl",
    ...rest
  }: TabsVerticalProps = $props();
</script>

<TabsRoot {...rest} bind:selected bind:selectedId {size} vertical />
