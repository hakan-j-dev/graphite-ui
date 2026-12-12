<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  export type PopoverAlignment =
    | "top"
    | "top-start"
    | "top-end"
    | "top-left"
    | "top-right"
    | "bottom"
    | "bottom-start"
    | "bottom-end"
    | "bottom-left"
    | "bottom-right"
    | "left"
    | "left-bottom"
    | "left-top"
    | "right"
    | "right-bottom"
    | "right-top";
  export type PopoverProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onclose"
  > & {
    open?: boolean;
    closeOnOutsideClick?: boolean;
    closeOnEscape?: boolean;
    caret?: boolean;
    align?: PopoverAlignment;
    light?: boolean;
    highContrast?: boolean;
    relative?: boolean;
    children?: Snippet;
    onclickoutside?: (
      event: CustomEvent<{ target: EventTarget | null }>,
    ) => void;
    onclose?: (
      event: CustomEvent<{ trigger: "outside-click" | "escape-key" }>,
    ) => void;
    [key: `data-${string}`]: unknown;
  };
  // align의 left/right와 화살표 이동은 RTL에서도 뷰포트의 물리 방향을 따른다.
  const placements: Record<PopoverAlignment, string> = {
    bottom:
      "bottom-0 left-1/2 transform-[translate(-50%,calc(100%+var(--cf-popover-gap)))]",
    "bottom-start":
      "bottom-0 inset-s-0 transform-[translateY(calc(100%+var(--cf-popover-gap)))]",
    "bottom-end":
      "bottom-0 inset-e-0 transform-[translateY(calc(100%+var(--cf-popover-gap)))]",
    "bottom-left":
      "bottom-0 left-0 transform-[translateY(calc(100%+var(--cf-popover-gap)))]",
    "bottom-right":
      "bottom-0 right-0 transform-[translateY(calc(100%+var(--cf-popover-gap)))]",
    top: "bottom-full left-1/2 transform-[translate(-50%,calc(-1*var(--cf-popover-gap)))]",
    "top-start":
      "bottom-full inset-s-0 transform-[translateY(calc(-1*var(--cf-popover-gap)))]",
    "top-end":
      "bottom-full inset-e-0 transform-[translateY(calc(-1*var(--cf-popover-gap)))]",
    "top-left":
      "bottom-full left-0 transform-[translateY(calc(-1*var(--cf-popover-gap)))]",
    "top-right":
      "bottom-full right-0 transform-[translateY(calc(-1*var(--cf-popover-gap)))]",
    right:
      "top-1/2 left-full transform-[translate(var(--cf-popover-gap),-50%)]",
    "right-top":
      "top-0 left-full transform-[translateX(var(--cf-popover-gap))]",
    "right-bottom":
      "bottom-0 left-full transform-[translateX(var(--cf-popover-gap))]",
    left: "top-1/2 right-full transform-[translate(calc(-1*var(--cf-popover-gap)),-50%)]",
    "left-top":
      "top-0 right-full transform-[translateX(calc(-1*var(--cf-popover-gap)))]",
    "left-bottom":
      "bottom-0 right-full transform-[translateX(calc(-1*var(--cf-popover-gap)))]",
  };
  const carets: Record<PopoverAlignment, string> = {
    bottom: "top-0 left-1/2 transform-[translate(-50%,-50%)_rotate(45deg)]",
    "bottom-start":
      "top-0 inset-s-0 ms-(--cf-popover-caret-offset) transform-[translateY(-50%)_rotate(45deg)]",
    "bottom-end":
      "top-0 inset-e-0 me-(--cf-popover-caret-offset) transform-[translateY(-50%)_rotate(45deg)]",
    "bottom-left":
      "top-0 left-0 transform-[translate(var(--cf-popover-caret-offset),-50%)_rotate(45deg)]",
    "bottom-right":
      "top-0 right-0 transform-[translate(calc(-1*var(--cf-popover-caret-offset)),-50%)_rotate(45deg)]",
    top: "bottom-0 left-1/2 transform-[translate(-50%,50%)_rotate(45deg)]",
    "top-start":
      "bottom-0 inset-s-0 ms-(--cf-popover-caret-offset) transform-[translateY(50%)_rotate(45deg)]",
    "top-end":
      "bottom-0 inset-e-0 me-(--cf-popover-caret-offset) transform-[translateY(50%)_rotate(45deg)]",
    "top-left":
      "bottom-0 left-0 transform-[translate(var(--cf-popover-caret-offset),50%)_rotate(45deg)]",
    "top-right":
      "bottom-0 right-0 transform-[translate(calc(-1*var(--cf-popover-caret-offset)),50%)_rotate(45deg)]",
    right: "top-1/2 left-0 transform-[translate(-50%,-50%)_rotate(45deg)]",
    "right-top":
      "top-0 left-0 transform-[translate(-50%,var(--cf-popover-caret-offset))_rotate(45deg)]",
    "right-bottom":
      "bottom-0 left-0 transform-[translate(-50%,calc(-1*var(--cf-popover-caret-offset)))_rotate(45deg)]",
    left: "top-1/2 right-0 transform-[translate(50%,-50%)_rotate(45deg)]",
    "left-top":
      "top-0 right-0 transform-[translate(50%,var(--cf-popover-caret-offset))_rotate(45deg)]",
    "left-bottom":
      "bottom-0 right-0 transform-[translate(50%,calc(-1*var(--cf-popover-caret-offset)))_rotate(45deg)]",
  };
  const bridges = {
    bottom:
      "before:top-0 before:inset-x-0 before:block-(--cf-popover-gap) before:-translate-y-full",
    top: "before:bottom-0 before:inset-x-0 before:block-(--cf-popover-gap) before:translate-y-full",
    right:
      "before:left-0 before:inset-y-0 before:inline-(--cf-popover-gap) before:-translate-x-full",
    left: "before:right-0 before:inset-y-0 before:inline-(--cf-popover-gap) before:translate-x-full",
  };
