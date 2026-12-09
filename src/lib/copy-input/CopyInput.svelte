<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
  import type { CopyAction, CopyIcon } from "../copy-button/copy.js";
  import type {
    FloatingAlignment,
    FloatingDirection,
  } from "../portal/floating-position.js";
  type WrapperEvents = Pick<
    HTMLAttributes<HTMLDivElement>,
    "onclick" | "onmouseover" | "onmouseenter" | "onmouseleave"
  >;
  export type CopyInputProps = Omit<
    HTMLInputAttributes,
    "children" | "type" | "size" | "value" | "oncopy" | keyof WrapperEvents
  > &
    WrapperEvents & {
      value?: string;
      type?: "text" | "password";
      revealMode?: "focus" | "hover-focus";
      selectOnFocus?: boolean;
      size?: "sm" | "xl";
      light?: boolean;
      inline?: boolean;
      fluid?: boolean;
      labelText?: string;
      hideLabel?: boolean;
      helperText?: string;
      ref?: HTMLInputElement | null;
      feedback?: string;
      errorFeedback?: string;
      feedbackIcon?: CopyIcon;
      feedbackTimeout?: number;
      iconDescription?: string;
      copy?: CopyAction;
      portalTooltip?: boolean;
      tooltipPosition?: FloatingDirection;
      tooltipAlignment?: FloatingAlignment;
      labelChildren?: Snippet;
      oncopy?: (event: CustomEvent<null>) => void;
      oncopyerror?: (event: CustomEvent<{ error: unknown }>) => void;
      onmouseentercopybutton?: (event: CustomEvent<MouseEvent>) => void;
      onmouseleavecopybutton?: (event: CustomEvent<MouseEvent>) => void;
    };
</script>

<script lang="ts">
  import { getContext, tick } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import CopyButton from "../copy-button/CopyButton.svelte";
  import { COPY_FEEDBACK_TIMEOUT_MS, copyText } from "../copy-button/copy.js";
  import { buildFieldIds } from "../internal/field-status.js";
  import {
    textInputClasses,
    textInputMotion,
  } from "../text-input/text-input.js";

  let {
    value = $bindable(""),
    type = "text",
    revealMode,
    selectOnFocus = false,
    size,
    light = false,
    disabled = false,
    inline = false,
    fluid = false,
    labelText = "",
    hideLabel = false,
    helperText = "",
    id,
    name,
    ref = $bindable<HTMLInputElement | null>(null),
    feedback = "Copied!",
    errorFeedback = "Failed to copy",
    feedbackIcon,
    feedbackTimeout = COPY_FEEDBACK_TIMEOUT_MS,
    iconDescription = "Copy to clipboard",
    copy = copyText,
    portalTooltip,
    tooltipPosition = "bottom",
    tooltipAlignment = "end",
    labelChildren,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    onfocus,
    onblur,
    oncopy,
    oncopyerror,
    onmouseentercopybutton,
    onmouseleavecopybutton,
    class: className,
    style,
    ...rest
  }: CopyInputProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const ids = $derived(buildFieldIds(fieldId));
  const context = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const isFluid = $derived(!inline && (fluid || !!context?.isFluid));
  let focused = $state(false);
  let hovered = $state(false);
  const revealed = $derived(
    revealMode === "hover-focus"
      ? focused || hovered
      : revealMode === "focus"
        ? focused
        : false,
  );
  const inputType = $derived(
    type === "password" && !revealed ? "password" : "text",
  );
  const wrapperEvents = $derived({
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
  });
  const labelClasses = $derived([
    "cf-copy-input-label type-label-01 align-baseline [fieldset[disabled]_&]:text-text-disabled",
    hideLabel
      ? "sr-only"
      : isFluid
        ? [
            "absolute z-1 m-0 flex block-05 items-center inset-bs-(--cds-fluid-text-input-label-offset) inset-s-05 whitespace-nowrap scrollbar-none [&::-webkit-scrollbar]:hidden",
            labelChildren ? "overflow-visible" : "overflow-x-scroll",
          ]
        : inline
          ? "m-0 inline-block flex-initial wrap-break-word [word-break:break-word]"
          : "mb-03 inline-block",
    disabled ? "text-text-disabled" : "text-text-secondary",
  ]);
  const helperClasses = $derived([
    "type-helper-text-01 inline-full [fieldset[disabled]_&]:text-text-disabled",
    inline ? "m-0" : "mt-02",
    disabled ? "text-text-disabled" : "text-text-helper",
  ]);
  const fieldClasses = $derived(
    textInputClasses({
      size,
      light,
      disabled: disabled ?? false,
      fluid: isFluid,
      paddingClass:
        size === "sm"
          ? "pe-size-sm"
          : size === "xl"
            ? "pe-size-lg"
            : "pe-size-md",
    }),
  );
  function focus(
    event: FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onfocus?.(event);
    focused = true;
    if (selectOnFocus && !disabled)
      void tick().then(() => {
        if (focused && !disabled) ref?.select();
      });
  }
  function blur(
    event: FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onblur?.(event);
    focused = false;
  }
