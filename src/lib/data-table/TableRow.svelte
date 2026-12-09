<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { tableAIRowClasses } from "./table-ai.js";
  let {
    children,
    isSelected = false,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLTableRowElement>, "children"> & {
    children?: Snippet;
    isSelected?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<tr
  {...attributes}
  data-table-selected={isSelected || undefined}
  class={[
    "cf-table-row",
    tableAIRowClasses,
    isSelected &&
      "bg-layer-selected [&.cf-table-row>td]:border-bs-layer-selected [&.cf-table-row>td]:border-be-layer-active [&.cf-table-row>td]:text-text-primary [&.cf-table-row:first-of-type>td]:border-bs-border-subtle-selected [&.cf-table-row:last-of-type>td]:border-bs-layer-selected [&.cf-table-row:last-of-type>td]:border-be-layer-selected [@media(any-hover:hover)]:[&.cf-table-row:hover]:bg-layer-selected-hover [@media(any-hover:hover)]:[&.cf-table-row:hover>td]:border-bs-layer-selected-hover [@media(any-hover:hover)]:[&.cf-table-row:hover>td]:border-be-layer-selected-hover",
    className,
  ]}>{@render children?.()}</tr
>
