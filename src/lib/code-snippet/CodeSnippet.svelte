<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLButtonAttributes } from "svelte/elements";
  import type { CopyAction, CopyIcon } from "../copy-button/copy.js";
  import type { CodeSnippetType } from "./code-snippet.js";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "../portal/floating-position.js";
  export type CodeSnippetProps = Omit<
    HTMLAttributes<HTMLElement>,
    "children" | "oncopy"
  > &
    Pick<
      HTMLButtonAttributes,
      | "name"
      | "value"
      | "form"
      | "formaction"
      | "formenctype"
      | "formmethod"
      | "formnovalidate"
      | "formtarget"
    > & {
      type?: CodeSnippetType;
      code?: string;
      copy?: CopyAction;
      expanded?: boolean;
      hideCopyButton?: boolean;
      disabled?: boolean;
      wrapText?: boolean;
      light?: boolean;
      skeleton?: boolean;
      copyButtonDescription?: string;
      copyLabel?: string;
      codeLabel?: string;
      feedback?: string;
      errorFeedback?: string;
      feedbackTimeout?: number;
      feedbackIcon?: CopyIcon;
      showLessText?: string;
      showMoreText?: string;
      showMoreLess?: boolean;
      maxCollapsedNumberOfRows?: number;
      maxExpandedNumberOfRows?: number;
      minCollapsedNumberOfRows?: number;
      minExpandedNumberOfRows?: number;
      ref?: HTMLPreElement | null;
      copyRef?: HTMLButtonElement | null;
      portalTooltip?: boolean;
      tooltipPosition?: FloatingDirection;
      tooltipAlignment?: FloatingAlignment;
      children?: Snippet;
      oncopy?: (event: CustomEvent<null>) => void;
      oncopyerror?: (event: CustomEvent<{ error: unknown }>) => void;
      onexpand?: (event: CustomEvent<null>) => void;
      oncollapse?: (event: CustomEvent<null>) => void;
      onmouseentercopybutton?: (event: CustomEvent<MouseEvent>) => void;
      onmouseleavecopybutton?: (event: CustomEvent<MouseEvent>) => void;
    };
</script>

