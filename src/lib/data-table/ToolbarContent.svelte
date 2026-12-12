<script lang="ts">
  import { getContext, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { writable } from "svelte/store";
  import type { ToolbarContext } from "./data-table-context.js";
  let {
    children,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    children?: Snippet;
  } = $props();
  const context = getContext<ToolbarContext | undefined>("carbon:Toolbar");
  const active = context?.batchActionsActive ?? writable(false);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...attributes}
  inert={$active}
  class={[
    "relative flex min-inline-0 inline-full items-center justify-end",
    $active && "invisible",
    className,
  ]}
>
  {@render children?.()}
</div>
