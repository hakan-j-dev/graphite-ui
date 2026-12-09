<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type {
    TooltipAlignment,
    TooltipDirection,
    TooltipContentIcon,
  } from "./tooltip-content.js";
  import type { PopoverAlignment } from "../popover/Popover.svelte";
  export type ToggletipProps = Omit<
    HTMLAttributes<HTMLSpanElement>,
    "children" | "onopen" | "onclose"
  > & {
    align?: TooltipAlignment;
    direction?: TooltipDirection;
    open?: boolean;
    icon?: TooltipContentIcon;
    iconName?: string;
    iconDescription?: string;
    labelText?: string;
    ref?: HTMLButtonElement | null;
    portalTooltip?: boolean;
    children?: Snippet;
    iconChildren?: Snippet;
    labelTextChildren?: Snippet;
    onopen?: (event: CustomEvent<null>) => void;
    onclose?: (event: CustomEvent<null>) => void;
  };
  function popoverAlignment(
    direction: TooltipDirection,
    align: TooltipAlignment,
    rtl?: boolean,
  ): PopoverAlignment {
    if (align === "center") return direction;
    if (direction === "top" || direction === "bottom") {
      if (rtl === undefined) return `${direction}-${align}`;
      return `${direction}-${(align === "start") !== rtl ? "left" : "right"}`;
    }
    return `${direction}-${align === "start" ? "top" : "bottom"}`;
  }
  function popoverStyle(align: PopoverAlignment) {
    const edge = align.split("-")[1];
    const marginEdge =
      edge === "start" || edge === "end" ? `inline-${edge}` : edge;
    return `--cds-popover-caret-offset:var(--cds-spacing-03);${marginEdge ? `margin-${marginEdge}:calc(-1*var(--cds-spacing-02));` : ""}`;
  }
  const contentClass =
    "cf-toggletip-content type-body-01 [&_p]:type-body-01 grid max-inline-(--cds-toggletip-max-inline-size) p-05 gap-y-05 [--cds-button-focus-color:var(--cds-focus-inverse)] [--cds-link-text-color:var(--cds-link-inverse)] [--cds-link-hover-text-color:var(--cds-link-inverse-hover)] [--cds-link-visited-text-color:var(--cds-link-inverse-visited)] [--cds-link-focus-text-color:var(--cds-focus-inverse)]";
</script>

<script lang="ts">
  import { getContext, untrack } from "svelte";
  import Information from "carbon-icons-svelte/lib/Information.svelte";
  import Popover from "../popover/Popover.svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import {
    dismiss,
    isOutsideClick,
    observeModalClose,
  } from "../portal/portal.js";
  import {
    handleToggletipEscape,
    handleToggletipFocusout,
  } from "./toggletip-interaction.js";

  const PORTAL_GAPS = {
    gapTop: 10,
    gapBottom: 10,
    horizontalGapLeft: 10,
    horizontalGapRight: 10,
  };
  let {
    align = "center",
    direction = "bottom",
    open = $bindable(false),
    icon: Icon = Information,
    iconName = "",
    iconDescription = "Show information",
    labelText = "",
    ref = $bindable<HTMLButtonElement | null>(null),
    portalTooltip,
    children: content,
    iconChildren,
    labelTextChildren,
    onopen,
    onclose,
    onkeydown,
    onfocusout,
    class: className,
    ...rest
  }: ToggletipProps = $props();
  const generatedId = $props.id();
  const id = `${generatedId}-content`;
  const insideModal = getContext<unknown>("carbon:Modal");
  const effectivePortal = $derived(portalTooltip ?? !!insideModal);
  const placement = $derived(popoverAlignment(direction, align));
  let root = $state<HTMLSpanElement | null>(null);
  let portalRef = $state<HTMLElement | null>(null);
  let listenersEnabled = $state(false);
  let previousOpen = untrack(() => open);
  function close() {
    open = false;
  }
  function keyboard(event: KeyboardEvent) {
    handleToggletipEscape(event, {
      open,
      preventDefault: true,
      close,
      trigger: ref,
    });
  }
  function focusout(event: FocusEvent) {
    handleToggletipFocusout(event, { open, roots: [root, portalRef], close });
  }
  function outside(event: Event) {
    if (open && isOutsideClick(event, [root, portalRef])) close();
  }
  $effect(() => {
    if (!open) {
      listenersEnabled = false;
      return;
    }
    const frame = requestAnimationFrame(() => {
      if (open) listenersEnabled = true;
    });
    return () => cancelAnimationFrame(frame);
  });
  $effect(() => {
    if (effectivePortal && ref) return observeModalClose(ref, close);
  });
  $effect.pre(() => {
    if (previousOpen === open) return;
    previousOpen = open;
    untrack(() =>
      (open ? onopen : onclose)?.(
        new CustomEvent(open ? "open" : "close", { detail: null }),
      ),
    );
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<span class="cf-toggletip-container inline-flex items-center align-middle">
  {#if labelText || labelTextChildren}
    <span class="cf-toggletip-label type-label-01 me-03 text-text-secondary"
      >{#if labelTextChildren}{@render labelTextChildren()}{:else}{labelText}{/if}</span
    >
  {/if}
  <span
    bind:this={root}
    use:dismiss={{
      enabled: listenersEnabled,
      listeners: [{ type: "click", handler: outside }],
    }}
    role="presentation"
    {...rest}
    class={["cf-toggletip relative inline-flex", className]}
    data-open={open || undefined}
    onkeydown={(event) => {
      keyboard(event);
      onkeydown?.(event);
    }}
    onfocusout={(event) => {
      focusout(event);
      onfocusout?.(event);
    }}
  >
    <button
      bind:this={ref}
      type="button"
      class={[
        "cf-toggletip-button flex items-center p-0 border-0 m-0 bg-transparent cursor-pointer hover:[&_svg]:fill-icon-primary focus:outline-1 focus:outline-solid focus:outline-focus [@media_screen_and_(prefers-contrast)]:focus:outline-dotted forced-colors:hover:[&_svg]:fill-[Highlight]",
        open
          ? "[&_svg]:fill-icon-primary forced-colors:[&_svg]:fill-[Highlight]"
          : "[&_svg]:fill-icon-secondary",
      ]}
      aria-label={iconDescription}
      aria-expanded={open}
      aria-controls={!effectivePortal || open ? id : undefined}
      aria-describedby={open ? id : undefined}
      onclick={() => (open = !open)}
    >
      {#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon
          name={iconName}
        />{/if}
    </button>
    {#if !effectivePortal}
      <Popover
        {open}
        align={placement}
        {id}
        caret
        highContrast
        style={popoverStyle(placement)}
      >
        <div class={contentClass}>{@render content?.()}</div>
      </Popover>
    {/if}
  </span>
</span>
{#if effectivePortal}
  <FloatingPortal
    anchor={ref}
    {direction}
    {open}
    intrinsicWidth
    intrinsicAlign={align}
    {...PORTAL_GAPS}
    bind:ref={portalRef}
  >
    {#snippet children({ direction: actualDirection, rtl })}
      {@const portalPlacement = popoverAlignment(actualDirection, align, rtl)}
      <Popover
        open
        relative
        align={portalPlacement}
        {id}
        caret
        highContrast
        style={`inset:auto;transform:none;${popoverStyle(portalPlacement)}`}
      >
        <div
          class={contentClass}
          role="presentation"
          onkeydown={keyboard}
          onfocusout={focusout}
        >
          {@render content?.()}
        </div>
      </Popover>
    {/snippet}
  </FloatingPortal>
{/if}
