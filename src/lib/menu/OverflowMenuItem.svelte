<script lang="ts" module>
  export type { OverflowMenuItemProps } from "./overflow-menu.js";
</script>

<script lang="ts">
  import { getContext, tick } from "svelte";
  import { get } from "svelte/store";
  import { focusMenuItem, menuFocus } from "./menu.js";
  import type {
    CarbonOverflowMenuContext,
    OverflowMenuItemProps,
  } from "./overflow-menu.js";
  const uniqueId = $props.id();
  let {
    text = "Provide text",
    icon: Icon,
    iconRight: IconRight,
    href = "",
    target = "",
    rel,
    primaryFocus = false,
    disabled = false,
    hasDivider = false,
    danger = false,
    requireTitle = true,
    id = `overflow-item-${uniqueId}`,
    ref = $bindable<HTMLButtonElement | HTMLAnchorElement | null>(null),
    children,
    iconChildren,
    iconRightChildren,
    onclick,
    onkeydown,
    class: className,
    ...rest
  }: OverflowMenuItemProps = $props();
  const context = getContext<CarbonOverflowMenuContext>("carbon:OverflowMenu");
  const { focusedId, itemsById } = context;
  $effect(() => {
    const registeredId = id;
    return () => context.remove(registeredId);
  });
  $effect(() => context.add({ id, text, primaryFocus, disabled }));
  $effect(() => {
    if (ref && !disabled && $focusedId === id) {
      const node = ref;
      void tick().then(() => {
        if (ref === node && !disabled && get(focusedId) === id)
          focusMenuItem(node);
      });
    }
  });
  const linkRel = $derived(
    rel ?? (target === "_blank" ? "noopener noreferrer" : undefined),
  );
  const title = $derived(requireTitle && !children ? text : undefined);
  const linkAttributes = $derived({
    href: disabled ? undefined : href,
    target: disabled ? undefined : target || undefined,
    rel: disabled ? undefined : linkRel,
    "aria-disabled": disabled || undefined,
    title,
  });
  function activate(event: MouseEvent) {
    event.stopPropagation();
    if (disabled) {
      event.preventDefault();
      return;
    }
    const action = new CustomEvent("click", {
      detail: event,
      cancelable: true,
    });
    onclick?.(action);
    const item = $itemsById[id];
    if (!action.defaultPrevented && item) context.update(id, item);
  }
  const rowHeight = $derived(
    context.size === "xs"
      ? "block-size-xs"
      : context.size === "sm"
        ? "block-size-sm"
        : context.size === "xl"
          ? "block-size-lg"
          : "block-size-md",
  );
  const itemClass = $derived([
    "cf-overflow-menu-item-button m-0 flex inline-full block-full min-inline-0 items-center gap-03 border-0 bg-transparent px-05 py-0 text-start type-body-compact-01 max-inline-(--cds-overflow-menu-action-max-inline-size) [transition:outline_var(--overflow-duration)_var(--overflow-easing),background-color_var(--overflow-duration)_var(--overflow-easing),color_var(--overflow-duration)_var(--overflow-easing)] motion-reduce:transition-none",
    menuFocus,
    disabled
      ? "cursor-not-allowed text-text-disabled [&_svg]:fill-icon-disabled"
      : danger
        ? "cursor-pointer text-text-secondary hover:bg-button-danger-primary hover:text-text-on-color focus:bg-button-danger-primary focus:text-text-on-color [&_svg]:fill-current"
        : "cursor-pointer text-text-secondary hover:bg-layer-hover hover:text-text-primary [&_svg]:fill-current",
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<li
  role="none"
  {id}
  {...rest}
  class={[
    "cf-overflow-menu-item m-0 list-none",
    rowHeight,
    hasDivider && "border-bs border-border-subtle",
    className,
  ]}
>
  {#if href}<a
      bind:this={ref}
      role="menuitem"
      tabindex="-1"
      {...linkAttributes}
      class={itemClass}
      onclick={activate}
      {onkeydown}>{@render content()}</a
    >
  {:else}<button
      bind:this={ref}
      role="menuitem"
      tabindex="-1"
      type="button"
      {disabled}
      {title}
      class={itemClass}
      onclick={activate}
      {onkeydown}>{@render content()}</button
    >{/if}
</li>
{#snippet content()}
  {#if iconChildren || Icon}<span
      class="flex shrink-0 items-center [&_svg]:inline-05 [&_svg]:block-05"
      >{#if iconChildren}{@render iconChildren()}{:else if Icon}<Icon
        />{/if}</span
    >{/if}
  {#if children}{@render children()}{:else}<span
      data-menu-label
      class="min-inline-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap"
      >{text}</span
    >{/if}
  {#if iconRightChildren || IconRight}<span
      class="flex shrink-0 items-center [&_svg]:inline-05 [&_svg]:block-05"
      >{#if iconRightChildren}{@render iconRightChildren()}{:else if IconRight}<IconRight
        />{/if}</span
    >{/if}
{/snippet}
