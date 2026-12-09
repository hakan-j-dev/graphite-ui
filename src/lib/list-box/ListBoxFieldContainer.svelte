<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    ref = $bindable<HTMLDivElement | null>(null),
    children,
    fullHeight = false,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    ref?: HTMLDivElement | null;
    fullHeight?: boolean;
    children?: Snippet;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  bind:this={ref}
  data-list-box-field
  {...attributes}
  class={[
    "relative inline-flex box-border inline-full min-inline-0 items-center p-0 align-top whitespace-nowrap text-ellipsis outline-none",
    fullHeight ? "block-full" : "block-[calc(100%+1px)]",
    className,
  ]}
>
  {@render children?.()}
</div>
