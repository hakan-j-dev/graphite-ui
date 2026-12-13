<script lang="ts" module>
  export type {
    AILabelProps,
    AILabelSize,
    AILabelAlignment,
    AILabelDeprecatedAlignment,
    DeprecatedAlignment,
    NewAlignment,
    Alignment,
  } from "./ai-label.js";
</script>

<script lang="ts">
  import { getContext, setContext } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import Undo from "carbon-icons-svelte/lib/Undo.svelte";
  import Button from "../button/Button.svelte";
  import IconButtonTooltip from "../tooltip/IconButtonTooltip.svelte";
  import AILabelToggletip from "./AILabelToggletip.svelte";
  import {
    AI_LABEL_SIZE_CONTEXT,
    omitAILabelDeclaredContent,
    type AILabelProps,
    type AILabelSizeContext,
  } from "./ai-label.js";
  const REVERT_TOOLTIP_DELAY_MS = 100;
  let {
    ref = $bindable<HTMLDivElement | null>(null),
    class: className,
    revertActive = false,
    revertLabel = "Revert to AI input",
    onrevertclick,
    aiText = "AI",
    aiTextLabel,
    textLabel,
    kind = "default",
    size = "xs",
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
    ...attributes
  }: AILabelProps = $props();
  const rest = $derived(omitAILabelDeclaredContent(attributes));
  const id = $props.id();
  const sizeContext = getContext<AILabelSizeContext | undefined>(
    AI_LABEL_SIZE_CONTEXT,
  );
  // decorator가 강제한 크기는 이 표시만 소비하고 설명 속의 중첩 표시에는 넘기지 않는다.
  setContext<AILabelSizeContext | undefined>(AI_LABEL_SIZE_CONTEXT, undefined);
  const effectiveSize = $derived.by(() => {
    const forcedSize = sizeContext?.size;
    return typeof forcedSize === "function"
      ? forcedSize(kind)
      : (forcedSize ?? size);
  });
  const effectiveKind = $derived(sizeContext?.kind ?? kind);
  const motionStyle = `--ai-label-transition-duration:${resolveDuration("fast-01")};--ai-label-transition-easing:${motion("entrance", "productive")};`;
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  bind:this={ref}
  id={`${id}-AILabel`}
  class={[
    "cf-ai-label flex has-[>.cf-ai-label-toggletip[data-open]]:z-2",
    revertActive &&
      "cf-ai-label--revert transform-[translate(var(--cds-spacing-03),-50%)]",
    className,
  ]}
  style={motionStyle}
>
  {#if revertActive}
    <IconButtonTooltip
      label={revertLabel}
      position="top"
      leaveDelayMs={REVERT_TOOLTIP_DELAY_MS}
      closeOnActivation
      {defaultOpen}
      {highContrast}
      {dropShadow}
      disabled={rest.disabled}
    >
      {#snippet children(trigger)}
        <Button
          {...rest}
          kind="ghost"
          size="small"
          icon={Undo}
          iconDescription={revertLabel}
          hasIconOnly
          hideTooltip
          tabindex={rest.tabindex ?? null}
          aria-pressed={rest["aria-pressed"]}
          aria-labelledby={rest["aria-labelledby"] ??
            trigger["aria-labelledby"]}
          class="items-center pt-0 [&_svg]:m-0"
          onclick={(event) => {
            trigger.onclick();
            rest.onclick?.(event);
            if (!event.defaultPrevented)
              onrevertclick?.(
                event as MouseEvent & {
                  currentTarget: EventTarget & HTMLButtonElement;
                },
              );
          }}
          onfocus={(event) => {
            trigger.onfocus();
            rest.onfocus?.(event);
          }}
          onblur={(event) => {
            trigger.onblur();
            rest.onblur?.(event);
          }}
          onmouseenter={(event) => {
            trigger.onmouseenter();
            rest.onmouseenter?.(event);
          }}
          onmouseleave={(event) => {
            trigger.onmouseleave();
            rest.onmouseleave?.(event);
          }}
          onmousedown={(event) => {
            trigger.onmousedown();
            rest.onmousedown?.(event);
          }}
          onmousemove={(event) => {
            trigger.onmousemove(event);
            rest.onmousemove?.(event);
          }}
          ontouchstart={(event) => {
            trigger.ontouchstart();
            rest.ontouchstart?.(event);
          }}
          onkeydown={(event) => {
            trigger.onkeydown(event);
            rest.onkeydown?.(event);
          }}
        />
      {/snippet}
    </IconButtonTooltip>
  {:else}
    <AILabelToggletip
      {...rest}
      {aiText}
      {aiTextLabel}
      {textLabel}
      kind={effectiveKind}
      size={effectiveSize}
      aria-label={ariaLabel}
      {slugLabel}
      {align}
      {autoAlign}
      {autoAlignBoundary}
      {alignmentAxisOffset}
      {backgroundToken}
      {caret}
      {border}
      {dropShadow}
      {highContrast}
      {isTabTip}
      {defaultOpen}
      {as}
      {onrequestclose}
      {children}
    />
  {/if}
</div>
