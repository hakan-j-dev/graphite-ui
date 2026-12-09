<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { MenuCloseTrigger } from "./menu.js";
  export type { CarbonContextMenuContext } from "./context-menu.js";
  export type ContextMenuProps = Omit<
    HTMLAttributes<HTMLUListElement>,
    "children" | "onopen" | "onclose"
  > & {
    target?: HTMLElement | readonly (HTMLElement | null)[] | null;
    open?: boolean;
    x?: number;
    y?: number;
    ref?: HTMLUListElement | null;
    labelText?: string;
    children?: Snippet;
    onopen?: (event: CustomEvent<Element | null>) => void;
    onclose?: (event: CustomEvent<{ trigger: MenuCloseTrigger }>) => void;
  };
</script>

<script lang="ts">
  import { getContext, setContext, tick, untrack, onDestroy } from "svelte";
  import { writable } from "svelte/store";
  import {
    createMenuTypeahead,
    isMenuTypeahead,
    menuItems,
    menuSurface,
    focusMenuItem,
  } from "./menu.js";
  import type { CarbonContextMenuContext } from "./context-menu.js";
  import { getFixedPositionOrigin } from "../portal/floating-position.js";
  const NO_FOCUS = -1;
  const ROOT_LEVEL = 1;
  const ORIGIN = 0;
  const NESTED_LEVEL = 2;
  let {
    target = null,
    open = $bindable(false),
    x = $bindable(ORIGIN),
    y = $bindable(ORIGIN),
    ref = $bindable<HTMLUListElement | null>(null),
    labelText,
    children,
    onopen,
    onclose,
    onkeydown,
    class: className,
    "aria-label": ariaLabel,
    ...rest
  }: ContextMenuProps = $props();
  const parent = getContext<CarbonContextMenuContext | undefined>(
    "carbon:ContextMenu",
  );
  const level = parent ? NESTED_LEVEL : ROOT_LEVEL;
  const position = writable<[number, number]>(untrack(() => [x, y]));
  const focusedIndex = writable(NO_FOCUS);
  const typeahead = createMenuTypeahead();
  let popup = false;
  let previousOpen = false;
  let returnFocus: HTMLElement | null = null;
  let openDetail = $state<Element | null>(null);
  let localPosition = $state<{ left: number; top: number } | null>(null);
  let focusIndex = NO_FOCUS;
  function close(trigger: MenuCloseTrigger) {
    if (!open) return;
    open = false;
    x = 0;
    y = 0;
    focusIndex = NO_FOCUS;
    focusedIndex.set(NO_FOCUS);
    if (level === ROOT_LEVEL && ref?.contains(document.activeElement)) {
      if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
      if (
        ref.contains(document.activeElement) &&
        document.activeElement instanceof HTMLElement
      )
        document.activeElement.blur();
    }
    returnFocus = null;
    onclose?.(new CustomEvent("close", { detail: { trigger } }));
  }
  setContext<CarbonContextMenuContext>("carbon:ContextMenu", {
    position,
    focusedIndex,
    close,
    setPopup(value) {
      popup = value;
    },
    level,
    get open() {
      return open;
    },
  });
  function openMenu(event: MouseEvent) {
    if (!ref) return;
    event.preventDefault();
    const bounds = ref.getBoundingClientRect();
    const pointer = { left: event.x, right: event.x };
    const availableWidth = window.innerWidth - pointer.right;
    if (open || x === 0)
      x =
        availableWidth < bounds.width
          ? pointer.left - bounds.width
          : pointer.left;
    if (open || y === 0)
      y =
        window.innerHeight - bounds.height < event.y
          ? event.y - bounds.height
          : event.y;
    openDetail = event.target instanceof Element ? event.target : null;
    open = true;
  }
  function placeMenu(element: HTMLUListElement) {
    const home = document.createComment("");
    element.before(home);
    $effect(() => {
      const source =
        openDetail ?? (target instanceof HTMLElement ? target : null);
      const layer =
        open && level === ROOT_LEVEL
          ? source?.closest("dialog,[popover]")
          : null;
      if (layer && layer !== element && element.parentElement !== layer) {
        const focused = document.activeElement;
        layer.appendChild(element);
        if (focused instanceof HTMLElement && element.contains(focused))
          focused.focus({ preventScroll: true });
      } else if (!layer && element.parentNode !== home.parentNode) {
        home.after(element);
      }

      if (!open) {
        localPosition = null;
        return;
      }
      const origin = getFixedPositionOrigin(element);
      localPosition = { left: x - origin.left, top: y - origin.top };
    });
    return {
      destroy() {
        if (element.parentNode !== home.parentNode) element.remove();
        home.remove();
      },
    };
  }
  $effect(() => {
    const targets =
      target == null ? [] : Array.isArray(target) ? target : [target];
    for (const node of targets) node?.addEventListener("contextmenu", openMenu);
    return () => {
      for (const node of targets)
        node?.removeEventListener("contextmenu", openMenu);
    };
  });
  $effect(() => {
    position.set([x, y]);
  });
  $effect(() => {
    if (!open) {
      previousOpen = false;
      openDetail = null;
      return;
    }
    const element = ref;
    const currentX = x,
      currentY = y;
    if (!element) return;
    untrack(() => {
      if (!previousOpen) {
        const active = document.activeElement;
        returnFocus =
          active instanceof HTMLElement &&
          active !== document.body &&
          !element.contains(active)
            ? active
            : (openDetail?.closest<HTMLElement>(
                'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',
              ) ?? null);
        onopen?.(new CustomEvent("open", { detail: openDetail }));
      }
      previousOpen = true;
      if (level === ROOT_LEVEL && (currentX !== 0 || currentY !== 0))
        element.focus({ preventScroll: true });
    });
  });
  $effect(() => {
    if (!open) return;
    const outside = (event: MouseEvent) => {
      if (event.target instanceof Node && !ref?.contains(event.target))
        close("outside-click");
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") close("escape-key");
    };
    document.addEventListener("click", outside, true);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", outside, true);
      document.removeEventListener("keydown", key);
    };
  });
  onDestroy(typeahead.clear);
  async function navigate(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLUListElement },
  ) {
    onkeydown?.(event);
    if (!open || event.defaultPrevented || popup) return;
    if (event.key === "Tab") {
      close("escape-key");
      return;
    }
    const items =
      level === ROOT_LEVEL
        ? menuItems(ref)
        : Array.from(ref?.querySelectorAll<HTMLElement>("li[tabindex]") ?? []);
    if (!items.length) return;
    const active = items.findIndex((node) => node === document.activeElement);
    let next = active;
    if (event.key === "ArrowDown")
      next =
        level === ROOT_LEVEL
          ? Math.min(active + 1, items.length - 1)
          : (active + 1) % items.length;
    else if (event.key === "ArrowUp")
      next =
        active < 0
          ? items.length - 1
          : level === ROOT_LEVEL
            ? Math.max(0, active - 1)
            : (active - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else if (isMenuTypeahead(event)) {
      const enabled = items.filter(
        (item) => item.getAttribute("aria-disabled") !== "true",
      );
      const found = typeahead.find(
        enabled,
        enabled.indexOf(document.activeElement as HTMLElement),
        event.key,
      );
      if (found >= 0) next = items.indexOf(enabled[found]);
    } else {
      if (
        [
          "ArrowLeft",
          "ArrowRight",
          " ",
          "Enter",
          "PageUp",
          "PageDown",
        ].includes(event.key)
      )
        event.preventDefault();
      return;
    }
    event.preventDefault();
    focusIndex = next;
    // 원본 문맥의 인덱스는 비활성 항목을 포함한 DOM 순서를 기준으로 한다.
    const allOptions = Array.from(
      ref?.querySelectorAll("li[data-nested='false']") ?? [],
    );
    focusedIndex.set(allOptions.indexOf(items[focusIndex]));
    await tick();
    if (items[next]) focusMenuItem(items[next]);
  }
</script>

<svelte:window
  oncontextmenu={(event) => {
    if (target === null && level === ROOT_LEVEL) openMenu(event);
  }}
/>
<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<ul
  bind:this={ref}
  use:placeMenu
  role="menu"
  tabindex="-1"
  {...rest}
  aria-label={(ariaLabel ?? labelText) || undefined}
  data-direction="1"
  data-level={level}
  data-context-menu
  class={[
    menuSurface,
    "outline-none focus:outline-1 focus:outline-solid focus:outline-focus",
    "fixed z-9000",
    open
      ? x === 0 && y === 0
        ? "invisible"
        : "visible"
      : "invisible pointer-events-none",
    className,
  ]}
  style:left={`${localPosition?.left ?? x}px`}
  style:top={`${localPosition?.top ?? y}px`}
  onkeydown={navigate}
>
  {@render children?.()}
</ul>
