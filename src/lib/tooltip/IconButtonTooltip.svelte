<script lang="ts" module>
  export type TooltipTriggerHandlers = {
    "aria-labelledby": string;
    onfocus: () => void;
    onblur: () => void;
    onclick: () => void;
    onmouseenter: () => void;
    onmouseleave: () => void;
    onmousedown: () => void;
    onmousemove: (event: MouseEvent) => void;
    ontouchstart: () => void;
    onkeydown: (event: KeyboardEvent) => void;
  };
</script>

<script lang="ts">
  import { onDestroy, untrack, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  const PRIMARY_BUTTON_MASK = 1;
  let {
    label,
    position = "top",
    alignment = "center",
    enterDelayMs = 100,
    leaveDelayMs = 300,
    closeOnActivation = false,
    highContrast = true,
    dropShadow = false,
    disabled = false,
    defaultOpen = false,
    variant = "icon",
    class: className,
    contentClass,
    style,
    children,
  }: {
    label: string;
    position?: "top" | "bottom" | "left" | "right";
    alignment?: "start" | "center" | "end";
    enterDelayMs?: number;
    leaveDelayMs?: number;
    closeOnActivation?: boolean;
    highContrast?: boolean;
    dropShadow?: boolean;
    disabled?: boolean;
    defaultOpen?: boolean;
    variant?: "icon" | "default";
    class?: HTMLAttributes<HTMLSpanElement>["class"];
    contentClass?: HTMLAttributes<HTMLSpanElement>["class"];
    style?: string;
    children: Snippet<[TooltipTriggerHandlers]>;
  } = $props();
  const id = $props.id();
  let open = $state(untrack(() => defaultOpen));
  let dragging = $state(false);
  let focusByMouse = false;
  let pointerInside = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function setOpen(value: boolean, delay = 0) {
    clearTimeout(timer);
    if (value && disabled) return;
    if (delay) timer = setTimeout(() => (open = value && !disabled), delay);
    else open = value;
  }
  function mouseEnter() {
    pointerInside = true;
    setOpen(true, enterDelayMs);
  }
  function mouseLeave() {
    pointerInside = false;
    if (!dragging) setOpen(false, leaveDelayMs);
  }
  function dragStop() {
    dragging = false;
    if (!pointerInside) setOpen(false, leaveDelayMs);
  }
  function keyboard(event: KeyboardEvent) {
    if (!open) return;
    if (event.key === "Escape") {
      event.stopPropagation();
      setOpen(false);
    } else if (
      closeOnActivation &&
      (event.key === "Enter" || event.key === " ")
    )
      setOpen(false);
  }
  const trigger: TooltipTriggerHandlers = {
    "aria-labelledby": `${id}-tooltip`,
    onfocus: () => {
      if (!focusByMouse) setOpen(true);
    },
    onblur: () => {
      setOpen(false);
      focusByMouse = false;
    },
    onclick: () => {
      if (closeOnActivation) setOpen(false);
    },
    onmouseenter: mouseEnter,
    onmouseleave: mouseLeave,
    onmousedown: () => {
      focusByMouse = true;
      dragging = true;
    },
    onmousemove: (event) => (dragging = event.buttons === PRIMARY_BUTTON_MASK),
    ontouchstart: () => (dragging = true),
    onkeydown: keyboard,
  };
  $effect(() => {
    if (disabled) setOpen(false);
  });
  $effect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") keyboard(event);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  });
  $effect(() => {
    if (!dragging) return;
    const events = ["mouseup", "touchend", "touchcancel"] as const;
    events.forEach((event) => document.addEventListener(event, dragStop));
    return () =>
      events.forEach((event) => document.removeEventListener(event, dragStop));
  });
  onDestroy(() => clearTimeout(timer));
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<!-- Carbon Tooltip의 트리거 이벤트를 snippet으로 전달해 네이티브 조작과 호출자의 이벤트를 함께 유지한다. -->
<span
  class={[
    "cf-tooltip group/tooltip relative inline-block [--tooltip-background:var(--cds-layer)] [--tooltip-color:var(--cds-text-primary)] data-high-contrast:[--tooltip-background:var(--cds-background-inverse)] data-high-contrast:[--tooltip-color:var(--cds-text-inverse)]",
    className,
  ]}
  role="presentation"
  {style}
  data-position={position}
  data-alignment={alignment}
  data-high-contrast={highContrast || undefined}
  data-drop-shadow={dropShadow || undefined}
  data-disabled={disabled || undefined}
  data-tooltip-variant={variant}
  onmouseleave={mouseLeave}
>
  <span
    class="cf-tooltip__trigger block group-data-disabled/tooltip:cursor-not-allowed group-data-disabled/tooltip:[&_button:disabled]:pointer-events-none"
    >{@render children(trigger)}</span
  >
  <span
    id={`${id}-tooltip`}
    role="tooltip"
    aria-hidden={!open}
    hidden={!open}
    class={[
      "cf-tooltip__content type-sans absolute z-8001 [--tooltip-caret-offset:12px] m-0 px-05 border-0 rounded-02 inline-max [max-inline-size:18rem] wrap-break-word text-(--tooltip-color) [background:var(--tooltip-background)] before:absolute before:will-change-transform before:bg-(--tooltip-background) before:content-['']",
      variant === "default"
        ? "type-body-01 py-05 [--tooltip-gap:var(--cds-tooltip-default-offset)] [--tooltip-caret-size:var(--cds-tooltip-default-caret-size)] after:absolute after:block after:content-['']"
        : "type-body-compact-01 py-01 [--tooltip-gap:var(--cds-spacing-03)] [--tooltip-caret-size:var(--cds-spacing-02)]",
      dropShadow && "filter-(--cds-popover-drop-shadow)",
      position === "top"
        ? "inset-be-[calc(100%+var(--tooltip-gap))] before:-inset-be-(--tooltip-caret-size) before:inline-[calc(2*var(--tooltip-caret-size))] before:block-(--tooltip-caret-size) before:[clip-path:polygon(0%_0%,50%_100%,100%_0%)]"
        : position === "bottom"
          ? "inset-bs-[calc(100%+var(--tooltip-gap))] before:-inset-bs-(--tooltip-caret-size) before:inline-[calc(2*var(--tooltip-caret-size))] before:block-(--tooltip-caret-size) before:[clip-path:polygon(0%_100%,50%_0%,100%_100%)]"
          : position === "left"
            ? "inset-e-[calc(100%+var(--tooltip-gap))] before:-inset-e-(--tooltip-caret-size) before:inline-(--tooltip-caret-size) before:block-[calc(2*var(--tooltip-caret-size))] before:[clip-path:polygon(0%_0%,100%_50%,0%_100%)] rtl:before:-scale-x-100"
            : "inset-s-[calc(100%+var(--tooltip-gap))] before:-inset-s-(--tooltip-caret-size) before:inline-(--tooltip-caret-size) before:block-[calc(2*var(--tooltip-caret-size))] before:[clip-path:polygon(0%_50%,100%_0%,100%_100%)] rtl:before:-scale-x-100",
      (position === "left" || position === "right") &&
        (alignment === "start"
          ? "inset-bs-[calc(50%-var(--cds-spacing-05))] before:inset-bs-(--tooltip-caret-offset)"
          : alignment === "end"
            ? "inset-be-[calc(50%-var(--cds-spacing-05))] before:inset-be-(--tooltip-caret-offset)"
            : "inset-bs-[50%] transform-[translateY(-50%)] before:inset-bs-[calc(50%-var(--tooltip-caret-size))]"),
      (position === "top" || position === "bottom") &&
        (alignment === "start"
          ? "inset-s-[calc(50%-var(--cds-spacing-05))] transform-none before:inset-s-(--tooltip-caret-offset)"
          : alignment === "end"
            ? "inset-x-[auto_calc(50%-var(--cds-spacing-05))] transform-none before:inset-x-[auto_var(--tooltip-caret-offset)]"
            : "inset-s-[50%] transform-[translateX(-50%)] rtl:transform-[translateX(50%)] before:inset-s-[calc(50%-var(--tooltip-caret-size))]"),
      variant === "default" &&
        (position === "bottom"
          ? "after:inset-bs-0 after:inset-x-0 after:block-(--tooltip-gap) after:-translate-y-full"
          : position === "top"
            ? "after:inset-be-0 after:inset-x-0 after:block-(--tooltip-gap) after:translate-y-full"
            : position === "left"
              ? "after:inset-e-0 after:inset-y-0 after:inline-(--tooltip-gap) after:translate-x-full"
              : "after:inset-s-0 after:inset-y-0 after:inline-(--tooltip-gap) after:-translate-x-full"),
      contentClass,
    ]}
    onmouseenter={mouseEnter}>{label}</span
  >
</span>