</script>

{#snippet label()}
  <label for={fieldId} class={labelClasses}
    >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
  >
{/snippet}

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...wrapperEvents}
  class={[
    "cf-copy-input type-body-compact-01 flex flex-auto min-inline-0 items-start",
    inline ? "flex-row flex-nowrap items-center" : "flex-col",
    isFluid && [
      "relative block-full",
      textInputMotion,
      light ? "bg-field-02" : "bg-field",
    ],
  ]}
  data-fluid={isFluid || undefined}
  data-inline={inline || undefined}
  data-light={light || undefined}
  style:--input-motion-duration={resolveDuration("fast-01")}
  style:--input-motion-easing={motion("standard", "productive")}
>
  {#if inline}
    <div
      class="cf-copy-input-label-helper me-03 flex-initial flex-col max-inline-(--cds-text-input-inline-label-max-width) wrap-break-word"
    >
      {#if labelText || labelChildren}{@render label()}{/if}
      {#if helperText}<div id={ids.helperId} class={helperClasses}>
          {helperText}
        </div>{/if}
    </div>
  {:else if labelText || labelChildren}{@render label()}{/if}
  <div
    class={[
      "cf-copy-input-outer flex inline-full min-inline-0 flex-col items-start",
      inline ? "flex-8" : "flex-auto",
    ]}
  >
    <div
      class={[
        "cf-copy-input-field relative flex inline-full [&>.cf-copy-button]:absolute [&>.cf-copy-button]:bg-transparent [&>.cf-copy-button:hover]:bg-transparent [&>.cf-copy-button:active]:bg-transparent [&>.cf-copy-button]:outline-2 [&>.cf-copy-button]:outline-solid [&>.cf-copy-button]:-outline-offset-2 [&>.cf-copy-button]:outline-transparent [&>.cf-copy-button:focus]:outline-focus [@media_screen_and_(prefers-contrast)]:[&>.cf-copy-button:focus]:outline-dotted [&>.cf-copy-button_svg]:fill-icon-secondary [&>.cf-copy-button:focus_svg]:fill-icon-primary [@media(any-hover:hover)]:[&>.cf-copy-button:hover_svg]:fill-icon-primary [&>.cf-copy-button:disabled]:cursor-not-allowed [&>.cf-copy-button:disabled_svg]:fill-icon-disabled forced-colors:[&>.cf-copy-button_svg]:fill-[ButtonText]",
        isFluid
          ? "[&>.cf-copy-button]:block-size-sm [&>.cf-copy-button]:inline-size-sm [&>.cf-copy-button]:inset-bs-(--cds-fluid-password-input-toggle-offset) [&>.cf-copy-button]:inset-e-03"
          : [
              "[&>.cf-copy-button]:block-full [&>.cf-copy-button]:inset-e-0",
              size === "sm"
                ? "[&>.cf-copy-button]:inline-size-sm"
                : size === "xl"
                  ? "[&>.cf-copy-button]:inline-size-lg"
                  : "[&>.cf-copy-button]:inline-size-md",
            ],
      ]}
    >
      <input
        bind:this={ref}
        readonly
        type={inputType}
        {value}
        {disabled}
        id={fieldId}
        {name}
        aria-describedby={helperText && !isFluid ? ids.helperId : undefined}
        {...rest}
        class={[
          fieldClasses,
          "text-ellipsis whitespace-nowrap overflow-hidden",
          className,
        ]}
        {style}
        onfocus={focus}
        onblur={blur}
        onmouseenter={() => {
          hovered = true;
        }}
        onmouseleave={() => {
          hovered = false;
        }}
      />
      {#if isFluid}<hr class="hidden" />{/if}
      <CopyButton
        text={value}
        {feedback}
        {errorFeedback}
        {feedbackIcon}
        {feedbackTimeout}
        {iconDescription}
        {portalTooltip}
        {tooltipPosition}
        {tooltipAlignment}
        {disabled}
        {copy}
        {oncopy}
        {oncopyerror}
        onmouseenter={(event) =>
          onmouseentercopybutton?.(
            new CustomEvent("mouseenter:copy-button", { detail: event }),
          )}
        onmouseleave={(event) =>
          onmouseleavecopybutton?.(
            new CustomEvent("mouseleave:copy-button", { detail: event }),
          )}
      />
    </div>
    {#if !inline && !isFluid && helperText}<div
        id={ids.helperId}
        class={helperClasses}
      >
        {helperText}
      </div>{/if}
  </div>
</div>
