<script lang="ts" module>
  const CSS_PIXEL_SCALE = 1;
  const DEFAULT_DEVICE_PIXEL_RATIO = 1;
  import type { Placement } from "@floating-ui/dom";

  export type PopoverAlignment =
    | Placement
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "left-top"
    | "left-bottom"
    | "right-top"
    | "right-bottom";

  const legacyAlignments: Partial<Record<PopoverAlignment, Placement>> = {
    "top-left": "top-start",
    "top-right": "top-end",
    "bottom-left": "bottom-start",
    "bottom-right": "bottom-end",
    "left-top": "left-start",
    "left-bottom": "left-end",
    "right-top": "right-start",
    "right-bottom": "right-end",
  };

  // 원본 Popover의 고정 정렬과 화살표 위치를 그대로 사용한다.
  const positions: Record<Placement, string> = {
    top: "inset-bs-0 inset-s-[50%] transform-[translate(-50%,calc(-100%-var(--cds-definition-tooltip-offset)))] rtl:transform-[translate(50%,calc(-100%-var(--cds-definition-tooltip-offset)))]",
    "top-start":
      "inset-bs-0 inset-s-[calc(50%-var(--cds-definition-tooltip-offset))] transform-[translate(calc(-1*var(--cds-definition-tooltip-offset)),calc(-100%-var(--cds-definition-tooltip-offset)))] rtl:inset-s-auto rtl:inset-e-[calc(50%-var(--cds-definition-tooltip-offset))]",
    "top-end":
      "inset-bs-0 inset-e-[calc(50%-var(--cds-definition-tooltip-offset))] transform-[translate(var(--cds-definition-tooltip-offset),calc(-100%-var(--cds-definition-tooltip-offset)))] rtl:inset-s-[calc(50%-var(--cds-definition-tooltip-offset))]",
    bottom:
      "inset-be-0 inset-s-[50%] transform-[translate(-50%,calc(100%+var(--cds-definition-tooltip-offset)))] rtl:transform-[translate(50%,calc(100%+var(--cds-definition-tooltip-offset)))]",
    "bottom-start":
      "inset-be-0 inset-s-[calc(50%-var(--cds-definition-tooltip-offset))] transform-[translate(calc(-1*var(--cds-definition-tooltip-offset)),calc(100%+var(--cds-definition-tooltip-offset)))] rtl:inset-s-auto rtl:inset-e-[calc(50%-var(--cds-definition-tooltip-offset))]",
    "bottom-end":
      "inset-be-0 inset-e-[calc(50%-var(--cds-definition-tooltip-offset))] transform-[translate(var(--cds-definition-tooltip-offset),calc(100%+var(--cds-definition-tooltip-offset)))] rtl:inset-s-[calc(50%-var(--cds-definition-tooltip-offset))]",
    left: "inset-bs-[50%] inset-e-full transform-[translate(calc(-1*var(--cds-definition-tooltip-offset)+0.1px),-50%)] rtl:inset-e-auto rtl:inset-s-full",
    "left-start":
      "inset-bs-[50%] inset-e-full transform-[translate(calc(-1*var(--cds-definition-tooltip-offset)),calc(-0.5*var(--cds-definition-tooltip-offset)-16px))] rtl:inset-e-auto rtl:inset-s-full",
    "left-end":
      "inset-be-[50%] inset-e-full transform-[translate(calc(-1*var(--cds-definition-tooltip-offset)),calc(0.5*var(--cds-definition-tooltip-offset)+16px))] rtl:inset-e-auto rtl:inset-s-full",
    right:
      "inset-bs-[50%] inset-s-full transform-[translate(var(--cds-definition-tooltip-offset),-50%)] rtl:inset-s-auto rtl:inset-e-full",
    "right-start":
      "inset-bs-[50%] inset-s-full transform-[translate(var(--cds-definition-tooltip-offset),calc(-0.5*var(--cds-definition-tooltip-offset)-16px))] rtl:inset-s-auto rtl:inset-e-full",
    "right-end":
      "inset-be-[50%] inset-s-full transform-[translate(var(--cds-definition-tooltip-offset),calc(0.5*var(--cds-definition-tooltip-offset)+16px))] rtl:inset-s-auto rtl:inset-e-full",
  };
  const caretPositions = {
    top: "inset-bs-0 inset-s-[50%] transform-[translate(-50%,calc(-1*var(--cds-definition-tooltip-offset)))] rtl:transform-[translate(50%,calc(-1*var(--cds-definition-tooltip-offset)))]",
    bottom:
      "inset-be-0 inset-s-[50%] transform-[translate(-50%,var(--cds-definition-tooltip-offset))] rtl:transform-[translate(50%,var(--cds-definition-tooltip-offset))]",
    left: "inset-bs-[50%] inset-e-full transform-[translate(calc(-1*var(--cds-definition-tooltip-offset)+100%),-50%)] rtl:inset-e-auto rtl:inset-s-full",
    right:
      "inset-bs-[50%] inset-s-full transform-[translate(calc(var(--cds-definition-tooltip-offset)-100%),-50%)] rtl:inset-s-auto rtl:inset-e-full",
  };
  const carets = {
    top: "inline-(--cds-popover-caret-width) block-(--cds-popover-caret-height) after:[clip-path:polygon(0%_0%,50%_100%,100%_0%)]",
    bottom:
      "inline-(--cds-popover-caret-width) block-(--cds-popover-caret-height) after:[clip-path:polygon(0%_100%,50%_0%,100%_100%)]",
    left: "inline-(--cds-popover-caret-height) block-(--cds-popover-caret-width) after:[clip-path:polygon(0%_0%,100%_50%,0%_100%)]",
    right:
      "inline-(--cds-popover-caret-height) block-(--cds-popover-caret-width) after:[clip-path:polygon(0%_50%,100%_0%,100%_100%)]",
  };
  const hoverAreas = {
    top: "before:block-(--cds-definition-tooltip-offset) before:inset-be-0 before:inset-x-0 before:translate-y-full",
    bottom:
      "before:block-(--cds-definition-tooltip-offset) before:inset-bs-0 before:inset-x-0 before:-translate-y-full",
    left: "before:inline-(--cds-definition-tooltip-offset) before:inset-y-0 before:inset-e-0 before:translate-x-full",
    right:
      "before:inline-(--cds-definition-tooltip-offset) before:inset-y-0 before:inset-s-0 before:-translate-x-full",
  };
