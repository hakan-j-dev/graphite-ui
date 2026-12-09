<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type SwitchPanelProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "id"
  > & {
    id?: string;
    lazy?: boolean;
    unmountOnHide?: boolean;
    ref?: HTMLDivElement | null;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { getContext, onMount, untrack } from "svelte";
  import {
    contentSwitcherContext,
    type CarbonContentSwitcherContext,
  } from "./content-switcher.js";
  const uniqueId = $props.id();
  let {
    id = `switch-panel-${uniqueId}`,
    lazy = false,
    unmountOnHide = false,
    ref = $bindable<HTMLDivElement | null>(null),
    children,
    ...rest
  }: SwitchPanelProps = $props();
  const { currentId, pairs, addPanel, removePanel } =
    getContext<CarbonContentSwitcherContext>(contentSwitcherContext);
  untrack(() => addPanel(id));
  onMount(() => () => removePanel(id));
  const switchId = $derived($pairs.switchByPanel[id]);
  const selected = $derived(switchId !== undefined && $currentId === switchId);
  let selectedOnce = $state(false);
  $effect(() => {
    if (selected) selectedOnce = true;
  });
  const shouldMount = $derived(
    unmountOnHide ? selected : lazy ? selectedOnce : true,
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  bind:this={ref}
  role="tabpanel"
  tabindex="0"
  aria-labelledby={switchId}
  hidden={selected ? undefined : true}
  {id}
  {...rest}
>
  {#if shouldMount}{@render children?.()}{/if}
</div>
