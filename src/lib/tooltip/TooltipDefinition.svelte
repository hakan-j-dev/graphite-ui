<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type TooltipDefinitionProps = Omit<
    HTMLAttributes<HTMLSpanElement>,
    "children" | "onopen" | "onclose"
  > & {
    tooltipText?: string;
    open?: boolean;
    align?: "start" | "center" | "end";
    direction?: "top" | "bottom";
    clickToOpen?: boolean;
    enterDelayMs?: number;
    leaveDelayMs?: number;
    ref?: HTMLButtonElement | null;
    portalTooltip?: boolean;
    children?: Snippet;
    tooltip?: Snippet;
    onopen?: (event: CustomEvent<null>) => void;
    onclose?: (event: CustomEvent<null>) => void;
  };
</script>

<script lang="ts">
  import { getContext, onDestroy, untrack } from "svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import { createDelayedSetter } from "./tooltip.js";
  import { observeModalClose } from "../portal/portal.js";
  let {
    tooltipText = "",
    open = $bindable(false),
    align = "center",
    direction = "bottom",
    id,
    clickToOpen = false,
    enterDelayMs = 100,
    leaveDelayMs = 300,
    ref = $bindable<HTMLButtonElement | null>(null),
    portalTooltip,
    children,
    tooltip,
    onopen,
    onclose,
    onclick,
    onfocus,
    onmouseover,
    onmouseenter,
    onmouseleave,
    class: className,
    ...rest
  }: TooltipDefinitionProps = $props();
  // 고정 Svelte 원본의 definition 포털 보정값이다.
  const PORTAL_VERTICAL_GAP_TOP_PX = -2;
  const PORTAL_VERTICAL_GAP_BOTTOM_PX = -3;
  const generatedId = $props.id();
  const tooltipId = $derived(id ?? generatedId);
  const insideModal = getContext("carbon:Modal");
  const effectivePortalTooltip = $derived(
    portalTooltip === undefined ? !!insideModal : portalTooltip,
  );
  const tagLabel = $derived(
    typeof className === "string" &&
      className.split(/\s+/).includes("cf-tag__label-tooltip"),
  );
  const schedule = createDelayedSetter();
  let previousOpen = untrack(() => open);
  $effect(() => {
    if (open !== previousOpen) {
      previousOpen = open;
      if (open) onopen?.(new CustomEvent("open", { detail: null }));
      else onclose?.(new CustomEvent("close", { detail: null }));
    }
  });
  function delayed(value: boolean, delay = 0) {
    schedule(delay, () => (open = value));
  }
  function dismiss(event: KeyboardEvent) {
    if (open && event.key === "Escape") {
      schedule.cancel();
      open = false;
    }
  }
  $effect(() => {
    if (!open || !effectivePortalTooltip || !ref) return;
    return observeModalClose(ref, () => {
      schedule.cancel();
      open = false;
    });
  });
  onDestroy(schedule.cancel);
</script>

<svelte:window onkeydown={dismiss} />
<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<span
  {...rest}
  class={["cf-tooltip-definition relative inline-flex", className]}
  role="presentation"
  onmouseenter={clickToOpen ? undefined : () => delayed(true, enterDelayMs)}
  onmouseleave={() => delayed(false, leaveDelayMs)}