<script lang="ts">
  import { onDestroy, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import CopyButton from "../copy-button/CopyButton.svelte";
  import CopyFeedback from "../copy-button/CopyFeedback.svelte";
  import CodeSnippetSkeleton from "./CodeSnippetSkeleton.svelte";
  import PortalTooltip from "../tooltip/PortalTooltip.svelte";
  import { observeModalClose } from "../portal/portal.js";
  import { iconTooltipPortalGaps } from "../tooltip/tooltip.js";
  import {
    COPY_FEEDBACK_TIMEOUT_MS,
    copyText,
    createCopyFeedbackState,
    type CopyFeedbackSnapshot,
  } from "../copy-button/copy.js";
  import {
    codeSnippetFocus,
    codeSnippetRootClass,
    codeSnippetHorizontalMask,
    codeSnippetMultiMask,
    snippetHeight,
    snippetCanExpand,
    snippetScrollState,
  } from "./code-snippet.js";

  let {
    type = "single",
    code,
    copy = copyText,
    expanded = $bindable(false),
    hideCopyButton = false,
    disabled = false,
    wrapText = false,
    light = false,
    skeleton = false,
    copyButtonDescription,
    copyLabel = "Copy code",
    codeLabel = "Code snippet",
    feedback = "Copied to clipboard",
    errorFeedback = "Failed to copy",
    feedbackTimeout = COPY_FEEDBACK_TIMEOUT_MS,
    feedbackIcon,
    showLessText = "Show less",
    showMoreText = "Show more",
    showMoreLess = true,
    maxCollapsedNumberOfRows = 15,
    maxExpandedNumberOfRows = 0,
    minCollapsedNumberOfRows = 3,
    minExpandedNumberOfRows = 16,
    id,
    ref = $bindable<HTMLPreElement | null>(null),
    copyRef = $bindable<HTMLButtonElement | null>(null),
    portalTooltip,
    tooltipPosition = "bottom",
    tooltipAlignment = "center",
    children,
    class: className,
    style,
    onclick,
    onanimationend,
    onmouseover,
    onmouseenter,
    onmouseleave,
    oncopy,
    oncopyerror,
    onexpand,
    oncollapse,
    onmouseentercopybutton,
    onmouseleavecopybutton,
    "aria-label": ariaLabel,
    ...rest
  }: CodeSnippetProps = $props();
  const generatedId = $props.id();
  const codeId = $derived(id ?? generatedId);
  const effectivePortal = $derived(portalTooltip ?? true);
  const gaps = $derived(
    iconTooltipPortalGaps(tooltipPosition, tooltipAlignment),
  );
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
  let inlineCode = $state<HTMLElement | null>(null);
  let container = $state<HTMLDivElement | null>(null);
  let exceeds = $state(false);
  let topFade = $state(false);
  let bottomFade = $state(false);
  let alive = true;
  let previousExpanded = untrack(() => expanded);
  const height = $derived(
    snippetHeight(
      type,
      expanded,
      minCollapsedNumberOfRows,
      maxCollapsedNumberOfRows,
      minExpandedNumberOfRows,
      maxExpandedNumberOfRows,
    ),
  );
  const showExpand = $derived(showMoreLess && type === "multi" && exceeds);
  const inlineClass = $derived([
    "cf-code-snippet cf-code-snippet-inline relative m-0 p-0 border border-transparent rounded-04 bg-layer text-text-primary cursor-pointer focus:border-focus focus:outline-none forced-colors:focus:text-[Highlight] forced-colors:focus:outline-1 forced-colors:focus:outline-[Highlight]",
    hideCopyButton ? "inline-block" : "inline",
    hideCopyButton && !light
      ? "[@media(any-hover:hover)]:hover:cursor-auto"
      : "[@media(any-hover:hover)]:[&:hover:where(:not(:active,:disabled))]:bg-layer-hover",
    "[&:where(:not(:disabled)):active]:bg-layer-active disabled:text-text-disabled disabled:cursor-not-allowed disabled:bg-layer disabled:border-transparent",
    className,
  ]);
  function getCopyText() {
    return code !== undefined
      ? code
      : type === "inline"
        ? (inlineCode?.textContent?.trim() ?? "")
        : (ref?.textContent ?? "");
  }
  function copySnippet() {
    return copy(getCopyText());
  }
  function measureHeight() {
    if (!ref || type !== "multi" || !showMoreLess) return;
    const computed = getComputedStyle(ref);
    const full =
      ref.getBoundingClientRect().height -
      Number.parseFloat(computed.paddingTop) -
      Number.parseFloat(computed.paddingBottom);
    if (full <= 0) return;
    exceeds = snippetCanExpand(
      full,
      maxCollapsedNumberOfRows,
      maxExpandedNumberOfRows,
    );
    if (!exceeds && expanded) expanded = false;
  }
  function updateScroll() {
    if (!container || type !== "multi") return;
    const scrollState = snippetScrollState(
      container.scrollTop,
      container.scrollHeight,
      container.clientHeight,
    );
    topFade = scrollState.top;
    bottomFade = scrollState.bottom;
  }
  async function inlineCopy() {
    try {
      await copyFeedback.onClick(
        async () => {
          await copy(getCopyText());
          if (alive) oncopy?.(new CustomEvent("copy", { detail: null }));
        },
        feedbackTimeout,
        effectivePortal,
      );
    } catch (error) {
      if (alive)
        oncopyerror?.(new CustomEvent("copy:error", { detail: { error } }));
    }
  }
  function copyEnter(event: MouseEvent) {
    onmouseentercopybutton?.(
      new CustomEvent("mouseenter:copy-button", { detail: event }),
    );
  }
  function copyLeave(event: MouseEvent) {
    onmouseleavecopybutton?.(
      new CustomEvent("mouseleave:copy-button", { detail: event }),
    );
  }
  $effect(() => {
    if (type !== "multi" || !ref || !container) {
      exceeds = false;
      topFade = false;
      bottomFade = false;
      return;
    }
    void maxCollapsedNumberOfRows;
    void maxExpandedNumberOfRows;
    void showMoreLess;
    const observer = new ResizeObserver(() => {
      measureHeight();
      updateScroll();
    });
    if (showMoreLess) observer.observe(ref);
    else exceeds = false;
    observer.observe(container);
    untrack(() => {
      measureHeight();
      updateScroll();
    });
    return () => observer.disconnect();
  });
  $effect.pre(() => {
    if (type !== "multi" || previousExpanded === expanded) return;
    previousExpanded = expanded;
    untrack(() =>
      (expanded ? onexpand : oncollapse)?.(
        new CustomEvent(expanded ? "expand" : "collapse", { detail: null }),
      ),
    );
  });
  $effect(() => {
    const node = copyRef || ref;
    if (effectivePortal && node)
      return observeModalClose(node, () => copyFeedback.dismiss());
  });
  onDestroy(() => {
    alive = false;
    copyFeedback.cleanup();
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if skeleton}
  <CodeSnippetSkeleton
    {type}
    {...rest}
    class={className}
    {style}
    {onclick}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
    aria-label={ariaLabel}
  />
{:else if type === "inline"}
  {#if hideCopyButton}
    <span {...rest} class={inlineClass} {style} aria-label={ariaLabel}>
      <code id={codeId} class="type-code-01 px-03 whitespace-pre">
        {#if children}{@render children()}{:else}{code}{/if}
      </code>
    </span>
  {:else}
    <button
      bind:this={copyRef}
      type="button"
      {disabled}
      aria-live="polite"
      aria-busy={feedbackState.copyPending || undefined}
      aria-label={ariaLabel ?? copyLabel}
      aria-describedby={codeId}
      {...rest}
      class={inlineClass}
      {style}
      data-feedback-open={feedbackState.feedbackOpen || undefined}
      data-feedback-error={feedbackState.isError || undefined}
      onclick={(event) => {
        onclick?.(event);
        void inlineCopy();
      }}
      onanimationend={(event) => {
        onanimationend?.(event);
        copyFeedback.onAnimationEnd(event);
      }}
      {onmouseover}
      onmouseenter={(event) => {
        onmouseenter?.(event);
        copyEnter(event);
      }}
      onmouseleave={(event) => {
        onmouseleave?.(event);
        copyLeave(event);
      }}
    >
      <code
        bind:this={inlineCode}
        id={codeId}
        class="type-code-01 px-03 whitespace-pre"
      >
        {#if children}{@render children()}{:else}{code}{/if}
      </code>
      {#if !effectivePortal}<CopyFeedback
          animation={feedbackState.animation}
          text={feedbackText}
        />{/if}
    </button>
    {#if effectivePortal}<PortalTooltip
        anchor={copyRef}
        open={feedbackState.feedbackOpen}
        text={feedbackText}
        direction={tooltipPosition}
        intrinsicAlign={tooltipAlignment}
        {...gaps}
      />{/if}
  {/if}
{:else}
  <div
    role="presentation"
    {...rest}
    class={[
      codeSnippetRootClass,
      type === "single"
        ? ["flex items-center block-08", hideCopyButton ? "p-0" : "pe-08"]
        : "flex p-05",
      disabled
        ? "text-text-disabled [&_svg]:fill-icon-disabled"
        : "text-text-primary",
      className,
    ]}
    {style}
    style:--code-snippet-duration={resolveDuration("moderate-01")}
    style:--code-snippet-expand-duration={resolveDuration("moderate-02")}
    style:--code-snippet-easing={motion("standard", "productive")}
    data-type={type}
    data-light={light || undefined}
    data-expanded={expanded || undefined}
    {onmouseover}
    {onmouseenter}
    {onmouseleave}
  >
    <div
      bind:this={container}
      id={codeId}
      role="textbox"
      tabindex={disabled ? undefined : 0}
      aria-readonly="true"
      aria-multiline={type === "multi" ? "true" : undefined}
      aria-label={ariaLabel ?? codeLabel}
      class={[
        "cf-code-container relative min-inline-0 pointer-events-auto",
        type === "single"
          ? [
              "flex items-center block-full overflow-x-auto ps-05",
              codeSnippetFocus,
              codeSnippetHorizontalMask,
            ]
          : [
              "order-1 inline-full min-block-full max-block-full overflow-y-auto [transition:max-height_var(--code-snippet-duration)_var(--code-snippet-easing)] motion-reduce:transition-none focus-within:outline-2 focus-within:outline-solid focus-within:outline-focus focus-within:outline-offset-0 [@media_screen_and_(prefers-contrast)]:focus-within:outline-dotted",
              expanded && "pb-05",
              codeSnippetMultiMask,
              topFade
                ? "[--cf-code-fade-top:transparent,currentColor_var(--cds-spacing-05)]"
                : "[--cf-code-fade-top:currentColor,currentColor]",
              bottomFade
                ? "[--cf-code-fade-bottom:transparent,currentColor_var(--cds-spacing-05)]"
                : "[--cf-code-fade-bottom:currentColor,currentColor]",
            ],
      ]}
      style:min-height={height.minHeight}
      style:max-height={height.maxHeight}
      style:overflow-y={type === "multi" && !showMoreLess ? "auto" : undefined}
      data-fade-top={topFade || undefined}
      data-fade-bottom={bottomFade || undefined}
      onscroll={updateScroll}
    >
      <pre
        bind:this={ref}
        class={[
          "type-code-01 m-0 border-0 p-0",
          type === "single"
            ? "pe-07 whitespace-pre"
            : [
                "overflow-auto pb-06 focus:outline-none",
                hideCopyButton ? "pe-0" : "pe-06",
                wrapText
                  ? "whitespace-pre-wrap wrap-break-word"
                  : "whitespace-pre",
              ],
        ]}><code class={["type-code-01", type === "multi" && "overflow-hidden"]}
          >{#if children}{@render children()}{:else}{code}{/if}</code
        ></pre>
    </div>
    {#if !hideCopyButton}
      <CopyButton
        bind:ref={copyRef}
        copy={copySnippet}
        {disabled}
        {feedback}
        {errorFeedback}
        {feedbackTimeout}
        {feedbackIcon}
        iconDescription={copyButtonDescription}
        portalTooltip={effectivePortal}
        {tooltipPosition}
        {tooltipAlignment}
        size={type === "multi" ? "sm" : "md"}
        class={[
          "absolute!",
          type === "single"
            ? "inset-bs-0 inset-e-0"
            : "inset-bs-03 inset-e-03 z-10",
          disabled &&
            "cursor-not-allowed! bg-layer! [&_svg]:fill-icon-disabled!",
        ]}
        {onclick}
        {oncopy}
        {oncopyerror}
        {onanimationend}
        onmouseenter={copyEnter}
        onmouseleave={copyLeave}
      />
    {/if}
    {#if showExpand}
      <button
        type="button"
        {disabled}
        aria-expanded={expanded}
        aria-controls={codeId}
        class={[
          "cf-code-expand type-body-compact-01 absolute z-10 inline-flex items-center justify-center px-05 py-03 border-0 m-0 rounded-00 block-size-sm inset-be-0 inset-e-0 bg-layer text-text-primary cursor-pointer [@media(any-hover:hover)]:[&:hover:where(:not(:active,:disabled))]:bg-layer-hover [&:where(:not(:disabled)):active]:bg-layer-active disabled:cursor-not-allowed disabled:text-text-disabled focus:border-transparent",
          codeSnippetFocus,
        ]}
        onclick={() => {
          expanded = !expanded;
        }}
      >
        <span class="relative -inset-bs-px"
          >{expanded ? showLessText : showMoreText}</span
        >
        <ChevronDown
          aria-hidden="true"
          class={[
            "inline-icon-01 block-icon-01 ms-03 mt-0 motion-reduce:transition-none forced-colors:fill-[ButtonText]",
            disabled ? "fill-icon-disabled" : "fill-icon-primary",
            expanded
              ? "rotate-180 [transition:transform_var(--code-snippet-expand-duration)]"
              : "rotate-0 [transition:transform_var(--code-snippet-duration)_var(--code-snippet-easing)]",
          ]}
        />
      </button>
    {/if}
  </div>
{/if}
