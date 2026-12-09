<script lang="ts" generics="Row extends { id: unknown }">
  import { getContext, type ComponentProps } from "svelte";
  import { writable } from "svelte/store";
  import ColumnIcon from "carbon-icons-svelte/lib/Column.svelte";
  import MenuButton from "../menu/MenuButton.svelte";
  import MenuItem from "../menu/MenuItem.svelte";
  import type { DataTableHeader } from "./data-table.js";
  import type { ToolbarContext } from "./data-table-context.js";
  let {
    headers = $bindable<DataTableHeader<Row>[]>([]),
    toggleableKeys,
    labelText = "Column visibility",
    align = "end",
    open = $bindable(false),
    ref = $bindable<HTMLButtonElement | null>(null),
    onchange,
    class: className,
    ...attributes
  }: Omit<
    ComponentProps<typeof MenuButton>,
    "onchange" | "ref" | "labelText"
  > & {
    labelText?: string;
    headers?: DataTableHeader<Row>[];
    toggleableKeys?: readonly string[];
    align?: "start" | "end";
    ref?: HTMLButtonElement | null;
    onchange?: (
      event: CustomEvent<{
        headers: DataTableHeader<Row>[];
        settings: { order: string[]; hidden: string[] };
      }>,
    ) => void;
  } = $props();
  const toolbar = getContext<ToolbarContext | undefined>("carbon:Toolbar"),
    toolbarSize = toolbar?.toolbarSize ?? writable("default");
  const listed = $derived(headers.filter((header) => !header.empty));
  const toggleable = $derived(
    toggleableKeys
      ? listed.filter((header) => toggleableKeys.includes(header.key))
      : listed,
  );
  const visibleCount = $derived(
    listed.filter((header) => !header.columnHidden).length,
  );
  const SINGLE_VISIBLE_COLUMN = 1;
  function toggle(key: string) {
    headers = headers.map((header) =>
      header.key === key
        ? { ...header, columnHidden: !header.columnHidden }
        : header,
    );
    onchange?.(
      new CustomEvent("change", {
        detail: {
          headers,
          settings: {
            order: headers.map((header) => header.key),
            hidden: headers
              .filter((header) => header.columnHidden)
              .map((header) => header.key),
          },
        },
      }),
    );
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<MenuButton
  {...attributes}
  icon={ColumnIcon}
  iconOnly
  {labelText}
  intrinsicAlign={align}
  size={$toolbarSize === "xs" ? "xs" : $toolbarSize === "sm" ? "sm" : "lg"}
  bind:open
  bind:ref
  class={["shrink-0", className]}
>
  {#each toggleable as header (header.key)}<MenuItem
      selectable
      labelText={String(header.value ?? header.key)}
      selected={!header.columnHidden}
      disabled={!header.columnHidden && visibleCount === SINGLE_VISIBLE_COLUMN}
      onclick={(event) => {
        event.preventDefault();
        toggle(header.key);
      }}
    />{/each}
</MenuButton>
