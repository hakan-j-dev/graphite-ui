<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import { writable } from "svelte/store";
  import type { MenuGroupContext } from "./menu.js";
  let {
    selectedIds = $bindable<readonly string[]>([]),
    labelText = "",
    children,
  }: {
    selectedIds?: readonly string[];
    labelText?: string;
    children?: Snippet;
  } = $props();
  const currentIds = writable<readonly string[]>([]);
  const isSeedable = untrack(() => selectedIds.length === 0);
  setContext<MenuGroupContext>("carbon:MenuItemGroup", {
    currentIds,
    addOption({ id }) {
      if (isSeedable && !selectedIds.includes(id))
        selectedIds = [...selectedIds, id];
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
  <ul role="group" aria-label={labelText} class="m-0 list-none p-0">
    {@render children?.()}
  </ul>
</li>
