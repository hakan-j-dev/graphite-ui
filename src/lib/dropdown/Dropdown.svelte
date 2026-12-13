<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { DropdownVirtualize } from "../list-box/dropdown-virtual.js";
  export type DropdownItem = {
    id: unknown;
    text?: string;
    disabled?: boolean;
    icon?: Component<{
      size?: number;
      class?: string;
      "aria-hidden"?: "true" | "false" | boolean;
    }>;
  };
  export type DropdownSlot<Item> = {
    item: Item;
    index: number;
    selected: boolean;
    highlighted: boolean;
  };
  export type DropdownClose = "escape-key" | "outside-click" | "select";
  export type DropdownProps<Item extends DropdownItem> = Omit<
    HTMLAttributes<HTMLDivElement>,
    | "children"
    | "onselect"
    | "onclose"
    | "onchange"
    | "onscroll"
    | "onscrollend"
  > & {
    items?: readonly Item[];
    itemToString?: (item: Item) => string;
    selectedId?: Item["id"];
    type?: "default" | "inline";
    direction?: "bottom" | "top";
    align?: "start" | "end";
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    open?: boolean;
    light?: boolean;
    disabled?: boolean;
    labelText?: string;
    invalid?: boolean;
    invalidText?: string;
    warn?: boolean;
    warnText?: string;
    helperText?: string;
    readonly?: boolean;
    readonlyText?: string;
    clearable?: boolean;
    clearSelectionText?: string;
    selectionClearedText?: string;
    openOnClear?: boolean;
    fluid?: boolean;
    condensed?: boolean;
    label?: string;
    hideLabel?: boolean;
    translateWithId?: (id: "open" | "close") => string;
    translateWithIdSelection?: (id: "clearSelection") => string;
    virtualize?: DropdownVirtualize;
    wrapOptions?: boolean;
    portalMenu?: boolean;
    name?: string;
    ref?: HTMLButtonElement | null;
    listRef?: HTMLDivElement | null;
    children?: Snippet<[DropdownSlot<Item>]>;
    icon?: Snippet<[DropdownSlot<Item>]>;
    iconRight?: Snippet<[DropdownSlot<Item>]>;
    labelChildren?: Snippet;
    decorator?: Snippet;
    slug?: Snippet;
    onselect?: (
      event: CustomEvent<{ selectedId: Item["id"]; selectedItem: Item }>,
    ) => void;
    onclear?: (event: CustomEvent<KeyboardEvent | MouseEvent>) => void;
    onclose?: (event: CustomEvent<{ trigger: DropdownClose }>) => void;
    onscroll?: (event: Event) => void;
    onscrollend?: (
      event: CustomEvent<{
        scrollTop: number;
        scrollHeight: number;
        clientHeight: number;
      }>,
    ) => void;
    onchange?: (value: Item["id"]) => void;
  };
</script>

