<script lang="ts">
  import { getContext, type Snippet } from "svelte";
  import { readable } from "svelte/store";
  import {
    HIGHLIGHT_CURSOR_KEY,
    type ListBoxHighlightCursor,
  } from "./list-box-highlight.js";
  let {
    optionId,
    children,
  }: { optionId: string; children?: Snippet<[{ highlighted: boolean }]> } =
    $props();
  const cursor = getContext<ListBoxHighlightCursor | undefined>(
    HIGHLIGHT_CURSOR_KEY,
  );
  const highlightedId = cursor?.highlightedId ?? readable<string | null>(null);
</script>

{@render children?.({ highlighted: $highlightedId === optionId })}
