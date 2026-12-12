<script lang="ts">
  import {
    getContext,
    setContext,
    onMount,
    untrack,
    type Snippet,
  } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { writable } from "svelte/store";
  import type {
    DataTableContext,
    ToolbarContext,
    ToolbarSize,
  } from "./data-table-context.js";
  let {
    size,
    ariaLabel = "data table toolbar",
    sticky = false,
    stickyOffset,
    children,
    class: className,
    style,
    ...attributes
  }: Omit<HTMLAttributes<HTMLElement>, "children"> & {
    size?: ToolbarSize;
    ariaLabel?: string;
    sticky?: boolean;
    stickyOffset?: string | number;
    children?: Snippet;
  } = $props();
  const UI_SHELL_HEADER_HEIGHT = 48;
  let headerRendered = $state(false);
  let ref = $state<HTMLElement | null>(null);
  const effectiveStickyOffset = $derived(
    stickyOffset ?? (headerRendered ? UI_SHELL_HEADER_HEIGHT : 0),
  );
  onMount(() => {
    const updateHeader = () => {
      headerRendered = Boolean(
        document.querySelector(".cf-ui-header, .bx--header"),
      );
    };
    updateHeader();
    const observer = new MutationObserver(updateHeader);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  });
  const context = getContext<DataTableContext | undefined>("carbon:DataTable");
  const tableSize = context?.tableSize ?? writable("medium");
  const inheritedSize = $derived(
    $tableSize === "compact" || $tableSize === "xs"
      ? "xs"
      : $tableSize === "short" || $tableSize === "sm"
        ? "sm"
        : "default",
  );
  const effectiveSize = $derived(size ?? inheritedSize);
  const toolbarSize = writable<ToolbarSize>(untrack(() => effectiveSize)),
    overflowVisible = writable(false),
    batchActionsActive = context?.batchActionsActive ?? writable(false);
  $effect(() => {
    toolbarSize.set(effectiveSize);
  });
  setContext<ToolbarContext>("carbon:Toolbar", {
    toolbarSize,
    overflowVisible,
    batchActionsActive,
    setOverflowVisible: (value) => overflowVisible.set(value),
    getRef: () => ref,
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<section
  {...attributes}
  bind:this={ref}
  tabindex="-1"
  aria-label={ariaLabel}
  class={[
    "relative flex inline-full bg-layer outline-none",
    effectiveSize === "xs"
      ? "block-06"
      : effectiveSize === "sm"
        ? "block-07"
        : "block-09",
    sticky && "sticky z-1",
    $overflowVisible ? "overflow-visible" : "[overflow:inherit]",
    className,
  ]}
  {style}
  style:top={sticky
    ? typeof effectiveStickyOffset === "number"
      ? `${effectiveStickyOffset}px`
      : effectiveStickyOffset
    : undefined}
>
  {@render children?.()}
</section>
