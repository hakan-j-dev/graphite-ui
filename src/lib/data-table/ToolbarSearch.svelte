<script lang="ts" generics="Row extends { id: unknown }">
  import { getContext, onDestroy, tick, untrack } from "svelte";
  import { writable } from "svelte/store";
  import Search from "../search/Search.svelte";
  import type { SearchProps, SearchValue } from "../search/search.js";
  import type {
    DataTableContext,
    ToolbarContext,
  } from "./data-table-context.js";
  type Props = Omit<
    SearchProps,
    "value" | "expanded" | "expandable" | "ref" | "debounce"
  > & {
    value?: SearchValue;
    expanded?: boolean;
    persistent?: boolean;
    shouldFilterRows?: boolean | ((row: Row, value: string) => boolean);
    filteredRowIds?: readonly Row["id"][];
    debounce?: number;
    ref?: HTMLInputElement | null;
  };
  let {
    value = $bindable<SearchValue>(""),
    expanded = $bindable(false),
    persistent = false,
    disabled = false,
    tabindex = 0,
    shouldFilterRows = false,
    filteredRowIds = $bindable<readonly Row["id"][]>([]),
    debounce = 0,
    ref = $bindable<HTMLInputElement | null>(null),
    onfocus,
    onblur,
    onclear,
    searchClass,
    size,
    ...attributes
  }: Props = $props();
  const context = getContext<DataTableContext | undefined>("carbon:DataTable"),
    toolbar = getContext<ToolbarContext | undefined>("carbon:Toolbar");
  const toolbarSize = toolbar?.toolbarSize ?? writable("default");
  let timer: ReturnType<typeof setTimeout> | undefined;
  function applyFilter() {
    if (!context || !shouldFilterRows) return;
    const next = context.filterRows(
      String(value ?? ""),
      shouldFilterRows as DataTableContext["filterRows"] extends (
        value: string,
        filter?: infer T,
      ) => unknown
        ? T
        : never,
    ) as readonly Row["id"][];
    if (
      next.length !== filteredRowIds.length ||
      next.some((id, index) => id !== filteredRowIds[index])
    )
      filteredRowIds = next;
  }

  $effect(() => {
    context?.sourceRows();
    void value;
    void shouldFilterRows;
    void debounce;
    clearTimeout(timer);
    if (shouldFilterRows) {
      if (debounce > 0 && String(value ?? "").length)
        timer = setTimeout(() => untrack(applyFilter), debounce);
      else untrack(applyFilter);
    }
  });
  $effect(() => {
    if (!persistent) expanded = String(value ?? "").length > 0;
  });
  onDestroy(() => clearTimeout(timer));
  export function clear() {
    value = "";
    if (!persistent) expanded = false;
  }
  async function focus(
    event: FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onfocus?.(event);
    await tick();
    if (disabled || persistent || expanded) return;
    expanded = true;
    await tick();
    ref?.focus();
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<Search
  {...attributes}
  {disabled}
  {tabindex}
  bind:value
  bind:ref
  bind:expanded
  expandable={!persistent}
  size={size ??
    ($toolbarSize === "xs" ? "xs" : $toolbarSize === "sm" ? "sm" : "xl")}
  searchClass={[
    "min-inline-0",
    persistent
      ? "flex-1 [&_.cf-search-input]:border-0 [@media(any-hover:hover)]:[&_.cf-search-input:not(:disabled):hover]:bg-field-hover [&_.cf-search-input:not(:disabled):active]:bg-field-hover [&_.cf-search-input:not(:disabled):not(:placeholder-shown)]:bg-field-hover"
      : "ms-auto",
    searchClass,
  ]}
  onfocus={focus}
  onblur={(event) => {
    onblur?.(event);
    expanded = !persistent && String(value ?? "").length > 0;
  }}
  onclear={(event) => {
    clear();
    onclear?.(event);
  }}
/>
