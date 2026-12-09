<script lang="ts" module>
  import type { HTMLButtonAttributes } from "svelte/elements";
  import type { CopyAction, CopyIcon } from "./copy.js";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "../portal/floating-position.js";

  export type CopyButtonProps = Omit<
    HTMLButtonAttributes,
    "children" | "oncopy"
  > & {
    feedback?: string;
    errorFeedback?: string;
    feedbackTimeout?: number;
    feedbackIcon?: CopyIcon;
    iconDescription?: string;
    kind?: "primary" | "ghost";
    size?: "sm" | "md" | "lg" | "xl";
    text?: string;
    copy?: CopyAction;
    portalTooltip?: boolean;
    tooltipPosition?: FloatingDirection;
    tooltipAlignment?: FloatingAlignment;
    ref?: HTMLButtonElement | null;
    oncopy?: (event: CustomEvent<null>) => void;
    oncopyerror?: (event: CustomEvent<{ error: unknown }>) => void;
    onanimationcancel?: (event: AnimationEvent) => void;
  };
</script>

<script lang="ts">
  import { onDestroy } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import Copy from "carbon-icons-svelte/lib/Copy.svelte";
  import PortalTooltip from "../tooltip/PortalTooltip.svelte";
  import CopyFeedback from "./CopyFeedback.svelte";
  import {
    activeButtonTooltip,
    createTooltipHandoff,
    iconTooltipPortalGaps,
  } from "../tooltip/tooltip.js";
  import { observeModalClose } from "../portal/portal.js";
  import {
    COPY_FEEDBACK_TIMEOUT_MS,
    copyText,
    createCopyFeedbackState,
    copyButtonSizeClasses,
    type CopyFeedbackSnapshot,
  } from "./copy.js";

  let {
    feedback = "Copied!",
    errorFeedback = "Failed to copy",
    feedbackTimeout = COPY_FEEDBACK_TIMEOUT_MS,
    feedbackIcon: FeedbackIcon,
    iconDescription = "Copy to clipboard",
    kind = "primary",
    size = "md",
    text,
    copy = copyText,
    portalTooltip,
    tooltipPosition = "bottom",
    tooltipAlignment = "center",
    ref = $bindable<HTMLButtonElement | null>(null),
    type = "button",
    disabled = false,
    class: className,
    style,
    onclick,
    onanimationend,
    onmouseenter,
    onmouseleave,
    onfocus,
    onblur,
    oncopy,
    oncopyerror,
    ...rest
  }: CopyButtonProps = $props();

  let feedbackState = $state<CopyFeedbackSnapshot>({
    animation: undefined,
    feedbackOpen: false,
    copyPending: false,
    isError: false,
  });
  const copyFeedback = createCopyFeedbackState((value) => {
    feedbackState = value;
  });
  const feedbackText = $derived(
    feedbackState.isError ? errorFeedback : feedback,
  );
  const feedbackPortalled = $derived(
    (portalTooltip ?? true) ||
      tooltipPosition !== "bottom" ||
      tooltipAlignment !== "center",
  );
  const tooltipId = {};
  const handoff = createTooltipHandoff({
    activeTooltip: activeButtonTooltip,
    getId: () => tooltipId,
  });
  let hovered = $state(false);
  let focused = $state(false);
  let alive = true;
  const inlineFeedback = $derived(
    !feedbackPortalled &&
      (feedbackState.feedbackOpen || feedbackState.copyPending),
  );
  const hoverActive = $derived(
    !inlineFeedback &&
      (hovered || focused) &&
      $activeButtonTooltip === tooltipId,
  );
  const tooltipOpen = $derived(
    hoverActive || (feedbackPortalled && feedbackState.feedbackOpen),
  );
  const tooltipText = $derived(
    feedbackState.feedbackOpen ? feedbackText : iconDescription,
  );
  const gaps = $derived(
    iconTooltipPortalGaps(tooltipPosition, tooltipAlignment),
  );

  function enter() {
    handoff.scheduleEnter(() => {
      hovered = true;
    });
  }
  function leave() {
    handoff.scheduleLeave(() => {
      hovered = false;
      if (!focused) handoff.release();
    });
  }
  function focus() {
    focused = true;
    handoff.claim();
  }
  function blur() {
    focused = false;
    if (!hovered) handoff.release();
  }
  function dismissFeedback() {
    copyFeedback.dismiss();
    handoff.cancel();
    hovered = false;
    focused = false;
    handoff.release();
  }
  async function handleCopy() {
    try {
      await copyFeedback.onClick(
        async () => {
          if (copy !== copyText || text !== undefined) {
            await copy(text ?? "");
            if (alive) oncopy?.(new CustomEvent("copy", { detail: null }));
          }
        },
        feedbackTimeout,
        feedbackPortalled,
      );
    } catch (error) {
      if (alive)
        oncopyerror?.(new CustomEvent("copy:error", { detail: { error } }));
    }
  }
  $effect(() => {
    if (ref) return observeModalClose(ref, dismissFeedback);
  });
  onDestroy(() => {
    alive = false;
    copyFeedback.cleanup();
    handoff.cancel();
    handoff.release();
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<button
  bind:this={ref}
  {type}
  {disabled}
  aria-live="polite"
  aria-busy={feedbackState.copyPending || undefined}
  aria-label={iconDescription}
  {...rest}
  class={[
    "cf-copy-button type-copy-button relative flex items-center justify-center m-0 p-0 border-0 rounded-00 cursor-pointer focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus:outline-dotted [&_svg]:fill-icon-primary forced-colors:[&_svg]:fill-[ButtonText]",
    copyButtonSizeClasses[size],
    kind === "ghost"
      ? "bg-transparent [@media(any-hover:hover)]:[&:hover:where(:not(:active))]:bg-background-hover active:bg-background-active"
      : "bg-layer [@media(any-hover:hover)]:[&:hover:where(:not(:active))]:bg-layer-hover active:bg-layer-active",
    size === "lg" || size === "xl"
      ? "[&_svg]:inline-icon-02 [&_svg]:block-icon-02"
      : "[&_svg]:inline-icon-01 [&_svg]:block-icon-01",
    "[&_svg]:[transition:fill_var(--copy-icon-duration)_var(--copy-icon-easing)] motion-reduce:[&_svg]:transition-none",
    className,
  ]}
  {style}
  style:--copy-icon-duration={resolveDuration("fast-01")}
  style:--copy-icon-easing={motion("standard", "productive")}
  data-kind={kind}
  data-size={size}
  data-feedback-open={feedbackState.feedbackOpen || undefined}
  data-feedback-error={feedbackState.isError || undefined}
  data-feedback-animation={feedbackState.animation}
  onclick={(event) => {
    onclick?.(event);
    void handleCopy();
  }}
  onanimationend={(event) => {
    onanimationend?.(event);
    copyFeedback.onAnimationEnd(event);
  }}
  onmouseenter={(event) => {
    onmouseenter?.(event);
    enter();
  }}
  onmouseleave={(event) => {
    onmouseleave?.(event);
    leave();
  }}
  onfocus={(event) => {
    onfocus?.(event);
    focus();
  }}
  onblur={(event) => {
    onblur?.(event);
    blur();
  }}
>
  {#if FeedbackIcon && feedbackState.feedbackOpen}<FeedbackIcon
      class="cf-copy-icon"
    />{:else}<Copy class="cf-copy-icon" />{/if}
  {#if !feedbackPortalled}<CopyFeedback
      animation={feedbackState.animation}
      text={feedbackText}
    />{/if}
</button>
{#if ref}
  <PortalTooltip
    anchor={ref}
    open={tooltipOpen}
    text={tooltipText}
    tooltipType="icon"
    direction={tooltipPosition}
    intrinsicAlign={tooltipAlignment}
    {...gaps}
  />
{/if}
