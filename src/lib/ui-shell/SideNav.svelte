<script lang="ts" module>
  export type { SideNavProps } from "./side-nav.js";
</script>

<script lang="ts">
  import { onMount, tick, untrack } from "svelte";
  import { resolveDuration, motion } from "@carbon/motion";
  import SideNavSurface from "./SideNavSurface.svelte";
  import { navigationMotion } from "./ui-shell-motion.js";
  import { lockBodyScroll } from "../internal/body-scroll-lock.js";
  import {
    trapSideNavFocus,
    sideNavStyle,
    type SideNavProps,
  } from "./side-nav.js";
  import {
    hamburgerMenuRef,
    isSideNavCollapsed,
    isSideNavMobile,
    isSideNavRail,
    shouldRenderHamburgerMenu,
    sideNavWidth,
  } from "./ui-shell-nav.js";

  const EXPANSION_BREAKPOINT = 1056;
  const DEFAULT_WIDTH = 256;
  const RESIZE_KEYBOARD_STEP = 16;
  const RESIZE_KEYBOARD_LARGE_STEP = 64;
  const RESIZE_CURSOR_HOVER_DELAY = Number.parseFloat(
    resolveDuration("moderate-01"),
  );
  const PRIMARY_POINTER_BUTTON = 0;
  let {
    fixed = false,
    rail = false,
    ariaLabel,
    isOpen = $bindable(false),
    expansionBreakpoint = EXPANSION_BREAKPOINT,
    theme,
    border = false,
    activeItemScrollBlock = "nearest",
    resizable = false,
    width = $bindable(DEFAULT_WIDTH),
    minWidth = 200,
    maxWidth = 480,
    resizeHandleLabel = "Resize side navigation",
    children,
    onopen,
    onclose,
    onclickoverlay,
    onresize,
    onkeydown,
    class: className,
    style,
    ...rest
  }: SideNavProps = $props();
  let navRef = $state<HTMLElement>();
  let winWidth = $state<number | undefined>(undefined);
  let previousOpen = untrack(() => isOpen);
  const initialWidth = untrack(() => width);
  let resizing = $state(false);
  let resizePointerId: number | undefined;
  let resizeStartX = 0;
  let resizeStartWidth = 0;
  let resizeCursorVisible = $state(false);
  let resizeCursorTimer: ReturnType<typeof setTimeout> | undefined;
  let previousSelection = "";
  let previousCursor = "";
  const transition = navigationMotion();
  const resizeEnabled = $derived(resizable && !rail);
  const renderedWidth = $derived(
    Math.round(Math.max(minWidth, Math.min(maxWidth, width))),
  );
  const expanded = $derived(
    rail && winWidth !== undefined && winWidth >= expansionBreakpoint
      ? false
      : isOpen,
  );
  // 접힌 위치는 첫 HTML부터 적용하고 visibility는 창 너비를 확인한 뒤 적용한다.
  const offscreen = $derived(!isOpen && !rail);
  const collapsed = $derived(winWidth !== undefined && offscreen);
  const attributes = $derived({
    "aria-hidden": !isOpen,
    "aria-label": ariaLabel,
    "data-theme": theme === "classic" ? "white" : undefined,
    ...rest,
    inert: !isOpen || rest.inert,
  });
  untrack(() => {
    isSideNavRail.set(rail);
    isSideNavMobile.set(false);
    sideNavWidth.set(resizeEnabled ? renderedWidth : undefined);
  });
  function clampWidth(value: number) {
    return Math.round(Math.max(minWidth, Math.min(maxWidth, value)));
  }
  function dispatchResize(previous: number) {
    const next = clampWidth(width);
    if (next !== previous)
      onresize?.(new CustomEvent("resize", { detail: { width: next } }));
  }
  function resizeDirection() {
    return navRef && getComputedStyle(navRef).direction === "rtl" ? -1 : 1;
  }
  function startResize(event: PointerEvent) {
    if (event.button !== PRIMARY_POINTER_BUTTON) return;
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    resizing = true;
    resizePointerId = event.pointerId;
    resizeStartX = event.clientX;
    resizeStartWidth = renderedWidth;
    clearTimeout(resizeCursorTimer);
    resizeCursorVisible = true;
    previousSelection = document.body.style.userSelect;
    previousCursor = document.body.style.cursor;
    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";
    document.body.classList.add("bx--side-nav-resizing");
  }
  function moveResize(event: PointerEvent) {
    if (!resizing || event.pointerId !== resizePointerId) return;
    width = clampWidth(
      resizeStartWidth + (event.clientX - resizeStartX) * resizeDirection(),
    );
  }
  function stopResize() {
    if (!resizing) return false;
    resizing = false;
    document.body.style.userSelect = previousSelection;
    document.body.style.cursor = previousCursor;
    document.body.classList.remove("bx--side-nav-resizing");
    return true;
  }
  function endResize() {
    if (stopResize()) dispatchResize(resizeStartWidth);
  }
  function resizeKeyboard(event: KeyboardEvent) {
    const step =
      (event.shiftKey ? RESIZE_KEYBOARD_LARGE_STEP : RESIZE_KEYBOARD_STEP) *
      resizeDirection();
    let next: number;
    if (event.key === "ArrowLeft") next = renderedWidth - step;
    else if (event.key === "ArrowRight") next = renderedWidth + step;
    else if (event.key === "Home") next = minWidth;
    else if (event.key === "End") next = maxWidth;
    else return;
    event.preventDefault();
    const previous = renderedWidth;
    width = clampWidth(next);
    dispatchResize(previous);
  }
  function resetResize() {
    const previous = renderedWidth;
    width = clampWidth(initialWidth);
    dispatchResize(previous);
  }
  function enterResize() {
    resizeCursorTimer = setTimeout(
      () => (resizeCursorVisible = true),
      RESIZE_CURSOR_HOVER_DELAY,
    );
  }
  function leaveResize() {
    clearTimeout(resizeCursorTimer);
    if (!resizing) resizeCursorVisible = false;
  }
  // ARIA separator의 조절 동작과 탭 진입은 마운트 수명에 함께 연결한다.
  function resizeHandleEvents(node: HTMLDivElement) {
    node.tabIndex = 0;
    const listeners = {
      pointerdown: startResize,
      pointermove: moveResize,
      pointerup: endResize,
      pointercancel: endResize,
      lostpointercapture: endResize,
      keydown: resizeKeyboard,
      dblclick: resetResize,
      mouseenter: enterResize,
      mouseleave: leaveResize,
    };
    for (const [name, handler] of Object.entries(listeners))
      node.addEventListener(name, handler as EventListener);
    return {
      destroy() {
        for (const [name, handler] of Object.entries(listeners))
          node.removeEventListener(name, handler as EventListener);
      },
    };
  }
  function escape(event: KeyboardEvent) {
    if (isOpen && !fixed && $isSideNavMobile && event.key === "Escape") {
      isOpen = false;
      $hamburgerMenuRef?.focus();
    }
  }
  function keyboard(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLElement },
  ) {
    onkeydown?.(event);
    if (navRef && isOpen && !fixed && $isSideNavMobile && event.key === "Tab")
      trapSideNavFocus(navRef, event);
  }
  $effect(() => {
    if (previousOpen === isOpen) return;
    (isOpen ? onopen : onclose)?.(
      new CustomEvent(isOpen ? "open" : "close", { detail: null }),
    );
    previousOpen = isOpen;
  });
  // 원본의 독립 reactive 선언처럼 각 store는 자신의 입력이 바뀔 때만 발행한다.
  $effect(() => {
    const open = isOpen;
    if (winWidth !== undefined) isSideNavCollapsed.set(!open);
  });
  $effect(() => {
    isSideNavRail.set(rail);
  });
  $effect(() => {
    const viewport = winWidth;
    const breakpoint = expansionBreakpoint;
    const fixedVariant = fixed;
    isSideNavMobile.set(
      viewport !== undefined && viewport < breakpoint && !fixedVariant,
    );
  });
  $effect(() => {
    const value = renderedWidth;
    sideNavWidth.set(resizeEnabled ? value : undefined);
  });
  $effect(() => {
    if (!resizeEnabled) stopResize();
  });
  $effect(() => {
    if (isOpen && !fixed && !rail && $isSideNavMobile) return lockBodyScroll();
  });
  $effect(() => {
    if (!isOpen || fixed || !$isSideNavMobile) return;
    const timer = setTimeout(() => window.addEventListener("keydown", escape));
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", escape);
    };
  });
  onMount(() => {
    shouldRenderHamburgerMenu.set(!fixed);
    void tick().then(() =>
      navRef
        ?.querySelector<HTMLElement>('[aria-current="page"]')
        ?.scrollIntoView({ block: activeItemScrollBlock }),
    );
    return () => {
      shouldRenderHamburgerMenu.set(false);
      isSideNavMobile.set(false);
      clearTimeout(resizeCursorTimer);
      stopResize();
      sideNavWidth.set(undefined);
    };
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<svelte:window bind:innerWidth={winWidth} />
<SideNavSurface
  {...attributes}
  bind:ref={navRef}
  data-carbon-side-nav
  data-expanded={expanded || undefined}
  data-rail={rail || undefined}
  data-fixed={fixed || undefined}
  data-resizable={resizeEnabled || undefined}
  data-resizing={resizing || undefined}
  data-collapsed={collapsed || undefined}
  overlay={fixed
    ? undefined
    : {
        class:
          "cf-carbon-side-nav-overlay [background:transparent] " +
          ($isSideNavMobile
            ? "[transition:opacity_300ms_cubic-bezier(0.5,0,0.1,1),background-color_300ms_cubic-bezier(0.5,0,0.1,1)] data-expanded:inset-0"
            : "[transition:opacity_240ms_cubic-bezier(0.2,0,0.38,0.9),background-color_240ms_cubic-bezier(0.2,0,0.38,0.9)] lg:data-expanded:[background:transparent] lg:data-expanded:block-0 lg:data-expanded:inline-0 lg:data-expanded:opacity-0"),
        expanded: isOpen,
        onclick: () => {
          onclickoverlay?.(new CustomEvent("click:overlay", { detail: null }));
          isOpen = false;
        },
      }}
  class={[
    "cf-carbon-side-nav box-border inset-y-0 inset-bs-size-lg will-change-[inline-size]",
    resizeEnabled
      ? "max-inline-screen [transition:none]"
      : "max-inline-(--ui-shell-side-nav-width,16rem) [transition:inline-size_var(--side-nav-duration)_var(--side-nav-easing),translate_var(--side-nav-duration)_var(--side-nav-easing)] motion-reduce:transition-none",
    resizeEnabled && expanded ? "overflow-visible" : "overflow-hidden",
    border && "border-e border-e-border-subtle",
    resizeEnabled
      ? expanded
        ? "inline-(--ccs-side-nav-width)"
        : "inline-0 lg:inline-(--ccs-side-nav-width)"
      : fixed || expanded
        ? "inline-(--ui-shell-side-nav-width,16rem)"
        : rail
          ? "inline-size-lg"
          : "inline-0 lg:inline-(--ui-shell-side-nav-width,16rem)",
    offscreen &&
      (resizeEnabled
        ? "-translate-x-full rtl:translate-x-full"
        : "-translate-x-(--ui-shell-side-nav-width,16rem) rtl:translate-x-(--ui-shell-side-nav-width,16rem)"),
    rail &&
      !fixed &&
      "[@media(any-hover:hover)]:hover:inline-(--ui-shell-side-nav-width,16rem) focus-within:inline-(--ui-shell-side-nav-width,16rem)",
    rail &&
      !expanded &&
      "[&:not(:hover)_.cf-ui-side-nav-items]:scrollbar-none [&:not(:hover)_.cf-ui-side-nav-items::-webkit-scrollbar]:hidden",
    "[&[data-resizing]>:not([data-side-nav-resize-handle])]:pointer-events-none",
    className,
  ]}
  style={`--side-nav-duration:${transition.duration}; --side-nav-easing:${transition.easing}; ${sideNavStyle(style, resizeEnabled ? renderedWidth : undefined, collapsed)}`}
  onkeydown={keyboard}
>
  {@render children?.()}
  {#snippet resizeHandle()}
    {#if resizeEnabled}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-valuenow={renderedWidth}
        aria-valuemin={minWidth}
        aria-valuemax={maxWidth}
        aria-label={resizeHandleLabel}
        use:resizeHandleEvents
        data-side-nav-resize-handle
        class="absolute z-1 touch-none inline-03 block-full inset-bs-0 -inset-e-(--cds-side-nav-resize-handle-offset) after:content-[''] after:absolute after:inline-01 after:block-full after:inset-bs-0 after:inset-s-0 after:[background:transparent] after:[transition:background-color_var(--side-nav-duration)_var(--side-nav-resize-easing)] [@media(any-hover:hover)]:hover:after:bg-border-interactive [@media(any-hover:hover)]:hover:after:delay-(--cds-side-nav-resize-hover-delay) focus-visible:[outline:2px_solid_var(--cds-focus)] -outline-offset-2 in-data-resizing:after:bg-border-interactive in-data-resizing:after:[transition:none] motion-reduce:after:[transition:none]"
        style={`--side-nav-resize-easing:${motion("standard", "productive")}; ${resizing || resizeCursorVisible ? "cursor:col-resize;" : ""}`}
      ></div>
    {/if}
  {/snippet}
</SideNavSurface>
