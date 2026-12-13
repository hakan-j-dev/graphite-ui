<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";

  export type NumberInputTranslationId = "increment" | "decrement";
  type WrapperEvents = Pick<
    HTMLAttributes<HTMLDivElement>,
    "onclick" | "onmouseover" | "onmouseenter" | "onmouseleave"
  >;
  type StepperDetail = { value: number | null; direction: "up" | "down" };
  export type NumberInputProps = Omit<
    HTMLInputAttributes,
    | "children"
    | "size"
    | "value"
    | "min"
    | "max"
    | "step"
    | "oninput"
    | "onchange"
    | "onblur"
    | keyof WrapperEvents
  > &
    WrapperEvents & {
      size?: "sm" | "md" | "lg" | "xl";
      value?: number | null;
      step?: number;
      min?: number;
      max?: number;
      stepStartValue?: number;
      light?: boolean;
      fluid?: boolean;
      allowEmpty?: boolean;
      allowDecimal?: boolean;
      locale?: string;
      formatOptions?: Intl.NumberFormatOptions;
      hideSteppers?: boolean;
      disableWheel?: boolean;
      selectTextOnFocus?: boolean;
      validate?: (
        raw: string,
        locale: string | undefined,
      ) => boolean | undefined;
      invalid?: boolean;
      invalidText?: string;
      warn?: boolean;
      warnText?: string;
      helperText?: string;
      labelText?: string;
      hideLabel?: boolean;
      translateWithId?: (id: NumberInputTranslationId) => string;
      ref?: HTMLInputElement | null;
      labelChildren?: Snippet;
      decorator?: Snippet;
      slug?: Snippet;
      oninput?: (event: CustomEvent<number | null>) => void;
      onchange?: (event: CustomEvent<number | null>) => void;
      onblur?: (
        event: CustomEvent<{ event: FocusEvent; value: number | null }>,
      ) => void;
      onstepperclick?: (event: CustomEvent<StepperDetail>) => void;
      onstepperblur?: (
        event: CustomEvent<StepperDetail & { event: FocusEvent }>,
      ) => void;
    };
</script>

