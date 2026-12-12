<script lang="ts">
  import type { Component } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import HeaderIconTooltip from "./HeaderIconTooltip.svelte";
  import Menu from "../icons/Menu.svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";

  let {
    label,
    isActive = false,
    highlightActive = true,
    iconMenu = Menu,
    iconClose = Close,
    ref = $bindable<HTMLButtonElement | null>(null),
    class: className,
    ...rest
  }: Omit<HTMLButtonAttributes, "children"> & {
    label: string;
    isActive?: boolean;
    highlightActive?: boolean;
    iconMenu?: Component<{ size?: number; "aria-hidden"?: boolean }>;
    iconClose?: Component<{ size?: number; "aria-hidden"?: boolean }>;
    ref?: HTMLButtonElement | null;
  } = $props();
  const Icon = $derived(isActive ? iconClose : iconMenu);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<button
  {...rest}
  bind:this={ref}
  type="button"
  aria-label={label}
  aria-expanded={rest["aria-expanded"] ?? isActive}
  data-active={(highlightActive && isActive) || undefined}
  class={[
    "cf-ui-header-menu-button type-ui-shell-menu flex items-center justify-center appearance-none p-0 m-0 border border-transparent [background:none] cursor-pointer box-border block-size-lg inline-size-lg shrink-0 [transition:background-color_110ms,border-color_110ms] [&>svg]:fill-icon-primary focus:border-focus focus:[outline:none] active:bg-background-active motion-reduce:[transition:none]",
    highlightActive
      ? "type-sans data-active:bg-layer data-active:border-x-border-subtle data-active:border-be-transparent [@media(any-hover:hover)]:[&:hover:where(:not(:active))]:bg-background-hover [&.cf-ui-header-menu-button:focus]:border-focus"
      : "[@media(any-hover:hover)]:hover:bg-background-hover",
    className,
  ]}
>
  <Icon size={20} aria-hidden={highlightActive || undefined} />
</button>
<HeaderIconTooltip anchor={ref} {label} align="start" />
