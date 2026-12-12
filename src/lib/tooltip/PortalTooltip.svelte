<script lang="ts">
  import type { Snippet } from "svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "../portal/floating-position.js";
  let {
    anchor = null,
    direction = "top",
    open = false,
    text = "",
    tooltipType,
    id,
    horizontalGapLeft = 0,
    horizontalGapRight = 0,
    gapTop = 0,
    gapBottom = 0,
    verticalAlignOffsetLeft = 0,
    verticalAlignOffsetRight = 0,
    intrinsicAlign = "center",
    onmouseenter,
    onmouseleave,
    children: content,
  }: {
    anchor?: HTMLElement | null;
    direction?: FloatingDirection;
    open?: boolean;
    text?: string;
    tooltipType?: "icon" | "definition";
    id?: string;
    horizontalGapLeft?: number;
    horizontalGapRight?: number;
    gapTop?: number;
    gapBottom?: number;
    verticalAlignOffsetLeft?: number;
    verticalAlignOffsetRight?: number;
    intrinsicAlign?: FloatingAlignment;
    onmouseenter?: () => void;
    onmouseleave?: () => void;
    children?: Snippet;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<FloatingPortal
  class="pointer-events-none"
  {anchor}
  {direction}
  {open}
  {horizontalGapLeft}
  {horizontalGapRight}
  {gapTop}
  {gapBottom}
  {verticalAlignOffsetLeft}
  {verticalAlignOffsetRight}
  {intrinsicAlign}
  intrinsicWidth
  lockDirection="after-flip"
>
  {#snippet children({ direction: actualDirection, rtl })}
    {@const vertical =
      actualDirection === "top" || actualDirection === "bottom"}
    <div
      role="presentation"
      {onmouseenter}
      {onmouseleave}
      data-direction={actualDirection}
      data-tooltip-type={tooltipType}
      class={[
        "cf-tooltip-portal flex",
        tooltipType === "definition"
          ? "pointer-events-auto filter-(--cds-tooltip-definition-portal-shadow)"
          : onmouseenter
            ? "pointer-events-auto"
            : "pointer-events-none",
        actualDirection === "top"
          ? "flex-col-reverse"
          : actualDirection === "bottom"
            ? "flex-col"
            : (actualDirection === "right") !== rtl
              ? "flex-row"
              : "flex-row-reverse",
        vertical && intrinsicAlign !== "center"
          ? "items-start"
          : "items-center",
      ]}
    >
      <span
        aria-hidden="true"
        class={[
          "cf-tooltip-portal-caret shrink-0 border-solid border-transparent",
          actualDirection === "bottom"
            ? "inline-0 block-(--cds-tooltip-portal-caret-space) [border-width:0_var(--cds-tooltip-portal-caret-border)_var(--cds-tooltip-portal-caret-border)] border-b-background-inverse"
            : actualDirection === "top"
              ? "inline-0 block-(--cds-tooltip-portal-caret-space) [border-width:var(--cds-tooltip-portal-caret-border)_var(--cds-tooltip-portal-caret-border)_0] border-t-background-inverse"
              : actualDirection === "right"
                ? "block-0 inline-(--cds-tooltip-portal-caret-space) [border-width:var(--cds-tooltip-portal-caret-border)_var(--cds-tooltip-portal-caret-border)_var(--cds-tooltip-portal-caret-border)_0] border-r-background-inverse"
                : "block-0 inline-(--cds-tooltip-portal-caret-space) [border-width:var(--cds-tooltip-portal-caret-border)_0_var(--cds-tooltip-portal-caret-border)_var(--cds-tooltip-portal-caret-border)] border-l-background-inverse",
          vertical &&
            intrinsicAlign === "start" &&
            "ms-[calc(var(--ccs-tooltip-caret-nudge)-var(--cds-tooltip-portal-caret-border))]",
          vertical &&
            intrinsicAlign === "end" &&
            "self-end me-[calc(var(--ccs-tooltip-caret-nudge)-var(--cds-tooltip-portal-caret-border))]",
        ]}
      ></span>
      <span
        {id}
        role={id ? "tooltip" : undefined}
        class={[
          "cf-tooltip-portal-content type-body-compact-01 flex items-center inline-max max-inline-(--cds-tooltip-icon-max-width) px-05 rounded-02 bg-background-inverse text-text-inverse",
          tooltipType
            ? "box-content min-inline-(--cds-tooltip-icon-min-width) whitespace-normal [word-break:break-word] text-start [@media_screen_and_(prefers-contrast)]:border [@media_screen_and_(prefers-contrast)]:border-transparent"
            : "min-block-(--cds-tooltip-icon-min-width) text-center",
          tooltipType === "definition"
            ? "py-03"
            : "py-(--cds-tooltip-icon-padding-block)",
          tooltipType === "icon" && "shadow-(--cds-tooltip-icon-shadow)",
          vertical && intrinsicAlign === "end" && "self-end",
        ]}
      >
        {#if content}{@render content()}{:else}{text}{/if}
      </span>
    </div>
  {/snippet}
</FloatingPortal>
