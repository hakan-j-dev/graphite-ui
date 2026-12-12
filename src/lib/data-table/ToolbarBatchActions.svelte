<script lang="ts">
  import { getContext, onDestroy, tick, untrack, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { writable } from "svelte/store";
  import { motion, resolveDuration } from "@carbon/motion";
  import Button from "../button/Button.svelte";
  import type {
    DataTableContext,
    ToolbarContext,
  } from "./data-table-context.js";
  const SINGLE_SELECTION_COUNT = 1;
  const duration = resolveDuration("fast-02");
  const easing = motion("standard", "productive");
  let {
    formatTotalSelected = (count: number) =>
      `${count} item${count === SINGLE_SELECTION_COUNT ? "" : "s"} selected`,
    active,
    selectedIds = [],
    children,
    cancel,
    oncancel,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children" | "oncancel"> & {
    formatTotalSelected?: (count: number) => string;
    active?: boolean;
    selectedIds?: readonly unknown[];
    children?: Snippet;
    cancel?: Snippet;
    oncancel?: (event: CustomEvent<null>) => void;
  } = $props();
  const context = getContext<DataTableContext | undefined>("carbon:DataTable"),
    toolbar = getContext<ToolbarContext | undefined>("carbon:Toolbar");
  const selectedStore =
    context?.batchSelectedIds ?? writable<readonly unknown[]>([]);
  const overflow = toolbar?.overflowVisible ?? writable(false),
    toolbarSize = toolbar?.toolbarSize ?? writable("default");
  const ids = $derived(context ? $selectedStore : selectedIds),
    show = $derived(active ?? ids.length > 0);
  untrack(() => toolbar?.batchActionsActive.set(show));
  onDestroy(() => toolbar?.batchActionsActive.set(false));
  let wrapper = $state<HTMLDivElement>();
  $effect.pre(() => {
    toolbar?.batchActionsActive.set(show);
    if (!show && wrapper?.contains(document.activeElement))
      void tick().then(() => toolbar?.getRef()?.focus());
  });
  function cancelSelection() {
    const event = new CustomEvent<null>("cancel", {
      detail: null,
      cancelable: true,
    });
    oncancel?.(event);
    if (!event.defaultPrevented) context?.resetSelectedRowIds();
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if !$overflow}<div
    {...attributes}
    bind:this={wrapper}
    inert={!show}
    aria-hidden={!show}
    style:--batch-duration={duration}
    style:--batch-easing={easing}
    class={[
      "absolute inset-0 z-1 flex items-center justify-between bg-background-brand text-text-on-color [transition:translate_var(--batch-duration)_var(--batch-easing),clip-path_var(--batch-duration)_var(--batch-easing),opacity_var(--batch-duration)_var(--batch-easing)] motion-reduce:transition-none",
      show
        ? "translate-y-0 opacity-100 pointer-events-auto [clip-path:polygon(0_0,300%_0,300%_300%,0_300%)]"
        : "translate-y-full opacity-0 pointer-events-none [clip-path:polygon(0_0,100%_0,100%_0,0_0)]",
      className,
    ]}
  >
    <div class="px-05">
      <p class="type-body-compact-01" aria-live="polite" aria-atomic="true">
        {formatTotalSelected(ids.length)}
      </p>
    </div>
    <div class="flex block-full items-center">
      {@render children?.()}<Button
        layout="inline"
        size={$toolbarSize === "xs"
          ? "xs"
          : $toolbarSize === "sm"
            ? "small"
            : "default"}
        kind="primary"
        class="relative pe-05! items-center before:absolute before:inset-s-0 before:block-05 before:inline-px before:bg-text-on-color"
        tabindex={show ? 0 : -1}
        onclick={cancelSelection}
        >{#if cancel}{@render cancel()}{:else}Cancel{/if}</Button
      >
    </div>
  </div>{/if}