<script lang="ts">
  import { getContext, tick, untrack } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import InputDecorator from "../internal/InputDecorator.svelte";
  import {
    numberInputAIWrapperClasses,
    numberInputAIFieldClasses,
    numberInputAIStatusClasses,
    numberInputAIDecorationClasses,
    numberInputAIControlsClasses,
  } from "./number-input-ai.js";
  import Add from "carbon-icons-svelte/lib/Add.svelte";
  import Subtract from "carbon-icons-svelte/lib/Subtract.svelte";
  import EditOff from "carbon-icons-svelte/lib/EditOff.svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import {
    defaultNumber,
    followNumberFormReset,
    getNumberFormatter,
    parseLocaleNumber,
    parseNumber,
    reflectNumberDefault,
    stepNumber,
  } from "./number-input.js";

  // 천 단위와 소수 구분자를 모두 포함하는 서식 확인용 수다.
  const SEPARATOR_SAMPLE = 12345.6;
  const PAGE_STEP_MULTIPLIER = 10;
  const DEFAULT_VALUE = 1;
  function initialNumber(
    start: number | undefined,
    min: number | undefined,
    max: number | undefined,
    step: number,
  ) {
    const candidate = Math.min(
      max ?? Infinity,
      Math.max(min ?? -Infinity, start ?? DEFAULT_VALUE),
    );
    // 네이티브 입력은 최솟값에서 시작하는 단계에 맞아야 유효하다.
    if (min === undefined || step <= 0) return candidate;
    const increments = (candidate - min) / step;
    const nearest = Math.round(increments);
    if (
      Math.abs(increments - nearest) <=
      Number.EPSILON * Math.max(DEFAULT_VALUE, Math.abs(increments))
    )
      return candidate;
    const significantDigits = 15;
    return Number(
      (min + Math.floor(increments) * step).toPrecision(significantDigits),
    );
  }

  let {
    size,
    step = 1,
    min,
    max,
    stepStartValue,
    light = false,
    readonly = false,
    fluid = false,
    allowEmpty = false,
    value = $bindable<number | null>(
      allowEmpty ? null : initialNumber(stepStartValue, min, max, step),
    ),
    allowDecimal = false,
    locale,
    formatOptions,
    disabled = false,
    hideSteppers = false,
    disableWheel = false,
    selectTextOnFocus = false,
    validate,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    helperText = "",
    labelText = "",
    hideLabel = false,
    translateWithId = (id) =>
      id === "increment" ? "Increment number" : "Decrement number",
    id,
    name,
    ref = $bindable<HTMLInputElement | null>(null),
    labelChildren,
    decorator,
    slug,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    oninput,
    onchange,
    onblur,
    onstepperclick,
    onstepperblur,
    onkeydown,
    onfocus,
    onwheel,
    class: className,
    style,
    ...rest
  }: NumberInputProps = $props();

  const decoration = $derived(slug ?? decorator);

  export const translationIds = {
    increment: "increment",
    decrement: "decrement",
  } as const;
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const errorId = $derived(`error-${fieldId}`);
  const warnId = $derived(`warn-${fieldId}`);
  const helperId = $derived(`helper-${fieldId}`);
  const formContext = getContext<{ isFluid?: boolean } | undefined>(
    "carbon:Form",
  );
  const isFluid = $derived(fluid || !!formContext?.isFluid);
  const useTextMode = $derived(allowDecimal || !!locale);
  const formatter = $derived(
    locale ? getNumberFormatter(locale, formatOptions) : null,
  );
  const separatorParts = $derived(
    locale ? getNumberFormatter(locale).formatToParts(SEPARATOR_SAMPLE) : [],
  );
  const groupSeparator = $derived(
    separatorParts.find((part) => part.type === "group")?.value ?? "",
  );
  const decimalSeparator = $derived(
    separatorParts.find((part) => part.type === "decimal")?.value ?? ".",
  );
  let inputValue = $state(untrack(() => value?.toString() ?? ""));
  let userInputActive = $state(false);
  let inputFocused = $state(false);
  let previousValue: number | null | undefined;
  const autoInvalid = $derived(
    value !== null &&
      ((min !== undefined && value < min) ||
        (max !== undefined && value > max)),
  );
  const customValid = $derived(
    validate?.(useTextMode ? inputValue : String(value ?? ""), locale),
  );
  const effectiveInvalid = $derived(
    invalid || customValid === false || (customValid !== true && autoInvalid),
  );
  const showInvalid = $derived(effectiveInvalid && !disabled && !readonly);
  const showWarn = $derived(
    warn && !effectiveInvalid && !disabled && !readonly,
  );
  const hasErrorMessage = $derived(showInvalid && !!invalidText);
  const showStatusIcon = $derived(
    showInvalid || showWarn || (readonly && !isFluid),
  );
  const describedBy = $derived(
    showWarn
      ? warnId
      : !showInvalid && !isFluid && helperText
        ? helperId
        : undefined,
  );
  const wrapperEvents = $derived({
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
  });
  const fieldMotion = `--number-input-duration:${resolveDuration("fast-01")}; --number-input-easing:${motion("standard", "productive")}`;

  function parseRaw(raw: string, normalize = false) {
    return locale
      ? parseLocaleNumber(raw, groupSeparator, decimalSeparator)
      : parseNumber(raw, normalize);
  }
  function formatValue(number: number) {
    return formatter ? formatter.format(number) : String(number);
  }
  $effect(() => {
    if (!useTextMode) return;
    const current = value;
    const changed = current !== previousValue;
    previousValue = current;
    const active = userInputActive;
    // 외부 값과 로케일 변경은 반영하되 입력 중인 소수점과 잘못 입력한 원문은 보존한다.
    const formatted = current === null ? "" : formatValue(current);
    const raw = untrack(() => inputValue);
    const parsed = parseRaw(raw);
    if (active) return;
    if (current === null || (parsed !== current && parsed !== null) || changed)
      inputValue = formatted;
  });

  function emitValue() {
    oninput?.(new CustomEvent("input", { detail: value }));
    onchange?.(new CustomEvent("change", { detail: value }));
  }
  function updateValue(incrementing: boolean, multiplier = 1) {
    if (disabled || readonly) return;
    if ((value === null || value === 0) && stepStartValue !== undefined) {
      value = stepStartValue;
      if (useTextMode) inputValue = formatValue(value);
      else if (ref) ref.value = String(value);
      emitValue();
      return;
    }
    if (useTextMode) {
      const current = value ?? defaultNumber(stepStartValue, min);
      value = stepNumber(
        current + (incrementing ? step : -step) * multiplier,
        step,
        incrementing ? undefined : min,
        incrementing ? max : undefined,
      );
      inputValue = formatValue(value);
    } else if (ref) {
      if (!allowEmpty && value === null) {
        value = defaultNumber(stepStartValue, min);
        ref.value = String(value);
      }
      if (incrementing) ref.stepUp(multiplier);
      else ref.stepDown(multiplier);
      value = +ref.value;
    }
    emitValue();
  }
  function handleInput(event: Event) {
    const raw = (event.currentTarget as HTMLInputElement).value;
    if (useTextMode) {
      userInputActive = true;
      inputValue = raw;
      const parsed = parseRaw(raw);
      if (parsed !== null || raw === "" || raw === "-") value = parsed;
    } else value = parseNumber(raw);
    oninput?.(new CustomEvent("input", { detail: value }));
  }
  function handleChange(event: Event) {
    const node = event.currentTarget as HTMLInputElement;
    userInputActive = false;
    const parsed = parseRaw(node.value, useTextMode);
    if (!allowEmpty && parsed === null && node.value === "") {
      value = defaultNumber(stepStartValue, min);
      if (useTextMode) inputValue = formatValue(value);
      else node.value = String(value);
    } else if (
      useTextMode &&
      parsed === null &&
      node.value !== "" &&
      value !== null
    )
      inputValue = formatValue(value);
    else {
      value = parsed;
      if (formatter && value !== null) inputValue = formatter.format(value);
    }
    onchange?.(new CustomEvent("change", { detail: value }));
  }
  function handleFormReset() {
    if (!ref) return;
    if (readonly) {
      ref.value = useTextMode ? inputValue : String(value ?? "");
      return;
    }
    userInputActive = false;
    value = useTextMode ? parseRaw(ref.value) : parseNumber(ref.value);
  }
  function preventWheel(node: HTMLInputElement) {
    const wheel = (event: WheelEvent) => {
      if (disableWheel) event.preventDefault();
    };
    node.addEventListener("wheel", wheel, { passive: false });
    return {
      destroy() {
        node.removeEventListener("wheel", wheel);
      },
    };
  }
  const buttonClasses = $derived([
    "relative inline-flex block-full inline-1/2 shrink-0 items-center justify-center border-0 rounded-00 [background:transparent] p-0 text-icon-primary outline-2 outline-transparent -outline-offset-2 focus:outline-focus enabled:hover:bg-field-hover disabled:cursor-not-allowed disabled:text-icon-disabled forced-colors:outline-[ButtonText] forced-colors:hover:outline-[Highlight] forced-colors:focus:outline-[Highlight]",
    !isFluid &&
      "enabled:hover:shadow-[inset_0_-1px_0_var(--cds-border-strong)]",
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...wrapperEvents}
  class={[
    "cf-number-input type-body-compact-01 relative flex flex-auto flex-col min-inline-0 inline-full",
    isFluid
      ? "[--number-input-height:var(--cds-size-md)]"
      : size === "sm"
        ? "[--number-input-height:var(--cds-size-sm)]"
        : size === "xl" || size === "lg"
          ? "[--number-input-height:var(--cds-size-lg)]"
          : "[--number-input-height:var(--cds-size-md)]",
    isFluid && [
      "bg-field outline-2 -outline-offset-2",
      inputFocused
        ? "outline-focus forced-colors:outline-[Highlight]"
        : showInvalid
          ? "outline-support-error"
          : "outline-transparent",
    ],
  ]}
  data-fluid={isFluid || undefined}
  data-invalid={showInvalid || undefined}
  data-warn={showWarn || undefined}
  data-readonly={readonly || undefined}
>
  {#if labelText || labelChildren}
    <label
      for={fieldId}
      class={[
        "type-label-01 inline-block align-baseline",
        disabled ? "text-text-disabled" : "text-text-secondary",
        hideLabel
          ? "sr-only"
          : isFluid
            ? "absolute z-1 m-0 flex items-center block-05 inset-bs-(--cds-fluid-number-input-label-offset) inset-s-05 inline-[calc(100%-2*var(--cds-spacing-05))] overflow-x-auto whitespace-nowrap scrollbar-none [&::-webkit-scrollbar]:hidden"
            : "mb-03",
      ]}
    >
      {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
    </label>
  {/if}
  <div class="cf-number-input-body flex flex-col">
    <div
      class={[
        "cf-number-input-wrapper relative flex items-center",
        decoration && [
          numberInputAIWrapperClasses,
          numberInputAIDecorationClasses,
        ],
      ]}
      data-number-ai-mode={slug ? "slug" : decorator ? "decorator" : undefined}
      data-number-ai-fluid={isFluid || undefined}
      data-number-ai-status={showStatusIcon || undefined}
    >
      {#if useTextMode && name}<input
          type="hidden"
          {name}
          value={value ?? ""}
          {disabled}
          form={rest.form}
        />{/if}
      <input
        data-number-input-field
        bind:this={ref}
        use:followNumberFormReset={handleFormReset}
        use:reflectNumberDefault={allowEmpty
          ? undefined
          : useTextMode
            ? inputValue
            : value}
        use:preventWheel
        type={useTextMode ? "text" : "number"}
        inputmode="decimal"
        id={fieldId}
        name={useTextMode ? undefined : name}
        value={useTextMode ? inputValue : (value ?? "")}
        {min}
        {max}
        {step}
        {disabled}
        {readonly}
        data-invalid={showInvalid || undefined}
        aria-invalid={showInvalid || undefined}
        aria-errormessage={hasErrorMessage ? errorId : undefined}
        aria-describedby={describedBy}
        aria-readonly={readonly || undefined}
        aria-label={labelText
          ? undefined
          : "Numeric input field with increment and decrement buttons"}
        {...rest}
        class={[
          "peer type-sans type-body-compact-01 box-border m-0 block inline-full min-inline-(--cds-number-input-min-width) rounded-00 border-0 border-be border-border-strong ps-05 py-0 appearance-textfield text-text-primary outline-2 -outline-offset-2 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-ms-clear]:hidden disabled:cursor-not-allowed disabled:border-transparent disabled:text-text-disabled disabled:outline-none [transition:background-color_var(--number-input-duration)_var(--number-input-easing),outline_var(--number-input-duration)_var(--number-input-easing)] motion-reduce:transition-none",
          readonly
            ? "[background:transparent] border-border-subtle"
            : "bg-field",
          isFluid
            ? [
                "min-block-10 block-auto pt-07 pb-(--cds-fluid-number-input-padding-block-end) [background:transparent] outline-none focus:outline-none",
                showInvalid || showWarn
                  ? "border-transparent"
                  : "border-border-strong",
                disabled && "border-border-subtle",
              ]
            : [
                "block-(--number-input-height) focus:outline-focus forced-colors:focus:outline-[Highlight]",
                showInvalid ? "outline-support-error" : "outline-transparent",
              ],
          hideSteppers
            ? showStatusIcon && !isFluid
              ? "pe-09"
              : "pe-0"
            : isFluid
              ? "pe-[calc(2*var(--cds-size-md))]"
              : showStatusIcon
                ? "pe-[calc(2*var(--number-input-height)+clamp(var(--cds-spacing-03),var(--number-input-height)-var(--cds-spacing-06),var(--cds-spacing-05))+2*var(--cds-spacing-05))]"
                : "pe-[calc(2*var(--number-input-height)+var(--cds-spacing-05))]",
          decoration && numberInputAIFieldClasses,
          className,
        ]}
        style={`${fieldMotion}; ${style ?? ""}`}
        oninput={handleInput}
        onchange={handleChange}
        onkeydown={(event) => {
          if (!readonly && !disabled) {
            if (
              useTextMode &&
              (event.key === "ArrowUp" || event.key === "ArrowDown")
            ) {
              event.preventDefault();
              updateValue(event.key === "ArrowUp");
            } else if (event.key === "PageUp" || event.key === "PageDown") {
              event.preventDefault();
              updateValue(event.key === "PageUp", PAGE_STEP_MULTIPLIER);
            }
          }
          onkeydown?.(event);
        }}
        onfocus={(event) => {
          if (isFluid) inputFocused = true;
          if (selectTextOnFocus && !disabled)
            void tick().then(() => ref?.select());
          onfocus?.(event);
        }}
        onblur={(event) => {
          if (isFluid) inputFocused = false;
          onblur?.(new CustomEvent("blur", { detail: { event, value } }));
        }}
        {onwheel}
      />
      {#if decoration}<InputDecorator
          wrap={!slug}
          class="[&:not(:has(.cf-ai-label))>*]:block-05"
          >{@render decoration()}</InputDecorator
        >{/if}
      {#if showStatusIcon}
        <span
          aria-hidden="true"
          data-number-status={readonly
            ? "readonly"
            : showInvalid
              ? "invalid"
              : "warn"}
          class={[
            "pointer-events-none absolute inline-05 block-05",
            decoration && numberInputAIStatusClasses,
            isFluid
              ? "inset-bs-(--cds-fluid-number-input-status-offset) inset-e-05"
              : hideSteppers
                ? "inset-e-05"
                : "inset-e-[calc(2*var(--number-input-height)+clamp(var(--cds-spacing-03),var(--number-input-height)-var(--cds-spacing-06),var(--cds-spacing-05)))]",
          ]}
        >
          {#if readonly}<EditOff
              size={16}
              class={disabled ? "fill-icon-disabled" : "fill-icon-secondary"}
            />{:else if showInvalid}<WarningFilled
              size={16}
              class="fill-support-error"
            />{:else}<WarningAltFilled
              size={16}
              class="fill-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
            />{/if}
        </span>
      {/if}
      {#if !hideSteppers}
        <div
          class={[
            decoration && numberInputAIControlsClasses(isFluid),
            "cf-number-controls absolute inset-e-0 flex items-center justify-center inline-[calc(2*var(--number-input-height))] [&:has(button:focus)>.cf-number-divider]:bg-transparent [&:has(button:first-of-type:hover)>.cf-number-divider]:bg-transparent [&:has(button:last-of-type:hover)>.cf-number-divider:last-of-type]:bg-transparent",
            isFluid
              ? [
                  "block-size-md inset-bs-(--cds-fluid-number-input-stepper-offset)",
                  showInvalid || showWarn
                    ? "peer-focus:[&>button]:shadow-none peer-focus:[&>button:last-of-type]:shadow-[inset_-2px_0_var(--cds-focus)] rtl:peer-focus:[&>button:last-of-type]:shadow-[inset_2px_0_var(--cds-focus)]"
                    : "peer-focus:[&>button]:shadow-[inset_0_-1px_var(--cds-focus)] peer-focus:[&>button:last-of-type]:shadow-[inset_0_-1px_var(--cds-focus),inset_-2px_0_var(--cds-focus)] rtl:peer-focus:[&>button:last-of-type]:shadow-[inset_0_-1px_var(--cds-focus),inset_2px_0_var(--cds-focus)]",
                  showInvalid &&
                    "peer-not-focus:[&>button:last-of-type:hover]:shadow-[inset_-2px_0_var(--cds-support-error)] rtl:peer-not-focus:[&>button:last-of-type:hover]:shadow-[inset_2px_0_var(--cds-support-error)]",
                ]
              : [
                  "block-full top-1/2 -translate-y-1/2 peer-focus:[&>button]:border-y-2 peer-focus:[&>button]:border-focus peer-focus:[&>button]:shadow-none peer-focus:[&>button:last-of-type:hover]:shadow-[inset_-4px_0_0_-2px_var(--cds-focus)] rtl:peer-focus:[&>button:last-of-type:hover]:shadow-[inset_4px_0_0_-2px_var(--cds-focus)]",
                  showInvalid &&
                    "peer-not-focus:[&>button]:border-y-2 peer-not-focus:[&>button]:border-support-error peer-not-focus:[&>button]:shadow-none peer-not-focus:[&>button:last-of-type:hover]:shadow-[inset_-4px_0_0_-2px_var(--cds-support-error)] rtl:peer-not-focus:[&>button:last-of-type:hover]:shadow-[inset_4px_0_0_-2px_var(--cds-support-error)]",
                ],
            (disabled || readonly) && "pointer-events-none",
          ]}
        >
          <button
            type="button"
            tabindex="-1"
            title={translateWithId("decrement")}
            aria-label={translateWithId("decrement")}
            disabled={disabled || readonly}
            class={buttonClasses}
            onclick={() => {
              updateValue(false);
              onstepperclick?.(
                new CustomEvent("click:stepper", {
                  detail: { value, direction: "down" },
                }),
              );
            }}
            onblur={(event) =>
              onstepperblur?.(
                new CustomEvent("blur:stepper", {
                  detail: { event, value, direction: "down" },
                }),
              )}><Subtract size={16} /></button
          >
          <span
            aria-hidden="true"
            class={[
              "cf-number-divider pointer-events-none absolute z-1 inset-s-0 block-05 inline-px",
              !isFluid && showStatusIcon
                ? light
                  ? "bg-border-subtle-02"
                  : "bg-border-subtle"
                : "bg-transparent",
            ]}
          ></span>
          <button
            type="button"
            tabindex="-1"
            title={translateWithId("increment")}
            aria-label={translateWithId("increment")}
            disabled={disabled || readonly}
            class={buttonClasses}
            onclick={() => {
              updateValue(true);
              onstepperclick?.(
                new CustomEvent("click:stepper", {
                  detail: { value, direction: "up" },
                }),
              );
            }}
            onblur={(event) =>
              onstepperblur?.(
                new CustomEvent("blur:stepper", {
                  detail: { event, value, direction: "up" },
                }),
              )}><Add size={16} /></button
          >
          <span
            aria-hidden="true"
            class={[
              "cf-number-divider pointer-events-none absolute z-1 inset-s-1/2 block-05 inline-px",
              disabled
                ? "bg-icon-disabled"
                : light
                  ? "bg-border-subtle-02"
                  : "bg-border-subtle",
            ]}
          ></span>
        </div>
      {/if}
    </div>
    {#if isFluid && (showInvalid || showWarn)}
      <hr
        class="absolute inset-bs-(--cds-fluid-number-input-divider-offset) inset-s-05 m-0 inline-[calc(100%-2*var(--cds-spacing-05))] border-0 border-bs border-border-subtle"
      />
      {#if hasErrorMessage}<div
          id={errorId}
          role="alert"
          class="type-helper-text-01 m-0 py-03 ps-05 pe-08 text-text-error wrap-anywhere"
        >
          {invalidText}
        </div>{/if}
      {#if showWarn}<div
          id={warnId}
          class="type-helper-text-01 m-0 py-03 ps-05 pe-08 text-text-primary border-be border-border-strong wrap-anywhere"
        >
          {warnText}
        </div>{/if}
    {/if}
  </div>
  {#if !isFluid && !showInvalid && !showWarn && helperText}<div
      id={helperId}
      class={[
        "type-helper-text-01 mt-02 wrap-anywhere",
        disabled ? "text-text-disabled" : "text-text-helper",
      ]}
    >
      {helperText}
    </div>{/if}
  {#if !isFluid && hasErrorMessage}<div
      id={errorId}
      role="alert"
      class="type-helper-text-01 mt-02 text-text-error wrap-anywhere"
    >
      {invalidText}
    </div>{/if}
  {#if !isFluid && showWarn}<div
      id={warnId}
      class="type-helper-text-01 mt-02 text-text-primary wrap-anywhere"
    >
      {warnText}
    </div>{/if}
</div>
