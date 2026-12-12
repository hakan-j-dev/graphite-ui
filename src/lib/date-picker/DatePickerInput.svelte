<script lang="ts" module>
  export type { DatePickerInputProps } from "./date-picker.js";
</script>

<script lang="ts">
  import { motion, resolveDuration } from "@carbon/motion";
  import { getContext, onDestroy, tick, untrack } from "svelte";
  import Calendar from "carbon-icons-svelte/lib/Calendar.svelte";
  import Close from "carbon-icons-svelte/lib/Close.svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import InputDecorator from "../internal/InputDecorator.svelte";
  import {
    datePickerAIFieldClasses,
    datePickerAIFluidFieldClasses,
    datePickerAIPositions,
    datePickerAIClearStatusClasses,
    datePickerGenericDecoration,
  } from "./date-picker-ai.js";
  import { isCompositionKey } from "../internal/composition.js";
  import { formReset } from "../internal/form-reset.js";
  import {
    buildFieldIds,
    resolveValidationVisibility,
    resolveStatusDescribedBy,
  } from "../internal/field-status.js";
  import type {
    CarbonDatePickerContext,
    DatePickerInputProps,
  } from "./date-picker.js";
  let {
    size,
    type = "text",
    placeholder = "",
    pattern,
    disabled = false,
    readonly = false,
    helperText = "",
    iconDescription = "",
    id,
    labelText = "",
    hideLabel = false,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    name,
    ref = $bindable<HTMLInputElement | null>(null),
    selectTextOnFocus = false,
    labelChildren,
    decorator,
    slug,
    class: className,
    oninput,
    onchange,
    onkeydowncapture,
    onkeydown,
    onfocus,
    onblur,
    ...rest
  }: DatePickerInputProps = $props();
  const decoration = $derived(slug ?? decorator);
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const context = getContext<CarbonDatePickerContext>("carbon:DatePicker");
  if (!context)
    throw new Error("DatePickerInput은 DatePicker 안에서 사용해야 합니다.");
  const {
    range,
    multiple,
    inputValue,
    inputValueFrom,
    inputValueTo,
    inputIds,
    hasCalendar,
    dateFormat,
    isFluid,
    clearable,
    clearButtonLabelText,
    mode,
  } = context;
  const registrationId = untrack(() => fieldId);
  context.add({ id: registrationId, labelText: untrack(() => labelText) });
  onDestroy(() => context.remove(registrationId));
  context.setReadonly(
    registrationId,
    untrack(() => !!readonly),
  );
  context.setDisabled(
    registrationId,
    untrack(() => !!disabled),
  );
  const { showInvalid, showWarn } = $derived(
    resolveValidationVisibility({
      invalid,
      warn,
      disabled: !!disabled,
      readonly: !!readonly,
    }),
  );
  context.setValidation(
    registrationId,
    untrack(() => showInvalid),
    untrack(() => showWarn),
  );
  $effect(() => context.setReadonly(registrationId, !!readonly));
  $effect(() => context.setDisabled(registrationId, !!disabled));
  $effect(() => context.setValidation(registrationId, showInvalid, showWarn));
  $effect(() => {
    if (ref) context.declareRef({ id: registrationId, ref });
  });
  const showClear = $derived(
    $clearable &&
      !readonly &&
      !disabled &&
      $inputIds.at(-1) === registrationId &&
      ($range
        ? $inputValueFrom !== "" || $inputValueTo !== ""
        : $inputValue !== ""),
  );
  const showCalendarIcon = $derived(
    $hasCalendar && !showInvalid && !showWarn && !showClear,
  );
  const hasIcon = $derived(showInvalid || showWarn || showCalendarIcon);
  const currentValue = $derived(
    $range
      ? $inputIds.indexOf(registrationId) === 0
        ? $inputValueFrom
        : $inputValueTo
      : $inputValue,
  );
  let overlayValue = $derived(currentValue);
  const { errorId, warnId, helperId } = $derived(buildFieldIds(fieldId));
  const describedBy = $derived(
    resolveStatusDescribedBy({
      showInvalid,
      showWarn,
      helperText,
      errorId,
      warnId,
      helperId,
      includeErrorId: false,
    }),
  );
  const tokens: Record<string, string> = {
    d: "\\d{1,2}",
    j: "\\d{1,2}",
    m: "\\d{1,2}",
    n: "\\d{1,2}",
    Y: "\\d{4}",
    y: "\\d{2}",
    F: "\\w+",
    M: "\\w+",
    D: "\\w+",
    l: "\\w+",
  };
  function toPattern(format: string) {
    let result = "";
    for (let i = 0; i < format.length; i++) {
      const ch = format[i];
      if (ch === "\\" && i + 1 < format.length)
        result += format[++i].replace(/[/\\^$*+?.()|[\]{}]/g, "\\$&");
      else result += tokens[ch] ?? ch.replace(/[/\\^$*+?.()|[\]{}]/g, "\\$&");
    }
    return result;
  }
  const actualPattern = $derived.by(() => {
    if (pattern != null) return pattern;
    const single = toPattern($dateFormat);
    return $multiple ? `${single}(, ${single})*` : single;
  });
  const width = $derived(
    $isFluid
      ? "inline-full min-inline-36"
      : $range
        ? "inline-(--cds-date-picker-range-width)"
        : $mode === "simple"
          ? context.short()
            ? "inline-(--cds-date-picker-short-width)"
            : showInvalid || showWarn
              ? "inline-(--cds-date-picker-simple-invalid-width)"
              : "inline-(--cds-date-picker-simple-width)"
          : "inline-(--cds-date-picker-calendar-width)",
  );
  const inputClasses = $derived([
    "bx--date-picker__input cf-date-picker-input type-code-02 overflow-hidden text-ellipsis whitespace-nowrap [transition:background-color_var(--date-picker-duration)_var(--date-picker-easing)] motion-reduce:transition-none relative m-0 box-border block min-inline-0 border-0 rounded-00 ps-05 pe-05 text-text-primary placeholder:text-text-placeholder outline-2 -outline-offset-2 outline-transparent focus:outline-focus disabled:cursor-not-allowed disabled:border-transparent disabled:text-text-disabled disabled:placeholder:text-text-disabled",
    width,
    $isFluid
      ? [
          $range
            ? "min-block-[calc(var(--cds-spacing-10)-1px)] block-[calc(var(--cds-spacing-10)-1px)]"
            : "min-block-16 block-16",
          "[background:transparent] pt-07 pb-(--cds-date-picker-fluid-label-offset)",
        ]
      : readonly
        ? "border-b border-border-subtle [background:transparent] cursor-text"
        : [
            "border-b border-border-strong",
            context.light() ? "bg-field-02 disabled:bg-field" : "bg-field",
          ],
    !$isFluid &&
      (size === "sm"
        ? "block-size-sm"
        : size === "xl"
          ? "block-size-lg"
          : "block-size-md"),
    !$isFluid && hasIcon && ($range ? "pe-07" : "pe-09"),
    !$isFluid &&
      showClear && [
        $range
          ? "pe-[calc(var(--cds-spacing-07)+var(--cds-spacing-02))]"
          : "pe-09",
        (showInvalid || showWarn) && "pe-10",
      ],
    showInvalid && !$isFluid && "outline-support-error",
    showInvalid && $isFluid && "outline-none focus:outline-solid",
    $multiple && "text-transparent caret-text-primary",
    className,
  ]);
  function attachReset(node: HTMLInputElement) {
    return $inputIds.indexOf(registrationId) === 0
      ? formReset(node, context.handleFormReset)
      : {};
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  style:--date-picker-duration={resolveDuration("fast-01")}
  style:--date-picker-easing={motion("standard", "productive")}
  class={[
    "cf-date-picker-container bx--date-picker-container relative flex min-inline-0 flex-col justify-between",
    $isFluid && "flex-1",
    $isFluid &&
      showInvalid &&
      "outline-2 -outline-offset-2 outline-support-error",
  ]}
>
  {#if labelText || labelChildren}<label
      for={fieldId}
      class={[
        "type-label-01 text-text-secondary",
        $isFluid
          ? [
              "absolute z-1 inset-bs-(--cds-date-picker-fluid-label-offset) inset-s-05 block-05 inline-[calc(100%-2rem)]",
              labelChildren
                ? "gap-03 overflow-visible whitespace-normal"
                : "overflow-x-auto whitespace-nowrap scrollbar-none",
            ]
          : "mb-03 flex",
        hideLabel && "sr-only",
        disabled && "text-text-disabled",
        !$isFluid &&
          $mode === "simple" &&
          "inline-(--cds-date-picker-simple-width)",
      ]}
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
    >{/if}
  <div
    data-date-picker-ai-mode={slug
      ? "slug"
      : decorator
        ? "decorator"
        : undefined}
    data-date-picker-ai-fluid={$isFluid || undefined}
    data-date-picker-ai-warn={showWarn || undefined}
    data-date-picker-ai-clear-status={(showClear &&
      (showInvalid || showWarn)) ||
      undefined}
    class={[
      decoration && [
        datePickerAIFieldClasses,
        datePickerAIPositions,
        datePickerAIClearStatusClasses,
        $isFluid && datePickerAIFluidFieldClasses,
      ],
      "cf-date-picker-input-wrapper bx--date-picker-input__wrapper relative flex items-center [&>.flatpickr-wrapper]:relative [&>.flatpickr-wrapper]:inline-block",
      $isFluid &&
        "[&>.flatpickr-wrapper]:inline-full [&>.flatpickr-wrapper]:block",
    ]}
  >
    <input
      bind:this={ref}
      use:attachReset
      {...rest}
      id={fieldId}
      {name}
      {placeholder}
      {type}
      pattern={actualPattern}
      {disabled}
      {readonly}
      value={currentValue}
      data-invalid={showInvalid || undefined}
      aria-invalid={showInvalid || undefined}
      aria-errormessage={showInvalid ? errorId : undefined}
      aria-describedby={describedBy}
      class={inputClasses}
      oninput={(event) => {
        oninput?.(event);
        overlayValue = event.currentTarget.value;
        context.updateValue({
          type: "input",
          value: event.currentTarget.value,
        });
      }}
      onchange={(event) => {
        context.updateValue({
          type: "change",
          value: event.currentTarget.value,
        });
        onchange?.(event);
      }}
      onkeydowncapture={(event) => {
        onkeydowncapture?.(event);
        if (!isCompositionKey(event)) return;
        // flatpickr의 네이티브 리스너가 Enter를 날짜 확정으로 처리하기 전에 막는다.
        // 입력기의 기본 동작은 유지하고 전달받은 콜백은 한 번만 실행한다.
        event.stopImmediatePropagation();
        onkeydown?.(event);
      }}
      onkeydown={(event) => {
        onkeydown?.(event);
        if (event.defaultPrevented || isCompositionKey(event)) return;
        if (event.key === "Escape") context.escape(event);
        if (!readonly && event.key === "ArrowDown" && context.focusCalendar())
          event.preventDefault();
      }}
      onfocus={(event) => {
        onfocus?.(event);
        if (selectTextOnFocus && !disabled && !$multiple)
          void tick().then(() => ref?.select());
      }}
      onblur={(event) => {
        onblur?.(event);
        context.blurInput(event.relatedTarget);
      }}
    />
    {#if decoration}<InputDecorator
        wrap={!slug}
        class={datePickerGenericDecoration}
      >
        {@render decoration()}
      </InputDecorator>{/if}
    {#if $multiple}<div
        data-date-picker-display
        aria-hidden="true"
        class={[
          inputClasses,
          "pointer-events-none absolute inset-0 overflow-hidden border-transparent bg-transparent text-text-primary",
        ]}
      >
        <span class="block overflow-hidden text-ellipsis whitespace-nowrap"
          >{overlayValue}</span
        >
      </div>{/if}
    {#if showClear}<button
        type="button"
        aria-label={$clearButtonLabelText}
        onclick={context.clear}
        class={[
          "absolute z-1 inset-e-04 size-06 flex items-center justify-center border-0 p-0 bg-transparent text-icon-primary hover:bg-layer-hover focus:outline-2 focus:-outline-offset-2 focus:outline-focus",
          (showInvalid || showWarn) &&
            "inset-e-[calc(var(--cds-spacing-07)+var(--cds-spacing-02))]",
          $isFluid
            ? "inset-bs-(--cds-date-picker-fluid-icon-offset) -translate-y-1/2"
            : "inset-bs-1/2 -translate-y-1/2",
        ]}><Close size={16} /></button
      >{/if}
    {#if hasIcon}<span
        aria-hidden={showCalendarIcon ? undefined : true}
        class={[
          "absolute inset-e-05 -translate-y-1/2",
          (!showCalendarIcon || disabled || readonly) && "pointer-events-none",
          $isFluid
            ? showInvalid || showWarn
              ? "inset-bs-[calc(var(--cds-spacing-10)+var(--cds-spacing-05))]"
              : "inset-bs-(--cds-date-picker-fluid-icon-offset)"
            : "inset-bs-1/2",
          showInvalid
            ? "text-support-error"
            : showWarn
              ? "text-support-warning"
              : disabled || readonly
                ? "text-icon-disabled"
                : "text-icon-primary",
          showWarn && "[&_path:first-of-type]:fill-(--cds-warning-icon-detail)",
        ]}
        >{#if showInvalid}<WarningFilled
            size={16}
          />{:else if showWarn}<WarningAltFilled size={16} />{:else}<Calendar
            size={16}
            aria-label={iconDescription}
            onclick={disabled || readonly ? undefined : context.openCalendar}
          />{/if}</span
      >{/if}
  </div>
  {#if showInvalid}<div
      id={errorId}
      role="alert"
      class={[
        "type-label-01 text-text-error",
        $isFluid ? "m-0 py-03 ps-05 pe-09" : "mt-02",
      ]}
    >
      {invalidText}
    </div>{:else if showWarn}<div
      id={warnId}
      class={[
        "type-label-01 text-text-primary",
        $isFluid ? "m-0 py-03 ps-05 pe-09" : "mt-02",
      ]}
    >
      {warnText}
    </div>{:else if helperText}<div
      id={helperId}
      class={[
        "type-helper-text-01 mt-02 text-text-helper",
        disabled && "text-text-disabled",
      ]}
    >
      {helperText}
    </div>{/if}
</div>
