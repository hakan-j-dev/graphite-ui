<script lang="ts">
  import { getContext, type Snippet } from "svelte";
  import type { HTMLButtonAttributes, AriaRole } from "svelte/elements";
  import { forwardListBoxEvents } from "./list-box-events.js";
  import {
    defaultListBoxAppearance,
    LIST_BOX_APPEARANCE,
    type ListBoxAppearance,
  } from "./list-box.js";
  let {
    ref = $bindable<HTMLButtonElement | null>(null),
    source = true,
    class: className,
    children,
    onkeydown,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    onfocus,
    onblur,
    role,
    tabindex,
    ...attributes
  }: Omit<HTMLButtonAttributes, "children" | "role" | "tabindex"> & {
    ref?: HTMLButtonElement | null;
    source?: boolean;
    children?: Snippet;
    role?: string | null;
    tabindex?: string | number | null;
  } = $props();
  const appearance =
    getContext<ListBoxAppearance>(LIST_BOX_APPEARANCE) ??
    defaultListBoxAppearance;
</script>

<!-- 원본 공개 필드와 서비스 필드가 같은 네이티브 버튼을 사용한다. -->
<button
  bind:this={ref}
  data-list-box-field
  role={role as AriaRole | null | undefined}
  tabindex={tabindex as number | null | undefined}
  class={[
    source && [
      "cf-list-box-field type-body-compact-01 relative inline-flex min-inline-0 inline-full box-border items-center overflow-hidden rounded-00 border-0 bg-transparent py-0 text-start align-top whitespace-nowrap text-ellipsis outline-none focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 forced-colors:[outline:1px_solid_ButtonText] [&[aria-expanded=false]+[data-list-box-menu]]:max-block-0",
      appearance.fluid
        ? "block-full pt-[calc(var(--cds-spacing-07)+1px)] pb-[calc(var(--cds-spacing-04)+1px)] ps-05 pe-09"
        : "block-[calc(100%+1px)]",
      appearance.inline
        ? appearance.invalid || appearance.warn
          ? "ps-03 pe-[calc(var(--cds-spacing-09)+var(--cds-spacing-06))]"
          : "ps-03 pe-07"
        : appearance.invalid || appearance.warn
          ? "ps-05 pe-10"
          : "ps-05 pe-09",
      appearance.disabled
        ? "cursor-not-allowed text-text-disabled focus:outline-none"
        : appearance.readonly
          ? "cursor-default"
          : "cursor-pointer text-text-primary",
    ],
    className,
  ]}
  {...attributes}
  onkeydown={source ? undefined : onkeydown}
  onclick={source ? undefined : onclick}
  onmouseover={source ? undefined : onmouseover}
  onmouseenter={source ? undefined : onmouseenter}
  onmouseleave={source ? undefined : onmouseleave}
  onfocus={source ? undefined : onfocus}
  onblur={source ? undefined : onblur}
  use:forwardListBoxEvents={source
    ? {
        keydown: (event) => {
          event.stopPropagation();
          onkeydown?.(event);
        },
        click: onclick,
        mouseover: onmouseover,
        mouseenter: onmouseenter,
        mouseleave: onmouseleave,
        focus: onfocus,
        blur: onblur,
      }
    : {}}>{@render children?.()}</button
>
