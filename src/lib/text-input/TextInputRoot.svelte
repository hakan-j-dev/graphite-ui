<script lang="ts">
  import { getContext, onDestroy, tick } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import EditOff from "carbon-icons-svelte/lib/EditOff.svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import View from "../icons/View.svelte";
  import ViewOff from "../icons/ViewOff.svelte";
  import PortalTooltip from "../tooltip/PortalTooltip.svelte";
  import {
    tooltipFade,
    TOOLTIP_LEAVE_DELAY_MS,
    createDelayedSetter,
    dismissTooltipOnEscape,
  } from "../tooltip/tooltip.js";
  import {
    textInputTooltipBodyClasses,
    textInputTooltipCaretClasses,
  } from "./text-input-tooltip.js";
  import {
    buildFieldIds,
    resolveStatusDescribedBy,
    resolveValidationVisibility,
  } from "../internal/field-status.js";
  import { formReset } from "../internal/form-reset.js";
  import { graphemeCount } from "../text-area/text-area.js";
  import InputDecorator from "../internal/InputDecorator.svelte";
  import {
    inputAIFieldClasses,
    textInputAIPositions,
    textInputAIFluidPositions,
    textInputAIStatusPosition,
    textInputGenericDecoration,
  } from "../internal/input-ai-styles.js";
  import {
    textInputClasses,
    textInputFocus,
    textInputMotion,
    type TextInputRootProps,
    type TextInputValue,
  } from "./text-input.js";
  let {
    value = $bindable<TextInputValue>(""),
    ref = $bindable<HTMLInputElement | null>(null),
    password = false,
    passwordType = $bindable<"text" | "password">("password"),
    size,
    placeholder = "",
    light = false,
    disabled = false,
    helperText = "",
    id,
    name,
    labelText = "",
    hideLabel = false,
    maxCount,
    decorator,
    slug,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    inline = false,
    readonly = false,
    fluid = false,
    selectTextOnFocus = false,
    labelChildren,
    hidePasswordLabel = "Hide password",
    showPasswordLabel = "Show password",
    tooltipAlignment = "end",
    tooltipPosition = "bottom",
    portalTooltip,
    type,
    class: className,
    style,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    oninput,
    onchange,
    onnativeinput,
    onnativechange,
    onfocus,
    ...rest
  }: TextInputRootProps = $props();
  const generatedId = $props.id();
  const form = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const insideModal = getContext<unknown>("carbon:Modal");
  const fieldId = $derived(id ?? generatedId);
  const { showInvalid, showWarn } = $derived(
    resolveValidationVisibility({
      invalid,
      warn,
      disabled: !!disabled,
      readonly: !!readonly,
    }),
  );
  const { helperId, errorId, warnId } = $derived(buildFieldIds(fieldId));
  const isFluid = $derived(!inline && (fluid || !!form?.isFluid));
  const effectivePortal = $derived(portalTooltip ?? !!insideModal);
  const status = $derived(showInvalid || showWarn);
  const decoration = $derived(password ? undefined : (slug ?? decorator));
  const tooltipLabel = $derived(
    passwordType === "text" ? hidePasswordLabel : showPasswordLabel,
  );
  let toggleRef = $state<HTMLButtonElement | null>(null);
  const delayTooltip = createDelayedSetter();
  onDestroy(delayTooltip.cancel);
  let tooltipHovered = $state(false);
  let tooltipFocused = $state(false);
  const inlineTooltipOpen = $derived(
    !disabled && (tooltipHovered || tooltipFocused),
  );
  function enterTooltip() {
    delayTooltip.cancel();
    tooltipHovered = true;
  }
  function leaveTooltip() {
    delayTooltip(TOOLTIP_LEAVE_DELAY_MS, () => (tooltipHovered = false));
  }
  $effect(() => {
    if (inlineTooltipOpen)
      return dismissTooltipOnEscape(() => {
        delayTooltip.cancel();
        tooltipHovered = false;
        tooltipFocused = false;
      });
  });
  const wrapperEvents = $derived({
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
  });
  const describedBy = $derived(
    resolveStatusDescribedBy({
      showInvalid,
      showWarn,
      helperText,
      isFluid,
      errorId,
      warnId,
      helperId,
      includeErrorId: false,
    }),
  );
  const fieldClasses = $derived(
    textInputClasses({
      size,
      light,
      disabled: !!disabled,
      readonly: !!readonly,
      fluid: isFluid,
      invalid: showInvalid,
      warn: showWarn,
      password,
    }),
  );
  const inputAttributes = $derived({
    "data-invalid": showInvalid || undefined,
    "data-warn": showWarn || undefined,
    "aria-invalid": showInvalid || undefined,
    "aria-errormessage": showInvalid ? errorId : undefined,
    "aria-describedby": describedBy,
    disabled,
    readonly,
    id: fieldId,
    name,
    placeholder,
    maxlength: password ? undefined : (maxCount ?? undefined),
    ...rest,
    class: [
      fieldClasses,
      decoration &&
        inputAIFieldClasses({ slug: !!slug, status, fluid: isFluid }),
      className,
    ],
    style,
  });
  const labelClasses = $derived([
    "cf-text-input-label type-label-01 align-baseline [fieldset[disabled]_&]:text-text-disabled",
    hideLabel
      ? "sr-only"
      : isFluid
        ? "absolute z-1 m-0 flex block-05 items-center inset-bs-(--cds-fluid-text-input-label-offset) inset-s-05 whitespace-nowrap scrollbar-none [&::-webkit-scrollbar]:hidden"
        : inline
          ? "m-0 inline-block flex-initial wrap-break-word [word-break:break-word]"
          : "mb-03 inline-block",
    isFluid &&
      !hideLabel &&
      (labelChildren ? "overflow-visible" : "overflow-x-scroll"),
    disabled ? "text-text-disabled" : "text-text-secondary",
  ]);
  const helperClasses = $derived([
    "cf-text-input-helper type-helper-text-01 inline-full [fieldset[disabled]_&]:text-text-disabled",
    inline ? "m-0" : "mt-02",
    disabled ? "text-text-disabled" : "text-text-helper",
  ]);
  const statusClasses = $derived([
    "cf-text-input-requirement type-helper-text-01 block wrap-break-word [word-break:break-word]",
    isFluid ? "m-0 py-03 ps-05 pe-08" : inline ? "m-0" : "mt-02",
    showInvalid ? "text-text-error" : "text-text-primary",
  ]);
  const iconPosition = $derived([
    "pointer-events-none absolute inline-05 block-05 -translate-y-1/2",
    isFluid && !readonly
      ? "inset-bs-(--cds-fluid-text-input-status-offset)"
      : "inset-bs-1/2",
    password && isFluid && readonly
      ? "inset-e-08"
      : password && !isFluid
        ? size === "xs"
          ? "inset-e-size-xs"
          : size === "sm"
            ? "inset-e-size-sm"
            : size === "xl"
              ? "inset-e-size-lg"
              : "inset-e-size-md"
        : "inset-e-05",
  ]);
  const toggleClasses = $derived([
    "cf-password-toggle absolute m-0 flex items-center justify-center border-0 bg-transparent p-0 outline-2 outline-solid outline-transparent -outline-offset-2 [transition:outline_var(--input-motion-duration)_var(--input-motion-easing)] motion-reduce:transition-none [&_svg]:inline-05 [&_svg]:block-05 disabled:cursor-not-allowed disabled:[&_svg]:fill-icon-disabled",
    isFluid
      ? "block-size-sm inline-size-sm inset-bs-(--cds-fluid-password-input-toggle-offset) inset-e-03"
      : [
          "inset-bs-0 inset-be-0 inset-e-0 block-full",
          size === "xs"
            ? "inline-size-xs"
            : size === "sm"
              ? "inline-size-sm"
              : size === "xl"
                ? "inline-size-lg"
                : "inline-size-md",
        ],
    disabled
      ? "cursor-not-allowed [&_svg]:fill-icon-disabled"
      : [
          "cursor-pointer [&_svg]:fill-icon-primary forced-colors:[&_svg]:fill-[ButtonText]",
          textInputFocus,
        ],
  ]);
  function parse(raw: string) {
    return type === "number" ? (raw === "" ? null : Number(raw)) : raw;
  }
  function resetValue() {
    if (ref) value = password ? ref.value : parse(ref.value);
  }
  function focus(
    event: FocusEvent & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    onfocus?.(event);
    if (selectTextOnFocus && !disabled) void tick().then(() => ref?.select());
  }
  function input(
    event: Event & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    if (password) {
      onnativeinput?.(
        event as InputEvent & { currentTarget: EventTarget & HTMLInputElement },
      );
      value = event.currentTarget.value;
    } else {
      value = parse(event.currentTarget.value);
      oninput?.(new CustomEvent("input", { detail: value }));
    }
  }
  function change(
    event: Event & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    if (password) onnativechange?.(event);
    else
      onchange?.(
        new CustomEvent("change", { detail: parse(event.currentTarget.value) }),
      );
  }
