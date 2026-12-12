<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLButtonAttributes, HTMLAttributes } from "svelte/elements";
  import type { MenuSize } from "./menu.js";
  import type { FloatingAlignment } from "../portal/floating-position.js";
  export type MenuButtonProps = Omit<
    HTMLButtonAttributes,
    "children" | "onclose" | "size" | "ref" | "icon" | "kind"
  > & {
    labelText: string;
    iconOnly?: boolean;
    icon?: Component<{ class?: string; "aria-label"?: string; title?: string }>;
    iconDescription?: string;
    kind?: "primary" | "tertiary" | "ghost";
    size?: MenuSize;
    disabled?: boolean;
    direction?: "top" | "bottom";
    intrinsicAlign?: FloatingAlignment;
    maxHeight?: number | string;
    open?: boolean;
    ref?: HTMLButtonElement | null;
    labelChildren?: Snippet;
    children?: Snippet;
    onclose?: (
      event: CustomEvent<{
        trigger: "escape-key" | "outside-click" | "select";
      }>,
    ) => void;
  };
</script>

<script lang="ts">
  import OverflowVertical from "carbon-icons-svelte/lib/OverflowMenuVertical.svelte";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import Button from "../button/Button.svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import Menu from "./Menu.svelte";
  import { menuButtonSizes, menuFocus, menuHeights } from "./menu.js";
  let {
    labelText,
    iconOnly = false,
    icon: Icon = OverflowVertical,
    iconDescription,
    kind = "primary",
    size = "md",
    disabled = false,
    direction = "bottom",
    intrinsicAlign = "start",
    maxHeight,
    open = $bindable(false),
    ref = $bindable<HTMLButtonElement | null>(null),
    labelChildren,
    children,
    onclose,
    tabindex,
    onclick,
    onmousedown,
    class: className,
    ...rest
  }: MenuButtonProps = $props();
  const generatedId = $props.id();
  $effect.pre(() => {
    if (disabled && open) open = false;
  });
  const menuId = `${generatedId}-menu`;
  let buttonRef = $state<HTMLAnchorElement | HTMLButtonElement | null>(null);
  $effect(() => {
    if (buttonRef instanceof HTMLButtonElement) ref = buttonRef;
  });
  const buttonAttributes = $derived(rest as HTMLAttributes<HTMLElement>);
  const motionStyle = `--menu-trigger-duration:${resolveDuration("fast-02")};--menu-trigger-easing:${motion("standard", "productive")}`;
  function toggle(event: MouseEvent) {
    const wasOpen = open;
    open = !open;
    if (wasOpen && event.detail > 0) ref?.blur();
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if iconOnly}<button
    bind:this={ref}
    type="button"
    {disabled}
    {...rest}
    tabindex={tabindex == null ? undefined : Number(tabindex)}
    aria-label={rest["aria-label"] ?? labelText}
    aria-haspopup="menu"
    aria-expanded={open}
    aria-controls={open ? menuId : undefined}
    data-menu-trigger
    class={[
      "cf-menu-button m-0 inline-flex items-center justify-center border-0 p-0 [&_svg]:inline-05 [&_svg]:block-05",
      menuHeights[size],
      size === "xs"
        ? "inline-size-xs"
        : size === "sm"
          ? "inline-size-sm"
          : size === "md"
            ? "inline-size-md"
            : "inline-size-lg",
      menuFocus,
      disabled
        ? "cursor-not-allowed text-text-disabled"
        : "cursor-pointer text-icon-primary hover:bg-layer-hover",
      open ? "bg-layer shadow-(--cds-menu-shadow)" : "bg-transparent",
      className,
    ]}
    onmousedown={(event) => {
      event.preventDefault();
      onmousedown?.(event);
    }}
    onclick={(event) => {
      onclick?.(event);
      toggle(event);
    }}
  >
    <Icon
      aria-label={iconDescription ?? labelText}
      title={iconDescription ?? labelText}
    />
  </button>
{:else}<div
    class={[
      "inline-flex",
      kind !== "ghost" && "min-inline-(--cds-menu-button-min-inline-size)",
    ]}
  >
    <Button
      bind:ref={buttonRef}
      layout="block"
      {tabindex}
      style={`${rest.style ?? ""};${motionStyle}`}
      {kind}
      size={menuButtonSizes[size]}
      {disabled}
      icon={ChevronDown}
      {...buttonAttributes}
      class={[
        "cf-menu-button",
        size === "xs" && "min-block-size-xs block-size-xs",
        !iconOnly &&
          "[&_svg]:[transition:transform_var(--menu-trigger-duration)_var(--menu-trigger-easing)] motion-reduce:[&_svg]:transition-none",
        open && "[&_svg]:rotate-180",
        className,
      ]}
      aria-label={rest["aria-label"] ?? labelText}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={open ? menuId : undefined}
      data-menu-trigger
      onmousedown={(event) => {
        event.preventDefault();
        onmousedown?.(
          event as MouseEvent & {
            currentTarget: EventTarget & HTMLButtonElement;
          },
        );
      }}
      onclick={(event) => {
        onclick?.(
          event as MouseEvent & {
            currentTarget: EventTarget & HTMLButtonElement;
          },
        );
        toggle(event);
      }}
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</Button
    >
  </div>{/if}
<Menu
  id={menuId}
  anchor={ref}
  {direction}
  {intrinsicAlign}
  {size}
  {maxHeight}
  intrinsicWidth
  bind:open
  {labelText}
  data-carbon-menu-button-icon-only={iconOnly || undefined}
  data-carbon-align={iconOnly ? intrinsicAlign : undefined}
  {onclose}>{@render children?.()}</Menu
>
