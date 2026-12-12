<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLTdAttributes } from "svelte/elements";
  let {
    children,
    hasAILabelHeader = false,
    class: className,
    ...attributes
  }: Omit<HTMLTdAttributes, "children"> & {
    children?: Snippet;
    hasAILabelHeader?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<td
  {...attributes}
  data-table-ai-column={hasAILabelHeader || undefined}
  class={[
    "border-bs border-be border-bs-layer border-be-data-table-border px-05 align-middle",
    hasAILabelHeader && "[background:var(--cds-data-table-ai-background)]",
    className,
  ]}>{@render children?.()}</td
>
