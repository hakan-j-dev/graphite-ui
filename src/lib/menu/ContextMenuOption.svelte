<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type ContextMenuOptionProps = Omit<
    HTMLAttributes<HTMLLIElement>,
    "children" | "onclick" | "id"
  > & {
    id?: string;
    kind?: "default" | "danger";
    disabled?: boolean;
    indented?: boolean;
    icon?: Component;
    labelText?: string;
    selected?: boolean;
    selectable?: boolean;
    shortcutText?: string | Snippet;
    ref?: HTMLLIElement | null;
    children?: Snippet;
    labelChildren?: Snippet;
    iconContent?: Snippet;
    onclick?: (event: CustomEvent<MouseEvent | KeyboardEvent>) => void;
  };
</script>

<script lang="ts">
  import { getContext, onMount, onDestroy, tick, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import Checkmark from "carbon-icons-svelte/lib/Checkmark.svelte";
  import CaretRight from "carbon-icons-svelte/lib/CaretRight.svelte";
  import ContextMenu from "./ContextMenu.svelte";
  import { menuFocus, SUBMENU_HOVER_DELAY_MS, focusMenuItem } from "./menu.js";
  import type {
    CarbonContextMenuContext,
    CarbonContextMenuGroupContext,
    CarbonContextMenuRadioGroupContext,
  } from "./context-menu.js";
  const generatedId = $props.id();
  const ORIGIN = 0;
  const ROOT_LEVEL = 1;
  let {
    kind = "default",
    disabled = false,
    indented = false,
    icon: Icon,
    labelText = "",
    selected = $bindable(false),
    selectable = $bindable(false),
    shortcutText = "",
    id = generatedId,
    ref = $bindable<HTMLLIElement | null>(null),
    children,
    labelChildren,
    iconContent,
    onclick,
    onkeydown,
    onmouseenter,
    onmouseleave,
    class: className,
    ...rest
  }: ContextMenuOptionProps = $props();
  const ctx = getContext<CarbonContextMenuContext>("carbon:ContextMenu");
  const group = getContext<CarbonContextMenuGroupContext | undefined>(
    "carbon:ContextMenuGroup",
  );
  const radio = getContext<CarbonContextMenuRadioGroupContext | undefined>(
    "carbon:ContextMenuRadioGroup",
  );
  const position = ctx.position;
  const isSelectable = $derived(Boolean(group) || selectable);
  const isRadio = Boolean(radio);
  const isIndented = $derived(
    indented || Icon !== undefined || isSelectable || isRadio,
  );
  let submenuOpen = $state(false);
  let submenuRef = $state<HTMLUListElement | null>(null);
  let submenuPosition = $state<[number, number]>([ORIGIN, ORIGIN]);
  let timer: ReturnType<typeof setTimeout> | undefined;
  onMount(() => {
    if (selected) selectable = true;
    if (group && selected) group.addOption({ id });
    if (radio) {
      untrack(() => radio.addOption({ id }));
      if (selected) untrack(() => radio.setOption({ id }));
    }
    const stopGroup = group?.currentIds.subscribe((ids) => {
      selected = ids.includes(id);
    });
    const stopRadio = radio?.currentId.subscribe((value) => {
      selected = value === id;
    });
    return () => {
      stopGroup?.();
      stopRadio?.();
    };
  });
  onDestroy(() => {
    clearTimeout(timer);
    ctx.setPopup(false);
  });
  $effect(() => {
    if (isSelectable && selected && group)
      untrack(() => group.addOption({ id }));
    if (radio) {
      untrack(() => radio.addOption({ id }));
      if (selected) untrack(() => radio.setOption({ id }));
    }
  });
  $effect(() => {
    if (!ctx.open) submenuOpen = false;
  });
  $effect(() => {
    ctx.setPopup(submenuOpen);
  });
  $effect(() => {
    if (!submenuOpen || !ref) return;
    const itemRect = ref.getBoundingClientRect();
    const submenuRect = submenuRef?.getBoundingClientRect() ?? itemRect;
    const bounds = { left: $position[0], right: $position[0] + itemRect.width };
    const availableWidth = window.innerWidth - bounds.right;
    let left = bounds.right;
    if (availableWidth < submenuRect.width) {
      left =
        bounds.left < submenuRect.width
          ? Math.max(0, window.innerWidth - submenuRect.width)
          : bounds.left - submenuRect.width;
    }
    submenuPosition = [left, itemRect.y];
  });
  function activate(event: MouseEvent | KeyboardEvent) {
    if (disabled || children) return;
    if (group) group.toggleOption({ id });
    else if (radio) radio.setOption({ id });
    else selected = !selected;
    const notification = new CustomEvent("click", {
      detail: event,
      cancelable: true,
    });
    onclick?.(notification);
    if (!notification.defaultPrevented) ctx.close("select");
  }
  async function setSubmenu(value: boolean, hover = false) {
    clearTimeout(timer);
    if (disabled) return;
    if (hover) {
      timer = setTimeout(() => {
        submenuOpen = value;
      }, SUBMENU_HOVER_DELAY_MS);
      return;
    }
    submenuOpen = value;
    if (value) {
      await tick();
      const items = Array.from(
        submenuRef?.querySelectorAll<HTMLElement>("li[tabindex]") ?? [],
      );
      if (items.length) focusMenuItem(items[0]);
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<li
  bind:this={ref}
  role={isRadio
    ? "menuitemradio"
    : isSelectable
      ? "menuitemcheckbox"
      : "menuitem"}
  tabindex="-1"
  aria-disabled={disabled}
  aria-haspopup={children ? true : undefined}
  aria-expanded={children ? submenuOpen : undefined}
  aria-checked={isSelectable || isRadio ? selected : undefined}
  data-id={id}
  data-nested={ctx.level > ROOT_LEVEL}
  data-sub={Boolean(children)}
  {...rest}
  class={[
    "cf-context-menu-option relative m-0 list-none px-05 block-size-sm type-body-compact-01 [transition:background-color_var(--context-option-duration)_var(--context-option-easing)] motion-reduce:transition-none",
    menuFocus,
    disabled
      ? "cursor-not-allowed text-text-disabled"
      : kind === "danger" && !children
        ? "cursor-pointer text-text-secondary hover:bg-button-danger-primary hover:text-text-on-color focus:bg-button-danger-primary focus:text-text-on-color focus:shadow-[inset_0_0_0_3px_var(--cds-background)]"
        : "cursor-pointer text-text-secondary hover:bg-layer-hover hover:text-text-primary",
    submenuOpen && "bg-layer-hover text-text-primary",
    className,
  ]}
  style:--context-option-duration={resolveDuration("fast-01")}
  style:--context-option-easing={motion("standard", "productive")}
  onkeydown={(event) => {
    onkeydown?.(event);
    if (disabled || event.defaultPrevented) return;
    if (children && ["ArrowRight", " ", "Enter"].includes(event.key)) {
      event.preventDefault();
      void setSubmenu(true);
    } else if (!children && [" ", "Enter"].includes(event.key)) {
      event.preventDefault();
      activate(event);
    }
  }}
  onclick={(event) => {
    if (children) {
      event.stopPropagation();
      void setSubmenu(true);
    } else activate(event);
  }}
  onmouseenter={(event) => {
    onmouseenter?.(event);
    if (children) void setSubmenu(true, true);
  }}
  onmouseleave={(event) => {
    onmouseleave?.(event);
    if (children) void setSubmenu(false, true);
  }}
>
  <div class="flex block-full min-inline-0 items-center gap-03">
    {#if isIndented}<div
        class="flex inline-05 block-05 shrink-0 items-center [&_svg]:inline-05 [&_svg]:block-05"
      >
        {#if iconContent}{@render iconContent()}{:else if isSelectable || isRadio}{#if selected}<Checkmark
            />{/if}{:else if Icon}<Icon />{/if}
      </div>{/if}
    <span data-menu-label title={labelText} class="min-inline-0 flex-1 truncate"
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</span
    >
    <div class="flex shrink-0 [&_svg]:inline-05 [&_svg]:block-05">
      {#if children}<CaretRight
        />{:else if typeof shortcutText === "function"}{@render shortcutText()}{:else}{shortcutText}{/if}
    </div>
  </div>
  {#if children}<ContextMenu
      bind:ref={submenuRef}
      bind:open={submenuOpen}
      x={submenuPosition[0]}
      y={submenuPosition[1]}
      onkeydown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          event.stopPropagation();
          void setSubmenu(false);
          ref?.focus({ preventScroll: true });
        }
      }}
    >
      {@render children()}
    </ContextMenu>{/if}
</li>
