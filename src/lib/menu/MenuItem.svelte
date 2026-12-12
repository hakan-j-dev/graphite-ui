<script lang="ts" module>
  export type { MenuItemProps } from "./menu.js";
</script>

<script lang="ts">
  import { getContext, onMount, onDestroy, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  import CaretRight from "carbon-icons-svelte/lib/CaretRight.svelte";
  import Menu from "./Menu.svelte";
  import {
    menuFocus,
    menuHeights,
    SUBMENU_HOVER_DELAY_MS,
    type MenuContext,
    type MenuGroupContext,
    type MenuRadioContext,
    type MenuItemProps,
  } from "./menu.js";
  const uniqueId = $props.id();
  let {
    kind = "default",
    disabled = false,
    icon: Icon,
    labelText,
    shortcutText = "",
    selected = $bindable(false),
    selectable = false,
    id = `menu-item-${uniqueId}`,
    ref = $bindable<HTMLLIElement | null>(null),
    children,
    labelChildren,
    shortcutChildren,
    onclick,
    onkeydown,
    onmousedown,
    onmouseenter,
    onmouseleave,
    class: className,
    ...rest
  }: MenuItemProps = $props();
  const ctx = getContext<MenuContext>("carbon:Menu");
  const group = getContext<MenuGroupContext | undefined>(
    "carbon:MenuItemGroup",
  );
  const radio = getContext<MenuRadioContext | undefined>(
    "carbon:MenuItemRadioGroup",
  );
  const { hasIndentedItems, hasIconItems } = ctx;
  let selectedOnce = $state(untrack(() => selected));
  $effect(() => {
    if (selected) selectedOnce = true;
  });
  const isSelectable = $derived(Boolean(group) || selectable || selectedOnce);
  const isRadio = Boolean(radio);
  const isIndented = $derived(isSelectable || isRadio);
  const hasSubmenu = $derived(labelText !== undefined && Boolean(children));
  let submenuOpen = $state(false);
  // 포털 좌표의 좌우는 물리 방향이다. 원본 MenuItem은 글의 끝 방향으로 먼저 펼친다.
  const submenuDirection = $derived(
    submenuOpen && ref && getComputedStyle(ref).direction === "rtl"
      ? "left"
      : "right",
  );
  let timer: ReturnType<typeof setTimeout> | undefined;
  const motionStyle = `--menu-item-duration:${resolveDuration("fast-01")};--menu-item-easing:${motion("standard", "productive")}`;
  $effect(() => {
    const indent = isIndented;
    const icon = Icon;
    untrack(() => {
      if (indent) ctx.registerIndented(id);
      else ctx.unregisterIndented(id);
      if (icon) ctx.registerIcon(id);
      else ctx.unregisterIcon(id);
    });
  });
  onMount(() => {
    let unsubscribe: (() => void) | undefined;
    if (group) {
      if (selected) group.addOption({ id });
      unsubscribe = group.currentIds.subscribe((ids) => {
        selected = ids.includes(id);
      });
    } else if (radio) {
      if (selected) radio.addOption({ id });
      unsubscribe = radio.currentId.subscribe((value) => {
        selected = value === id;
      });
    }
    return () => {
      unsubscribe?.();
      clearTimeout(timer);
      ctx.unregisterIndented(id);
      ctx.unregisterIcon(id);
    };
  });
  onDestroy(() => clearTimeout(timer));
  function setSubmenu(value: boolean, delay = false) {
    clearTimeout(timer);
    if (disabled && value) return;
    if (delay)
      timer = setTimeout(() => {
        submenuOpen = value;
      }, SUBMENU_HOVER_DELAY_MS);
    else submenuOpen = value;
  }
  function activate(event: MouseEvent | KeyboardEvent) {
    if (disabled) return;
    if (group) group.toggleOption({ id });
    else if (radio) radio.setOption({ id });
    else if (isSelectable) selected = !selected;
    const action = new CustomEvent("click", {
      detail: event,
      cancelable: true,
    });
    onclick?.(action);
    if (!action.defaultPrevented) ctx.close("select");
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<li
  bind:this={ref}
  role={isRadio
    ? "menuitemradio"
    : isSelectable
      ? "menuitemcheckbox"
      : "menuitem"}
  tabindex="-1"
  aria-disabled={disabled}
  aria-checked={isIndented ? selected : undefined}
  aria-haspopup={hasSubmenu ? true : undefined}
  aria-expanded={hasSubmenu ? submenuOpen : undefined}
  title={labelText}
  {...rest}
  class={[
    "cf-menu-item relative m-0 list-none px-05 [transition:background-color_var(--menu-item-duration)_var(--menu-item-easing)] motion-reduce:transition-none",
    menuHeights[ctx.size],
    menuFocus,
    disabled
      ? "cursor-not-allowed text-text-disabled"
      : kind === "danger" && !hasSubmenu
        ? "cursor-pointer text-text-secondary hover:bg-button-danger-primary hover:text-text-on-color focus:bg-button-danger-primary focus:text-text-on-color focus:shadow-[inset_0_0_0_3px_var(--cds-background)]"
        : "cursor-pointer text-text-secondary hover:bg-layer-hover hover:text-text-primary",
    hasSubmenu &&
      submenuOpen &&
      !disabled &&
      "bg-layer-hover text-text-primary",
    className,
  ]}
  style={motionStyle}
  onkeydown={(event) => {
    onkeydown?.(event);
    if (disabled) return;
    if (hasSubmenu && ["ArrowRight", " ", "Enter"].includes(event.key)) {
      event.preventDefault();
      setSubmenu(true);
    } else if (!hasSubmenu && [" ", "Enter"].includes(event.key)) {
      event.preventDefault();
      activate(event);
    }
  }}
  onclick={(event) => {
    if (hasSubmenu) {
      event.stopPropagation();
      setSubmenu(true);
    } else activate(event);
  }}
  onmousedown={(event) => {
    onmousedown?.(event);
    if (disabled) event.preventDefault();
  }}
  onmouseenter={(event) => {
    onmouseenter?.(event);
    if (hasSubmenu) setSubmenu(true, true);
  }}
  onmouseleave={(event) => {
    onmouseleave?.(event);
    if (hasSubmenu) setSubmenu(false, true);
  }}
>
  <div
    class="flex block-full min-inline-0 items-center gap-03 type-body-compact-01"
  >
    {#if isIndented || $hasIndentedItems}<div
        class="flex inline-05 block-05 shrink-0 items-center [&_svg]:inline-05 [&_svg]:block-05"
      >
        {#if isIndented && selected}<Checkmark />{/if}
      </div>{/if}
    {#if Icon || $hasIconItems}<div
        class="flex inline-05 block-05 shrink-0 items-center [&_svg]:inline-05 [&_svg]:block-05"
      >
        {#if Icon}<Icon />{/if}
      </div>{/if}
    <span
      data-menu-label
      class="min-inline-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap"
      >{#if labelText !== undefined}{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}{:else}{@render children?.()}{/if}</span
    >
    {#if hasSubmenu}<div
        class="flex shrink-0 [&_svg]:inline-05 [&_svg]:block-05"
      >
        <CaretRight class="rtl:-scale-x-100" />
      </div>{:else if shortcutText || shortcutChildren}<div
        class="flex shrink-0"
      >
        {#if shortcutChildren}{@render shortcutChildren()}{:else if typeof shortcutText === "function"}{@render shortcutText()}{:else}{shortcutText}{/if}
      </div>{/if}
  </div>
  {#if hasSubmenu}<Menu
      anchor={ref}
      direction={submenuDirection}
      maxHeight="100dvh"
      intrinsicWidth
      intrinsicAlign="start"
      bind:open={submenuOpen}
      {labelText}
      onkeydown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          event.stopPropagation();
          setSubmenu(false);
          ref?.focus({ preventScroll: true });
        }
      }}
      onmouseenter={() => clearTimeout(timer)}
      onmouseleave={() => setSubmenu(false, true)}
      onclose={(event) => {
        if (event.detail.trigger === "select") ctx.close("select");
      }}
    >
      {@render children?.()}
    </Menu>{/if}
</li>
