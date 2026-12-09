<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import { writable } from "svelte/store";
  import type { MenuRadioContext } from "./menu.js";
  let {
    selectedId = $bindable<string>(""),
    labelText = "",
    children,
  }: { selectedId?: string; labelText?: string; children?: Snippet } = $props();
  const currentId = writable<string>("");
  const isSeedable = untrack(() => selectedId === "");
  setContext<MenuRadioContext>("carbon:MenuItemRadioGroup", {
    currentId,
    addOption({ id }) {
      if (isSeedable && !selectedId) selectedId = id;
    },
    setOption({ id }) {
      selectedId = id;
    },
  });
  $effect(() => {
    currentId.set(selectedId);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li role="none">
  <ul role="group" aria-label={labelText} class="m-0 list-none p-0">
    {@render children?.()}
  </ul>
</li>