</script>

<script lang="ts">
  import PopoverSurface from "./PopoverSurface.svelte";
  import { isCompositionKey } from "../internal/composition.js";
  import { dismiss, isOutsideClick } from "../portal/portal.js";
  let {
    open = $bindable(false),
    closeOnOutsideClick = false,
    closeOnEscape = false,
    caret = false,
    align = "top",
    light = false,
    highContrast = false,
    relative = false,
    children,
    onclickoutside,
    onclose,
    class: className,
    ...attributes
  }: PopoverProps = $props();
  let ref = $state<HTMLDivElement>();
  const side = $derived(align.split("-")[0] as keyof typeof bridges);
  const surface = $derived(
    highContrast
      ? "bg-background-inverse text-text-inverse"
      : light
        ? "bg-background text-text-primary"
        : "bg-layer text-text-primary",
  );
  function calendarClick(target: EventTarget | null) {
    if (!ref || !(target instanceof Element)) return false;
    const calendar = target.closest(".flatpickr-calendar");
    return (
      !!calendar &&
      [
        ...ref.querySelectorAll<
          HTMLInputElement & {
            _flatpickr?: { calendarContainer?: HTMLElement };
          }
        >("input"),
      ].some((input) => input._flatpickr?.calendarContainer === calendar)
    );
  }
  function outside(event: Event) {
    if (!open || !isOutsideClick(event, ref) || calendarClick(event.target))
      return;
    onclickoutside?.(
      new CustomEvent("click:outside", { detail: { target: event.target } }),
    );
    if (closeOnOutsideClick) {
      open = false;
      onclose?.(
        new CustomEvent("close", { detail: { trigger: "outside-click" } }),
      );
    }
  }
  function keyboard(event: Event) {
    if (
      open &&
      closeOnEscape &&
      event instanceof KeyboardEvent &&
      !event.defaultPrevented &&
      !isCompositionKey(event) &&
      event.key === "Escape"
    ) {
      event.preventDefault();
      event.stopPropagation();
      open = false;
      onclose?.(
        new CustomEvent("close", { detail: { trigger: "escape-key" } }),
      );
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<!-- Svelte 원본의 포털 좌표·caret-offset 계약을 같은 구조로 보존한다. -->
<div
  bind:this={ref}
  use:dismiss={{
    enabled: open,
    listeners: [
      { type: "click", handler: outside },
      { type: "keydown", handler: keyboard },
    ],
  }}
  {...attributes}
  hidden={!open}
  data-align={align}
  data-caret={caret || undefined}
  data-high-contrast={highContrast || undefined}
  class={[
    "cf-popover z-6000 [--cf-popover-caret-offset:var(--cds-popover-caret-offset,var(--cds-spacing-05))] before:absolute before:block before:content-['']",
    caret
      ? "[--cf-popover-gap:var(--cds-popover-offset,var(--cds-popover-caret-gap))]"
      : "[--cf-popover-gap:var(--cds-popover-offset,0rem)]",
    relative ? "relative" : "absolute",
    open ? "block" : "hidden",
    placements[align],
    bridges[side],
    className,
  ]}
>
  <PopoverSurface {surface} {caret} caretClass={carets[align]}>
    {@render children?.()}
  </PopoverSurface>
</div>
