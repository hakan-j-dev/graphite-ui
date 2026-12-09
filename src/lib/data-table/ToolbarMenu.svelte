<script lang="ts">
  import { getContext, onDestroy, type ComponentProps } from "svelte";
  import Settings from "carbon-icons-svelte/lib/Settings.svelte";
  import OverflowMenu from "../menu/OverflowMenu.svelte";
  import type { ToolbarContext } from "./data-table-context.js";
  let {
    menuRef = $bindable(null),
    icon = Settings,
    flipped = true,
    class: className,
    ...attributes
  }: ComponentProps<typeof OverflowMenu> = $props();
  const context = getContext<ToolbarContext | undefined>("carbon:Toolbar");
  let previousVisible = false;
  $effect(() => {
    const visible = Boolean(menuRef);
    if (visible !== previousVisible) {
      previousVisible = visible;
      context?.setOverflowVisible(visible);
    }
  });
  onDestroy(() => {
    if (previousVisible) context?.setOverflowVisible(false);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<OverflowMenu
  {...attributes}
  {icon}
  {flipped}
  bind:menuRef
  class={["shrink-0", className]}
/>
