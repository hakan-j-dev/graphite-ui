<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { MenuSize, MenuCloseTrigger } from "./menu.js";
  import type {
    FloatingDirection,
    FloatingAlignment,
  } from "../portal/floating-position.js";
  export type ComboButtonProps = Omit<
    HTMLAttributes<HTMLElement>,
    "children" | "onclose"
  > & {
    labelText: string;
    disabled?: boolean;
    loading?: boolean;
    loadingDescription?: string;
    size?: MenuSize;
    direction?: "top" | "bottom";
    intrinsicAlign?: FloatingAlignment;
    open?: boolean;
    iconDescription?: string;
    tooltipPosition?: FloatingDirection;
    tooltipAlignment?: FloatingAlignment;
    ref?: HTMLDivElement | null;
    labelChildren?: Snippet;
    children?: Snippet;
    onclose?: (event: CustomEvent<{ trigger: MenuCloseTrigger }>) => void;
    onclicktrigger?: (event: CustomEvent<MouseEvent>) => void;
    onmousedowntrigger?: (event: CustomEvent<MouseEvent>) => void;
    onfocustrigger?: (event: CustomEvent<FocusEvent>) => void;
    onblurtrigger?: (event: CustomEvent<FocusEvent>) => void;
    onmouseovertrigger?: (event: CustomEvent<MouseEvent>) => void;
    onmouseentertrigger?: (event: CustomEvent<MouseEvent>) => void;
    onmouseleavetrigger?: (event: CustomEvent<MouseEvent>) => void;
  };
</script>

<script lang="ts">
  import Button from "../button/Button.svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import Menu from "./Menu.svelte";
  import { menuButtonSizes } from "./menu.js";
  let {
    labelText,
    disabled = false,
    loading = false,
    loadingDescription,
    size = "md",
    direction = "bottom",
    intrinsicAlign = "end",
    open = $bindable(false),
    iconDescription = "Additional actions",
    tooltipPosition = "bottom",
    tooltipAlignment = "center",
    ref = $bindable<HTMLDivElement | null>(null),
    labelChildren,
    children,
    onclose,
    onclick,
    onmousedown,
    onfocus,
    onblur,
    onmouseover,
    onmouseenter,
    onmouseleave,
    onclicktrigger,
    onmousedowntrigger,
    onfocustrigger,
    onblurtrigger,
    onmouseovertrigger,
    onmouseentertrigger,
    onmouseleavetrigger,
    class: className,
    "aria-label": ariaLabel,
    ...rest
  }: ComboButtonProps = $props();
  const generatedId = $props.id();
  $effect.pre(() => {
    if (disabled && open) open = false;
  });
  const menuId = `${generatedId}-menu`;
  let triggerRef = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
  const motionStyle = `--menu-trigger-duration:${resolveDuration("fast-02")};--menu-trigger-easing:${motion("standard", "productive")}`;
  const xs = $derived(size === "xs" ? "min-block-size-xs block-size-xs" : "");
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  bind:this={ref}
  {...rest}
  class={[
    "cf-combo-button inline-flex min-inline-(--cds-menu-min-inline-size) items-stretch gap-(--cds-combo-button-gap)",
    className,
  ]}
  style={`${rest.style ?? ""};${motionStyle}`}
>
  <div class="min-inline-0 flex-1">
    <Button
      layout="block"
      kind="primary"
      size={menuButtonSizes[size]}
      {disabled}
      {loading}
      {loadingDescription}
      class={["cf-combo-button-primary", xs]}
      aria-label={ariaLabel ?? labelText}
      {onclick}
      {onmousedown}
      {onfocus}
      {onblur}
      {onmouseover}
      {onmouseenter}
      {onmouseleave}
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</Button
    >
  </div>
  <Button
    bind:ref={triggerRef}
    layout="inline"
    icon={ChevronDown}
    {iconDescription}
    kind="primary"
    size={menuButtonSizes[size]}
    {disabled}
    hideTooltip={open}
    {tooltipPosition}
    {tooltipAlignment}
    class={[
      "cf-combo-button-trigger [&_svg]:[transition:transform_var(--menu-trigger-duration)_var(--menu-trigger-easing)] motion-reduce:[&_svg]:transition-none",
      xs,
      open && "[&_svg]:rotate-180",
    ]}
    aria-haspopup="menu"
    aria-expanded={open}
    aria-controls={open ? menuId : undefined}
    data-menu-trigger
    onmousedown={(event) => {
      event.preventDefault();
      onmousedown?.(
        event as MouseEvent & { currentTarget: EventTarget & HTMLDivElement },
      );
      onmousedowntrigger?.(
        new CustomEvent("mousedown:trigger", { detail: event }),
      );
    }}
    onclick={(event) => {
      const wasOpen = open;
      open = !open;
      onclicktrigger?.(new CustomEvent("click:trigger", { detail: event }));
      if (wasOpen && event.detail > 0) triggerRef?.blur();
    }}
    onfocus={(event) => {
      onfocus?.(
        event as FocusEvent & { currentTarget: EventTarget & HTMLDivElement },
      );
      onfocustrigger?.(new CustomEvent("focus:trigger", { detail: event }));
    }}
    onblur={(event) => {
      onblur?.(
        event as FocusEvent & { currentTarget: EventTarget & HTMLDivElement },
      );
      onblurtrigger?.(new CustomEvent("blur:trigger", { detail: event }));
    }}
    onmouseover={(event) => {
      onmouseover?.(
        event as MouseEvent & { currentTarget: EventTarget & HTMLDivElement },
      );
      onmouseovertrigger?.(
        new CustomEvent("mouseover:trigger", { detail: event }),
      );
    }}
    onmouseenter={(event) => {
      onmouseenter?.(
        event as MouseEvent & { currentTarget: EventTarget & HTMLDivElement },
      );
      onmouseentertrigger?.(
        new CustomEvent("mouseenter:trigger", { detail: event }),
      );
    }}
    onmouseleave={(event) => {
      onmouseleave?.(
        event as MouseEvent & { currentTarget: EventTarget & HTMLDivElement },
      );
      onmouseleavetrigger?.(
        new CustomEvent("mouseleave:trigger", { detail: event }),
      );
    }}
  />
  <Menu
    id={menuId}
    anchor={triggerRef}
    bind:open
    {direction}
    {intrinsicAlign}
    intrinsicWidth
    {size}
    {labelText}
    {onclose}>{@render children?.()}</Menu
  >
</div>
