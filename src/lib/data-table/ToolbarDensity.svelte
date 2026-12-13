<script lang="ts">
  import { getContext, type ComponentProps } from "svelte";
  import { writable } from "svelte/store";
  import RowExpand from "carbon-icons-svelte/lib/RowExpand.svelte";
  import MenuButton from "../menu/MenuButton.svelte";
  import MenuItem from "../menu/MenuItem.svelte";
  import MenuItemRadioGroup from "../menu/MenuItemRadioGroup.svelte";
  import type {
    DataTableContext,
    ToolbarContext,
  } from "./data-table-context.js";
  import { tableRowHeights, type DataTableSize } from "./data-table.js";

  let {
    size = $bindable<DataTableSize | undefined>(undefined),
    icon = RowExpand,
    sizes = ["xs", "sm", "md", "lg", "xl"],
    formatLabel = (value: DataTableSize) =>
      ({
        xs: "Extra small",
        sm: "Small",
        md: "Medium",
        lg: "Large",
        xl: "Extra large",
        compact: "Compact",
        short: "Short",
        medium: "Medium",
        tall: "Tall",
      })[value],
    labelText = "Row height",
    direction = "bottom",
    open = $bindable(false),
    onchange,
    class: className,
    ...attributes
  }: Omit<
    ComponentProps<typeof MenuButton>,
    "size" | "onchange" | "labelText"
  > & {
    labelText?: string;
    size?: DataTableSize;
    sizes?: readonly DataTableSize[];
    formatLabel?: (size: DataTableSize) => string;
    onchange?: (event: CustomEvent<{ size: DataTableSize }>) => void;
  } = $props();
  const context = getContext<DataTableContext | undefined>("carbon:DataTable"),
    toolbar = getContext<ToolbarContext | undefined>("carbon:Toolbar");
  const tableSize = context?.tableSize ?? writable<DataTableSize>("md"),
    toolbarSize = toolbar?.toolbarSize ?? writable("default");
  const selectedId = $derived.by(() => {
    const current = size ?? $tableSize ?? "md";
    if (sizes.includes(current)) return current;
    return sizes.find(
      (item) => tableRowHeights[item] === tableRowHeights[current],
    );
  });
  function select(nextSize: DataTableSize) {
    size = nextSize;
    onchange?.(new CustomEvent("change", { detail: { size: nextSize } }));
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<MenuButton
  {...attributes}
  {icon}
  {labelText}
  {direction}
  iconOnly
  size={$toolbarSize === "xs" ? "xs" : $toolbarSize === "sm" ? "sm" : "lg"}
  bind:open
  class={["shrink-0", className]}
>
  <MenuItemRadioGroup {labelText} {selectedId}
    >{#each sizes as item (item)}<MenuItem
        id={item}
        labelText={formatLabel(item)}
        onclick={() => select(item)}
      />{/each}</MenuItemRadioGroup
  >
</MenuButton>
