<script lang="ts" module>
  export type { ListBoxMenuProps } from "./list-box.js";
</script>

<script lang="ts">
  import { setContext, untrack } from "svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import ListBoxMenuSurface from "./ListBoxMenuSurface.svelte";
  import {
    createHighlightCursor,
    HIGHLIGHT_CURSOR_KEY,
  } from "./list-box-highlight.js";
  import type { ListBoxMenuProps } from "./list-box.js";
  let {
    id,
    ref = $bindable<HTMLDivElement | null>(null),
    portal = false,
    open = false,
    anchor = null,
    direction = "bottom",
    align = "start",
    portalHostClass,
    wrapOptions = false,
    highlightedId,
    highlightScroll = true,
    children,
    style,
    ...attributes
  }: ListBoxMenuProps = $props();
  const generatedId = $props.id();
  const menuId = $derived(`menu-${id ?? generatedId}`);
  const cursor = createHighlightCursor();
  untrack(() => cursor.set(highlightedId, { scroll: highlightScroll }));
  setContext(HIGHLIGHT_CURSOR_KEY, cursor);
  // 포털은 표시 위치만 바꾼다. 메뉴와 항목은 필드의 크기와 상태를 함께 사용한다.
  $effect(() => cursor.set(highlightedId, { scroll: highlightScroll }));
</script>

{#if portal}
  <FloatingPortal {anchor} {direction} {open}>
    <div class={[portalHostClass, align === "end" && "flex justify-end"]}>
      <ListBoxMenuSurface
        bind:ref
        id={menuId}
        {align}
        {wrapOptions}
        {...attributes}
        style={`position:static;${style ?? ""}`}
        >{@render children?.()}</ListBoxMenuSurface
      >
    </div>
  </FloatingPortal>
{:else}
  <ListBoxMenuSurface
    bind:ref
    id={menuId}
    {align}
    {wrapOptions}
    {style}
    {...attributes}>{@render children?.()}</ListBoxMenuSurface
  >
{/if}
