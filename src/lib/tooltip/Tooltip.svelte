<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type {
    TooltipAlignment,
    TooltipDirection,
    TooltipContentIcon,
  } from "./tooltip-content.js";
  export type { CarbonTooltipContext } from "./tooltip-content.js";
  export type TooltipProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "tabindex" | "onopen" | "onclose"
  > & {
    align?: TooltipAlignment;
    direction?: TooltipDirection;
    open?: boolean;
    hideIcon?: boolean;
    icon?: TooltipContentIcon;
    iconDescription?: string;
    iconName?: string;
    tabindex?: string | number;
    tooltipId?: string;
    triggerId?: string;
    triggerText?: string;
    enterDelayMs?: number;
    leaveDelayMs?: number;
    ref?: HTMLDivElement | null;
    refTooltip?: HTMLDivElement | null;
    refIcon?: HTMLDivElement | null;
    portalTooltip?: boolean;
    children?: Snippet;
    iconChildren?: Snippet;
    triggerTextChildren?: Snippet;
    onopen?: (event: CustomEvent<null>) => void;
    onclose?: (event: CustomEvent<null>) => void;
  };
</script>

<script lang="ts">
  import { getContext, setContext, onDestroy, tick, untrack } from "svelte";
  import { writable } from "svelte/store";
  import Information from "carbon-icons-svelte/lib/Information.svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import { createDelayedSetter } from "./tooltip.js";
  import { observeModalClose } from "../portal/portal.js";
  import {
    tooltipBoxClasses,
    tooltipCaretClasses,
    tooltipLabelClass,
    tooltipIconTriggerClass,
    type CarbonTooltipContext,
  } from "./tooltip-content.js";

  // Svelte 원본 position()의 아이콘 기본 크기와 방향별 보정값이다.
  const DEFAULT_ICON_SIZE_PX = 16;
  const RIGHT_OFFSET_X_PX = 6;
  const RIGHT_OFFSET_Y_PX = 3;
  const LEFT_HIDDEN_ICON_OFFSET_X_PX = 7;
  const LEFT_OFFSET_X_PX = 8;
  const LEFT_OFFSET_Y_PX = 2;
  const OPEN_Z_INDEX = 1;
  const PORTAL_GAPS = {
    gapTop: 8,
    gapBottom: 10,
    horizontalGapLeft: 16,
    horizontalGapRight: 6,
    verticalAlignOffsetLeft: -10,
    verticalAlignOffsetRight: 4,
  };
  let {
    align = "center",
    direction = "bottom",
    open = $bindable(false),
    hideIcon = false,
    icon: Icon = Information,
    iconDescription = "Show information",
    iconName = "",
    tabindex = "0",
    tooltipId,
    triggerId,
    triggerText = "",
    enterDelayMs = 100,
    leaveDelayMs = 300,
    ref = $bindable<HTMLDivElement | null>(null),
    refTooltip = $bindable<HTMLDivElement | null>(null),
    refIcon = $bindable<HTMLDivElement | null>(null),
    portalTooltip,
    children: content,
    iconChildren,
    triggerTextChildren,
    onopen,
    onclose,
    class: className,
    style,
    onmouseleave,
    ...rest
  }: TooltipProps = $props();
  const generatedId = $props.id();
  const contentId = $derived(tooltipId ?? `${generatedId}-tooltip`);
  const controlId = $derived(triggerId ?? `${generatedId}-trigger`);
  const insideModal = getContext<unknown>("carbon:Modal");
  const effectivePortal = $derived(portalTooltip ?? !!insideModal);
  const tooltipOpen = writable(untrack(() => open));
  const openedByHover = writable(false);
  setContext<CarbonTooltipContext>("carbon:Tooltip", {
    tooltipOpen,
    openedByHover,
  });
  const schedule = createDelayedSetter();
  let focusByMouse = false;
  let previousOpen = untrack(() => open);
  let disposed = false;
  function enter() {
    openedByHover.set(true);
    schedule(enterDelayMs, () => {
      open = true;
    });
  }
  function leave() {
    schedule(leaveDelayMs, () => {
      open = false;
    });
  }
  function keydown(event: KeyboardEvent) {
    if (event.key !== "Escape") return;
    if (open) event.preventDefault();
    event.stopPropagation();
    schedule.cancel();
    (hideIcon ? ref : refIcon)?.focus();
    open = false;
  }
  function focusout(event: FocusEvent) {
    const next =
      event.relatedTarget instanceof Node ? event.relatedTarget : null;
    if (!(next && (ref?.contains(next) || refTooltip?.contains(next))))
      open = false;
    focusByMouse = false;
  }
  function focus() {
    if (!focusByMouse) {
      openedByHover.set(false);
      open = true;
    }
  }
  function mousedown() {
    focusByMouse = true;
  }
  function stop(event: Event) {
    event.stopPropagation();
  }
  function position() {
    if (disposed || !open || effectivePortal || !ref || !refTooltip) return;
    const button = ref.getBoundingClientRect();
    const box = refTooltip.getBoundingClientRect();
    const icon = refIcon?.getBoundingClientRect();
    const iconWidth = icon?.width ?? DEFAULT_ICON_SIZE_PX;
    const iconHeight = icon?.height ?? DEFAULT_ICON_SIZE_PX;
    let x = 0,
      y = 0;
    switch (direction) {
      case "bottom":
        x = hideIcon
          ? -(box.width / 2 - button.width / 2)
          : -(box.width / 2 - button.width + iconWidth / 2);
        y = iconHeight / 2;
        break;
      case "right":
        x = button.width + RIGHT_OFFSET_X_PX;
        y = -(box.height / 2 + iconWidth / 2 - RIGHT_OFFSET_Y_PX);
        break;
      case "left":
        x = hideIcon
          ? -(box.width + LEFT_HIDDEN_ICON_OFFSET_X_PX)
          : -(box.width - button.width + iconWidth + LEFT_OFFSET_X_PX);
        y = -(box.height / 2 + button.height) - LEFT_OFFSET_Y_PX;
        break;
      case "top":
        x = hideIcon
          ? -(box.width / 2 - button.width / 2)
          : -(box.width / 2 - button.width + iconWidth / 2 + 1);
        y = -(box.height + button.height + iconWidth / 2 - 1);
        break;
    }
    refTooltip.style.left = `${x}px`;
    refTooltip.style.marginTop = `${y}px`;
  }
  $effect.pre(() => {
    tooltipOpen.set(open);
    if (!open) openedByHover.set(false);
    if (previousOpen === open) return;
    previousOpen = open;
    untrack(() =>
      (open ? onopen : onclose)?.(
        new CustomEvent(open ? "open" : "close", { detail: null }),
      ),
    );
  });
  $effect(() => {
    if (open && !effectivePortal) {
      void direction;
      void hideIcon;
      void ref;
      void refTooltip;
      void refIcon;
      tick().then(position);
    }
  });
  $effect(() => {
    if (effectivePortal && ref)
      return observeModalClose(ref, () => {
        schedule.cancel();
        open = false;
      });
  });
  onDestroy(() => {
    disposed = true;
    schedule.cancel();
  });
