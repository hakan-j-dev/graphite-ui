<script lang="ts" module>
  export type { ListBoxMenuProps } from "./list-box.js";
</script>

<script lang="ts">
  import { getContext, setContext, untrack } from "svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import ListBoxMenuSurface from "./ListBoxMenuSurface.svelte";
  import {
    createHighlightCursor,
    HIGHLIGHT_CURSOR_KEY,
  } from "./list-box-highlight.js";
  import {
    defaultListBoxAppearance,
    LIST_BOX_APPEARANCE,
    type ListBoxAppearance,
    type ListBoxMenuProps,
  } from "./list-box.js";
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
  const inherited =
    getContext<ListBoxAppearance>(LIST_BOX_APPEARANCE) ??
    defaultListBoxAppearance;
  // 포털로 옮긴 메뉴는 원본처럼 조상의 크기·Fluid·inline 외형을 상속하지 않는다.
  setContext<ListBoxAppearance>(LIST_BOX_APPEARANCE, {
    get size() {
      return portal ? "md" : inherited.size;
    },
    get inline() {
      return !portal && inherited.inline;
    },
    get open() {
      return !portal && inherited.open;
    },
    get disabled() {
      return !portal && inherited.disabled;
    },
    get invalid() {
      return !portal && inherited.invalid;
    },
    get warn() {
      return !portal && inherited.warn;
    },
    get light() {
      return !portal && inherited.light;
    },
    get fluid() {
      return !portal && inherited.fluid;
    },
    get tallItems() {
      return !portal && inherited.tallItems;
    },
    get direction() {
      return portal ? "bottom" : inherited.direction;
    },
    get combo() {
      return !portal && inherited.combo;
    },
    get readonly() {
      return !portal && inherited.readonly;
    },
  });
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
