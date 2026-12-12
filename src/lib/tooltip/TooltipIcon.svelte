<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "../portal/floating-position.js";
  export type TooltipIconProps = Omit<
    HTMLButtonAttributes,
    "children" | "onclose" | "id"
  > & {
    tooltipText?: string;
    id?: string;
    open?: boolean;
    icon?: Component<{ size?: number }>;
    size?: number;
    align?: FloatingAlignment;
    direction?: FloatingDirection;
    enterDelayMs?: number;
    leaveDelayMs?: number;
    ref?: HTMLButtonElement | null;
    portalTooltip?: boolean;
    children?: Snippet;
    tooltipTextChildren?: Snippet;
    onopen?: (event: CustomEvent<null>) => void;
    onclose?: (event: CustomEvent<null>) => void;
  };
  const bodyPositions = {
    top: "-top-(--cds-tooltip-icon-body-gap)",
    bottom: "-bottom-(--cds-tooltip-icon-body-gap)",
    left: "-left-(--cds-tooltip-icon-body-gap) top-1/2 transform-[translate(-100%,-50%)]",
    right:
      "-right-(--cds-tooltip-icon-body-gap) top-1/2 transform-[translate(100%,-50%)]",
  };
  const carets = {
    top: "-top-(--cds-tooltip-icon-caret-gap) left-1/2 [border-width:var(--cds-tooltip-icon-caret-height)_var(--cds-tooltip-icon-caret-width)_0] border-t-background-inverse transform-[translate(-50%,-100%)]",
    bottom:
      "-bottom-(--cds-tooltip-icon-caret-gap) left-1/2 [border-width:0_var(--cds-tooltip-icon-caret-width)_var(--cds-tooltip-icon-caret-height)] border-b-background-inverse transform-[translate(-50%,100%)]",
    left: "-left-(--cds-tooltip-icon-caret-gap) top-1/2 [border-width:var(--cds-tooltip-icon-caret-width)_0_var(--cds-tooltip-icon-caret-width)_var(--cds-tooltip-icon-caret-height)] border-l-background-inverse transform-[translate(-100%,-50%)]",
    right:
      "-right-(--cds-tooltip-icon-caret-gap) top-1/2 [border-width:var(--cds-tooltip-icon-caret-width)_var(--cds-tooltip-icon-caret-height)_var(--cds-tooltip-icon-caret-width)_0] border-r-background-inverse transform-[translate(100%,-50%)]",
  };
  const verticalAlignments = {
    top: {
      start: "left-0 transform-[translate(0,-100%)]",
      center: "left-1/2 transform-[translate(-50%,-100%)]",
      end: "right-0 transform-[translate(0,-100%)]",
    },
    bottom: {
      start: "left-0 transform-[translate(0,100%)]",
      center: "left-1/2 transform-[translate(-50%,100%)]",
      end: "right-0 transform-[translate(0,100%)]",
    },
  };
</script>

