<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import type Add from "carbon-icons-svelte/lib/Add.svelte";
  import type { ShellHref } from "./context.js";
  import type { ShellNavigationIcon } from "./ui-shell-navigation.js";
  export type NavLinkProps = Omit<HTMLAnchorAttributes, "href" | "children"> & {
    href: ShellHref;
    text?: string;
    children?: Snippet;
    icon?: typeof Add;
    isActive?: boolean;
    large?: boolean;
    isSideNavExpanded?: boolean;
    ref?: HTMLAnchorElement;
  };
  export type NavLinkSurfaceProps = Omit<
    NavLinkProps,
    "href" | "ref" | "icon"
  > & {
    href?: string | null;
    ref?: HTMLAnchorElement | null;
    icon?: ShellNavigationIcon;
    iconChildren?: Snippet;
    badge?: Snippet;
    nested?: boolean;
    source?: boolean;
  };
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<script lang="ts">
  import { getContext } from "svelte";
  import { readable } from "svelte/store";
  import { resolveDuration } from "@carbon/motion";
  import { getNavigationContext, splitShellHref } from "./context.js";
  import {
    resolveShellLinkRel,
    type CarbonSideNavMenuContext,
  } from "./ui-shell-navigation.js";
  let {
    href,
    text,
    children,
    icon: Icon,
    iconChildren,
    badge,
    nested = false,
    source = false,
    isActive = false,
    large = false,
    isSideNavExpanded,
    ref = $bindable(),
    class: className,
    ...rest
  }: NavLinkSurfaceProps = $props();
  const navigation = getNavigationContext();
  const menu = getContext<CarbonSideNavMenuContext | undefined>(
    "carbon:SideNavMenu",
  );
  const NO_ICONS = 0,
    SKIP_TAB_ORDER = -1;
  const menuIconDepth = menu?.iconDepth ?? readable(NO_ICONS);
  const expanded = $derived(
    isSideNavExpanded ?? navigation?.expanded() ?? true,
  );
  const target = $derived(
    !source && href ? splitShellHref(href as ShellHref) : undefined,
  );
  const attributes = $derived({
    ...(source && !nested
      ? {
          rel: resolveShellLinkRel(
            rest.target ?? undefined,
            rest.rel ?? undefined,
          ),
        }
      : {}),
    ...rest,
    tabindex:
      rest.tabindex ??
      (!source && !nested && !expanded ? SKIP_TAB_ORDER : undefined),
    href: target
      ? target.kind === "https"
        ? `https://${target.value}`
        : target.kind === "http"
          ? `http://${target.value}`
          : target.kind === "fragment"
            ? `#${target.value}`
            : target.value
      : href,
  });
</script>

<li
  class={[
    source && nested ? "cf-ui-side-nav-menu-item" : "cf-ui-side-nav-item",
    "overflow-hidden list-none",
    nested && !source && className,
  ]}
>
  <a
    {...attributes}
    bind:this={ref}
    class={[
      "cf-ui-side-nav-link group/nav-link relative flex items-center box-border py-0 px-05 min-block-size-sm no-underline text-text-secondary [outline:2px_solid_transparent] -outline-offset-2 [transition:color_var(--side-nav-link-duration),background-color_var(--side-nav-link-duration),outline_var(--side-nav-link-duration)] [.cf-ui-side-nav-menu_&[data-nested]:where(:not([data-large]))]:block-size-sm [.cf-ui-side-nav-menu_&[data-nested]]:ps-07 [.cf-ui-side-nav-menu_&[data-large]]:block-size-lg data-large:block-size-lg [@media(any-hover:hover)]:[&:hover]:text-text-primary [@media(any-hover:hover)]:[&:hover]:bg-background-hover [&.cf-ui-side-nav-link:is([data-active],[aria-current=page])]:text-text-primary [&.cf-ui-side-nav-link:is([data-active],[aria-current=page])]:bg-background-selected [&.cf-ui-side-nav-link:is([data-active],[aria-current=page])]:before:absolute [&.cf-ui-side-nav-link:is([data-active],[aria-current=page])]:before:content-[''] [&.cf-ui-side-nav-link:is([data-active],[aria-current=page])]:before:inset-y-0 [&.cf-ui-side-nav-link:is([data-active],[aria-current=page])]:before:inset-s-0 [&.cf-ui-side-nav-link:is([data-active],[aria-current=page])]:before:[border-inline-start:3px_solid_var(--cds-border-interactive)] focus:[outline:2px_solid_var(--cds-focus)] motion-reduce:[transition:none]",
      source && menu && !isActive && rest["aria-current"] !== "page"
        ? "type-body-compact-01"
        : "type-heading-compact-01",
      nested && !isActive && rest["aria-current"] !== "page"
        ? "in-[.cf-ui-side-nav-menu]:type-body-compact-01"
        : undefined,
      source &&
        menu && [
          "block-size-sm min-block-size-sm in-data-side-nav-menu-large:block-size-lg",
          $menuIconDepth > NO_ICONS
            ? "ps-[calc(var(--cds-spacing-07)+var(--cds-spacing-05)*(var(--ccs-side-nav-menu-depth,1)-1)+var(--cds-spacing-08)*var(--ccs-side-nav-menu-icon-depth,1))]"
            : "ps-[calc(var(--cds-spacing-07)+var(--cds-spacing-05)*(var(--ccs-side-nav-menu-depth,1)-1)+var(--cds-spacing-08)*var(--ccs-side-nav-menu-icon-depth,0))]",
        ],
      (!nested || source) && className,
    ]}
    data-nested={nested || undefined}
    data-large={large || undefined}
    data-active={isActive || undefined}
    aria-current={rest["aria-current"]}
    style={`--side-nav-link-duration: ${resolveDuration("fast-02")}; ${rest.style ?? ""}`}
  >
    {#if (Icon || (source && iconChildren)) && !nested}<svelte:element
        this={source ? "div" : "span"}
        class="cf-ui-side-nav-link__icon flex flex-[0_0_var(--cds-icon-size-01)] items-center justify-center me-06 text-icon-secondary [&_svg]:inline-icon-01 [&_svg]:block-icon-01 [&_svg]:fill-current"
        aria-hidden={source ? undefined : true}
        >{#if source && iconChildren}{@render iconChildren()}{:else if Icon}<Icon
            size={16}
          />{/if}</svelte:element
      >{/if}
    <span
      class="cf-ui-side-nav-link__text type-ui-shell-text overflow-hidden min-inline-0 whitespace-nowrap text-ellipsis select-none text-text-secondary [@media(any-hover:hover)]:group-[:hover]/nav-link:text-text-primary group-[:is([data-active],[aria-current=page])]/nav-link:text-text-primary"
      >{#if children}{@render children()}{:else}{text}{/if}</span
    >
    {#if source && !nested && badge}<div
        class="shrink-0 inline-flex items-center ms-auto ps-03 [&_.cf-badge-indicator]:static [&_.cf-badge-indicator]:m-0"
      >
        {@render badge()}
      </div>{/if}
  </a>
</li>