</script>

{#snippet contents()}
  <div
    class="cf-tooltip-body focus:outline-none"
    tabindex="-1"
    role="dialog"
    aria-labelledby={controlId}
    onclick={stop}
    onmousedown={stop}
    onkeydown={keydown}
  >
    {@render content?.()}
  </div>
{/snippet}
<div
  role="presentation"
  {...rest}
  class={["cf-tooltip-root", className]}
  {style}
  style:position="relative"
  style:z-index={open ? OPEN_Z_INDEX : undefined}
  onmouseleave={(event) => {
    leave();
    onmouseleave?.(event);
  }}
>
  {#if !hideIcon}
    <div bind:this={ref} id={controlId} class={tooltipLabelClass}>
      {#if triggerTextChildren}{@render triggerTextChildren()}{:else}{triggerText}{/if}
      <div
        bind:this={refIcon}
        class={tooltipIconTriggerClass}
        role="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-describedby={contentId}
        aria-labelledby={triggerText ? controlId : undefined}
        aria-label={triggerText ? undefined : iconDescription}
        tabindex={tabindex == null ? undefined : Number(tabindex)}
        onmouseenter={enter}
        onmousedown={mousedown}
        onfocus={focus}
        onfocusout={focusout}
        onkeydown={keydown}
      >
        {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon
            name={iconName}
          />{/if}
      </div>
    </div>
  {:else}
    <div
      bind:this={ref}
      id={controlId}
      class={tooltipLabelClass}
      role="button"
      aria-haspopup="true"
      aria-expanded={open}
      aria-describedby={contentId}
      aria-labelledby={triggerText ? controlId : undefined}
      aria-label={triggerText ? undefined : iconDescription}
      tabindex={tabindex == null ? undefined : Number(tabindex)}
      {style}
      onmouseenter={enter}
      onmousedown={mousedown}
      onfocus={focus}
      onfocusout={focusout}
      onkeydown={keydown}
    >
      {#if triggerTextChildren}{@render triggerTextChildren()}{:else}{triggerText}{/if}
    </div>
  {/if}
  {#if open && !effectivePortal}
    <div
      bind:this={refTooltip}
      id={contentId}
      data-floating-menu-direction={direction}
      class={tooltipBoxClasses(direction, align, false)}
      role="presentation"
      onmouseenter={enter}
      onfocusout={focusout}
      onkeydown={keydown}
    >
      <span aria-hidden="true" class={tooltipCaretClasses(direction, align)}
      ></span>
      {@render contents()}
    </div>
  {/if}
</div>
{#if effectivePortal}
  <FloatingPortal
    anchor={hideIcon ? ref : refIcon}
    {direction}
    {open}
    {...PORTAL_GAPS}
    bind:ref={refTooltip}
  >
    {#snippet children({ direction: actualDirection })}
      <div class="flex items-center justify-center">
        <div
          id={contentId}
          data-floating-menu-direction={actualDirection}
          class={tooltipBoxClasses(actualDirection, align, true)}
          role="presentation"
          onmouseenter={enter}
          onfocusout={focusout}
          onkeydown={keydown}
        >
          <span
            aria-hidden="true"
            class={tooltipCaretClasses(actualDirection, align)}
          ></span>
          {@render contents()}
        </div>
      </div>
    {/snippet}
  </FloatingPortal>
{/if}
