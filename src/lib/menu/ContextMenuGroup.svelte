<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import { writable } from "svelte/store";
  import type { CarbonContextMenuGroupContext } from "./context-menu.js";
  let {
    selectedIds = $bindable<readonly string[]>([]),
    labelText = "",
    children,
  }: {
    selectedIds?: readonly string[];
    labelText?: string;
    children?: Snippet;
  } = $props();
  const currentIds = writable(untrack(() => selectedIds));
  setContext<CarbonContextMenuGroupContext>("carbon:ContextMenuGroup", {
    currentIds,
    addOption({ id }) {
      if (!selectedIds.includes(id)) selectedIds = [...selectedIds, id];
    },
    toggleOption({ id }) {
      selectedIds = selectedIds.includes(id)
        ? selectedIds.filter((value) => value !== id)
        : [...selectedIds, id];
    },
  });
  $effect(() => {
    currentIds.set(selectedIds);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li role="none">
  <ul role="group" aria-label={labelText} class="m-0 p-0 list-none">
    {@render children?.()}
  </ul>
</li>
