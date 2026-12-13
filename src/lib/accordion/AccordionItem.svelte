<script lang="ts">
  import { getContext, onDestroy, untrack, type Snippet } from "svelte";
  import type { HTMLAttributes, HTMLButtonAttributes } from "svelte/elements";
  import ChevronRight from "carbon-icons-svelte/lib/ChevronRight.svelte";
  import { accordionDisclosure } from "./accordion-motion.js";
  import {
    accordionContext,
    accordionHeights,
    accordionItemBase,
    accordionFlushItem,
    accordionHeadingBase,
    accordionArrowBase,
    accordionContentBase,
    type AccordionContext,
  } from "./accordion-context.js";

  type ButtonEvents = Pick<
    HTMLButtonAttributes,
    | "onclick"
    | "onmouseover"
    | "onmouseenter"
    | "onmouseleave"
    | "onfocus"
    | "onblur"
    | "onkeydown"
  >;
  type Props = Omit<
    HTMLAttributes<HTMLLIElement>,
    keyof ButtonEvents | "title" | "ontoggle"
  > &
    ButtonEvents & {
      title?: string;
      open?: boolean;
      disabled?: boolean;
      ariaLabel?: string;
      ref?: HTMLButtonElement | null;
      lazy?: boolean;
      titleChildren?: Snippet;
      children?: Snippet;
      ontoggle?: (event: CustomEvent<{ open: boolean }>) => void;
    };
  let {
    title,
    open = $bindable(false),
    disabled = $bindable(false),
    ariaLabel,
    ref = $bindable<HTMLButtonElement | null>(null),
    lazy = false,
    titleChildren,
    children,
    ontoggle,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    onfocus,
    onblur,
    onkeydown,
    id,
    class: className,
    ...rest
  }: Props = $props();

  const context = getContext<AccordionContext>(accordionContext);
  if (!context)
    throw new Error("AccordionItem은 Accordion 안에서 사용해야 합니다.");
  const uniqueId = $props.id();
  const itemId = Symbol("AccordionItem");
  const buttonId = $derived(`${id ?? uniqueId}-button`);
  const contentId = $derived(`${id ?? uniqueId}-content`);
  const initialDisabled = untrack(() => disabled);
  const effectiveDisabled = $derived(disabled);
  let panel = $state<HTMLDivElement>();
  // Enter의 기본 클릭이 새 버튼에 전달되지 않도록 다음 프레임에 초점을 복원한다.
  $effect.pre(() => {
    if (open || effectiveDisabled || !panel) return;
    const doc = panel.ownerDocument;
    if (!panel.contains(doc.activeElement)) return;
    const frame = requestAnimationFrame(() => {
      if (doc.activeElement === doc.body || panel?.contains(doc.activeElement))
        ref?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  });
  let openedOnce = $state(untrack(() => open));

  untrack(() => {
    if (context.disabled || !initialDisabled) disabled = context.disabled;
    if (disabled) open = false;
  });

  // 원본처럼 그룹을 다시 활성화해도 처음부터 비활성인 항목은 유지합니다.
  $effect(() => {
    const groupDisabled = context.disabled;
    untrack(() => {
      if (!groupDisabled && initialDisabled) return;
      disabled = groupDisabled;
    });
  });

  onDestroy(
    untrack(() =>
      context.register(itemId, {
        get open() {
          return open;
        },
        close() {
          open = false;
        },
      }),
    ),
  );
  $effect(() => {
    if (effectiveDisabled && open) open = false;
    else if (open) {
      openedOnce = true;
      untrack(() => context.notifyOpen(itemId));
    }
  });

  function toggle(
    event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement },
  ) {
    onclick?.(event);
    if (effectiveDisabled) return;
    open = !open;
    if (open) context.notifyOpen(itemId);
    ontoggle?.(new CustomEvent("toggle", { detail: { open } }));
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<li
  {...rest}
  {id}
  data-open={open || undefined}
  data-disabled={effectiveDisabled || undefined}
  class={[
    accordionItemBase,
    context.flush
      ? accordionFlushItem
      : "[@media(any-hover:hover)]:not-data-open:not-data-disabled:hover:border-layer-hover [@media(any-hover:hover)]:not-data-open:not-data-disabled:hover:[&+li:not([data-disabled])]:border-t-layer-hover",
    className,
  ]}
>
  <button
    bind:this={ref}
    id={buttonId}
    type="button"
    class={[
      accordionHeadingBase,
      accordionHeights[context.size ?? "md"],
      "cursor-pointer outline-none focus:z-2 focus:shadow-[0_-1px_0_0_var(--cds-focus),inset_0_1px_0_0_var(--cds-focus),inset_2px_0_0_0_var(--cds-focus),0_1px_0_0_var(--cds-focus),inset_0_-1px_0_0_var(--cds-focus),inset_-2px_0_0_0_var(--cds-focus)] forced-colors:focus:outline-2 forced-colors:focus:outline-solid forced-colors:focus:outline-[Highlight] disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-disabled [@media(any-hover:hover)]:enabled:hover:bg-layer-hover",
      context.align === "start"
        ? "flex-row rtl:ps-05 rtl:pe-0"
        : "flex-row-reverse",
      context.flush &&
        "[@media(any-hover:hover)]:enabled:hover:z-1 [@media(any-hover:hover)]:enabled:hover:before:absolute [@media(any-hover:hover)]:enabled:hover:before:-top-px [@media(any-hover:hover)]:enabled:hover:before:inset-s-0 [@media(any-hover:hover)]:enabled:hover:before:block-px [@media(any-hover:hover)]:enabled:hover:before:inline-full [@media(any-hover:hover)]:enabled:hover:before:bg-layer-hover [@media(any-hover:hover)]:enabled:hover:before:content-[''] [@media(any-hover:hover)]:enabled:hover:after:absolute [@media(any-hover:hover)]:enabled:hover:after:-bottom-px [@media(any-hover:hover)]:enabled:hover:after:inset-s-0 [@media(any-hover:hover)]:enabled:hover:after:block-px [@media(any-hover:hover)]:enabled:hover:after:inline-full [@media(any-hover:hover)]:enabled:hover:after:bg-layer-hover [@media(any-hover:hover)]:enabled:hover:after:content-[''] focus:before:bg-transparent focus:after:bg-transparent",
    ]}
    aria-label={ariaLabel}
    aria-expanded={open}
    aria-controls={contentId}
    disabled={effectiveDisabled}
    onclick={toggle}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
    {onfocus}
    {onblur}
    {onkeydown}
  >
    <ChevronRight
      size={16}
      aria-hidden="true"
      class={[
        accordionArrowBase,
        open ? "-rotate-90" : "rotate-90",
        context.align === "start" && "mt-01 ms-05",
        effectiveDisabled && "text-icon-disabled",
      ]}
    />
    <div
      class={[
        "cf-accordion-title type-body-01 z-1 inline-full min-inline-0 ps-05 text-start",
        context.align === "start"
          ? "me-05 rtl:me-0 rtl:ps-0 accordion-content-medium:pe-08 accordion-content-wide:pe-[calc(25cqi-var(--cds-spacing-06))]"
          : "accordion-content-medium:pe-07 accordion-content-wide:pe-[calc(25cqi-var(--cds-spacing-07))]",
      ]}
    >
      {#if titleChildren}{@render titleChildren()}{:else}{title ?? ""}{/if}
    </div>
  </button>
  <div
    bind:this={panel}
    class="cf-accordion-wrapper box-border pt-03 pb-06 [writing-mode:horizontal-tb]"
    hidden={!open}
    inert={!open}
    use:accordionDisclosure={open}
  >
    <div
      id={contentId}
      class={[accordionContentBase, context.align === "start" && "ms-07"]}
      role={open ? "region" : undefined}
      aria-labelledby={open ? buttonId : undefined}
    >
      {#if !lazy || open || openedOnce}{@render children?.()}{/if}
    </div>
  </div>
</li>
