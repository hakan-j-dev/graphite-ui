<script lang="ts" module>
  export type { HeaderNavItemProps } from "./ui-shell-navigation.js";
</script>

<script lang="ts">
  import { getContext, onMount } from "svelte";
  import { readable } from "svelte/store";
  import { resolveDuration } from "@carbon/motion";
  import {
    headerNavItemClasses,
    headerNavCurrentClasses,
    moveShellMenuIndex,
    shellMenuOrder,
    resolveShellLinkRel,
    type HeaderNavItemProps,
    type CarbonHeaderNavMenuContext,
  } from "./ui-shell-navigation.js";
  const NEXT_ITEM = 1,
    PREVIOUS_ITEM = -1,
    NO_ITEM = -1;
  let {
    href,
    text,
    icon: Icon,
    isSelected = false,
    ref = $bindable<HTMLAnchorElement | null>(null),
    children,
    iconChildren,
    onkeydown,
    onblur,
    class: className,
    style,
    ...rest
  }: HeaderNavItemProps = $props();
  const id = $props.id();
  const context = getContext<CarbonHeaderNavMenuContext | undefined>(
    "carbon:HeaderNavMenu",
  );
  const menuItems = context?.menuItems ?? readable<readonly HTMLElement[]>([]);
  $effect(() => context?.updateSelectedItems({ id, isSelected }));
  onMount(() => {
    const item = ref;
    if (context && item) context.registerMenuItem(item);
    return () => {
      if (context && item) context.unregisterMenuItem(item);
      context?.selectedItems.update((items) => {
        const next = { ...items };
        delete next[id];
        return next;
      });
    };
  });
  const attributes = $derived({
    href,
    rel: resolveShellLinkRel(rest.target ?? undefined, rest.rel ?? undefined),
    "aria-current": isSelected ? ("page" as const) : undefined,
    ...rest,
  });
  function keyboard(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLAnchorElement },
  ) {
    onkeydown?.(event);
    if (!context) return;
    const ordered = shellMenuOrder($menuItems);
    const index = ordered.indexOf(ref!);
    if (index === NO_ITEM) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      ordered[
        moveShellMenuIndex(
          index,
          event.key === "ArrowDown" ? NEXT_ITEM : PREVIOUS_ITEM,
          $menuItems.length,
        )
      ]?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      ordered[event.key === "Home" ? 0 : $menuItems.length - 1]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      void context.closeMenu("escape-key");
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li role="none" class="in-data-carbon-side-nav:inline-full">
  <a
    bind:this={ref}
    role="menuitem"
    tabindex="0"
    {...attributes}
    class={[
      headerNavItemClasses,
      "in-data-header-nav-submenu:block-size-lg in-data-header-nav-submenu:bg-layer in-data-header-nav-submenu:[@media(any-hover:hover)]:hover:bg-layer-hover in-data-header-nav-submenu:active:bg-layer-active in-data-carbon-side-nav:in-data-header-nav-submenu:block-auto in-data-carbon-side-nav:in-data-header-nav-submenu:ps-[calc(var(--cds-spacing-09)+var(--cds-spacing-05)+var(--cds-spacing-02))]",
      isSelected || rest["aria-current"] === "page"
        ? ["text-text-primary", headerNavCurrentClasses]
        : "text-text-secondary",
      isSelected &&
        "in-data-header-nav-submenu:bg-layer-selected in-data-header-nav-submenu:[@media(any-hover:hover)]:hover:bg-layer-selected-hover",
      (Icon || iconChildren) && "gap-03 [&>svg]:shrink-0 [&>svg]:fill-current",
      className,
    ]}
    style={"--header-nav-duration:" +
      resolveDuration("fast-02") +
      ";" +
      (style ?? "")}
    onkeydown={keyboard}
    onblur={(event) => {
      onblur?.(event);
      if (
        shellMenuOrder($menuItems).at(-1) === ref &&
        (!event.relatedTarget ||
          !$menuItems.includes(event.relatedTarget as HTMLElement))
      )
        void context?.closeMenu("blur");
    }}
  >
    <span
      class="inline-full inline-block overflow-hidden text-ellipsis whitespace-nowrap"
    >
      {#if children}{@render children()}{:else}{text}{/if}
    </span>
    {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon
        size={16}
      />{/if}
  </a>
</li>
