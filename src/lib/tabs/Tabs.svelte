<script lang="ts" module>
  export type { TabsProps, CarbonTabsContext } from "./tabs.js";
</script>

<script lang="ts">
  import TabsRoot from "./TabsRoot.svelte";
  import type { TabsProps } from "./tabs.js";

  const FIRST_TAB_INDEX = 0;
  let {
    selected = $bindable(FIRST_TAB_INDEX),
    selectedId = $bindable<string | undefined>(undefined),
    ...rest
  }: TabsProps = $props();
</script>

<TabsRoot {...rest} bind:selected bind:selectedId />
