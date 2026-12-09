<script lang="ts" module>
  export type {
    ContentSwitcherProps,
    CarbonContentSwitcherContext,
  } from "./content-switcher.js";
</script>

<script lang="ts">
  import { onMount, setContext, tick, untrack } from "svelte";
  import { derived, get, writable } from "svelte/store";
  import { batchTabsUpdates } from "../tabs/tabs.js";
  import {
    contentSwitcherContext,
    type ContentSwitcherProps,
    type SwitchRegistration,
    type CarbonContentSwitcherContext,
  } from "./content-switcher.js";

  const NO_SELECTION = -1;
  const FIRST_SELECTION = 0;
  const NEXT_SWITCH = 1;
  const PREVIOUS_SWITCH = -1;
  let {
    selectedIndex = $bindable(FIRST_SELECTION),
    selectedId = $bindable<string | undefined>(undefined),
    size,
    selectionMode = "automatic",
    lowContrast = false,
    ref = $bindable<HTMLDivElement | null>(null),
    layout = "block",
    children,
    content,
    onchange,
    onkeydown,
    class: className,
    ...rest
  }: ContentSwitcherProps = $props();
  const switches = writable<readonly SwitchRegistration[]>([]);
  const panels = writable<readonly { id: string }[]>([]);
  const currentId = writable<string | null>(null);
  const activeTooltip = writable<string | null>(null);
  const batchSwitches = batchTabsUpdates(switches);
  const batchPanels = batchTabsUpdates(panels);
  let needsSync = $state(false);
  let committedIndex = NO_SELECTION;
  let focusedIndex = NO_SELECTION;
  const iconOnly = $derived(
    $switches.length > 0 && $switches.every((item) => item.icon),
  );
  const tabStopId = derived([switches, currentId], ([items, id]) => {
    const current = items.find((item) => item.id === id);
    return current && !current.disabled
      ? current.id
      : (items.find((item) => !item.disabled)?.id ?? null);
  });
  const pairs = derived([switches, panels], ([items, panelItems]) => {
    const panelBySwitch: Record<string, string> = {};
    const switchByPanel: Record<string, string> = {};
    for (
      let index = 0;
      index < Math.min(items.length, panelItems.length);
      index++
    ) {
      panelBySwitch[items[index].id] = panelItems[index].id;
      switchByPanel[panelItems[index].id] = items[index].id;
    }
    return { panelBySwitch, switchByPanel };
  });
  function syncOrder() {
    if (!ref) return;
    const items = get(switches);
    const preserved =
      selectedIndex === committedIndex
        ? get(currentId)
        : items[selectedIndex]?.id;
    const nodes = Array.from(ref.querySelectorAll<HTMLElement>("[role=tab]"));
    const ordered = nodes.flatMap(
      (node) => items.find((item) => item.id === node.id) ?? [],
    );
    if (
      ordered.length === items.length &&
      ordered.some((item, index) => item.id !== items[index].id)
    ) {
      switches.set(ordered);
      const nextIndex = ordered.findIndex((item) => item.id === preserved);
      if (nextIndex >= 0) selectedIndex = nextIndex;
    }
    const panelItems = get(panels);
    const panelNodes = Array.from(
      ref.parentElement?.querySelectorAll<HTMLElement>("[role=tabpanel]") ?? [],
    );
    const orderedPanels = panelNodes.flatMap(
      (node) => panelItems.find((item) => item.id === node.id) ?? [],
    );
    if (
      orderedPanels.length === panelItems.length &&
      orderedPanels.some((item, index) => item.id !== panelItems[index].id)
    )
      panels.set(orderedPanels);
  }
  function update(id: string) {
    const index = get(switches).findIndex((item) => item.id === id);
    if (index < 0) return;
    if (selectedId === undefined) selectedIndex = index;
    else selectedId = id;
  }
  const context: CarbonContentSwitcherContext = {
    currentId,
    activeTooltip,
    tabStopId,
    pairs,
    update,
    add(data) {
      batchSwitches((items) => {
        const index = items.findIndex((item) => item.id === data.id);
        if (index >= 0) {
          const previous = items[index];
          if (
            previous.text === data.text &&
            previous.icon === data.icon &&
            previous.disabled === data.disabled
          )
            return items;
          return items.map((item, position) =>
            position === index ? data : item,
          );
        }
        if (selectedId === undefined && data.selected)
          selectedIndex = items.length;
        needsSync = true;
        return [...items, data];
      });
    },
    remove(id) {
      batchSwitches((items) => {
        needsSync = true;
        return items.filter((item) => item.id !== id);
      });
    },
    setDisabled(id, disabled) {
      batchSwitches((items) =>
        items.map((item) => (item.id === id ? { ...item, disabled } : item)),
      );
    },
    addPanel(id) {
      batchPanels((items) => {
        if (items.some((item) => item.id === id)) return items;
        needsSync = true;
        return [...items, { id }];
      });
    },
    removePanel(id) {
      batchPanels((items) => items.filter((item) => item.id !== id));
    },
    get iconOnly() {
      return iconOnly;
    },
    get lowContrast() {
      return lowContrast;
    },
    get size() {
      return size;
    },
  };
  setContext(contentSwitcherContext, context);
  $effect(() => {
    const items = $switches;
    if (!items.length) return;
    const found =
      selectedId === undefined
        ? selectedIndex
        : items.findIndex((item) => item.id === selectedId);
    const index = Math.max(
      0,
      Math.min(found < 0 ? selectedIndex : found, items.length - 1),
    );
    selectedIndex = index;
    if (selectedId !== undefined) selectedId = items[index].id;
    currentId.set(items[index].id);
    if (committedIndex !== index) {
      focusedIndex = NO_SELECTION;
      if (committedIndex >= 0)
        onchange?.(new CustomEvent("change", { detail: index }));
      committedIndex = index;
    }
  });
  $effect(() => {
    if (needsSync && ref) {
      needsSync = false;
      untrack(syncOrder);
    }
  });
  onMount(() => {
    const observer = new MutationObserver(syncOrder);
    if (ref?.parentElement)
      observer.observe(ref.parentElement, { childList: true, subtree: true });
    return () => observer.disconnect();
  });
  async function navigate(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLDivElement },
  ) {
    onkeydown?.(event);
    if (
      !ref ||
      !(event.target instanceof Element) ||
      !event.target.closest("[role=tab]")
    )
      return;
    const items = get(switches);
    if (!items.length) return;
    let index = focusedIndex >= 0 ? focusedIndex : committedIndex;
    if (items[index]?.disabled)
      index = items.findIndex((item) => item.id === get(tabStopId));
    const rtl = getComputedStyle(ref).direction === "rtl";
    const step =
      event.key === (rtl ? "ArrowLeft" : "ArrowRight")
        ? NEXT_SWITCH
        : event.key === (rtl ? "ArrowRight" : "ArrowLeft")
          ? PREVIOUS_SWITCH
          : 0;
    if (step) {
      for (let count = 0; count < items.length; count++) {
        index = (index + step + items.length) % items.length;
        if (!items[index].disabled) break;
      }
    } else if (event.key === "Home")
      index = items.findIndex((item) => !item.disabled);
    else if (event.key === "End")
      index = items.findLastIndex((item) => !item.disabled);
    else return;
    event.preventDefault();
    if (index < 0 || items[index].disabled) return;
    if (selectionMode === "manual") focusedIndex = index;
    else update(items[index].id);
    await tick();
    ref.ownerDocument.getElementById(items[index].id)?.focus();
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  bind:this={ref}
  {...rest}
  role="tablist"
  data-control-layout={layout}
  data-low-contrast={lowContrast || undefined}
  data-icon-only={iconOnly || undefined}
  class={[
    "cf-content-switcher min-inline-0 max-inline-full grid-flow-col auto-cols-fr rounded-04 [outline:1px_solid_var(--cds-border-inverse)] -outline-offset-1 has-disabled:outline-border-disabled",
    iconOnly
      ? "inline-flex inline-max"
      : layout === "block"
        ? "grid inline-full"
        : "inline-grid inline-max",
    size === "sm"
      ? "block-size-sm"
      : size === "xl"
        ? "block-size-lg"
        : "block-size-md",
    lowContrast && "bg-content-switcher-background outline-border-strong",
    className,
  ]}
  onkeydown={navigate}
>
  {@render children?.()}
</div>
{@render content?.()}
