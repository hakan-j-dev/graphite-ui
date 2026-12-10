<script lang="ts">
  import { motion, resolveDuration } from "@carbon/motion";
  import { onDestroy, setContext, tick, untrack } from "svelte";
  import ActionSheetHeader from "./ActionSheetHeader.svelte";
  import SheetHeaderSlot from "./SheetHeaderSlot.svelte";
  import {
    actionSheetContextKey,
    actionSheetFocusClasses,
    canFocusActionSheetControl,
    focusActionSheet,
    isTopActionSheet,
    navigateActionSheet,
    trackActionSheet,
    type ActionSheetCloseTrigger,
    type ActionSheetContext,
    type ActionSheetHeading,
    type ActionSheetProps,
  } from "./action-sheet.js";

  const generatedId = $props.id();
  let {
    open = $bindable(false),
    ref = $bindable<HTMLDivElement | null>(null),
    title,
    description,
    cancelText = "Cancel",
    hideCancelButton = false,
    preventCloseOnClickOutside = false,
    nativeSurface = false,
    selectorPrimaryFocus = "[data-action-sheet-primary-focus]",
    returnFocus,
    onopen,
    onclose,
    oncancel,
    ontransitionend,
    onpointerdown,
    onpointerup,
    onpointercancel,
    containerClass,
    header,
    children,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    class: className,
    ...attributes
  }: ActionSheetProps = $props();

  const headingIds = $derived({
    title: `${id ?? generatedId}-title`,
    description: `${id ?? generatedId}-description`,
  });
  let heading = $state<ActionSheetHeading>();
  setContext<ActionSheetContext>(actionSheetContextKey, {
    selectItem: () => requestClose("item-select"),
  });

  const duration = resolveDuration("moderate-02");
  const enterEasing = motion("entrance", "expressive");
  const exitEasing = motion("exit", "expressive");
  let surface = $state<HTMLElement | null>(null);
  let body = $state<HTMLDivElement | null>(null);
  let present = $state(untrack(() => open));
  let visible = $state(untrack(() => open && !nativeSurface));

  let previousOpen = false;
  let previousNativeSurface = false;
  let closeEmitted = false;
  let generation = 0;
  let outsidePointer: number | undefined;
  let launcher: HTMLElement | null = null;
  let release: (() => void) | undefined;

  function requestClose(
    trigger: Exclude<ActionSheetCloseTrigger, "programmatic">,
  ) {
    if (!open) return;
    if (trigger === "cancel-button")
      oncancel?.(new CustomEvent("cancel", { detail: null }));
    const event = new CustomEvent("close", {
      detail: { trigger },
      cancelable: true,
    });
    onclose?.(event);
    if (!event.defaultPrevented) {
      closeEmitted = true;
      open = false;
    }
  }

  function restoreFocus(
    preferred: HTMLElement | null | undefined,
    fallback: HTMLElement | null,
  ) {
    const target = canFocusActionSheetControl(preferred) ? preferred : fallback;
    if (canFocusActionSheetControl(target))
      target?.focus({ preventScroll: true });
  }

  async function synchronize(next: boolean, native: boolean) {
    const openChanged = next !== previousOpen;
    if (!openChanged && (!next || native === previousNativeSurface)) return;
    previousOpen = next;
    previousNativeSurface = native;
    const current = ++generation;
    outsidePointer = undefined;

    if (next) {
      if (!release && ref) {
        launcher =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        release = trackActionSheet(ref);
      }
      present = true;
      if (openChanged) onopen?.(new CustomEvent("open", { detail: null }));
    } else {
      if (!closeEmitted)
        onclose?.(
          new CustomEvent("close", { detail: { trigger: "programmatic" } }),
        );
      closeEmitted = false;
    }

    await tick();
    const node = surface;
    if (current !== generation || open !== next || !node) return;
    if (next && node instanceof HTMLDialogElement && !node.open)
      node.showModal();
    // 전환 전 위치를 적용한 뒤 목표 위치를 바꾼다.
    node.getBoundingClientRect();
    visible = next;
    await tick();
    if (current !== generation || open !== next) return;
    if (next) focusActionSheet(node, body, selectorPrimaryFocus);
    const transition = node
      .getAnimations()
      .find(
        (animation) =>
          "transitionProperty" in animation &&
          animation.transitionProperty === "transform",
      );
    await transition?.finished.catch(() => {});
    if (current !== generation || open !== next) return;

    if (!next) {
      if (node instanceof HTMLDialogElement && node.open) node.close();
      present = false;
      const restore = ref && isTopActionSheet(ref);
      release?.();
      release = undefined;
      if (restore) restoreFocus(returnFocus, launcher);
      launcher = null;
    }
    ontransitionend?.(
      new CustomEvent("transitionend", { detail: { open: next } }),
    );
  }

  $effect(() => {
    const next = open;
    const native = nativeSurface;
    if (ref) untrack(() => void synchronize(next, native));
  });

  function keyboard(event: KeyboardEvent) {
    if (
      event.defaultPrevented ||
      !open ||
      !ref ||
      !surface ||
      !isTopActionSheet(ref)
    )
      return;
    if (event.key === "Escape") {
      event.preventDefault();
      requestClose("escape-key");
    } else navigateActionSheet(surface, body, event);
  }

  function isOutside(event: PointerEvent) {
    if (!nativeSurface) return event.target === ref;
    if (!surface || event.target !== surface) return false;
    const { left, right, top, bottom } = surface.getBoundingClientRect();
    return (
      event.clientX < left ||
      event.clientX >= right ||
      event.clientY < top ||
      event.clientY >= bottom
    );
  }

  onDestroy(() => {
    generation++;
    if (!release) return;
    const restore = ref && isTopActionSheet(ref);
    release();
    const fallback = launcher;
    const preferred = returnFocus;
    if (restore) queueMicrotask(() => restoreFocus(preferred, fallback));
  });
