<script lang="ts" module>
  export type {
    SideNavMenuProps,
    CarbonSideNavMenuContext,
  } from "./ui-shell-navigation.js";
</script>

<script lang="ts">
  import { getContext, onMount, setContext, untrack } from "svelte";
  import { readable, writable } from "svelte/store";
  import { resolveDuration } from "@carbon/motion";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import { isSideNavCollapsed, isSideNavRail } from "./ui-shell-nav.js";
  import type {
    SideNavMenuProps,
    CarbonSideNavMenuContext,
  } from "./ui-shell-navigation.js";
  let {
    expanded = $bindable(false),
    large = false,
    text,
    icon: Icon,
    ref = $bindable<HTMLButtonElement | null>(null),
    iconChildren,
    badge,
    children,
    onclick,
    class: className,
    style,
    ...rest
  }: SideNavMenuProps = $props();
  const ROOT_MENU_DEPTH = 0,
    FIRST_MENU_DEPTH = 1,
    NO_ICONS = 0,
    ONE_ICON = 1;
  const parentMenu = getContext<CarbonSideNavMenuContext | undefined>(
    "carbon:SideNavMenu",
  );
  const depth = (parentMenu?.depth ?? ROOT_MENU_DEPTH) + FIRST_MENU_DEPTH;
  const parentIconDepth = parentMenu?.iconDepth ?? readable(NO_ICONS);
  const hasIcon = $derived(!!(Icon || iconChildren));
  const iconDepth = writable(
    untrack(() => $parentIconDepth + (hasIcon ? ONE_ICON : NO_ICONS)),
  );
  setContext<CarbonSideNavMenuContext>("carbon:SideNavMenu", {
    depth,
    iconDepth,
  });
  $effect(() =>
    iconDepth.set($parentIconDepth + (hasIcon ? ONE_ICON : NO_ICONS)),
  );
  let menuRef: HTMLUListElement | null = $state(null);
  $effect(() => {
    if ($isSideNavRail && $isSideNavCollapsed) expanded = false;
  });
  onMount(() => {
    if (menuRef?.querySelector('[aria-current="page"]')) expanded = true;
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li
  data-side-nav-menu-icon={hasIcon || undefined}
  data-side-nav-menu-large={large || undefined}
  class="cf-side-nav-menu-item overflow-hidden list-none block-auto inline-auto"
>
  <button
    type="button"
    bind:this={ref}
    aria-expanded={expanded}
    {...rest}
    class={[
      "cf-side-nav-submenu type-heading-compact-01 flex inline-full items-center appearance-none border-0 rounded-00 p-0 px-05 bg-transparent text-text-secondary cursor-pointer select-none [outline:2px_solid_transparent] -outline-offset-2 [transition:color_var(--side-nav-menu-duration),background-color_var(--side-nav-menu-duration),outline_var(--side-nav-menu-duration)] [@media(any-hover:hover)]:hover:bg-background-hover [@media(any-hover:hover)]:hover:text-text-primary focus:outline-focus motion-reduce:transition-none",
      large ? "block-size-lg" : "block-size-sm",
      "in-data-side-nav-menu-large:block-size-lg",
      parentMenu &&
        ($parentIconDepth > NO_ICONS
          ? "ps-[calc(var(--cds-spacing-07)+var(--cds-spacing-05)*(var(--ccs-side-nav-menu-depth,1)-1)+var(--cds-spacing-08)*var(--ccs-side-nav-menu-icon-depth,1))]"
          : "ps-[calc(var(--cds-spacing-07)+var(--cds-spacing-05)*(var(--ccs-side-nav-menu-depth,1)-1)+var(--cds-spacing-08)*var(--ccs-side-nav-menu-icon-depth,0))]"),
      className,
    ]}
    style={"--side-nav-menu-duration:" +
      resolveDuration("fast-02") +
      ";" +
      (style ?? "")}
    onclick={(event) => {
      onclick?.(event);
      expanded = !expanded;
    }}
  >
    {#if hasIcon}<span
        class="flex flex-[0_0_var(--cds-icon-size-01)] items-center justify-center me-06 [&>svg]:size-icon-01 [&>svg]:fill-icon-secondary"
      >
        {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon />{/if}
      </span>{/if}
    <span class="overflow-hidden text-ellipsis whitespace-nowrap text-start"
      >{text}</span
    >
    {#if badge}<div
        class="shrink-0 inline-flex items-center ms-auto ps-03 [&_.cf-badge-indicator]:static [&_.cf-badge-indicator]:m-0"
      >
        {@render badge()}
      </div>{/if}
    <span class="flex flex-1 items-center justify-end">
      <ChevronDown
        size={16}
        class={[
          "fill-icon-secondary [transition:transform_var(--side-nav-menu-duration)] motion-reduce:transition-none",
          expanded && "rotate-180",
        ]}
      />
    </span>
  </button>
  <ul
    bind:this={menuRef}
    inert={!expanded}
    class={[
      "cf-side-nav-menu block p-0 m-0 list-none",
      expanded ? "max-block-none visible" : "max-block-0 invisible",
    ]}
    style:--ccs-side-nav-menu-depth={depth > FIRST_MENU_DEPTH
      ? depth
      : undefined}
    style:--ccs-side-nav-menu-icon-depth={depth > FIRST_MENU_DEPTH
      ? $iconDepth
      : undefined}
  >
    {@render children?.()}
  </ul>
</li>
