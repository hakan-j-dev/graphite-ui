<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  export type HeaderProps = Omit<HTMLAnchorAttributes, "children"> & {
    expandedByDefault?: boolean;
    isSideNavOpen?: boolean;
    uiShellAriaLabel?: string;
    companyName?: string;
    platformName?: string;
    persistentHamburgerMenu?: boolean;
    expansionBreakpoint?: number;
    ref?: HTMLAnchorElement | null;
    iconMenu?: Component<{ size?: number }>;
    iconClose?: Component<{ size?: number }>;
    ariaLabelMenu?: string;
    theme?: "classic";
    company?: Snippet;
    platform?: Snippet;
    skipToContent?: Snippet;
    children?: Snippet;
  };
</script>

<script lang="ts">
  import { onMount, untrack } from "svelte";
  import Menu from "carbon-icons-svelte/lib/Menu.svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import HeaderBar from "./HeaderSurface.svelte";
  import HeaderMenuButton from "./HeaderMenuButton.svelte";
  import HeaderName from "./HeaderNameSurface.svelte";
  import {
    isHeaderRendered,
    shouldRenderHamburgerMenu,
    hamburgerMenuRef,
  } from "./ui-shell-nav.js";
  const EXPANSION_BREAKPOINT = 1056;
  let {
    expandedByDefault = true,
    isSideNavOpen = $bindable(false),
    uiShellAriaLabel,
    href,
    companyName,
    platformName = "",
    persistentHamburgerMenu = false,
    expansionBreakpoint = EXPANSION_BREAKPOINT,
    ref = $bindable<HTMLAnchorElement | null>(null),
    iconMenu: IconMenu = Menu,
    iconClose: IconClose = Close,
    ariaLabelMenu,
    theme,
    company,
    platform,
    skipToContent,
    children,
    ...rest
  }: HeaderProps = $props();
  let winWidth = $state<number | undefined>(undefined);
  let wasAboveBreakpoint = false;
  let userExplicitlySet = false;
  // 원본은 서버에서 알 수 없는 창 너비를 접힌 초기 상태로 계산한다.
  untrack(() => {
    isSideNavOpen = false;
    if (persistentHamburgerMenu) hamburgerMenuRef.set(null);
  });
  const isAboveBreakpoint = $derived(
    winWidth !== undefined && winWidth >= expansionBreakpoint,
  );
  const ariaLabel = $derived(
    companyName || `${uiShellAriaLabel ?? rest["aria-label"] ?? platformName}`,
  );
  const hamburgerLabel = $derived(
    ariaLabelMenu ?? (isSideNavOpen ? "Close menu" : "Open menu"),
  );
  $effect(() => {
    const above = isAboveBreakpoint;
    const autoExpand = expandedByDefault && above && !persistentHamburgerMenu;
    if (wasAboveBreakpoint !== above) {
      if (!(persistentHamburgerMenu && userExplicitlySet))
        isSideNavOpen = autoExpand;
      userExplicitlySet = false;
    }
    wasAboveBreakpoint = above;
  });
  let hamburger = $state<HTMLButtonElement | null>(null);
  $effect(() => {
    const button = hamburger;
    if (!button) return;
    hamburgerMenuRef.set(button);
    return () => {
      hamburgerMenuRef.update((current) =>
        current === button ? null : current,
      );
    };
  });
  onMount(() => {
    isHeaderRendered.set(true);
    return () => {
      isHeaderRendered.set(false);
    };
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<svelte:window bind:innerWidth={winWidth} />
<HeaderBar
  aria-label={ariaLabel}
  data-theme={theme === "classic" ? "g100" : undefined}
>
  {@render skipToContent?.()}
  {#if ($shouldRenderHamburgerMenu && winWidth !== undefined && winWidth < expansionBreakpoint) || persistentHamburgerMenu}
    <HeaderMenuButton
      bind:ref={hamburger}
      label={hamburgerLabel}
      isActive={isSideNavOpen}
      highlightActive={false}
      iconMenu={IconMenu}
      iconClose={IconClose}
      onclick={() => {
        userExplicitlySet = true;
        isSideNavOpen = !isSideNavOpen;
      }}
    />
  {/if}
  {#if companyName || platformName || company || platform}
    <HeaderName {href} bind:ref {...rest}>
      {#if companyName || company}<span class="type-ui-shell-label-regular"
          >{#if company}{@render company()}{:else}{companyName}&nbsp;{/if}</span
        >{/if}
      {#if platform}{@render platform()}{:else}{platformName}{/if}
    </HeaderName>
  {/if}
  {@render children?.()}
</HeaderBar>