>
  <button
    bind:this={ref}
    type="button"
    aria-describedby={tooltipId}
    class={[
      "cf-tooltip-definition__trigger inline-block inline-full box-border appearance-none [background:none] p-0 m-0 rounded-00 text-start align-baseline focus:outline focus:outline-1 focus:outline-focus [@media_screen_and_(prefers-contrast)]:focus:outline-dotted",
      tagLabel
        ? "border-0 [font:inherit] text-inherit cursor-default max-inline-full truncate"
        : "type-definition-term border-0 border-be border-dotted border-border-strong text-text-primary cursor-default hover:border-border-interactive focus:border-border-interactive",
    ]}
    onclick={(event) => {
      if (clickToOpen) open = !open;
      onclick?.(event);
    }}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
    onfocus={(event) => {
      onfocus?.(event);
      if (!clickToOpen) open = true;
    }}
    onblur={() => (open = false)}>{@render children?.()}</button
  >
  {#if !effectivePortalTooltip}
    <div
      role="tooltip"
      id={tooltipId}
      class={[
        "cf-tooltip-definition__inline type-body-01 box-border py-03 px-05 rounded-02 bg-background-inverse text-text-inverse wrap-break-word z-8001 inline-max max-inline-44 forced-colors:[outline:1px_solid_CanvasText]",
        open
          ? [
              "absolute",
              direction === "top"
                ? "inset-be-[calc(100%+var(--cds-definition-tooltip-offset))]"
                : "inset-bs-[calc(100%+var(--cds-definition-tooltip-offset))]",
              align === "start"
                ? "inset-s-0"
                : align === "end"
                  ? "inset-e-0"
                  : "left-1/2 -translate-x-1/2",
            ]
          : "sr-only",
      ]}
    >
      {#if tooltip}{@render tooltip()}{:else}{tooltipText}{/if}
    </div>
    {#if open}<span
        aria-hidden="true"
        class={[
          "absolute z-8001 left-1/2 -translate-x-1/2 block-(--cds-popover-caret-height) inline-(--cds-popover-caret-width) bg-background-inverse",
          direction === "top"
            ? "bottom-[calc(100%+var(--cds-definition-tooltip-offset)-var(--cds-popover-caret-height))] [clip-path:polygon(0%_0%,50%_100%,100%_0%)]"
            : "top-[calc(100%+var(--cds-definition-tooltip-offset)-var(--cds-popover-caret-height))] [clip-path:polygon(0%_100%,50%_0%,100%_100%)]",
        ]}
      ></span>{/if}
  {/if}
</span>
{#if effectivePortalTooltip}
  <FloatingPortal
    anchor={ref}
    {direction}
    {open}
    gapTop={direction === "top" ? PORTAL_VERTICAL_GAP_TOP_PX : 0}
    gapBottom={direction === "bottom" ? PORTAL_VERTICAL_GAP_BOTTOM_PX : 0}
    intrinsicAlign={align}
    intrinsicWidth
  >
    {#snippet children({ direction: actualDirection, rtl })}
      <div
        data-tooltip-type="definition"
        data-direction={actualDirection}
        role="presentation"
        class="cf-tooltip-definition__floating relative inline-max max-inline-44"
        onmouseenter={clickToOpen ? undefined : () => delayed(true)}
        onmouseleave={clickToOpen
          ? undefined
          : () => delayed(false, leaveDelayMs)}
      >
        <span
          aria-hidden="true"
          class={[
            "absolute block-(--cds-popover-caret-height) inline-(--cds-popover-caret-width) bg-background-inverse",
            align === "center"
              ? "left-1/2"
              : align === "start"
                ? "inset-s-(--ccs-tooltip-caret-nudge)"
                : "inset-e-(--ccs-tooltip-caret-nudge)",
            align !== "center" && (align === "end") !== rtl
              ? "translate-x-1/2"
              : "-translate-x-1/2",
            actualDirection === "top"
              ? "inset-bs-full [clip-path:polygon(0%_0%,50%_100%,100%_0%)]"
              : "inset-be-full [clip-path:polygon(0%_100%,50%_0%,100%_100%)]",
          ]}
        ></span>
        <span
          id={tooltipId}
          role="tooltip"
          class="type-body-01 block box-border py-03 px-05 rounded-02 bg-background-inverse text-text-inverse wrap-break-word forced-colors:[outline:1px_solid_CanvasText]"
          >{#if tooltip}{@render tooltip()}{:else}{tooltipText}{/if}</span
        >
      </div>
    {/snippet}
  </FloatingPortal>
{/if}
