<script lang="ts" generics="Parameter = undefined">
  import { getContext, onDestroy, untrack, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { Action } from "svelte/action";
  import {
    defaultListBoxAppearance,
    LIST_BOX_APPEARANCE,
    listBoxHeights,
    listBoxMotionStyle,
    type ListBoxAppearance,
  } from "./list-box.js";
  import {
    HIGHLIGHT_CURSOR_KEY,
    type ListBoxHighlightCursor,
  } from "./list-box-highlight.js";
  import {
    overflowTitle,
    scrollIntoViewWithinMenu,
  } from "./list-box-scroll.js";
  import { forwardListBoxEvents } from "./list-box-events.js";
  let {
    source = true,
    active = false,
    highlighted = false,
    disabled = false,
    hasLeftIcon = false,
    hidden = false,
    id,
    ref = $bindable<HTMLDivElement | null>(null),
    optionRef = $bindable<HTMLDivElement | null>(null),
    optionClass,
    optionAttributes = {},
    action,
    actionParameter,
    children,
    class: className,
    style,
    onclick,
    onmousedown,
    onmouseenter,
    onmouseleave,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children" | "hidden"> & {
    source?: boolean;
    active?: boolean;
    highlighted?: boolean;
    disabled?: boolean;
    hasLeftIcon?: boolean;
    hidden?: boolean;
    ref?: HTMLDivElement | null;
    optionRef?: HTMLDivElement | null;
    optionClass?: string | readonly unknown[];
    optionAttributes?: HTMLAttributes<HTMLDivElement>;
    action?: Action<HTMLDivElement, Parameter>;
    actionParameter?: Parameter;
    children?: Snippet;
  } = $props();
  const appearance =
    getContext<ListBoxAppearance>(LIST_BOX_APPEARANCE) ??
    defaultListBoxAppearance;
  const cursor = getContext<ListBoxHighlightCursor | undefined>(
    HIGHLIGHT_CURSOR_KEY,
  );
  let unregister = () => {};
  $effect(() => {
    const node = ref;
    const currentId = id;
    const currentActive = active;
    const currentHighlighted = highlighted;
    untrack(() => {
      unregister();
      unregister = () => {};
      if (!node || !source) return;
      if (cursor) {
        if (currentId)
          unregister = cursor.register(currentId, node, currentActive);
      } else
        node.toggleAttribute(
          "data-list-box-highlighted",
          !!(currentActive || currentHighlighted),
        );
    });
  });
  $effect(() => {
    if (
      source &&
      !cursor &&
      highlighted &&
      optionRef &&
      !optionRef.matches(":hover")
    )
      scrollIntoViewWithinMenu(optionRef);
  });
  onDestroy(() => unregister());
  function mount(
    node: HTMLDivElement,
    options: {
      action?: Action<HTMLDivElement, Parameter>;
      parameter?: Parameter;
    },
  ) {
    let current = options.action?.(node, options.parameter as Parameter);
    let currentAction = options.action;
    return {
      update(next: typeof options) {
        if (next.action === currentAction)
          current?.update?.(next.parameter as Parameter);
        else {
          current?.destroy?.();
          currentAction = next.action;
          current = next.action?.(node, next.parameter as Parameter);
        }
      },
      destroy() {
        current?.destroy?.();
      },
    };
  }
  function optionTitle(node: HTMLDivElement) {
    if (source) return overflowTitle(node);
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  bind:this={ref}
  {id}
  hidden={hidden ? true : undefined}
  role="option"
  tabindex={-1}
  aria-selected={active}
  aria-disabled={disabled ? true : undefined}
  {...source && disabled ? { disabled: true } : {}}
  data-list-box-item
  data-list-box-active={active || undefined}
  use:mount={{ action, parameter: actionParameter }}
  class={[
    source && [
      "cf-list-box-menu-item group/list-option type-body-compact-01 relative box-border select-none outline-2 outline-transparent -outline-offset-2 [transition:background_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none",
      appearance.tallItems
        ? "[--list-box-height:var(--cds-size-xl)]"
        : listBoxHeights[appearance.size],
      "in-data-list-box-wrap:block-auto",
      "block-(--list-box-height) min-block-(--list-box-height)",
      disabled || appearance.disabled
        ? "cursor-not-allowed text-text-disabled"
        : "cursor-pointer text-text-secondary hover:bg-layer-hover active:bg-layer-selected",
      active &&
        "bg-layer-selected text-text-primary hover:bg-layer-selected-hover",
      !disabled &&
        !appearance.disabled &&
        "data-list-box-highlighted:outline-focus data-list-box-highlighted:text-text-primary",
      appearance.combo &&
        "[&:first-child[data-list-box-highlighted]]:outline-none [&:first-child[data-list-box-highlighted]]:before:absolute [&:first-child[data-list-box-highlighted]]:before:inset-0 [&:first-child[data-list-box-highlighted]]:before:inline-full [&:first-child[data-list-box-highlighted]]:before:block-full [&:first-child[data-list-box-highlighted]]:before:border-2 [&:first-child[data-list-box-highlighted]]:before:border-bs [&:first-child[data-list-box-highlighted]]:before:border-focus [&:first-child[data-list-box-highlighted]]:before:content-['']",
      "[&:first-of-type>[data-list-box-option]]:border-bs-transparent [&[data-list-box-active]>[data-list-box-option]]:border-bs-transparent [&[data-list-box-highlighted]>[data-list-box-option]]:border-bs-transparent [&[data-list-box-active]+[data-list-box-item]>[data-list-box-option]]:border-bs-transparent [&[data-list-box-highlighted]+[data-list-box-item]>[data-list-box-option]]:border-bs-transparent",
      !disabled &&
        !appearance.disabled &&
        "[&:hover>[data-list-box-option]]:border-bs-transparent [&:hover+[data-list-box-item]>[data-list-box-option]]:border-bs-transparent",
    ],
    className,
  ]}
  {...attributes}
  onclick={source ? undefined : onclick}
  onmousedown={source ? undefined : onmousedown}
  onmouseenter={source ? undefined : onmouseenter}
  onmouseleave={source ? undefined : onmouseleave}
  use:forwardListBoxEvents={source
    ? {
        click: onclick,
        mousedown: onmousedown,
        mouseenter: onmouseenter,
        mouseleave: onmouseleave,
      }
    : {}}
  style={source ? `${listBoxMotionStyle};${style ?? ""}` : style}
>
  <div
    bind:this={optionRef}
    data-list-box-option
    use:optionTitle
    class={[
      source && [
        "type-list-box-option box-border block min-inline-0 overflow-hidden border-y border-be-transparent border-bs-border-subtle pe-06 text-ellipsis whitespace-nowrap [transition:border-color_var(--list-box-duration)_var(--list-box-easing),color_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 focus:border-transparent focus:mx-0 focus:px-05 in-data-list-box-wrap:block-auto in-data-list-box-wrap:whitespace-normal in-data-list-box-wrap:wrap-break-word",
        appearance.inline ? "mx-03" : "mx-05",
        "block-(--list-box-height) py-[calc((var(--list-box-height)-1rem)/2-1px)]",
        hasLeftIcon && "ps-06",
        disabled || appearance.disabled
          ? "text-text-disabled"
          : "text-text-secondary group-hover/list-option:text-text-primary in-data-list-box-active:text-text-primary in-data-list-box-highlighted:text-text-primary",
      ],
      optionClass,
    ]}
    {...optionAttributes}
  >
    {@render children?.()}
  </div>
</div>
