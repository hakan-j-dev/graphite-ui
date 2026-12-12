<script lang="ts">
  import { isCompositionKey } from "../internal/composition.js";
  import { onDestroy, setContext, tick, untrack } from "svelte";
  import { writable } from "svelte/store";
  import { prefersReducedMotion } from "svelte/motion";
  import { motion, resolveDuration } from "@carbon/motion";
  import ModalDecorator from "./ModalDecorator.svelte";
  import {
    modalAIOverlayClasses,
    modalAIBackdropClasses,
    modalAISurfaceClasses,
  } from "./modal-ai-styles.js";
  import {
    canFocusModalControl,
    initialModalFocus,
    isTopModal,
    modalContextKey,
    modalWidths,
    scrollModalBody,
    trackOpenModal,
    trapModalFocus,
    type ComposedModalProps,
    type ModalCloseTrigger,
    type ModalContext,
    type ModalServiceOptions,
  } from "./modal.js";

  const generatedId = $props.id();
  let {
    open = $bindable(false),
    ref = $bindable<HTMLDivElement | null>(null),
    size,
    danger = false,
    alert = false,
    fullWidth = false,
    preventCloseOnClickOutside = false,
    containerClass = "",
    selectorPrimaryFocus = "[data-modal-primary-focus]",
    standalone = false,
    passiveModal = false,
    modalHeading,
    modalLabel,
    modalAriaLabel,
    shouldSubmitOnEnter = false,
    primaryButtonDisabled = false,
    primaryButtonLoading = false,
    hasForm = false,
    formId,
    nativeSurface = false,
    closeDisabled = false,
    busy = false,
    automaticScrolling = false,
    returnFocus,
    returnFocusSelector,
    onafterclose,
    onopen,
    onclose,
    onsubmit,
    onclickbuttonprimary,
    ontransitionend,
    onkeydown,
    onmousedown,
    onmouseup,
    onpointerdown,
    onpointerup,
    id,
    children,
    decorator,
    slug,
    class: className,
    style,
    ...attributes
  }: ComposedModalProps &
    ModalServiceOptions & {
      standalone?: boolean;
      passiveModal?: boolean;
      modalHeading?: string;
      modalLabel?: string;
      modalAriaLabel?: string;
      shouldSubmitOnEnter?: boolean;
      primaryButtonDisabled?: boolean;
      primaryButtonLoading?: boolean;
      hasForm?: boolean;
      formId?: string;
    } = $props();

  const label = writable<string | undefined>(undefined);
  const title = writable<string | undefined>(undefined);
  const bodyId = writable<string | undefined>(undefined);
  const identifier = $derived(id ?? generatedId);
  const labelId = $derived(
    standalone
      ? `bx--modal-header__label--modal-${identifier}`
      : `${identifier}-label`,
  );
  const titleId = $derived(
    standalone
      ? `bx--modal-header__heading--modal-${identifier}`
      : `${identifier}-title`,
  );
  const defaultBodyId = $derived(
    standalone ? `bx--modal-body--${identifier}` : `${identifier}-body`,
  );
  const accessibleName = $derived(
    standalone
      ? (modalLabel ??
          attributes["aria-label"] ??
          modalAriaLabel ??
          modalHeading)
      : (attributes["aria-label"] ?? ($label || $title || undefined)),
  );
  const context: ModalContext = {
    closeModal: () => requestClose("close-button"),
    submit,
    updateLabel: (value) => label.set(value),
    updateTitle: (value) => title.set(value),
    get labelId() {
      return labelId;
    },
    get titleId() {
      return titleId;
    },
    label,
    title,
    bodyId,
    setBodyId: (value) => bodyId.set(value),
    get defaultBodyId() {
      return defaultBodyId;
    },
    get size() {
      return size;
    },
    get fullWidth() {
      return fullWidth;
    },
    get standalone() {
      return standalone;
    },
    get accessibleName() {
      return accessibleName;
    },
    get closeDisabled() {
      return closeDisabled;
    },
    get automaticScrolling() {
      return automaticScrolling;
    },
    get decorator() {
      return decorator;
    },
    get slug() {
      return slug;
    },
  };
  setContext("carbon:Modal", {});
  setContext(modalContextKey, context);

  let surface = $state<HTMLElement | null>(null);
  let visible = $state(untrack(() => !nativeSurface && open));
  let present = $state(untrack(() => open));
  let previousOpen = false;
  let closeEmitted = false;
  let launcher: HTMLElement | null = null;
  let releasePage: (() => void) | undefined;
  let transitionTimer: ReturnType<typeof setTimeout> | undefined;
  let generation = 0;
  let finishedGeneration = 0;
  let pressedInside = true;
  const duration = resolveDuration("moderate-02");
  const enterEasing = motion("entrance", "expressive");
  const exitEasing = motion("exit", "expressive");
  const controlDuration = resolveDuration("fast-02");
  const controlEasing = motion("standard", "productive");

  function submit() {
    onsubmit?.(new CustomEvent("submit", { detail: null }));
    onclickbuttonprimary?.(
      new CustomEvent("click:button--primary", { detail: null }),
    );
  }
  function requestClose(trigger: ModalCloseTrigger) {
    if (!open || closeDisabled) return;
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
  function restoreFocus() {
    const destination = nativeSurface
      ? canFocusModalControl(launcher)
        ? launcher
        : (returnFocus?.() ??
          (returnFocusSelector
            ? document.querySelector<HTMLElement>(returnFocusSelector)
            : null))
      : launcher?.isConnected
        ? launcher
        : null;
    launcher = null;
    destination?.focus({ preventScroll: true });
  }
  function finishTransition(next: boolean, current: number) {
    if (current !== generation || finishedGeneration === current) return;
    clearTimeout(transitionTimer);
    finishedGeneration = current;
    ontransitionend?.(
      new CustomEvent("transitionend", { detail: { open: next } }),
    );
    if (open !== next) return;
    if (!next) {
      if (surface instanceof HTMLDialogElement && surface.open) surface.close();
      present = false;
      releasePage?.();
      releasePage = undefined;
      restoreFocus();
      onafterclose?.();
    }
  }
  function waitForTransition(next: boolean, current: number) {
    if (prefersReducedMotion.current) finishTransition(next, current);
    else
      transitionTimer = setTimeout(
        () => finishTransition(next, current),
        Number.parseFloat(duration),
      );
  }
  function finishDivClose(current: number) {
    if (current !== generation || open || !present) return;
    present = false;
    restoreFocus();
  }
  async function waitForDivClose(current: number) {
    await tick();
    if (current !== generation || open || !surface) return;
    // CSS가 전환을 생략하거나 취소해도 닫힘을 마무리한다.
    const transition = surface
      .getAnimations()
      .find(
        (animation) =>
          "transitionProperty" in animation &&
          animation.transitionProperty === "transform",
      );
    await transition?.finished.catch(() => {});
    finishDivClose(current);
  }
  async function synchronize(next: boolean) {
    if (!ref || !surface || next === previousOpen) return;
    previousOpen = next;
    clearTimeout(transitionTimer);
    const current = ++generation;
    if (next) {
      if (nativeSurface ? !releasePage : !launcher)
        launcher =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      onopen?.(new CustomEvent("open", { detail: null }));
      if (!open) return;
      present = true;
      if (!releasePage) releasePage = trackOpenModal(ref, nativeSurface);
      await tick();
      if (current !== generation || !open || !surface) return;
      if (surface instanceof HTMLDialogElement && !surface.open)
        surface.showModal();
      surface.getBoundingClientRect();
      visible = true;
      initialModalFocus(
        surface,
        selectorPrimaryFocus,
        danger,
        standalone,
        nativeSurface,
        hasForm,
      );
      if (nativeSurface) waitForTransition(true, current);
    } else {
      visible = false;
      if (!nativeSurface) {
        releasePage?.();
        releasePage = undefined;
      }
      if (!closeEmitted) {
        await tick();
        if (current !== generation) return;
        onclose?.(
          new CustomEvent("close", { detail: { trigger: "programmatic" } }),
        );
      }
      closeEmitted = false;
      if (nativeSurface) waitForTransition(false, current);
      else void waitForDivClose(current);
    }
  }
  $effect(() => {
    const next = open;
    if (ref && surface) untrack(() => void synchronize(next));
  });
  function keyboard(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLDivElement },
  ) {
    onkeydown?.(event);
    if (!open || !ref || !surface || !isTopModal(ref)) return;
    // 조합 확정과 자식 메뉴에서 이미 처리한 키가 모달 동작으로 이어지지 않게 한다.
    if (event.defaultPrevented || isCompositionKey(event)) return;
    if (event.key === "Escape") {
      if (nativeSurface) return;
      event.stopPropagation();
      event.preventDefault();
      requestClose("escape-key");
    } else if (event.key === "Tab")
      trapModalFocus(surface, event, nativeSurface);
    else if (
      shouldSubmitOnEnter &&
      event.key === "Enter" &&
      !primaryButtonDisabled &&
      !primaryButtonLoading
    ) {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.matches("button,a,textarea,select") || target.isContentEditable)
      )
        return;
      const primary = surface.querySelector<HTMLButtonElement>(
        "[data-modal-primary]",
      );
      if (formId && primary) {
        // 버튼의 검증·제출자 정보는 유지하고 같은 Enter의 암시적 제출만 취소한다.
        event.preventDefault();
        primary.click();
      } else submit();
    } else if (nativeSurface) {
      const body = surface.querySelector<HTMLElement>(
        "[data-modal-body][data-scrollable]",
      );
      if (body && scrollModalBody(body, event))
        body.focus({ preventScroll: true });
    }
  }
  // AI 설명은 원본처럼 전파만 막으므로 native dialog의 같은 키 cancel도 함께 막는다.
  function preserveNativeAIExplanation(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      event.target instanceof Element &&
      event.target.closest(".cf-ai-label-toggletip[data-open]")
    )
      event.preventDefault();
  }
  function outside(event: MouseEvent) {
    if (!surface || !ref) return false;
    if (!nativeSurface) return event.target === ref;
    if (event.target !== surface) return false;
    const bounds = surface.getBoundingClientRect();
    return (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    );
  }
  onDestroy(() => {
    generation += 1;
    clearTimeout(transitionTimer);
    releasePage?.();
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  bind:this={ref}
  role="presentation"
  {id}
  inert={open ? undefined : true}
  {...attributes}
  aria-label={undefined}
  data-modal-root
  data-visible={visible || undefined}
  data-present={present || undefined}
  data-danger={danger || undefined}
  data-modal-decorator={!!decorator || undefined}
  data-modal-slug={!!slug || undefined}
  class={[
    "cf-modal group/modal type-sans",
    modalAIOverlayClasses,
    nativeSurface
      ? "contents"
      : "fixed inset-0 z-9000 flex items-center justify-center block-dvh inline-dvw bg-overlay invisible opacity-0 data-present:visible data-visible:opacity-100 [transition:opacity_var(--modal-duration)_var(--modal-easing)] motion-reduce:[transition:none]",
    className,
  ]}
  style={`--modal-duration:${duration};--modal-easing:${visible ? enterEasing : exitEasing};--modal-control-duration:${controlDuration};--modal-control-easing:${controlEasing};${style ?? ""}`}
  onkeydown={keyboard}
  onmousedown={(event) => {
    onmousedown?.(event);
    // 배경을 누를 때 기본 포커스 이동으로 대화상자의 키보드 조작이 끊기지 않게 한다.
    if (outside(event)) event.preventDefault();
    if (!nativeSurface) pressedInside = !outside(event);
  }}
  onmouseup={(event) => {
    onmouseup?.(event);
    if (nativeSurface) return;
    if (!pressedInside && !preventCloseOnClickOutside)
      requestClose("outside-click");
    pressedInside = true;
  }}
  onpointerdown={(event) => {
    onpointerdown?.(event);
    if (nativeSurface) pressedInside = !outside(event);
  }}
  onpointerup={(event) => {
    onpointerup?.(event);
    if (!nativeSurface) return;
    if (!pressedInside && outside(event) && !preventCloseOnClickOutside)
      requestClose("outside-click");
    pressedInside = true;
  }}
>
  <svelte:element
    this={nativeSurface ? "dialog" : "div"}
    bind:this={surface}
    role={alert
      ? standalone && passiveModal
        ? "alert"
        : "alertdialog"
      : "dialog"}
    tabindex="-1"
    aria-modal="true"
    aria-label={accessibleName}
    aria-describedby={alert && !(standalone && passiveModal)
      ? standalone
        ? defaultBodyId
        : $bodyId
      : undefined}
    aria-busy={busy || undefined}
    data-modal-container
    data-size={size}
    data-layer="1"
    data-visible={visible || undefined}
    inert={nativeSurface && !open ? true : undefined}
    class={[
      "cf-modal-container fixed inset-x-0 inset-be-0 inset-bs-auto m-0 grid grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] p-0 border border-border-subtle-01 bg-layer text-text-primary inline-full max-inline-none max-block-dvh min-block-0 overflow-visible outline-[3px_solid_transparent] -outline-offset-3 origin-top transform-[translate3d(0,calc(-1*var(--cds-spacing-06)),0)] data-visible:transform-[translate3d(0,0,0)] motion-reduce:[transition:none] forced-colors:outline-current",
      nativeSurface
        ? "hidden open:grid md:inset-0 md:m-auto opacity-0 data-visible:opacity-100 [transition:opacity_var(--modal-duration)_var(--modal-easing),transform_var(--modal-duration)_var(--modal-easing)] backdrop:bg-overlay backdrop:opacity-0 data-visible:backdrop:opacity-100 backdrop:[transition:opacity_var(--modal-duration)_var(--modal-easing)] motion-reduce:backdrop:[transition:none]"
        : "md:relative md:inset-auto [transition:transform_var(--modal-duration)_var(--modal-easing)]",
      modalAISurfaceClasses,
      nativeSurface && modalAIBackdropClasses,
      modalWidths[size ?? "md"],
      containerClass,
    ]}
    onkeydowncapture={nativeSurface ? preserveNativeAIExplanation : undefined}
    oncancel={(event: Event) => {
      event.preventDefault();
      requestClose("escape-key");
    }}
    onclose={() => {
      if (surface instanceof HTMLDialogElement && !surface.open && open)
        open = false;
    }}
    ontransitionend={(event: TransitionEvent) => {
      if (event.target !== surface || event.propertyName !== "transform")
        return;
      if (nativeSurface) {
        finishTransition(open, generation);
      } else {
        const current = generation;
        ontransitionend?.(
          new CustomEvent("transitionend", { detail: { open } }),
        );
        finishDivClose(current);
      }
    }}
  >
    {#if !standalone && (slug || decorator)}
      <div
        class={[
          "cf-modal-container-body contents",
          slug &&
            "[&>.cf-ai-label]:absolute [&>.cf-ai-label]:inset-bs-(--cds-modal-ai-label-block-offset) [&>.cf-ai-label]:inset-e-size-lg",
        ]}
      >
        <ModalDecorator wrap={!slug}
          >{@render (slug ?? decorator)?.()}</ModalDecorator
        >
        {@render children?.()}
      </div>
    {:else}
      {@render children?.()}
    {/if}
  </svelte:element>
</div>