<script lang="ts" generics="Item extends DropdownItem">
  import { isCompositionKey } from "../internal/composition.js";
  import { getContext, tick, untrack } from "svelte";
  import {
    autoUpdate,
    computePosition,
    flip,
    shift,
    size as floatingSize,
  } from "@floating-ui/dom";
  import { motion, resolveDuration } from "@carbon/motion";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import { animateHeight } from "../internal/animate-height.js";
  import { zoomAwarePlatform } from "../internal/floating-ui-platform.js";
  import { getInputSize } from "../internal/input-size-context.js";
  import { dropdownWindow } from "../list-box/dropdown-virtual.js";
  import ListBoxSurface from "../list-box/ListBoxSurface.svelte";
  import ListBoxFieldSurface from "../list-box/ListBoxFieldSurface.svelte";
  import ListBoxMenuSurface from "../list-box/ListBoxMenuSurface.svelte";
  import ListBoxMenuItemSurface from "../list-box/ListBoxMenuItemSurface.svelte";
  import ListBoxMenuIconSurface from "../list-box/ListBoxMenuIconSurface.svelte";
  import ListBoxSelectionControl from "../list-box/ListBoxSelectionControl.svelte";
  import { defaultListBoxAppearance } from "../list-box/list-box.js";
  import ListBoxDecorator from "../list-box/ListBoxDecorator.svelte";
  import {
    listBoxAIPositionClasses,
    listBoxAIContainerClasses,
    dropdownAIFieldClasses,
    listBoxAIStatusClass,
    type ListBoxAIState,
  } from "../list-box/list-box-ai-styles.js";

  const NO_ACTIVE_ITEM = -1;
  const NEXT_ITEM = 1;
  const PREVIOUS_ITEM = -1;
  const FLUID_ROW_HEIGHT_PX = 64;
  const ROW_HEIGHT_PX = { xs: 24, sm: 32, md: 40, lg: 48, xl: 48 } as const;
  const VISIBLE_ROWS = 5.5;
  const TYPEAHEAD_RESET_DELAY_MS = 500;
  const SCROLL_TOLERANCE_PX = 1;
  const SCROLL_END_THRESHOLD_PX = 32;
  const inheritedSize = getInputSize();
  const form = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const modal = getContext<unknown>("carbon:Modal");
  let {
    items = [],
    itemToString = (item) => String(item.text ?? item.id),
    selectedId = $bindable<Item["id"] | undefined>(undefined),
    type = "default",
    direction = "bottom",
    align = "start",
    size = inheritedSize,
    open = $bindable(false),
    light = false,
    disabled = false,
    labelText = "",
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    helperText = "",
    readonly = false,
    readonlyText = "Read-only",
    clearable = false,
    clearSelectionText = "To clear the selection, press Delete or Backspace",
    selectionClearedText = "Selection cleared",
    openOnClear = false,
    fluid = false,
    condensed = false,
    label,
    hideLabel = false,
    translateWithId,
    translateWithIdSelection,
    virtualize,
    wrapOptions = false,
    portalMenu,
    id,
    name,
    ref = $bindable(null),
    listRef = $bindable(null),
    children,
    icon,
    iconRight,
    labelChildren,
    decorator,
    slug,
    onselect,
    onclear,
    onclose,
    onscroll,
    onscrollend,
    onchange,
    class: className,
    style,
    "aria-label": ariaLabel,
    ...rest
  }: DropdownProps<Item> = $props();

  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const isInline = $derived(type === "inline");
  const isFluid = $derived(!isInline && (fluid || !!form?.isFluid));
  const selectedItem = $derived(items.find((item) => item.id === selectedId));
  const showInvalid = $derived(invalid && !disabled && !readonly);
  const showWarn = $derived(warn && !invalid && !disabled && !readonly);
  const hasClear = $derived(clearable && selectedId !== undefined);
  const menuDescription = $derived(
    translateWithId?.(open ? "close" : "open") ??
      (open ? "Close menu" : "Open menu"),
  );
  const message = $derived(
    showInvalid
      ? invalidText
      : showWarn
        ? warnText
        : !isInline && !isFluid
          ? helperText
          : "",
  );
  const messageId = $derived(
    `${fieldId}-${showInvalid ? "error" : showWarn ? "warn" : "helper"}`,
  );
  const description = $derived(
    [
      readonly && `${fieldId}-readonly`,
      hasClear && !readonly && `${fieldId}-selection`,
      message && messageId,
      rest["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" ") || undefined,
  );
  let host = $state<HTMLDivElement>();
  let active = $state(NO_ACTIVE_ITEM);
  let origin = $state<"pointer" | "keyboard" | null>(null);
  let status = $state("");
  let fieldFocused = $state(false);
  let scrollTop = $state(0);
  let heights = $state<(number | undefined)[]>([]);
  let measurementRevision = $state(0);
  const portaled = $derived(
    portalMenu ?? (!!modal || !!host?.closest("dialog")),
  );
  const tallItems = $derived(isFluid && !condensed);
  const menuSize = $derived(isFluid ? "md" : size);
  const normalizedDecorator = $derived(slug ?? decorator);
  const aiState: ListBoxAIState = $derived({
    slug: !!slug,
    fluid: isFluid,
    inline: isInline,
    status: showInvalid ? "invalid" : showWarn ? "warn" : false,
    filled: selectedId !== undefined,
    hasSelection: hasClear,
  });
  const listBoxAppearance = $derived({
    ...defaultListBoxAppearance,
    size,
    inline: isInline,
    open,
    light,
    disabled: !!disabled,
    readonly: !!readonly,
    invalid: showInvalid,
    warn: showWarn,
    fluid: isFluid,
    tallItems,
    direction,
  });
  const rowHeight = $derived(
    tallItems ? FLUID_ROW_HEIGHT_PX : ROW_HEIGHT_PX[menuSize],
  );
  const windowState = $derived(
    dropdownWindow({
      count: items.length,
      scrollTop,
      height: rowHeight,
      virtualize,
      measured: wrapOptions,
      heights,
    }),
  );
  const rendered = $derived(items.slice(windowState.first, windowState.last));
  const activeId = $derived(
    open && active >= windowState.first && active < windowState.last
      ? `${fieldId}-option-${active}`
      : undefined,
  );
  const dimensions = {
    xs: "block-size-xs",
    sm: "block-size-sm",
    md: "block-size-md",
    lg: "block-size-lg",
    xl: "block-size-lg",
  };
  const minimums = {
    xs: "min-block-size-xs",
    sm: "min-block-size-sm",
    md: "min-block-size-md",
    lg: "min-block-size-lg",
    xl: "min-block-size-lg",
  };
  const optionPadding = {
    xs: "py-[calc(var(--cds-spacing-02)-1px)]",
    sm: "py-[calc(var(--cds-spacing-03)-1px)]",
    md: "py-[calc(var(--cds-spacing-04)-1px)]",
    lg: "py-[calc(var(--cds-spacing-05)-1px)]",
    xl: "py-[calc(var(--cds-spacing-05)-1px)]",
  };
  const maximums = {
    xs: "max-block-[calc(var(--cds-size-xs)*5.5)]",
    sm: "max-block-[calc(var(--cds-size-sm)*5.5)]",
    md: "max-block-[calc(var(--cds-size-md)*5.5)]",
    lg: "max-block-[calc(var(--cds-size-lg)*5.5)]",
    xl: "max-block-[calc(var(--cds-size-lg)*5.5)]",
  };
  const motionStyle = `--dropdown-duration: ${resolveDuration("fast-01")}; --dropdown-easing: ${motion("standard", "productive")}`;
  let typed = "";
  let typedAt = 0;
  let wasOpen = false;
  let nearEndArmed = true;
  let previousCount = 0;
  let previousKeys: unknown[] = [];
  let measurementFrame = 0;
  let measurementAnchor:
    { index: number; offset: number; scrollTop: number } | undefined;
  let requestedIndex = NO_ACTIVE_ITEM;

  function close(trigger?: DropdownClose) {
    if (!open) return;
    open = false;
    if (trigger) onclose?.(new CustomEvent("close", { detail: { trigger } }));
  }
  function select(item: Item) {
    if (disabled || readonly || item.disabled) return;
    if (item.id === selectedId) {
      close();
      return;
    }
    selectedId = item.id;
    onselect?.(
      new CustomEvent("select", { detail: { selectedId, selectedItem: item } }),
    );
    onchange?.(item.id);
    close("select");
  }
  export async function clear(
    options: { focus?: boolean; open?: boolean } = {},
  ) {
    if (readonly || selectedId === undefined) return;
    selectedId = undefined;
    open = false;
    status = "";
    await tick();
    status = selectionClearedText;
    if (options.open === true) open = true;
    if (options.focus !== false) ref?.focus({ preventScroll: true });
  }
  function clearFromControl(event: MouseEvent | KeyboardEvent) {
    event.preventDefault();
    event.stopPropagation();
    if (disabled || readonly) return;
    onclear?.(new CustomEvent("clear", { detail: event }));
    void clear({ open: openOnClear });
  }
  function reveal(index = active, top = false) {
    if (!listRef || index < 0 || index >= items.length) return;
    const node = listRef.querySelector<HTMLElement>(
      `[data-option-index="${index}"]`,
    );
    if (node) {
      const menuBounds = listRef.getBoundingClientRect();
      const bounds = node.getBoundingClientRect();
      const delta =
        top || bounds.top < menuBounds.top
          ? bounds.top - menuBounds.top
          : bounds.bottom > menuBounds.bottom
            ? bounds.bottom - menuBounds.bottom
            : 0;
      if (delta) listRef.scrollTop += delta;
    } else if (windowState.active) {
      listRef.scrollTop = Math.min(
        windowState.offsets[index],
        Math.max(0, windowState.total - listRef.clientHeight),
      );
    }
    scrollTop = listRef.scrollTop;
  }
  async function highlight(index: number, top = false) {
    active = index;
    origin = "keyboard";
    requestedIndex = index;
    reveal(index, top);
    await tick();
    if (open && origin === "keyboard" && active === index) reveal(index, top);
  }
  function move(step: number) {
    if (!items.length) return;
    const next = active + step;
    void highlight(
      next < 0 ? items.length - 1 : next >= items.length ? 0 : next,
    );
  }
  function typeahead(character: string) {
    const now = Date.now();
    typed =
      (now - typedAt > TYPEAHEAD_RESET_DELAY_MS ? "" : typed) +
      character.toLowerCase();
    typedAt = now;
    for (let offset = 0; offset < items.length; offset++) {
      const index = ((active >= 0 ? active + 1 : 0) + offset) % items.length;
      if (
        !items[index].disabled &&
        itemToString(items[index]).toLowerCase().startsWith(typed)
      ) {
        void highlight(index);
        return;
      }
    }
    // 원본은 일치 항목이 없어도 포인터 강조를 키보드 강조로 전환한다.
    void highlight(active);
  }
  function selectHighlighted() {
    if (disabled || readonly) return;
    if (!open) {
      open = true;
      return;
    }
    const item = origin === "keyboard" ? items[active] : undefined;
    if (item?.disabled) return;
    if (item) select(item);
    else close();
  }
  async function keydown(event: KeyboardEvent) {
    if (event.defaultPrevented || isCompositionKey(event)) return;
    const key = event.key;
    if (key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close("escape-key");
      return;
    }
    if ([" ", "Enter", "ArrowDown", "ArrowUp"].includes(key))
      event.preventDefault();
    if (disabled || readonly) return;
    if (key === "Enter") selectHighlighted();
    else if (key === "Tab") close("escape-key");
    else if (key === "ArrowDown" || key === "ArrowUp") {
      if (event.altKey) {
        if (key === "ArrowDown") open = true;
        else close("escape-key");
      } else if (open) move(key === "ArrowDown" ? NEXT_ITEM : PREVIOUS_ITEM);
      else {
        open = true;
        await tick();
        if (active === NO_ACTIVE_ITEM)
          void highlight(key === "ArrowDown" ? 0 : items.length - 1);
      }
    } else if (key === "Home" || key === "End") {
      event.preventDefault();
      open = true;
      await tick();
      if (items.length) void highlight(key === "Home" ? 0 : items.length - 1);
    } else if (hasClear && (key === "Delete" || key === "Backspace")) {
      event.preventDefault();
      void clear({ open: openOnClear });
    } else if (
      key.length === 1 &&
      key !== " " &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      event.preventDefault();
      open = true;
      await tick();
      typeahead(key);
    }
  }
  function outside(event: MouseEvent) {
    if (
      open &&
      event.target instanceof Node &&
      !ref?.contains(event.target) &&
      !listRef?.contains(event.target)
    )
      close("outside-click");
  }
  function scroll(event: Event) {
    if (!listRef) return;
    if (Math.abs(listRef.scrollTop - scrollTop) > SCROLL_TOLERANCE_PX)
      requestedIndex = NO_ACTIVE_ITEM;
    scrollTop = listRef.scrollTop;
    onscroll?.(event);
    const { scrollHeight, clientHeight } = listRef;
    const near =
      scrollHeight > clientHeight &&
      scrollTop + clientHeight >= scrollHeight - SCROLL_END_THRESHOLD_PX;
    if (!near && scrollHeight > clientHeight) nearEndArmed = true;
    if (near && nearEndArmed) {
      nearEndArmed = false;
      onscrollend?.(
        new CustomEvent("scrollend", {
          detail: { scrollTop, scrollHeight, clientHeight },
        }),
      );
    }
  }
  function measureOption(
    node: HTMLDivElement,
    options: { index: number; revision: number; measured: boolean },
  ) {
    let index = options.index;
    const measure = () => {
      const content = node.querySelector<HTMLElement>("[data-option-label]");
      const text = node.querySelector<HTMLElement>("[data-option-text]");
      if (content && text) {
        if (text.scrollWidth > text.clientWidth)
          content.title = text.textContent?.trim() ?? "";
        else content.removeAttribute("title");
      }
      if (!wrapOptions || !windowState.active) return;
      const height = node.getBoundingClientRect().height;
      if (heights[index] === height) return;
      if (!measurementFrame) {
        const before = windowState;
        const firstVisible = before.offsets.findIndex(
          (_, cursor) =>
            cursor < items.length && before.offsets[cursor + 1] > scrollTop,
        );
        measurementAnchor =
          firstVisible >= 0
            ? {
                index: firstVisible,
                offset: before.offsets[firstVisible],
                scrollTop,
              }
            : undefined;
      }
      heights[index] = height;
      if (measurementFrame) return;
      measurementFrame = requestAnimationFrame(() => {
        measurementFrame = 0;
        if (!listRef) return;
        if (requestedIndex >= 0 && origin === "keyboard")
          reveal(requestedIndex);
        else if (
          measurementAnchor &&
          Math.abs(listRef.scrollTop - measurementAnchor.scrollTop) <=
            SCROLL_TOLERANCE_PX
        ) {
          listRef.scrollTop +=
            windowState.offsets[measurementAnchor.index] -
            measurementAnchor.offset;
          scrollTop = listRef.scrollTop;
        }
        measurementAnchor = undefined;
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return {
      update(next: typeof options) {
        index = next.index;
        measure();
      },
      destroy() {
        observer.disconnect();
      },
    };
  }
  function displayMenu(node: HTMLDivElement) {
    let disposed = false;
    let stop: (() => void) | undefined;
    const anchor = ref;
    if (portaled && anchor) {
      node.showPopover();
      const update = async () => {
        const max = windowState.configured
          ? windowState.config.containerHeight
          : rowHeight * VISIBLE_ROWS;
        const result = await computePosition(anchor, node, {
          strategy: "fixed",
          placement: `${direction}-${align}`,
          platform: await zoomAwarePlatform(node),
          middleware: [
            flip(),
            shift(),
            floatingSize({
              apply({ availableHeight, rects, elements }) {
                if (disposed) return;
                elements.floating.style.width = isInline
                  ? "max-content"
                  : `${rects.reference.width}px`;
                elements.floating.style.maxHeight = `${Math.min(max, Math.max(0, availableHeight))}px`;
              },
            }),
          ],
        });
        if (disposed) return;
        node.style.left = `${result.x}px`;
        node.style.top = `${result.y}px`;
      };
      stop = autoUpdate(anchor, node, () => void update(), {
        animationFrame: true,
      });
    }
    void tick().then(() => {
      if (!disposed && active >= 0) reveal(active, true);
    });
    return {
      destroy() {
        disposed = true;
        stop?.();
        if (measurementFrame) cancelAnimationFrame(measurementFrame);
        measurementFrame = 0;
        measurementAnchor = undefined;
        if (node.matches(":popover-open")) node.hidePopover();
      },
    };
  }
  $effect(() => {
    const showing = open;
    untrack(() => {
      if (showing && !wasOpen) {
        const selectedIndex =
          selectedId === undefined
            ? NO_ACTIVE_ITEM
            : items.findIndex((item) => item.id === selectedId);
        if (selectedIndex >= 0) void highlight(selectedIndex, true);
      }
      if (!showing) {
        active = NO_ACTIVE_ITEM;
        origin = null;
        typed = "";
        scrollTop = 0;
        requestedIndex = NO_ACTIVE_ITEM;
        nearEndArmed = true;
      }
      wasOpen = showing;
    });
  });
  $effect(() => {
    // 배열을 교체하지 않는 push·splice와 항목 ID 변경도 원본의 목록 갱신으로 처리한다.
    const currentKeys = items.map((item) => item.id);
    untrack(() => {
      if (currentKeys.length > previousCount) nearEndArmed = true;
      previousCount = currentKeys.length;
      if (active >= currentKeys.length) {
        active = NO_ACTIVE_ITEM;
        origin = null;
      }
      if (
        currentKeys.length !== previousKeys.length ||
        currentKeys.some((key, index) => key !== previousKeys[index])
      ) {
        heights = [];
        measurementRevision++;
      }
      previousKeys = currentKeys;
    });
  });
  $effect(() => {
    if ((disabled || readonly) && open) close();
  });
  $effect(() => {
    if (!open) return;
    // 외부 버튼에서 연 바로 그 클릭이 바깥 클릭으로 다시 닫히지 않게 등록을 다음 작업으로 미룹니다.
    const timer = window.setTimeout(() =>
      window.addEventListener("click", outside),
    );
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("click", outside);
    };
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  bind:this={host}
  class={[
    "cf-dropdown cf-field relative min-inline-0",
    isInline
      ? "inline-grid inline-max max-inline-full grid-cols-[auto_min-content_auto] items-center"
      : "flow-root",
    isFluid && [
      "bg-field",
      !disabled && !readonly && "hover:bg-field-hover",
      showInvalid && "outline-2 outline-support-error",
      (fieldFocused || open) && "z-2 outline-2 outline-focus",
    ],
    className,
  ]}
  style={`${motionStyle};${style ?? ""}`}
>
  {#if labelText || labelChildren}
    <label
      for={fieldId}
      class={[
        hideLabel
          ? "sr-only"
          : isInline
            ? "type-body-compact-01 m-0 me-03 text-text-secondary"
            : isFluid
              ? "type-label-01 absolute inset-s-05 inset-bs-[calc(var(--cds-spacing-04)+1px)] z-1 m-0 flex items-center block-05 inline-[calc(100%-2*var(--cds-spacing-05))] overflow-x-auto whitespace-nowrap scrollbar-none [&::-webkit-scrollbar]:hidden text-text-secondary"
              : "type-label-01 mb-03 inline-block align-baseline text-text-secondary",
        disabled && "text-text-disabled",
      ]}
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
    >
  {/if}
  {#if name}<input
      type="hidden"
      {name}
      {disabled}
      value={selectedId === undefined || selectedItem?.disabled
        ? ""
        : String(selectedId)}
    />{/if}
  <ListBoxSurface
    source={false}
    appearance={listBoxAppearance}
    class={[
      "relative min-inline-0",
      isInline && "justify-self-start",
      normalizedDecorator && [
        "box-border border-0 border-be border-transparent",
        isFluid ? "block-size-xl" : dimensions[size],
        readonly || isInline
          ? "bg-transparent"
          : light
            ? "bg-field-02"
            : "bg-field",
        listBoxAIPositionClasses(aiState),
        listBoxAIContainerClasses(!!slug),
      ],
    ]}
  >
    <ListBoxFieldSurface
      source={false}
      bind:ref
      type="button"
      role="combobox"
      id={fieldId}
      {disabled}
      aria-label={ariaLabel ??
        (!labelText && !labelChildren ? label || "Choose an item" : undefined)}
      aria-readonly={readonly || undefined}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={open ? `${fieldId}-menu` : undefined}
      aria-activedescendant={activeId}
      aria-describedby={description}
      aria-invalid={showInvalid || undefined}
      aria-errormessage={showInvalid && invalidText ? messageId : undefined}
      onfocus={() => {
        fieldFocused = true;
      }}
      onblur={() => {
        fieldFocused = false;
      }}
      onkeydown={keydown}
      onkeyup={(event) => {
        if (event.key === " ") {
          event.preventDefault();
          selectHighlighted();
        }
      }}
      onclick={(event) => {
        if (
          event.target instanceof Element &&
          event.target.closest("[data-dropdown-menu-icon]")
        ) {
          event.preventDefault();
          event.stopPropagation();
        }
        if (!disabled && !readonly) open = !open;
      }}
      class={[
        "type-body-compact-01 relative box-border flex min-inline-0 items-center rounded-00 border-0 border-b p-0 text-start text-text-primary outline-2 -outline-offset-2 [transition:background-color_var(--dropdown-duration)_var(--dropdown-easing)] motion-reduce:transition-none forced-colors:[outline:1px_solid_ButtonText]",
        isFluid
          ? [
              "block-size-xl inline-full ps-05 pt-[calc(var(--cds-spacing-07)+1px)] pb-[calc(var(--cds-spacing-04)+1px)] bg-transparent",
              !normalizedDecorator && "pe-09",
            ]
          : dimensions[size],
        !isFluid &&
          (isInline
            ? [
                "inline-max max-inline-[calc(3*var(--cds-spacing-13))] ps-03 bg-transparent border-transparent",
                !normalizedDecorator && "pe-07",
              ]
            : ["inline-full ps-05", !normalizedDecorator && "pe-09"]),
        !isFluid &&
          !isInline &&
          (readonly
            ? "bg-transparent border-border-subtle"
            : light
              ? "bg-field-02 border-border-strong"
              : "bg-field border-border-strong"),
        disabled
          ? "cursor-not-allowed text-text-disabled border-transparent outline-transparent"
          : readonly
            ? "cursor-default"
            : [
                "cursor-pointer",
                isInline
                  ? !open && "hover:bg-layer-hover"
                  : !open && "hover:bg-field-hover",
              ],
        !isFluid && [
          showInvalid ? "outline-support-error" : "outline-transparent",
          !disabled && !open && "focus:outline-focus",
        ],
        isFluid && [
          "outline-transparent",
          disabled || readonly
            ? "border-border-subtle"
            : showInvalid || showWarn
              ? "border-transparent"
              : "border-border-strong",
        ],
        open && !isInline && "border-border-subtle",
        !normalizedDecorator &&
          !isFluid &&
          (showInvalid || showWarn) &&
          "pe-10",
        !normalizedDecorator &&
          hasClear &&
          "pe-[calc(var(--cds-spacing-10)+var(--cds-spacing-03))]",
        normalizedDecorator && dropdownAIFieldClasses(aiState),
      ]}
    >
      <span class="min-inline-0 truncate select-none"
        >{selectedItem ? itemToString(selectedItem) : label}</span
      >
      <ListBoxMenuIconSurface
        tag="span"
        description={menuDescription}
        data-dropdown-menu-icon
        title={menuDescription}
        class={[
          "absolute flex block-06 inline-06 items-center justify-center [transition:transform_var(--dropdown-duration)_var(--dropdown-easing)] motion-reduce:transition-none",
          isInline ? "inset-e-02" : "inset-e-04",
          open && "rotate-180",
          disabled || readonly ? "text-icon-disabled" : "text-icon-primary",
        ]}
      />
    </ListBoxFieldSurface>
    {#if hasClear}
      <ListBoxSelectionControl
        tag="button"
        type="button"
        tabindex={-1}
        disabled={disabled || readonly}
        aria-hidden={readonly || undefined}
        aria-label={translateWithIdSelection?.("clearSelection") ??
          "Clear selected item"}
        title={translateWithIdSelection?.("clearSelection") ??
          "Clear selected item"}
        onclick={clearFromControl}
        onkeydown={(event) => {
          if (event.key === "Enter" || event.key === " ")
            clearFromControl(event);
        }}
        class="absolute inset-bs-1/2 inset-e-[calc(var(--cds-spacing-09)-3px)] flex block-06 inline-06 -translate-y-1/2 items-center justify-center border-0 bg-transparent p-0 text-icon-primary outline-2 outline-transparent -outline-offset-2 hover:bg-layer-hover focus:outline-focus disabled:cursor-default disabled:text-icon-disabled"
      />
    {/if}
    {#if showInvalid || showWarn}
      <span
        data-list-box-status
        class={[
          "pointer-events-none absolute -translate-y-1/2",
          isFluid
            ? "inset-bs-[calc(var(--cds-spacing-11)+1px)]"
            : "inset-bs-1/2",
          normalizedDecorator
            ? listBoxAIStatusClass(aiState)
            : isFluid
              ? "inset-e-05"
              : "inset-e-08",
          !normalizedDecorator &&
            hasClear &&
            !isFluid &&
            "inset-e-[calc(var(--cds-spacing-11)+var(--cds-spacing-02))]",
        ]}
        >{#if showInvalid}<WarningFilled
            size={16}
            class="text-support-error"
            aria-hidden="true"
          />{:else}<WarningAltFilled
            size={16}
            class="text-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
            aria-hidden="true"
          />{/if}</span
      >
    {/if}
    {#if normalizedDecorator}<ListBoxDecorator slug={!!slug}
        >{@render normalizedDecorator()}</ListBoxDecorator
      >{/if}
    {#if open}
      {#key `${portaled}-${direction}-${align}-${size}-${isFluid}-${condensed}`}
        <ListBoxMenuSurface
          source={false}
          bind:ref={listRef}
          id={`${fieldId}-menu`}
          role="listbox"
          tabindex={-1}
          aria-label={ariaLabel ?? (labelText || "Choose an item")}
          aria-activedescendant={activeId}
          popover={portaled ? "manual" : undefined}
          class={[
            "z-6000 m-0 box-border border-0 overflow-y-auto scrollbar-explicit bg-layer p-0 shadow-[0_2px_6px_var(--cds-shadow)]",
            portaled
              ? "fixed inset-auto"
              : [
                  "absolute",
                  direction === "top" ? "bottom-full" : "top-full",
                  align === "end" ? "inset-e-0" : "inset-s-0",
                ],
            isInline
              ? "inline-max min-inline-[calc(4*var(--cds-spacing-10)+var(--cds-spacing-07))] max-inline-[calc(3*var(--cds-spacing-13))]"
              : "inline-full",
            tallItems
              ? "max-block-[calc(var(--cds-size-xl)*5.5)]"
              : maximums[menuSize],
          ]}
          style={windowState.configured
            ? `max-height:${windowState.config.containerHeight}px`
            : undefined}
          onscroll={scroll}
          onmouseleave={() => {
            active = NO_ACTIVE_ITEM;
            origin = null;
            requestedIndex = NO_ACTIVE_ITEM;
          }}
          action={displayMenu}
        >
          {#if windowState.active}<div
              role="presentation"
              style:height={`${windowState.offsets[windowState.first]}px`}
            ></div>{/if}
          {#each rendered as item, offset (item.id)}
            {@const index = windowState.first + offset}
            {@const selected = selectedId === item.id}
            {@const highlighted = active === index}
            {@const slot = { item, index, selected, highlighted }}
            <ListBoxMenuItemSurface
              source={false}
              active={selected}
              disabled={!!item.disabled}
              role="option"
              tabindex={-1}
              id={`${fieldId}-option-${index}`}
              aria-selected={selected}
              aria-disabled={item.disabled || undefined}
              aria-setsize={windowState.active ? items.length : undefined}
              aria-posinset={windowState.active ? index + 1 : undefined}
              data-option-index={index}
              data-highlighted={highlighted || undefined}
              action={measureOption}
              actionParameter={{
                index,
                revision: measurementRevision,
                measured: wrapOptions && windowState.active,
              }}
              onclick={(event) => {
                if (item.disabled) {
                  event.stopPropagation();
                  return;
                }
                select(item);
              }}
              onkeydown={keydown}
              onmousedown={(event) => event.preventDefault()}
              onmouseenter={() => {
                if (!item.disabled) {
                  active = index;
                  origin = "pointer";
                  requestedIndex = NO_ACTIVE_ITEM;
                }
              }}
              class={[
                "group/option relative box-border select-none outline-2 -outline-offset-2 [transition:background-color_var(--dropdown-duration)_var(--dropdown-easing)] motion-reduce:transition-none",
                wrapOptions
                  ? tallItems
                    ? "min-block-size-xl"
                    : minimums[menuSize]
                  : tallItems
                    ? "block-size-xl"
                    : dimensions[menuSize],
                selected && "bg-layer-selected",
                item.disabled
                  ? "cursor-not-allowed text-text-disabled outline-transparent"
                  : [
                      "cursor-pointer",
                      (selected || highlighted) && "outline-focus",
                      selected
                        ? "bg-layer-selected hover:bg-layer-selected-hover"
                        : "hover:bg-layer-hover",
                      "active:bg-layer-selected",
                    ],
                !selected && !highlighted && "outline-transparent",
                "[&[aria-selected=true]+[role=option]>[data-option-label]]:border-t-transparent [&[data-highlighted]+[role=option]>[data-option-label]]:border-t-transparent [&:not([aria-disabled=true]):hover+[role=option]>[data-option-label]]:border-t-transparent",
              ]}
              optionAttributes={{ "data-option-label": true }}
              optionClass={[
                "type-list-box-option relative box-border flex min-inline-0 items-center border-y border-b-transparent border-t-border-subtle pe-06",
                isInline ? "mx-03" : "mx-05",
                wrapOptions
                  ? [
                      "whitespace-normal wrap-break-word",
                      optionPadding[menuSize],
                      tallItems ? "min-block-size-xl" : minimums[menuSize],
                    ]
                  : [
                      tallItems ? "block-size-xl" : dimensions[menuSize],
                      "overflow-hidden whitespace-nowrap",
                    ],
                index === 0 || selected || highlighted
                  ? "border-t-transparent"
                  : undefined,
                item.disabled
                  ? "text-text-disabled"
                  : [
                      selected || highlighted
                        ? "text-text-primary"
                        : "text-text-secondary",
                      "group-hover/option:border-t-transparent group-hover/option:text-text-primary",
                    ],
                (icon || item.icon) && "ps-06",
              ]}
            >
              {#if icon || item.icon}<span
                  class="absolute inset-s-0 flex block-05 inline-05 items-center justify-center"
                  >{#if icon}{@render icon(
                      slot,
                    )}{:else if item.icon}{@const Icon = item.icon}<Icon
                      size={16}
                    />{/if}</span
                >{/if}
              <span
                data-option-text
                class={wrapOptions ? "min-inline-0" : "min-inline-0 truncate"}
                >{#if children}{@render children(slot)}{:else}{itemToString(
                    item,
                  )}{/if}</span
              >
              {#if iconRight}<span
                  class="absolute inset-e-0 flex block-05 inline-05 items-center justify-center"
                  >{@render iconRight(slot)}</span
                >{:else if selected}<Checkmark
                  size={16}
                  class={item.disabled
                    ? "absolute inset-e-0 text-icon-disabled"
                    : "absolute inset-e-0 text-icon-primary"}
                  aria-hidden="true"
                />{/if}
            </ListBoxMenuItemSurface>
          {/each}
          {#if windowState.active}<div
              role="presentation"
              style:height={`${windowState.total - windowState.offsets[windowState.last]}px`}
            ></div>{/if}
        </ListBoxMenuSurface>
      {/key}
    {/if}
  </ListBoxSurface>
  <div class={isInline ? "col-start-3" : "flow-root"} use:animateHeight>
    <div class="flow-root">
      {#if isFluid && (showInvalid || showWarn)}<hr
          class="mx-05 my-0 border-0 border-b border-border-subtle"
        />{/if}
      {#if message}<div
          id={messageId}
          class={[
            "type-helper-text-01",
            isFluid ? "py-03 ps-05 pe-10" : isInline ? "m-0" : "mt-02",
            showInvalid
              ? "text-text-error"
              : showWarn
                ? "text-text-primary"
                : disabled
                  ? "text-text-disabled"
                  : "text-text-helper",
            isFluid && showWarn && "border-b border-border-strong",
          ]}
        >
          {message}
        </div>{/if}
    </div>
  </div>
  {#if readonly}<span id={`${fieldId}-readonly`} class="sr-only"
      >{readonlyText}</span
    >{/if}
  {#if hasClear && !readonly}<span id={`${fieldId}-selection`} class="sr-only"
      >{clearSelectionText}</span
    >{/if}
  <span role="status" aria-live="polite" class="sr-only">{status}</span>
</div>