<script lang="ts">
  import { getContext, onDestroy, untrack } from "svelte";
  import { get } from "svelte/store";
  import PortalTooltip from "./PortalTooltip.svelte";
  import { dismiss, observeModalClose } from "../portal/portal.js";
  import {
    activeTooltipIcon,
    createDelayedSetter,
    iconTooltipPortalGaps,
    tooltipFade,
  } from "./tooltip.js";
  const generatedId = $props.id();
  let {
    tooltipText = "",
    open = $bindable(false),
    icon: Icon,
    size = 16,
    disabled = false,
    align = "center",
    direction = "bottom",
    id = generatedId,
    enterDelayMs = 100,
    leaveDelayMs = 300,
    ref = $bindable(null),
    portalTooltip,
    children,
    tooltipTextChildren,
    onopen,
    onclose,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    onfocus,
    onblur,
    class: className,
    ...attributes
  }: TooltipIconProps = $props();
  const insideModal = getContext("carbon:Modal");
  const effectivePortal = $derived(portalTooltip ?? !!insideModal);
  const tooltipIdentity = {};
  const schedule = createDelayedSetter();
  let clicked = false;
  let hidden = $state(false);
  let hovered = $state(false);
  let focused = $state(false);
  const hiddenByOther = $derived(
    $activeTooltipIcon !== null && $activeTooltipIcon !== tooltipIdentity,
  );
  const portalOpen = $derived(
    effectivePortal && !hidden && !disabled && (hovered || focused || open),
  );
  const inlineOpen = $derived(
    !effectivePortal && open && !disabled && !hiddenByOther,
  );
  const gaps = $derived(iconTooltipPortalGaps(direction, align));
  let previousOpen: boolean | undefined;
  function show() {
    hidden = false;
    open = true;
    activeTooltipIcon.set(tooltipIdentity);
  }
  function hide() {
    clicked = false;
    open = false;
    hovered = false;
    focused = false;
    if (get(activeTooltipIcon) === tooltipIdentity) activeTooltipIcon.set(null);
  }
  function keyboard(event: Event) {
    if (event instanceof KeyboardEvent && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      // 포털의 hover/focus도 닫되 원본의 외부 open·변경 알림 의미는 유지한다.
      schedule.cancel();
      hide();
      hidden = true;
    }
  }
  $effect(() => {
    const current = open;
    untrack(() => {
      if (current) {
        hidden = false;
        activeTooltipIcon.set(tooltipIdentity);
      } else if (get(activeTooltipIcon) === tooltipIdentity)
        activeTooltipIcon.set(null);
      if (previousOpen !== undefined && previousOpen !== current)
        (current ? onopen : onclose)?.(
          new CustomEvent(current ? "open" : "close", { detail: null }),
        );
      previousOpen = current;
    });
  });
  $effect(() => {
    if (!ref || !effectivePortal) return;
    return observeModalClose(ref, () => {
      schedule.cancel();
      hide();
      hidden = true;
    });
  });
  onDestroy(() => {
    schedule.cancel();
    if (get(activeTooltipIcon) === tooltipIdentity) activeTooltipIcon.set(null);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<button
  bind:this={ref}
  use:dismiss={{
    enabled: open || portalOpen,
    type: "keydown",
    handler: keyboard,
  }}
  type="button"
  {disabled}
  aria-describedby={id}
  {...attributes}
  {onmouseover}
  data-portal-tooltip={effectivePortal || undefined}
  data-open={open || undefined}
  class={[
    "cf-tooltip-icon type-tooltip-icon-trigger relative inline-flex items-center appearance-none border-0 m-0 p-0 bg-transparent overflow-visible focus:outline focus:outline-1 focus:outline-offset-0 focus:outline-focus [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [&_svg]:fill-icon-secondary",
    disabled
      ? "cursor-not-allowed [&_svg]:fill-icon-disabled"
      : "cursor-default",
    !effectivePortal &&
      "focus:outline-transparent focus:[&_svg]:outline focus:[&_svg]:outline-1 focus:[&_svg]:outline-offset-0 focus:[&_svg]:outline-focus [@media_screen_and_(prefers-contrast)]:focus:[&_svg]:outline-dotted",
    className,
  ]}
  onclick={(event) => {
    onclick?.(event);
    if (disabled) return;
    if (clicked) hide();
    else {
      clicked = true;
      show();
    }
  }}
  onmouseenter={(event) => {
    onmouseenter?.(event);
    if (disabled) return;
    hidden = false;
    const delay = get(activeTooltipIcon) !== null ? 0 : enterDelayMs;
    schedule(
      delay,
      effectivePortal
        ? () => {
            hovered = true;
          }
        : show,
    );
  }}
  onmouseleave={(event) => {
    onmouseleave?.(event);
    if (clicked) return;
    schedule(
      leaveDelayMs,
      effectivePortal
        ? () => {
            hovered = false;
          }
        : hide,
    );
  }}
  onfocus={(event) => {
    onfocus?.(event);
    if (disabled) return;
    hidden = false;
    if (effectivePortal) focused = true;
    else show();
  }}
  onblur={(event) => {
    onblur?.(event);
    if (effectivePortal) focused = false;
    else hide();
  }}
>
  {#if !effectivePortal}
    <span
      aria-hidden="true"
      hidden={!inlineOpen}
      use:tooltipFade={inlineOpen}
      class={[
        "cf-tooltip-icon-caret absolute z-6000 inline-0 block-0 border-solid border-transparent pointer-events-none",
        carets[direction],
      ]}
    ></span>
    <span
      {id}
      use:tooltipFade={inlineOpen}
      class={[
        "cf-tooltip-icon-content type-body-compact-01 absolute z-6000 flex items-center box-content inline-max min-inline-(--cds-tooltip-icon-min-width) max-inline-(--cds-tooltip-icon-max-width) block-auto py-(--cds-tooltip-icon-padding-block) px-05 bg-background-inverse text-text-inverse rounded-02 shadow-(--cds-tooltip-icon-shadow) text-left whitespace-normal [word-break:break-word] pointer-events-none [@media_screen_and_(prefers-contrast)]:border [@media_screen_and_(prefers-contrast)]:border-transparent",
        inlineOpen
          ? "overflow-visible m-auto [clip:auto]"
          : "overflow-hidden m-(--cds-tooltip-icon-hidden-margin) [clip:rect(0,0,0,0)]",
        bodyPositions[direction],
        (direction === "top" || direction === "bottom") &&
          verticalAlignments[direction][align],
      ]}
    >
      {#if tooltipTextChildren}{@render tooltipTextChildren()}{:else}{tooltipText}{/if}
    </span>
  {/if}
  {#if children}{@render children()}{:else if Icon}<Icon {size} />{/if}
</button>
{#if effectivePortal}
  <PortalTooltip
    anchor={ref}
    {direction}
    open={portalOpen}
    onmouseenter={() => {
      schedule.cancel();
      hovered = true;
    }}
    onmouseleave={() => {
      if (!clicked) schedule(leaveDelayMs, () => (hovered = false));
    }}
    text={tooltipText}
    tooltipType="icon"
    {...gaps}
    intrinsicAlign={align}
    {id}
  >
    {#if tooltipTextChildren}{@render tooltipTextChildren()}{:else}{tooltipText}{/if}
  </PortalTooltip>
{/if}