</script>

<svelte:window onkeydown={keyboard} />

<div
  {...attributes}
  {id}
  bind:this={ref}
  role={attributes.role ?? "presentation"}
  data-action-sheet-root
  hidden={!present}
  class={[
    "type-sans",
    nativeSurface ? "contents" : "fixed inset-0 z-9000 bg-overlay",
    className,
  ]}
  onpointerdown={(event) => {
    onpointerdown?.(event);
    if (!event.isPrimary || event.button !== 0) return;
    outsidePointer = undefined;
    if (!event.defaultPrevented && isOutside(event)) {
      outsidePointer = event.pointerId;
      event.preventDefault();
    }
  }}
  onpointerup={(event) => {
    onpointerup?.(event);
    if (outsidePointer !== event.pointerId) return;
    outsidePointer = undefined;
    if (
      !event.defaultPrevented &&
      !preventCloseOnClickOutside &&
      isOutside(event)
    )
      requestClose("outside-click");
  }}
  onpointercancel={(event) => {
    onpointercancel?.(event);
    if (outsidePointer === event.pointerId) outsidePointer = undefined;
  }}
>
  {#if present}
    {@const describedBy =
      [heading?.description, ariaDescribedBy].filter(Boolean).join(" ") ||
      undefined}
    <svelte:element
      this={nativeSurface ? "dialog" : "div"}
      bind:this={surface}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel === undefined
        ? (heading?.title ?? ariaLabelledBy)
        : undefined}
      aria-describedby={describedBy}
      data-action-sheet-surface
      data-visible={visible || undefined}
      data-layer="1"
      inert={!open}
      class={[
        "fixed inset-x-0 inset-bs-auto inset-be-0 m-0 grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden border-0 border-t border-border-subtle-01 bg-layer p-0 text-text-primary inline-full min-inline-0 min-block-0 max-block-[90dvh] mobile:max-inline-none md:mx-auto md:max-inline-[24rem] md:border-x transform-[translate3d(0,100%,0)] data-visible:transform-[translate3d(0,0,0)] [transition:transform_var(--action-sheet-duration)_var(--action-sheet-easing)] motion-reduce:[transition:none]",
        nativeSurface ? "hidden open:grid backdrop:bg-overlay" : "grid",
        containerClass,
      ]}
      style:--action-sheet-duration={duration}
      style:--action-sheet-easing={visible ? enterEasing : exitEasing}
      oncancel={nativeSurface
        ? (event: Event) => {
            event.preventDefault();
            requestClose("escape-key");
          }
        : undefined}
      onclose={nativeSurface
        ? (event: Event) => {
            if (
              event.currentTarget instanceof HTMLDialogElement &&
              !event.currentTarget.open &&
              open
            )
              open = false;
          }
        : undefined}
    >
      {#if header || title || description}
        <div data-action-sheet-header class="row-start-1 min-inline-0">
          <SheetHeaderSlot ids={headingIds} bind:heading>
            {#if header}
              {@render header()}
            {:else}
              <ActionSheetHeader {title} {description} />
            {/if}
          </SheetHeaderSlot>
        </div>
      {/if}
      <div
        bind:this={body}
        data-action-sheet-body
        tabindex="-1"
        class="row-start-2 min-block-0 min-inline-0 overflow-y-auto overscroll-contain"
      >
        {@render children?.()}
      </div>
      {#if !hideCancelButton && cancelText}
        <button
          type="button"
          data-action-sheet-cancel
          class={[
            "row-start-3 min-block-09 inline-full cursor-pointer bg-button-secondary px-05 py-04 text-start type-body-compact-02 text-text-on-color wrap-anywhere [@media(any-hover:hover)]:hover:not-active:bg-button-secondary-hover active:bg-button-secondary-active",
            actionSheetFocusClasses,
          ]}
          onclick={() => requestClose("cancel-button")}>{cancelText}</button
        >
      {/if}
    </svelte:element>
  {/if}
</div>