</script>

{#snippet label()}
  <label for={fieldId} class={labelClasses}
    >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
  >
{/snippet}
{#snippet labelAndCounter()}
  <div class="cf-text-input-label-wrapper flex inline-full justify-between">
    {@render label()}
    {#if maxCount != null && !password}
      <div
        class={[
          "cf-text-input-counter type-label-01",
          isFluid
            ? "absolute z-1 m-0 flex block-05 items-center inset-bs-(--cds-fluid-text-input-label-offset) inset-e-05"
            : inline
              ? "m-0"
              : "mb-03",
          disabled ? "text-text-disabled" : "text-text-secondary",
        ]}
      >
        {graphemeCount((value ?? "").toString())}/{maxCount}
      </div>
    {/if}
  </div>
{/snippet}
{#snippet statusMessage()}
  {#if showInvalid}<div id={errorId} role="alert" class={statusClasses}>
      {invalidText}
    </div>{:else if showWarn}<div id={warnId} class={statusClasses}>
      {warnText}
    </div>{/if}
{/snippet}

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...wrapperEvents}
  class={[
    "cf-text-input-wrapper type-body-compact-01 flex flex-auto min-inline-0 items-start",
    password && "cf-password-input-wrapper",
    inline ? "flex-row flex-nowrap items-center" : "flex-col",
    isFluid && [
      "relative block-full",
      textInputMotion,
      readonly ? "bg-transparent" : light ? "bg-field-02" : "bg-field",
    ],
  ]}
  data-fluid={isFluid || undefined}
  data-inline={inline || undefined}
  data-password={password || undefined}
  data-light={light || undefined}
  data-readonly={readonly || undefined}
  style:--input-motion-duration={resolveDuration("fast-01")}
  style:--input-motion-easing={motion("standard", "productive")}
>
  {#if inline}
    {#if password}
      {@render label()}
      {#if helperText}<div id={helperId} class={helperClasses}>
          {helperText}
        </div>{/if}
    {:else}
      <div
        class="cf-text-input-label-helper-wrapper me-03 flex-initial flex-col max-inline-(--cds-text-input-inline-label-max-width) wrap-break-word"
      >
        {#if labelText || labelChildren}{@render labelAndCounter()}{/if}
        {#if helperText}<div id={helperId} class={helperClasses}>
            {helperText}
          </div>{/if}
      </div>
    {/if}
  {:else if labelText || labelChildren}
    {#if password}{@render label()}{:else}{@render labelAndCounter()}{/if}
  {/if}
  <div
    class={[
      "cf-text-input-outer flex inline-full flex-col items-start",
      inline ? "flex-8" : "flex-auto",
    ]}
  >
    <div
      class={[
        "cf-text-input-field-wrapper relative inline-full",
        decoration && [
          textInputAIPositions,
          isFluid && textInputAIFluidPositions,
          status && textInputAIStatusPosition,
        ],
        isFluid && status
          ? [
              "block outline-2 outline-solid -outline-offset-2 focus-within:outline-focus [@media_screen_and_(prefers-contrast)]:focus-within:outline-dotted forced-colors:focus-within:outline-[Highlight]",
              showInvalid
                ? "outline-support-error [@media_screen_and_(prefers-contrast)]:outline-dotted"
                : "border-be border-border-strong outline-transparent",
            ]
          : "flex",
      ]}
      data-invalid={showInvalid || undefined}
      data-warn={showWarn || undefined}
      data-input-fluid={isFluid || undefined}
    >
      {#if readonly || status}<span
          aria-hidden="true"
          class={iconPosition}
          data-text-input-status={readonly
            ? "readonly"
            : showInvalid
              ? "invalid"
              : "warn"}
          >{#if readonly}<EditOff
              size={16}
              class={disabled ? "fill-icon-disabled" : "fill-icon-secondary"}
            />{:else if showInvalid}<WarningFilled
              size={16}
              class="fill-support-error"
            />{:else}<WarningAltFilled
              size={16}
              class="fill-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
            />{/if}</span
        >{/if}
      {#if password}
        <input
          {...inputAttributes}
          bind:this={ref}
          type={passwordType}
          value={value ?? ""}
          use:formReset={resetValue}
          oninput={input}
          onchange={change}
          onfocus={focus}
        />
      {:else}
        <input
          {...inputAttributes}
          bind:this={ref}
          {type}
          {value}
          use:formReset={resetValue}
          oninput={input}
          onchange={change}
          onfocus={focus}
        />
      {/if}
      {#if decoration}
        <InputDecorator wrap={!slug} class={textInputGenericDecoration}>
          {@render decoration()}
        </InputDecorator>
      {/if}
      {#if isFluid}
        <hr
          class={status
            ? "mx-05 my-0 border-0 border-bs border-solid border-border-subtle"
            : "hidden"}
        />
        {@render statusMessage()}
      {/if}
      {#if password}
        <button
          bind:this={toggleRef}
          type="button"
          {disabled}
          class={toggleClasses}
          aria-label={tooltipLabel}
          data-portal-tooltip={effectivePortal || undefined}
          onclick={() => {
            passwordType = passwordType === "password" ? "text" : "password";
          }}
          onmouseenter={enterTooltip}
          onmouseleave={leaveTooltip}
          onfocus={() => {
            tooltipFocused = true;
          }}
          onblur={() => {
            tooltipFocused = false;
          }}
        >
          {#if !disabled && !effectivePortal}
            <span
              aria-hidden="true"
              hidden={!inlineTooltipOpen}
              use:tooltipFade={inlineTooltipOpen}
              class={textInputTooltipCaretClasses(tooltipPosition)}
            ></span>
            <span
              aria-hidden="true"
              use:tooltipFade={inlineTooltipOpen}
              class={textInputTooltipBodyClasses(
                tooltipPosition,
                tooltipAlignment,
                inlineTooltipOpen,
              )}>{tooltipLabel}</span
            >
          {/if}
          {#if passwordType === "text"}<ViewOff
              size={16}
              aria-hidden="true"
            />{:else}<View size={16} aria-hidden="true" />{/if}
        </button>
      {/if}
    </div>
    {#if !isFluid}
      {#if status}{@render statusMessage()}{:else if !inline && helperText}<div
          id={helperId}
          class={helperClasses}
        >
          {helperText}
        </div>{/if}
    {/if}
  </div>
</div>
{#if password && effectivePortal && !disabled}
  <PortalTooltip
    anchor={toggleRef}
    direction={tooltipPosition === "top" ? "top" : "bottom"}
    open={inlineTooltipOpen}
    onmouseenter={enterTooltip}
    onmouseleave={leaveTooltip}
    text={tooltipLabel}
  />
{/if}
