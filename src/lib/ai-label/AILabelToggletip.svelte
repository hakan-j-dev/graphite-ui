<script lang="ts">
  import { setContext, untrack } from "svelte";
  import { addPooledListener, isOutsideClick } from "../portal/portal.js";
  import {
    handleToggletipEscape,
    handleToggletipFocusout,
  } from "../tooltip/toggletip-interaction.js";
  import { positionAILabel } from "./ai-label-position.js";
  import {
    AI_LABEL_CONTEXT,
    normalizeAILabelAlignment,
    type AILabelProps,
    type AILabelContext,
  } from "./ai-label.js";
  import {
    aiLabelSizes,
    aiLabelInlineSizes,
    aiLabelAdditionalSizes,
    aiLabelButtonBase,
    aiLabelInlineButton,
    aiLabelInlineText,
  } from "./ai-label-styles.js";
  const SMALL_ALIGNMENT_OFFSET = -24;
  const CONTENT_POINTER_RESET_MS = 0;
  let {
    aiText = "AI",
    aiTextLabel,
    textLabel,
    size = "xs",
    kind = "default",
    "aria-label": ariaLabel = "Show information",
    slugLabel = "Show information",
    align,
    autoAlign = true,
    autoAlignBoundary,
    alignmentAxisOffset,
    backgroundToken = "layer",
    caret = true,
    border = false,
    dropShadow = false,
    highContrast = true,
    isTabTip = false,
    defaultOpen = false,
    as = "span",
    children,
    onrequestclose,
    onkeydown,
    onblur,
    onfocusout,
    ...rest
  }: Omit<
    AILabelProps,
    | "ref"
    | "class"
    | "revertActive"
    | "revertLabel"
    | "onrevertclick"
    | "AILabelContent"
  > = $props();
  const generated = $props.id();
  const id = `${generated}-content`;
  let open = $state(untrack(() => defaultOpen));
  let root = $state<HTMLElement | null>(null);
  let trigger = $state<HTMLButtonElement | null>(null);
  let content = $state<HTMLElement | null>(null);
  let caretElement = $state<HTMLElement | null>(null);
  const initialAlign = $derived(
    normalizeAILabelAlignment(align ?? (isTabTip ? "bottom-start" : "bottom")),
  );
  let floatingAlign = $state(untrack(() => initialAlign));
  const currentAlign = $derived(
    autoAlign
      ? floatingAlign
      : isTabTip && !["bottom-start", "bottom-end"].includes(initialAlign)
        ? "bottom-start"
        : initialAlign,
  );
  const additionalText = $derived(aiTextLabel || textLabel);
  const label = $derived(
    additionalText
      ? `${aiText} ${additionalText}`
      : `${aiText} ${slugLabel || ariaLabel}`,
  );
  const small = $derived(["mini", "2xs", "xs"].includes(size));
  let contentMouseDown = false;
  let mouseTimer: ReturnType<typeof setTimeout> | undefined;
  const context: AILabelContext = {
    id,
    get open() {
      return open;
    },
    get autoAlign() {
      return autoAlign;
    },
    get align() {
      return currentAlign;
    },
    get caret() {
      return caret;
    },
    get isTabTip() {
      return isTabTip;
    },
    get border() {
      return border;
    },
    get dropShadow() {
      return dropShadow;
    },
    get highContrast() {
      return highContrast;
    },
    get backgroundToken() {
      return backgroundToken;
    },
    setContent(nextContent, nextCaret) {
      content = nextContent;
      caretElement = nextCaret;
    },
  };
  setContext(AI_LABEL_CONTEXT, context);
  const close = () => {
    open = false;
  };
  function keyboard(event: KeyboardEvent) {
    handleToggletipEscape(event, {
      open,
      preventDefault: false,
      close,
      trigger,
    });
  }
  function focusout(event: FocusEvent) {
    handleToggletipFocusout(event, { open, roots: [root], close });
  }
  function ownedCalendar(target: Node) {
    const calendar =
      target instanceof Element && target.closest(".flatpickr-calendar");
    return (
      !!calendar &&
      !!root &&
      [
        ...root.querySelectorAll<
          HTMLInputElement & {
            _flatpickr?: { calendarContainer?: HTMLElement };
          }
        >("input"),
      ].some((input) => input._flatpickr?.calendarContainer === calendar)
    );
  }
  function requestFocusClose(event: FocusEvent) {
    const next = event.relatedTarget;
    if (next === null) {
      if (contentMouseDown) {
        contentMouseDown = false;
        return;
      }
      onrequestclose?.();
    } else if (
      next instanceof Node &&
      !root?.contains(next) &&
      !ownedCalendar(next) &&
      !next.contains(root)
    ) {
      if (!autoAlign || !content?.contains(next)) onrequestclose?.();
    }
  }
  $effect(() => {
    floatingAlign = initialAlign;
    if (!autoAlign || !open || !root || !trigger || !content) return;
    return positionAILabel({
      root,
      reference: trigger,
      floating: content,
      caretElement,
      align: initialAlign,
      boundary: autoAlignBoundary,
      caret,
      isTabTip,
      alignmentAxisOffset:
        alignmentAxisOffset ?? (small ? SMALL_ALIGNMENT_OFFSET : 0),
      inlineStyle: rest.style,
      onplacement: (next) => {
        floatingAlign = next;
      },
    });
  });
  $effect(() => {
    if (!open || !root) return;
    const targetDocument = root.ownerDocument;
    const eventType = "PointerEvent" in window ? "pointerdown" : "mousedown";
    const outside = (event: Event) => {
      if (isOutsideClick(event, root)) close();
    };
    targetDocument.addEventListener(eventType, outside, true);
    return () => targetDocument.removeEventListener(eventType, outside, true);
  });
  $effect(() => {
    const removeBlur = addPooledListener("blur", () => {
      if (open) close();
    });
    const removeClick = addPooledListener("click", (event) => {
      if (
        open &&
        event.target instanceof Node &&
        !root?.contains(event.target) &&
        !ownedCalendar(event.target)
      )
        onrequestclose?.();
    });
    const removeKey = addPooledListener("keydown", (event) => {
      if (
        !open ||
        event.key !== "Escape" ||
        event.defaultPrevented ||
        !(event.target instanceof Element) ||
        event.target.closest(".cf-ai-label-content") !== content
      )
        return;
      onrequestclose?.();
      trigger?.focus();
    });
    return () => {
      removeBlur();
      removeClick();
      removeKey();
      clearTimeout(mouseTimer);
    };
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element
  this={as as "span"}
  bind:this={root}
  {...rest}
  data-open={open || undefined}
  data-align={currentAlign}
  data-auto-align={autoAlign || undefined}
  data-caret={caret || undefined}
  data-border={border || undefined}
  data-high-contrast={highContrast || undefined}
  class={[
    "cf-ai-label-toggletip inline-block [--cds-popover-offset:var(--cds-ai-label-popover-offset)]",
    !autoAlign && "relative",
  ]}
  onkeydown={(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    onkeydown?.(event);
    if (!event.defaultPrevented) keyboard(event);
  }}
  onfocusout={(
    event: FocusEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    requestFocusClose(event);
    if (onfocusout) onfocusout(event);
    else if (onblur) onblur(event);
    focusout(event);
  }}
  onmousedown={(
    event: MouseEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    contentMouseDown = !!content?.contains(event.target as Node);
    if (contentMouseDown)
      mouseTimer = setTimeout(() => {
        contentMouseDown = false;
      }, CONTENT_POINTER_RESET_MS);
    rest.onmousedown?.(event);
  }}
>
  <button
    bind:this={trigger}
    type="button"
    aria-expanded={open}
    aria-controls={id}
    aria-describedby={open ? id : undefined}
    aria-label={kind === "inline" ? "" : label}
    data-ai-label-kind={kind}
    data-ai-label-size={size}
    class={[
      aiLabelButtonBase,
      kind === "inline"
        ? [aiLabelInlineButton, aiLabelInlineSizes[size]]
        : aiLabelSizes[size],
      kind === "default" &&
        "border-border-inverse focus:shadow-[inset_0_0_0_1px_var(--cds-focus)] hover:bg-border-inverse hover:text-text-inverse hover:active:shadow-[inset_0_0_0_1px_var(--cds-focus),inset_0_0_0_2px_var(--cds-focus-inset)]",
      kind === "inline" && !additionalText && "border-transparent",
      (size === "mini" || size === "2xs") &&
        "after:absolute after:block after:size-06 after:content-['']",
      kind !== "inline" &&
        (size === "mini" || size === "2xs") &&
        "[&[data-ai-label-kind]:hover:active]:shadow-[inset_0_0_0_1px_var(--cds-focus-inset)]",
      kind === "inline" && "group/ai-label",
      kind === "inline" &&
        additionalText &&
        "cf-ai-label__button--inline-with-content border-border-inverse py-01 px-03 focus:shadow-[inset_0_0_0_1px_var(--cds-focus)] [&[data-ai-label-kind]:hover:focus]:shadow-[inset_0_0_0_1px_var(--cds-focus)]",
    ]}
    onclick={() => {
      open = !open;
    }}
  >
    <span
      class={[
        "cf-ai-label__text relative",
        kind === "inline" && aiLabelInlineText,
        kind === "inline" &&
          (size === "lg" || size === "xl"
            ? "ps-04 before:size-03"
            : "ps-03 before:size-02"),
      ]}>{aiText}</span
    >
    {#if kind === "inline" && additionalText}
      <span
        class={[
          "cf-ai-label__additional-text ps-02",
          aiLabelAdditionalSizes[size],
        ]}>{additionalText}</span
      >
    {/if}
  </button>
  {@render children?.()}
</svelte:element>