</script>

<script lang="ts">
  import { tick, untrack, type Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import {
    arrow,
    autoUpdate,
    computePosition,
    flip,
    hide,
    offset,
    shift,
  } from "@floating-ui/dom";
  import { zoomAwarePlatform } from "../internal/floating-ui-platform.js";

  const REM_SIZE_PX = 16;
  const FALLBACK_TOOLTIP_OFFSET_PX = 10;
  const FALLBACK_CARET_HEIGHT_PX = 6;
  const CARET_EDGE_PADDING_PX = 16;

  let {
    align = "bottom",
    autoAlign = false,
    defaultOpen = false,
    definition,
    id,
    openOnHover = false,
    tooltipText,
    triggerClassName,
    class: className,
    children,
    ...rest
  }: Omit<HTMLButtonAttributes, "children" | "type"> & {
    align?: PopoverAlignment;
    autoAlign?: boolean;
    defaultOpen?: boolean;
    definition: string | Snippet;
    openOnHover?: boolean;
    tooltipText?: string | Snippet;
    triggerClassName?: string;
    children: Snippet;
  } = $props();

  const fallbackId = $props.id();
  const tooltipId = $derived(id ?? `${fallbackId}-definition`);
  const resolvedAlign = $derived(
    legacyAlignments[align] ?? (align as Placement),
  );
  const content = $derived(tooltipText ?? definition);
  let open = $state(untrack(() => defaultOpen));
  let tooltipContainer: HTMLSpanElement | undefined = $state();
  let trigger: HTMLButtonElement | undefined = $state();
  let floating: HTMLSpanElement | undefined = $state();
  let caret: HTMLSpanElement | undefined = $state();
  let placement: Placement = $state("bottom");
  let floatingStyle = $state("");
  let caretStyle = $state("");
  const activeAlign = $derived(autoAlign ? placement : resolvedAlign);
  const side = $derived(activeAlign.split("-")[0] as keyof typeof carets);

  function keydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open = !open;
    } else if (open && event.key === "Escape") {
      event.stopPropagation();
      open = false;
    }
  }

  $effect(() => {
    if (!(
      autoAlign &&
      open &&
      tooltipContainer &&
      trigger &&
      floating &&
      caret
    ))
      return;
    const reference = trigger;
    const element = floating;
    const arrowElement = caret;
    const initialPlacement = resolvedAlign;
    const styles = getComputedStyle(tooltipContainer);
    const pixels = (property: string, fallback: number) => {
      const value = styles.getPropertyValue(property).trim();
      if (!value) return fallback;
      return (
        parseFloat(value) *
        (value.endsWith("rem") ? REM_SIZE_PX : CSS_PIXEL_SCALE)
      );
    };
    const distance = pixels(
      "--cds-definition-tooltip-offset",
      FALLBACK_TOOLTIP_OFFSET_PX,
    );
    const caretHeight = pixels(
      "--cds-popover-caret-height",
      FALLBACK_CARET_HEIGHT_PX,
    );
    const fallbacks: Placement[] = initialPlacement.includes("bottom")
      ? [
          "bottom",
          "bottom-start",
          "bottom-end",
          "right",
          "right-start",
          "right-end",
          "left",
          "left-start",
          "left-end",
          "top",
          "top-start",
          "top-end",
        ]
      : [
          "top",
          "top-start",
          "top-end",
          "left",
          "left-start",
          "left-end",
          "right",
          "right-start",
          "right-end",
          "bottom",
          "bottom-start",
          "bottom-end",
        ];
    let active = true;
    let currentSide = initialPlacement.split("-")[0];
    placement = initialPlacement;
    floatingStyle = "visibility:hidden";
    const update = async () => {
      await tick();
      if (!active) return;
      const options = {
        placement: initialPlacement,
        strategy: "fixed" as const,
        platform: await zoomAwarePlatform(element),
        middleware: [
          offset(distance),
          flip({
            fallbackPlacements: fallbacks,
            fallbackStrategy: "initialPlacement",
            fallbackAxisSideDirection: "start",
          }),
          shift(),
          arrow({ element: arrowElement, padding: CARET_EDGE_PADDING_PX }),
          hide(),
        ],
      };
      let result = await computePosition(reference, element, options);
      if (!active) return;
      const nextSide = result.placement.split("-")[0];
      placement = result.placement;
      if (currentSide !== nextSide) {
        currentSide = nextSide;
        await tick();
        if (!active) return;
        result = await computePosition(reference, element, options);
        if (!active) return;
        placement = result.placement;
      }
      const dpr = window.devicePixelRatio || DEFAULT_DEVICE_PIXEL_RATIO;
      const round = (value: number) => Math.round(value * dpr) / dpr;
      floatingStyle = `left:0;top:0;transform:translate(${round(result.x)}px,${round(result.y)}px);visibility:${result.middlewareData.hide?.referenceHidden ? "hidden" : "visible"}`;
      const { x, y } = result.middlewareData.arrow ?? {};
      const staticSide = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right",
      }[result.placement.split("-")[0]];
      caretStyle = `${x != null ? `left:${x}px;` : ""}${y != null ? `top:${y}px;` : ""}${staticSide}:-${caretHeight}px`;
    };
    const cleanup = autoUpdate(reference, element, update);
    return () => {
      active = false;
      cleanup();
    };
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<span
  bind:this={tooltipContainer}
  class={[
    "cf-definition-tooltip-container inline-block",
    !autoAlign && "relative",
    className,
  ]}
  data-align={activeAlign}
  data-auto-align={autoAlign || undefined}
  role="presentation"
  onmouseleave={() => (open = false)}
  onmouseenter={() => {
    if (openOnHover) open = true;
  }}
  onfocusin={() => (open = true)}
>
  <button
    {...rest}
    bind:this={trigger}
    type="button"
    class={[
      "cf-definition-term type-definition-term inline-block inline-full box-border appearance-none [background:none] p-0 m-0 border-0 border-be border-dotted border-border-strong rounded-00 text-start text-text-primary cursor-pointer align-baseline hover:border-border-interactive focus:border-border-interactive focus:outline focus:outline-1 focus:outline-focus [@media_screen_and_(prefers-contrast)]:focus:outline-dotted",
      triggerClassName,
    ]}
    aria-controls={tooltipId}
    aria-describedby={tooltipId}
    aria-expanded={open}
    onblur={() => (open = false)}
    onmousedown={(event) => {
      if (event.button === 0) open = !open;
    }}
    onkeydown={keydown}
  >
    {@render children()}
  </button>
  <span id={tooltipId} class="absolute inset-0 z-8001 pointer-events-none">
    <span
      bind:this={floating}
      hidden={!open}
      class={[
        "cf-definition-tooltip type-body-01 z-8001 box-border border-0 m-0 py-03 px-05 rounded-02 bg-background-inverse text-text-inverse inline-max max-inline-44 [text-wrap:auto] [word-break:break-word] pointer-events-auto before:absolute before:block before:content-[''] forced-colors:outline forced-colors:outline-1 forced-colors:outline-transparent",
        autoAlign ? "fixed" : ["absolute", positions[resolvedAlign]],
        hoverAreas[side],
      ]}
      style={autoAlign ? floatingStyle : undefined}
    >
      {#if typeof content === "string"}{content}{:else}{@render content()}{/if}
      {#if autoAlign}
        <span
          bind:this={caret}
          aria-hidden="true"
          class={[
            "cf-definition-tooltip-caret absolute z-8001 will-change-transform after:absolute after:block after:inline-full after:block-full after:bg-background-inverse after:content-['']",
            carets[side],
          ]}
          style={caretStyle}
        ></span>
      {/if}
    </span>
    {#if !autoAlign}
      <span
        aria-hidden="true"
        hidden={!open}
        class={[
          "cf-definition-tooltip-caret absolute z-8001 will-change-transform after:absolute after:block after:inline-full after:block-full after:bg-background-inverse after:content-['']",
          carets[side],
          caretPositions[side],
        ]}
      ></span>
    {/if}
  </span>
</span>
