<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "./floating-position.js";
  export type FloatingPortalProps = Omit<
    HTMLAttributes<HTMLElement>,
    "children"
  > & {
    anchor: HTMLElement | null;
    direction?: FloatingDirection;
    open?: boolean;
    gapTop?: number;
    gapBottom?: number;
    horizontalGapLeft?: number;
    horizontalGapRight?: number;
    verticalAlignOffsetLeft?: number;
    verticalAlignOffsetRight?: number;
    zIndex?: number;
    intrinsicWidth?: boolean;
    intrinsicAlign?: FloatingAlignment;
    constrainToViewport?: boolean;
    lockDirection?: "none" | "after-flip" | "always";
    ref?: HTMLElement | null;
    target?: HTMLElement | null;
    children?: Snippet<[{ direction: FloatingDirection; rtl: boolean }]>;
    [key: `data-${string}`]: unknown;
  };
</script>

<script lang="ts">
  import { tick, untrack } from "svelte";
  import {
    DEFAULT_CSS_ZOOM,
    rectInLayoutPixels,
  } from "../internal/floating-ui-platform.js";
  import Portal from "./Portal.svelte";
  import {
    floatingPosition,
    getFixedPositionOrigin,
    type FloatingPositionResult,
  } from "./floating-position.js";
  import {
    addPooledListener,
    getScrollableAncestors,
    rafThrottle,
  } from "./portal.js";
  let {
    anchor,
    direction = "bottom",
    open = false,
    gapTop = 0,
    gapBottom = 0,
    horizontalGapLeft = 0,
    horizontalGapRight = 0,
    verticalAlignOffsetLeft = 0,
    verticalAlignOffsetRight = 0,
    zIndex = 9200,
    intrinsicWidth = false,
    constrainToViewport = false,
    intrinsicAlign = "center",
    lockDirection = "none",
    ref = $bindable(null),
    target = null,
    children,
    dir,
    ...attributes
  }: FloatingPortalProps = $props();
  let position = $state<FloatingPositionResult>({
    top: 0,
    left: 0,
    width: 0,
    actualDirection: "bottom",
  });
  let positioned = $state(false);
  let rtl = $state(false);
  let lockedDirection: FloatingDirection | undefined;
  const effectiveTarget = $derived(
    target ?? anchor?.closest<HTMLElement>("dialog,[popover]") ?? null,
  );
  const actualDirection = $derived(
    positioned ? position.actualDirection : direction,
  );
  const intrinsicVertical = $derived(
    intrinsicWidth &&
      (actualDirection === "top" || actualDirection === "bottom"),
  );
  const fixed = $derived(
    effectiveTarget != null &&
      typeof document !== "undefined" &&
      effectiveTarget !== document.body,
  );
  const horizontalShift = $derived(
    intrinsicAlign === "center"
      ? "-50%"
      : (intrinsicAlign === "end") !== rtl
        ? "-100%"
        : undefined,
  );
  const portalStyle = $derived(
    [
      `position:${fixed ? "fixed" : "absolute"}`,
      `top:${position.top}px`,
      `left:${position.left}px`,
      intrinsicVertical && horizontalShift
        ? `transform:translateX(${horizontalShift})`
        : "",
      !intrinsicVertical && position.width != null
        ? `width:${position.width}px`
        : "",
      `z-index:${zIndex}`,
      position.caretNudgePx == null
        ? ""
        : `--ccs-tooltip-caret-nudge:${position.caretNudgePx}px`,
    ]
      .filter(Boolean)
      .join(";"),
  );

  $effect(() => {
    if (!open) {
      lockedDirection = undefined;
      positioned = false;
    }
  });
  $effect(() => {
    if (!open || !anchor || !ref) return;
    const trigger = anchor;
    const floating = ref;
    const destination = effectiveTarget;
    const options = {
      direction,
      intrinsicWidth,
      constrainToViewport,
      intrinsicAlign,
      gapTop,
      gapBottom,
      horizontalGapLeft,
      horizontalGapRight,
      verticalAlignOffsetLeft,
      verticalAlignOffsetRight,
      useFixedPosition: fixed,
    };
    const locking = lockDirection;
    const explicitDirection = dir;
    let disposed = false;
    let settleFrame: number | undefined;
    function update() {
      if (disposed) return;
      const isRtl =
        explicitDirection === "rtl" ||
        (explicitDirection !== "ltr" &&
          getComputedStyle(trigger).direction === "rtl");
      const zoom = floating.currentCSSZoom ?? DEFAULT_CSS_ZOOM;
      const next = floatingPosition({
        ...options,
        rtl: isRtl,
        anchorRect: DOMRect.fromRect(
          rectInLayoutPixels(trigger.getBoundingClientRect(), zoom),
        ),
        floatingRect: DOMRect.fromRect(
          rectInLayoutPixels(floating.getBoundingClientRect(), zoom),
        ),
        viewport: {
          innerWidth: window.innerWidth / zoom,
          innerHeight: window.innerHeight / zoom,
          scrollX: window.scrollX / zoom,
          scrollY: window.scrollY / zoom,
        },
        lockedDirection,
      });
      if (options.useFixedPosition) {
        const origin = getFixedPositionOrigin(floating, zoom);
        next.top -= origin.top;
        next.left -= origin.left;
      }
      position = next;
      rtl = isRtl;
      positioned = true;
      if (
        locking === "after-flip" &&
        lockedDirection === undefined &&
        next.actualDirection !== options.direction
      )
        lockedDirection = next.actualDirection;
    }
    const schedule = rafThrottle(update);
    const ancestors = getScrollableAncestors(trigger);
    if (options.useFixedPosition && destination)
      for (const node of [destination, ...getScrollableAncestors(destination)])
        if (!ancestors.includes(node)) ancestors.push(node);
    ancestors.forEach((node) =>
      node.addEventListener("scroll", schedule, { passive: true }),
    );
    const removeScroll = addPooledListener("scroll", schedule, {
      passive: true,
    });
    const removeResize = addPooledListener("resize", schedule, {
      passive: true,
    });
    const anchorObserver = new MutationObserver(schedule);
    anchorObserver.observe(trigger, {
      attributes: true,
      attributeFilter: ["style", "class", "dir"],
    });
    for (
      let parent = trigger.parentElement;
      parent;
      parent = parent.parentElement
    ) {
      anchorObserver.observe(parent, { attributeFilter: ["dir"] });
    }
    const floatingObserver = new ResizeObserver(update);
    floatingObserver.observe(floating);
    function settle() {
      if (disposed) return;
      update();
      if (locking === "always" && lockedDirection === undefined)
        lockedDirection = untrack(() => position.actualDirection);
    }
    void tick().then(() => {
      if (disposed) return;
      if (
        options.direction === "left" ||
        options.direction === "right" ||
        options.intrinsicWidth
      ) {
        update();
        settleFrame = requestAnimationFrame(settle);
      } else settle();
    });
    return () => {
      disposed = true;
      anchorObserver.disconnect();
      floatingObserver.disconnect();
      ancestors.forEach((node) => node.removeEventListener("scroll", schedule));
      removeScroll();
      removeResize();
      schedule.cancel();
      if (settleFrame !== undefined) cancelAnimationFrame(settleFrame);
    };
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if open}
  <Portal
    bind:ref
    target={effectiveTarget}
    {...attributes}
    dir={dir ?? (positioned ? (rtl ? "rtl" : "ltr") : undefined)}
    data-floating-portal
    data-floating-direction={actualDirection}
    data-floating-intrinsic-align={intrinsicWidth ? intrinsicAlign : undefined}
    style={portalStyle}
  >
    {@render children?.({ direction: actualDirection, rtl })}
  </Portal>
{/if}
