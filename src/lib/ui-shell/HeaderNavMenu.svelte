<script lang="ts" module>
  export type {
    HeaderNavMenuProps,
    CarbonHeaderNavMenuContext,
  } from "./ui-shell-navigation.js";
</script>

<script lang="ts">
  import { setContext, tick } from "svelte";
  import { writable } from "svelte/store";
  import { resolveDuration } from "@carbon/motion";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import { dismiss, isOutsideClick } from "../portal/portal.js";
  import {
    createShellNodeRegistry,
    shellMenuOrder,
    headerNavItemClasses,
    type HeaderNavMenuProps,
    type CarbonHeaderNavMenuContext,
  } from "./ui-shell-navigation.js";
  let {
    expanded = $bindable(false),
    href = "/",
    text,
    ref = $bindable<HTMLAnchorElement | null>(null),
    children,
    onclose,
    onkeydown,
    onclick,
    class: className,
    style,
    ...rest
  }: HeaderNavMenuProps = $props();
  const selectedItems = writable<Record<string, boolean>>({});
  const registry = createShellNodeRegistry();
  const menuItems = registry.items;
  let menuRef: HTMLUListElement | null = $state(null);
  const isCurrentSubmenu = $derived(
    Object.values($selectedItems).filter(Boolean).length > 0,
  );
  const linkAttributes = $derived({ href, ...rest });
  function dispatchClose(trigger: "escape-key" | "outside-click" | "blur") {
    onclose?.(new CustomEvent("close", { detail: { trigger } }));
  }
  async function closeMenu(trigger?: "escape-key" | "blur") {
    if (!expanded) return;
    expanded = false;
    if (trigger) dispatchClose(trigger);
    await tick();
    ref?.focus();
  }
  setContext<CarbonHeaderNavMenuContext>("carbon:HeaderNavMenu", {
    selectedItems,
    menuItems,
    updateSelectedItems: ({ id, isSelected }) =>
      selectedItems.update((items) => ({ ...items, [id]: isSelected })),
    registerMenuItem: registry.register,
    unregisterMenuItem: registry.unregister,
    closeMenu,
  });
  function outside(event: Event) {
    if (expanded && isOutsideClick(event, ref)) {
      expanded = false;
      dispatchClose("outside-click");
    }
  }
  function toggleFromContainer(event: MouseEvent) {
    if (menuRef?.contains(event.target as Node)) {
      expanded = false;
      return;
    }
    event.preventDefault();
    expanded = !expanded;
  }
  async function keyboard(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLAnchorElement },
  ) {
    onkeydown?.(event);
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      const wasExpanded = expanded;
      expanded = !expanded;
      if (!wasExpanded && expanded && $menuItems.length > 0) {
        await tick();
        shellMenuOrder($menuItems)[0]?.focus();
      }
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!expanded) expanded = true;
      await tick();
      shellMenuOrder($menuItems)[
        event.key === "ArrowDown" ? 0 : $menuItems.length - 1
      ]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      await closeMenu("escape-key");
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li
  role="none"
  use:dismiss={{ enabled: expanded, type: "click", handler: outside }}
  data-current-submenu={isCurrentSubmenu || undefined}
  class={[
    "cf-header-nav-menu relative in-data-carbon-side-nav:inline-full",
    isCurrentSubmenu &&
      "after:pointer-events-none after:absolute after:inset-0 after:inline-full after:border-be-(length:--cds-header-nav-current-indicator-size) after:border-be-border-interactive after:content-['']",
  ]}
  onclick={toggleFromContainer}
  onkeydown={(event) => {
    if (event.target === ref && (event.key === "Enter" || event.key === " "))
      event.preventDefault();
  }}
>
  <a
    bind:this={ref}
    onkeydown={keyboard}
    role="menuitem"
    tabindex="0"
    aria-haspopup="menu"
    aria-expanded={expanded}
    aria-label={text}
    {...linkAttributes}
    class={[
      headerNavItemClasses,
      "cf-header-nav-menu-title text-text-secondary data-open:z-8002 data-open:bg-layer data-open:text-text-primary data-open:[&>svg]:fill-icon-primary [@media(any-hover:hover)]:hover:[&>svg]:fill-icon-primary active:[&>svg]:fill-icon-primary in-data-carbon-side-nav:data-open:bg-transparent",
      className,
    ]}
    data-open={expanded || undefined}
    style={"--header-nav-duration:" +
      resolveDuration("fast-02") +
      ";" +
      (style ?? "")}
    onclick={(event) => {
      event.preventDefault();
      onclick?.(event);
    }}
  >
    {text}<ChevronDown
      size={16}
      class={[
        "ms-03 fill-icon-secondary [transition:transform_var(--header-nav-duration),fill_var(--header-nav-duration)] motion-reduce:transition-none",
        expanded && "rotate-180",
      ]}
    />
  </a>
  <ul
    bind:this={menuRef}
    role="menu"
    aria-label={text}
    data-header-nav-submenu
    class={[
      "cf-header-nav-submenu list-none p-0 m-0 in-data-carbon-side-nav:py-0 in-data-carbon-side-nav:px-05 in-data-carbon-side-nav:type-heading-compact-01",
      expanded
        ? "absolute z-8001 flex flex-col bg-layer inline-(--cds-header-nav-menu-width) inset-be-0 inset-s-0 transform-[translateY(100%)] [box-shadow:var(--cds-header-nav-menu-shadow)] in-data-carbon-side-nav:bg-transparent in-data-carbon-side-nav:[box-shadow:none] in-data-carbon-side-nav:inline-full in-data-carbon-side-nav:inset-be-auto in-data-carbon-side-nav:transform-none in-data-carbon-side-nav:border-0 in-data-carbon-side-nav:[outline:2px_solid_transparent] in-data-carbon-side-nav:-outline-offset-2 in-data-carbon-side-nav:min-block-size-sm"
        : "hidden",
    ]}
  >
    {@render children?.()}
  </ul>
</li>
