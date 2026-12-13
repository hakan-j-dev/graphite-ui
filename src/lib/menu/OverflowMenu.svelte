<script lang="ts" module>
  export type {
    OverflowMenuProps,
    CarbonOverflowMenuContext,
  } from "./overflow-menu.js";
</script>

<script lang="ts">
  import { getContext, onDestroy, setContext, tick } from "svelte";
  import { derived, get, writable } from "svelte/store";
  import { motion, resolveDuration } from "@carbon/motion";
  import OverflowVertical from "carbon-icons-svelte/lib/OverflowMenuVertical.svelte";
  import OverflowHorizontal from "carbon-icons-svelte/lib/OverflowMenuHorizontal.svelte";
  import FloatingPortal from "../portal/FloatingPortal.svelte";
  import IconButtonTooltip, {
    type TooltipTriggerHandlers,
  } from "../tooltip/IconButtonTooltip.svelte";
  import {
    breadcrumbItemContext,
    breadcrumbContext,
    type BreadcrumbContext,
  } from "../breadcrumb/breadcrumb-context.js";
  import { batchTabsUpdates } from "../tabs/tabs.js";
  import { createMenuTypeahead, isMenuTypeahead, menuFocus } from "./menu.js";
  import type {
    OverflowMenuProps,
    OverflowItemRegistration,
    CarbonOverflowMenuContext,
    OverflowCloseDetail,
  } from "./overflow-menu.js";
  const uniqueId = $props.id();
  const BREADCRUMB_MENU_GAP_PX = 10;
  const BREADCRUMB_MENU_INLINE_OFFSET_PX = 11;
  let {
    size,
    direction = "bottom",
    open = $bindable(false),
    light = false,
    disabled = false,
    flipped = false,
    maxHeight,
    menuOptionsClass,
    icon: Icon = OverflowVertical,
    iconClass,
    iconDescription = "Open and close list of options",
    id = `overflow-${uniqueId}`,
    buttonRef = $bindable<HTMLButtonElement | null>(null),
    menuRef = $bindable<HTMLUListElement | null>(null),
    portalMenu,
    menu,
    children,
    onclose,
    onclick,
    onkeydown,
    class: className,
    ...rest
  }: OverflowMenuProps = $props();
  const breadcrumb = getContext<boolean>(breadcrumbItemContext);
  const breadcrumbOptions = getContext<BreadcrumbContext | undefined>(
    breadcrumbContext,
  );
  const modal = getContext("carbon:Modal");
  const effectivePortal = $derived(portalMenu ?? Boolean(modal));
  const EffectiveIcon = $derived(breadcrumb ? OverflowHorizontal : Icon);
  const items = writable<readonly OverflowItemRegistration[]>([]);
  const itemsById = derived(items, (values) =>
    Object.fromEntries(values.map((item) => [item.id, item])),
  );
  const focusedId = writable<string | undefined>(undefined);
  const batchItems = batchTabsUpdates(items);
  const typeahead = createMenuTypeahead();
  let position = $state({ top: 0, left: 0, width: 0 });
  $effect.pre(() => {
    if (disabled && open) open = false;
  });
  const menuId = $derived(`menu-${id}`);
  const ariaLabel = $derived(rest["aria-label"] ?? "menu");
  const maxHeightStyle = $derived(
    typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
  );
  const scrollable = $derived(Boolean(maxHeightStyle));
  const motionStyle = `--overflow-duration:${resolveDuration("fast-02")};--overflow-easing:${motion("entrance", "productive")};--overflow-breadcrumb-duration:${resolveDuration("fast-01")};--overflow-breadcrumb-easing:${motion("standard", "productive")}`;
  type PortalDirection = "top" | "bottom" | "left" | "right";
  function connectorClasses(portalDirection: PortalDirection) {
    return [
      "after:absolute after:block after:content-[''] after:[transition:background-color_var(--overflow-duration)_var(--overflow-easing)] motion-reduce:after:transition-none",
      !breadcrumb &&
        "after:bg-layer after:inline-(--cf-overflow-trigger-width)",
      breadcrumb
        ? "after:m-auto after:[background:transparent] after:block-0 after:inline-0 after:border-e-transparent after:border-s-transparent after:[border-inline-width:var(--cds-breadcrumb-overflow-caret-size)] after:[border-block-end-width:var(--cds-breadcrumb-overflow-caret-size)] after:border-be-field after:border-solid after:-inset-bs-(--cds-breadcrumb-overflow-caret-size) after:inset-s-[calc(2*var(--cds-breadcrumb-overflow-caret-size))] rtl:after:inset-s-auto rtl:after:inset-e-[calc(2*var(--cds-breadcrumb-overflow-caret-size))]"
        : portalDirection === "bottom"
          ? "after:block-(--cds-overflow-menu-connector-size) after:-inset-bs-(--cds-overflow-menu-connector-size)"
          : "after:block-03 after:-inset-be-03",
      breadcrumb && flipped && "ltr:after:inset-s-auto ltr:after:inset-e-0",
      !breadcrumb && (flipped ? "after:inset-e-0" : "after:inset-s-0"),
    ];
  }
  function close(detail: OverflowCloseDetail) {
    const event = new CustomEvent("close", { detail, cancelable: true });
    onclose?.(event);
    if (!event.defaultPrevented) {
      open = false;
      // 취소되지 않은 키보드 선택 뒤에도 항목에 포커스가 남아 있을 때만 복귀한다.
      if (
        detail.trigger === "escape-key" ||
        (detail.trigger === "item-select" &&
          menuRef?.querySelector(":focus-visible"))
      )
        buttonRef?.focus({ preventScroll: true });
    }
  }
  function edge(end = false) {
    const values = get(items);
    const item = end
      ? values.findLast((item) => !item.disabled)
      : values.find((item) => !item.disabled);
    if (item) focusedId.set(item.id);
  }
  setContext<CarbonOverflowMenuContext>("carbon:OverflowMenu", {
    focusedId,
    items,
    itemsById,
    add(item) {
      batchItems((values) => {
        const index = values.findIndex((entry) => entry.id === item.id);
        if (index < 0) return [...values, { ...item, index: values.length }];
        return values.with(index, { ...item, index });
      });
    },
    remove(id) {
      batchItems((values) =>
        values
          .filter((item) => item.id !== id)
          .map((item, index) => ({ ...item, index })),
      );
    },
    update(_id, item) {
      close({ trigger: "item-select", index: item.index, text: item.text });
    },
    first: () => edge(),
    last: () => edge(true),
    get size() {
      return size;
    },
  });
  $effect(() => {
    if (!open) {
      focusedId.set(undefined);
      typeahead.clear();
      return;
    }
    const enabled = $items.filter((item) => !item.disabled);
    const current = get(focusedId);
    if (enabled.some((item) => item.id === current)) return;
    const initial = enabled.findLast((item) => item.primaryFocus) ?? enabled[0];
    focusedId.set(initial?.id);
    if (!initial && current !== undefined)
      menuRef?.focus({ preventScroll: true });
  });
  $effect(() => {
    if (!open || !buttonRef || !menuRef) return;
    const trigger = buttonRef;
    const list = menuRef;
    const key = { direction, flipped, size, effectivePortal, maxHeightStyle };
    void tick().then(() => {
      if (!open || list !== menuRef) return;
      if (!get(focusedId)) list.focus({ preventScroll: true });
      const surface = key.maxHeightStyle ? (list.parentElement ?? list) : list;
      position = {
        width: trigger.offsetWidth,
        top:
          key.direction === "top"
            ? trigger.offsetTop - surface.offsetHeight
            : trigger.offsetTop + trigger.offsetHeight,
        left: key.flipped
          ? trigger.offsetLeft + trigger.offsetWidth - surface.offsetWidth
          : trigger.offsetLeft,
      };
      if (breadcrumb) {
        // 설명 wrapper가 바꾼 offsetParent를 메뉴의 배치 좌표에 맞춘다.
        let top = trigger.offsetTop;
        let left = trigger.offsetLeft;
        let parent = trigger.offsetParent;
        const menuParent = surface.offsetParent;
        while (parent instanceof HTMLElement && parent !== menuParent) {
          top += parent.offsetTop + parent.clientTop - parent.scrollTop;
          left += parent.offsetLeft + parent.clientLeft - parent.scrollLeft;
          parent = parent.offsetParent;
        }
        position = {
          ...position,
          top: top + trigger.offsetHeight + BREADCRUMB_MENU_GAP_PX,
          left: left - BREADCRUMB_MENU_INLINE_OFFSET_PX,
        };
      }
    });
  });
  $effect(() => {
    if (!open) return;
    const outside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !buttonRef?.contains(event.target) &&
        !menuRef?.contains(event.target)
      )
        close({ trigger: "outside-click" });
    };
    const timer = setTimeout(() => document.addEventListener("click", outside));
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", outside);
    };
  });
  onDestroy(typeahead.clear);
  function handleMenuKeydown(event: KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const enabled = get(items).filter((item) => !item.disabled);
      if (!enabled.length) return;
      if (event.key === "Home") edge();
      else if (event.key === "End") edge(true);
      else {
        const current = enabled.findIndex((item) => item.id === get(focusedId));
        const step = event.key === "ArrowDown" ? 1 : -1;
        const next =
          current < 0 && step < 0
            ? enabled.length - 1
            : (current + step + enabled.length) % enabled.length;
        focusedId.set(enabled[next].id);
      }
    } else if (["ArrowLeft", "ArrowRight"].includes(event.key))
      event.preventDefault();
    else if (event.key === "Escape" || event.key === "Tab") {
      event.preventDefault();
      event.stopPropagation();
      close({ trigger: "escape-key" });
    } else if (isMenuTypeahead(event)) {
      event.preventDefault();
      const nodes = Array.from(
        menuRef?.querySelectorAll<HTMLElement>(
          '[role="menuitem"]:not([disabled], [aria-disabled="true"])',
        ) ?? [],
      );
      const current = get(focusedId);
      const index = typeahead.find(
        nodes,
        nodes.findIndex((node) => node.parentElement?.id === current),
        event.key,
      );
      if (index >= 0) focusedId.set(nodes[index].parentElement?.id);
    }
  }
  const dimensions = $derived(
    breadcrumb
      ? breadcrumbOptions?.size === "sm"
        ? "block-05 min-block-05 inline-05"
        : "block-(--cds-breadcrumb-overflow-height) min-block-(--cds-breadcrumb-overflow-height) inline-05"
      : size === "xs"
        ? "block-size-xs min-block-size-xs inline-size-xs"
        : size === "sm"
          ? "block-size-sm min-block-size-sm inline-size-sm"
          : size === "xl"
            ? "block-size-lg min-block-size-lg inline-size-lg"
            : "block-size-md min-block-size-md inline-size-md",
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet triggerButton(tooltip?: TooltipTriggerHandlers)}
  <button
    bind:this={buttonRef}
    type="button"
    data-menu-trigger
    {disabled}
    aria-haspopup="menu"
    aria-expanded={open}
    aria-label={ariaLabel}
    {id}
    {...rest}
    aria-controls={open ? (rest["aria-controls"] ?? menuId) : undefined}
    aria-labelledby={rest["aria-labelledby"] ?? tooltip?.["aria-labelledby"]}
    class={[
      "cf-overflow-menu relative m-0 flex shrink-0 items-center justify-center border-0 p-0 [transition:outline_var(--overflow-duration)_var(--overflow-easing),background-color_var(--overflow-duration)_var(--overflow-easing)] motion-reduce:transition-none",
      breadcrumb
        ? "outline-none focus:outline-1 focus:outline-solid focus:outline-focus focus:outline-offset-0"
        : menuFocus,
      dimensions,
      disabled
        ? "cursor-not-allowed [&_svg]:fill-icon-disabled"
        : [
            "cursor-pointer [&_svg]:fill-icon-primary",
            open
              ? light
                ? "hover:bg-layer-hover"
                : "hover:bg-layer"
              : "hover:bg-background-hover",
          ],
      open && !breadcrumb
        ? "bg-layer shadow-(--cds-menu-shadow)"
        : "bg-transparent",
      breadcrumb &&
        "[&.cf-overflow-menu]:hover:bg-transparent [&.cf-overflow-menu_.cf-overflow-menu-icon]:fill-link-primary [&.cf-overflow-menu:hover_.cf-overflow-menu-icon]:fill-link-primary-hover [&.cf-overflow-menu:active_.cf-overflow-menu-icon]:fill-icon-primary [&_.cf-overflow-menu-icon]:relative after:absolute after:content-[''] after:block-px after:inline-(--cds-breadcrumb-overflow-underline-width) after:inset-be-01 after:bg-focus after:opacity-0 after:transition-opacity after:duration-(--overflow-breadcrumb-duration) after:ease-(--overflow-breadcrumb-easing) hover:after:opacity-100 hover:after:bg-link-primary-hover active:after:bg-text-primary focus:after:opacity-100 motion-reduce:after:transition-none",
      breadcrumb &&
        (breadcrumbOptions?.size === "sm"
          ? "[&_.cf-overflow-menu-icon]:translate-y-(--cds-breadcrumb-overflow-small-icon-offset)"
          : "[&_.cf-overflow-menu-icon]:translate-y-02"),
      className,
    ]}
    data-light={light || undefined}
    style={motionStyle}
    onclick={(event) => {
      tooltip?.onclick();
      onclick?.(event);
      if (!disabled) {
        if (open) close({ trigger: "toggle" });
        else open = true;
      }
    }}
    onkeydown={(event) => {
      onkeydown?.(event);
      if (open) {
        if (event.key === "Home") {
          event.preventDefault();
          edge();
        } else if (event.key === "End") {
          event.preventDefault();
          edge(true);
        } else handleMenuKeydown(event);
      }
      if (!event.cancelBubble) tooltip?.onkeydown(event);
    }}
    onfocus={(event) => {
      rest.onfocus?.(event);
      tooltip?.onfocus();
    }}
    onblur={(event) => {
      rest.onblur?.(event);
      tooltip?.onblur();
    }}
    onmouseenter={(event) => {
      rest.onmouseenter?.(event);
      tooltip?.onmouseenter();
    }}
    onmouseleave={(event) => {
      rest.onmouseleave?.(event);
      tooltip?.onmouseleave();
    }}
    onmousedown={(event) => {
      tooltip?.onmousedown();
      rest.onmousedown?.(event);
    }}
    onmousemove={(event) => {
      tooltip?.onmousemove(event);
      rest.onmousemove?.(event);
    }}
    ontouchstart={(event) => {
      tooltip?.ontouchstart();
      rest.ontouchstart?.(event);
    }}
  >
    {#if menu}{@render menu()}{:else}<EffectiveIcon
        class={["cf-overflow-menu-icon inline-05 block-05 shrink-0", iconClass]
          .filter(Boolean)
          .join(" ")}
        aria-label={iconDescription}
        title={iconDescription}
      />{/if}
  </button>
{/snippet}
{#if breadcrumb}
  <IconButtonTooltip
    label={ariaLabel === "menu" ? iconDescription : ariaLabel}
    position="bottom"
    closeOnActivation
    {disabled}
  >
    {#snippet children(tooltip)}{@render triggerButton(tooltip)}{/snippet}
  </IconButtonTooltip>
{:else}{@render triggerButton()}{/if}
{#snippet menuList(portalDirection: PortalDirection, portaled: boolean)}
  <ul
    bind:this={menuRef}
    role="menu"
    tabindex="-1"
    id={menuId}
    aria-label={ariaLabel}
    data-floating-menu-direction={portalDirection}
    data-light={light || undefined}
    class={[
      "cf-overflow-menu-options m-0 inline-(--cds-menu-min-inline-size) list-none p-0 shadow-(--cds-menu-shadow) outline-none",
      light ? "bg-layer-hover" : "bg-layer",
      scrollable
        ? "overflow-y-auto"
        : [
            "z-6000",
            portaled ? "relative" : "absolute",
            connectorClasses(portalDirection),
          ],
      menuOptionsClass,
    ]}
    style={motionStyle}
    style:--cf-overflow-trigger-width={`${position.width}px`}
    style:top={portaled || scrollable ? undefined : `${position.top}px`}
    style:left={portaled || scrollable ? undefined : `${position.left}px`}
    style:max-height={maxHeightStyle}
    onkeydown={handleMenuKeydown}
  >
    {@render children?.()}
  </ul>
{/snippet}
{#snippet menuContents(portalDirection: PortalDirection, portaled: boolean)}
  {#if scrollable}
    <div
      class={[
        "z-6000 after:pointer-events-none",
        portaled ? "relative" : "absolute",
        connectorClasses(portalDirection),
      ]}
      style={motionStyle}
      style:--cf-overflow-trigger-width={`${position.width}px`}
      style:top={portaled ? undefined : `${position.top}px`}
      style:left={portaled ? undefined : `${position.left}px`}
    >
      {@render menuList(portalDirection, portaled)}
    </div>
  {:else}
    {@render menuList(portalDirection, portaled)}
  {/if}
{/snippet}
{#if open}
  {#if effectivePortal}<FloatingPortal
      constrainToViewport
      anchor={buttonRef}
      {direction}
      {open}
      intrinsicWidth
      intrinsicAlign={flipped ? "end" : "start"}
      >{#snippet children({ direction: actualDirection })}{@render menuContents(
          actualDirection,
          true,
        )}{/snippet}</FloatingPortal
    >
  {:else}{@render menuContents(direction, false)}{/if}
{/if}
