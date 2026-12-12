<script lang="ts" module>
  import type { Component, Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import type { SlideParams } from "svelte/transition";
  export type HeaderActionCloseDetail = {
    trigger: "outside-click" | "toggle" | "escape-key";
  };
  export type HeaderActionProps = Omit<
    HTMLButtonAttributes,
    "children" | "onclose"
  > & {
    isOpen?: boolean;
    icon?: Component<{ size?: number }>;
    closeIcon?: Component<{ size?: number }>;
    text?: string;
    iconDescription?: string;
    tooltipAlignment?: "start" | "center" | "end";
    ref?: HTMLButtonElement | null;
    transition?: false | SlideParams;
    preventCloseOnClickOutside?: boolean;
    children?: Snippet;
    iconChildren?: Snippet;
    closeIconChildren?: Snippet;
    textChildren?: Snippet;
    onopen?: (event: CustomEvent<{ trigger: "toggle" }>) => void;
    onclose?: (event: CustomEvent<HeaderActionCloseDetail>) => void;
  };
</script>

<script lang="ts">
  import Switcher from "carbon-icons-svelte/lib/Switcher.svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import { resolveDuration } from "@carbon/motion";
  import { isCompositionKey } from "../internal/composition.js";
  import { dismissTooltipOnEscape } from "../tooltip/tooltip.js";
  import HeaderPanelSurface from "./HeaderPanelSurface.svelte";
  import {
    textInputTooltipBodyClasses,
    textInputTooltipCaretClasses,
  } from "../text-input/text-input-tooltip.js";
  const defaultId = $props.id();
  let {
    isOpen = $bindable(false),
    icon: Icon = Switcher,
    closeIcon: CloseIcon = Close,
    text,
    iconDescription,
    tooltipAlignment = "center",
    ref = $bindable<HTMLButtonElement | null>(null),
    transition = false,
    preventCloseOnClickOutside = false,
    id = defaultId,
    children,
    iconChildren,
    closeIconChildren,
    textChildren,
    onopen,
    onclose,
    onclick,
    onfocus,
    onblur,
    onmouseenter,
    onmouseleave,
    class: className,
    style,
    ...rest
  }: HeaderActionProps = $props();
  let panel = $state<HTMLDivElement | null>(null);
  let focused = $state(false),
    hovered = $state(false);
  const hasIconOnly = $derived(!!iconDescription && !(text || textChildren));
  const tooltipVisible = $derived(
    hasIconOnly && !isOpen && (focused || hovered),
  );
  $effect(() => {
    if (tooltipVisible)
      return dismissTooltipOnEscape(() => {
        focused = false;
        hovered = false;
      });
  });
  const attributes = $derived<HTMLButtonAttributes>({
    type: "button",
    "aria-haspopup": "true",
    "aria-expanded": isOpen,
    id,
    ...rest,
  });
  function close(trigger: HeaderActionCloseDetail["trigger"]) {
    isOpen = false;
    onclose?.(new CustomEvent("close", { detail: { trigger } }));
  }
  function outside(event: MouseEvent) {
    if (!isOpen || preventCloseOnClickOutside) return;
    const path = event.composedPath();
    if (!(event.target instanceof Node) && !path.length) return;
    if (
      [ref, panel].every(
        (node) =>
          !node ||
          (!(event.target instanceof Node && node.contains(event.target)) &&
            !path.some((item) => item instanceof Node && node.contains(item))),
      )
    )
      close("outside-click");
  }
  function keyboard(event: KeyboardEvent) {
    if (
      !isOpen ||
      event.key !== "Escape" ||
      event.defaultPrevented ||
      isCompositionKey(event)
    )
      return;
    close("escape-key");
    ref?.focus();
  }
  $effect(() => {
    if (!isOpen) return;
    // 여는 클릭 자체를 바깥 클릭으로 처리하지 않도록 원본과 같이 다음 task에 등록한다.
    const timer = setTimeout(() => {
      window.addEventListener("click", outside);
      window.addEventListener("keydown", keyboard);
    });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", outside);
      window.removeEventListener("keydown", keyboard);
    };
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<button
  {...attributes}
  bind:this={ref}
  data-header-action-active={isOpen || undefined}
  class={[
    "cf-header-action group/header-action type-ui-shell-action relative inline-flex shrink-0 box-border items-center justify-center border border-transparent block-size-lg m-0 text-text-primary cursor-pointer outline-none [transition:background-color_var(--header-action-duration)] [@media(any-hover:hover)]:hover:bg-background-hover [&.cf-header-action:focus]:border-focus focus:border-2 active:bg-background-active motion-reduce:transition-none *:first:mt-0 [&>svg]:shrink-0 [&>svg]:fill-icon-primary",
    text || textChildren
      ? "inline-auto px-05 pt-0 pb-01 focus:px-[calc(var(--cds-spacing-05)-1px)]"
      : "inline-size-lg px-0 pt-0 pb-01 mobile:min-inline-size-lg",
    isOpen
      ? "bg-layer border-x-border-subtle border-be-transparent"
      : "bg-transparent",
    className,
  ]}
  style={"--header-action-duration:" +
    resolveDuration("fast-02") +
    ";" +
    (style ?? "")}
  onfocus={(event) => {
    focused = true;
    onfocus?.(event);
  }}
  onblur={(event) => {
    focused = false;
    onblur?.(event);
  }}
  onmouseenter={(event) => {
    hovered = true;
    onmouseenter?.(event);
  }}
  onmouseleave={(event) => {
    hovered = false;
    onmouseleave?.(event);
  }}
  onclick={(event) => {
    onclick?.(event);
    event.stopPropagation();
    if (isOpen) close("toggle");
    else {
      isOpen = true;
      onopen?.(new CustomEvent("open", { detail: { trigger: "toggle" } }));
    }
  }}
>
  {#if hasIconOnly}<span
      class={textInputTooltipBodyClasses(
        "bottom",
        tooltipAlignment,
        tooltipVisible,
      )}>{iconDescription}</span
    >
    {#if tooltipVisible}<span
        aria-hidden="true"
        class={textInputTooltipCaretClasses("bottom")}
      ></span>{/if}
  {/if}
  {#if isOpen}
    {#if closeIconChildren}{@render closeIconChildren()}{:else if CloseIcon}<CloseIcon
        size={20}
      />{/if}
  {:else if iconChildren}{@render iconChildren()}{:else if Icon}<Icon
      size={20}
    />{/if}
  {#if textChildren}{@render textChildren()}{:else if text}<span
      class="type-body-compact-01 ms-04 truncate">{text}</span
    >{/if}
</button>
<HeaderPanelSurface
  mounted={isOpen}
  animateWidth={false}
  expanded={true}
  {transition}
  bind:ref={panel}
  role="region"
  aria-labelledby={id}
>
  {@render children?.()}
</HeaderPanelSurface>
