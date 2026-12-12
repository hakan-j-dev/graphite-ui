<script lang="ts" module>
  export type { MenuProps } from "./menu.js";
</script>

<script lang="ts">
  import { onDestroy, setContext, tick } from "svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import {
    createMenuColumn,
    createMenuTypeahead,
    focusMenuItem,
    isMenuTypeahead,
    listenForMenuDismissal,
    menuItems,
    menuFocus,
    menuSurface,
    type MenuProps,
    type MenuContext,
    type MenuCloseTrigger,
  } from "./menu.js";
  const NO_ITEM = -1;
  let {
    anchor = null,
    direction = "bottom",
    open = $bindable(false),
    ref = $bindable<HTMLUListElement | null>(null),
    labelText,
    gapTop = 0,
    gapBottom = 0,
    horizontalGapLeft = 0,
    horizontalGapRight = 0,
    verticalAlignOffsetLeft = 0,
    verticalAlignOffsetRight = 0,
    zIndex,
    size = "sm",
    intrinsicWidth = false,
    intrinsicAlign = "center",
    maxHeight,
    target = null,
    children: menuChildren,
    onopen,
    onclose,
    onkeydown,
    class: className,
    ...rest
  }: MenuProps = $props();
  const indented = createMenuColumn();
  const icons = createMenuColumn();
  const hasIcons = icons.hasAny;
  const typeahead = createMenuTypeahead();
  let focusIndex = NO_ITEM;
  function close(
    trigger: MenuCloseTrigger,
    restoreAnchor = trigger === "escape-key",
  ) {
    if (!open) return;
    open = false;
    if (restoreAnchor) anchor?.focus({ preventScroll: true });
    onclose?.(new CustomEvent("close", { detail: { trigger } }));
  }
  setContext<MenuContext>("carbon:Menu", {
    close,
    registerIndented: indented.register,
    unregisterIndented: indented.unregister,
    hasIndentedItems: indented.hasAny,
    registerIcon: icons.register,
    unregisterIcon: icons.unregister,
    hasIconItems: icons.hasAny,
    get size() {
      return size;
    },
  });
  $effect(() => {
    if (!open) return;
    focusIndex = NO_ITEM;
    void tick().then(() => {
      if (!open || !ref) return;
      const items = menuItems(ref);
      if (items.length) {
        focusIndex = 0;
        focusMenuItem(items[0]);
      } else ref.focus({ preventScroll: true });
      onopen?.(new CustomEvent("open", { detail: anchor }));
    });
    const outside = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[role="menu"]')) return;
      if (
        target instanceof Node &&
        !anchor?.contains(target) &&
        !ref?.contains(target)
      )
        close("outside-click");
    };
    const timer = setTimeout(() => document.addEventListener("click", outside));
    const stopListening = listenForMenuDismissal(document, (restoreAnchor) =>
      close("escape-key", restoreAnchor),
    );
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", outside);
      stopListening();
      typeahead.clear();
    };
  });
  onDestroy(typeahead.clear);
  function navigate(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLUListElement },
  ) {
    onkeydown?.(event);
    if (event.defaultPrevented) return;
    const items = menuItems(ref);
    if (!items.length) return;
    const active = items.indexOf(
      ref?.ownerDocument.activeElement as HTMLElement,
    );
    if (active >= 0) focusIndex = active;
    if (event.key === "ArrowDown")
      focusIndex = Math.min(focusIndex + 1, items.length - 1);
    else if (event.key === "ArrowUp") focusIndex = Math.max(focusIndex - 1, 0);
    else if (event.key === "Home") focusIndex = 0;
    else if (event.key === "End") focusIndex = items.length - 1;
    else if (isMenuTypeahead(event))
      focusIndex = typeahead.find(items, focusIndex, event.key);
    else return;
    event.preventDefault();
    if (items[focusIndex]) focusMenuItem(items[focusIndex]);
  }
  const maxHeightStyle = $derived(
    typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<FloatingPortal
  constrainToViewport
  {anchor}
  {direction}
  {open}
  {gapTop}
  {gapBottom}
  {horizontalGapLeft}
  {horizontalGapRight}
  {verticalAlignOffsetLeft}
  {verticalAlignOffsetRight}
  {zIndex}
  {intrinsicWidth}
  {intrinsicAlign}
  {target}
  lockDirection={direction === "left" || direction === "right"
    ? "none"
    : "always"}
>
  {#snippet children({ direction: portalDirection })}
    <ul
      bind:this={ref}
      role="menu"
      tabindex="-1"
      data-floating-menu-direction={portalDirection}
      {...rest}
      aria-label={(rest["aria-label"] ?? labelText) || undefined}
      class={[
        menuSurface,
        menuFocus,
        "relative",
        $hasIcons && "min-inline-(--cds-menu-icons-min-inline-size)",
        className,
      ]}
      style:max-height={maxHeightStyle}
      onkeydown={navigate}
    >
      {@render menuChildren?.()}
    </ul>
  {/snippet}
</FloatingPortal>
