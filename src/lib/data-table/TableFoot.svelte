<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  let {
    children,
    class: className,
    ...attributes
  }: Omit<HTMLAttributes<HTMLTableSectionElement>, "children"> & {
    children?: Snippet;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<tfoot {...attributes} class={["type-body-compact-01 bg-layer", className]}
  >{@render children?.()}</tfoot
>
