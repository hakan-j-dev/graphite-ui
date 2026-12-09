<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import { writable } from "svelte/store";
  import type { CarbonContextMenuRadioGroupContext } from "./context-menu.js";
  let {
    selectedId = $bindable(""),
    labelText = "",
    children,
  }: { selectedId?: string; labelText?: string; children?: Snippet } = $props();
  const currentId = writable(untrack(() => selectedId));
  const radioIds = writable<readonly string[]>([]);
  setContext<CarbonContextMenuRadioGroupContext>(
    "carbon:ContextMenuRadioGroup",
    {
      currentId,
      radioIds,
      addOption({ id }) {
        radioIds.update((ids) => (ids.includes(id) ? ids : [...ids, id]));
      },
      setOption({ id }) {
        selectedId = id;
      },
    },
  );
  $effect(() => {
    currentId.set(selectedId);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li role="none">
  <ul role="group" aria-label={labelText} class="m-0 p-0 list-none">
    {@render children?.()}
  </ul>
</li>
