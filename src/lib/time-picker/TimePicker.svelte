<script lang="ts" module>
  export type {
    TimePickerProps,
    CarbonTimePickerContext,
  } from "./time-picker.js";
</script>

<script lang="ts">
  const TWO_SELECTS = 2;
  import { motion, resolveDuration } from "@carbon/motion";
  import { getContext, setContext, tick, untrack } from "svelte";
  import { writable, readonly as readOnly } from "svelte/store";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import { formReset } from "../internal/form-reset.js";
  import {
    buildFieldIds,
    resolveValidationVisibility,
    resolveStatusDescribedBy,
  } from "../internal/field-status.js";
  import type {
    TimePickerProps,
    CarbonTimePickerContext,
  } from "./time-picker.js";
  let {
    size,
    value = $bindable<number | string>(""),
    placeholder = "hh:mm",
    pattern = "(1[012]|[1-9]):[0-5][0-9](\\s)?",
    maxlength = 5,
    light = false,
    disabled = false,
    readonly = false,
    labelText = "",
    hideLabel = false,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    helperText = "",
    id,
    name,
    ref = $bindable<HTMLInputElement | null>(null),
    fluid = false,
    selectTextOnFocus = false,
    labelChildren,
    children,
    class: className,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    onfocus,
    ...rest
  }: TimePickerProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const form = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const isFluid = $derived(fluid || !!form?.isFluid);
  const groupReadonly = writable(untrack(() => !!readonly));
  const groupDisabled = writable(untrack(() => !!disabled));
  let selectCount = $state(0);
  setContext<CarbonTimePickerContext>("carbon:TimePicker", {
    get isFluid() {
      return isFluid;
    },
    get size() {
      return size;
    },
    get light() {
      return light;
    },
    readonly: readOnly(groupReadonly),
    disabled: readOnly(groupDisabled),
    registerSelect() {
      selectCount += 1;
      return () => {
        selectCount -= 1;
      };
    },
  });
  $effect(() => groupReadonly.set(!!readonly));
  $effect(() => groupDisabled.set(!!disabled));
  const { showInvalid, showWarn } = $derived(
    resolveValidationVisibility({
      invalid,
      warn,
      disabled: !!disabled,
      readonly: !!readonly,
    }),
  );
  const { helperId, errorId, warnId } = $derived(buildFieldIds(fieldId));
  const describedBy = $derived(
    resolveStatusDescribedBy({
      showInvalid,
      showWarn,
      helperText: isFluid ? undefined : helperText,
      errorId,
      warnId,
      helperId,
      includeErrorId: false,
    }),
  );
  const wrapperEvents = $derived({
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
  });
  function reset() {
    if (ref) value = ref.value;
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...wrapperEvents}
  style:--time-picker-duration={resolveDuration("fast-01")}
  style:--time-picker-easing={motion("standard", "productive")}
  class={[
    "cf-time-picker-form flex min-inline-0 flex-col items-start",
    isFluid && "inline-full",
  ]}
>
  <div
    class={[
      "cf-time-picker",
      isFluid && [
        "relative inline-full",
        "bg-field",
        showInvalid && "outline-2 -outline-offset-2 outline-support-error",
      ],
    ]}
    data-fluid={isFluid || undefined}
  >
    <div
      class={[
        "flex min-inline-0 items-end",
        isFluid && [
          "inline-full *:min-inline-0",
          selectCount === TWO_SELECTS
            ? "[&>*:nth-child(1)]:basis-1/4 [&>*:nth-child(2)]:basis-1/4 [&>*:last-child]:basis-1/2"
            : "*:basis-1/2",
        ],
      ]}
    >
      <div class={["cf-time-picker-input", isFluid && "relative flex-1"]}>
        {#if labelText || labelChildren}<label
            for={fieldId}
            class={[
              "type-label-01 text-text-secondary",
              isFluid
                ? [
                    "absolute z-1 inset-bs-(--cds-fluid-text-input-label-offset) inset-s-05 m-0 flex block-05 inline-[calc(100%-2rem)] items-center",
                    labelChildren
                      ? "gap-03 overflow-visible whitespace-normal"
                      : "overflow-x-auto whitespace-nowrap scrollbar-none",
                  ]
                : "mb-03 block",
              hideLabel && "sr-only",
              disabled && "text-text-disabled",
            ]}
            >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
          >{/if}
        <div
          class="relative"
          data-invalid={(!isFluid && showInvalid) || undefined}
          data-warn={(!isFluid && showWarn) || undefined}
        >
          <input
            bind:this={ref}
            use:formReset={reset}
            {value}
            type="text"
            data-invalid={(!isFluid && showInvalid) || undefined}
            aria-invalid={showInvalid || undefined}
            aria-errormessage={showInvalid ? errorId : undefined}
            aria-describedby={describedBy}
            {pattern}
            {placeholder}
            {maxlength}
            id={fieldId}
            {name}
            {disabled}
            {readonly}
            {...rest}
            oninput={(event) => {
              value = event.currentTarget.value;
              rest.oninput?.(event);
            }}
            onfocus={(event) => {
              onfocus?.(event);
              if (selectTextOnFocus && !disabled)
                void tick().then(() => ref?.select());
            }}
            class={[
              "cf-time-picker-input-field type-code-02 [transition:background-color_var(--time-picker-duration)_var(--time-picker-easing)] motion-reduce:transition-none relative m-0 box-border block min-inline-0 rounded-00 border-0 border-b ps-05 pe-05 text-text-primary placeholder:text-text-placeholder outline-2 -outline-offset-2 outline-transparent focus:outline-focus disabled:cursor-not-allowed disabled:border-transparent disabled:text-text-disabled disabled:placeholder:text-text-disabled",
              isFluid
                ? "inline-full min-inline-(--cds-time-picker-input-width) block-size-xl pt-07 pb-(--cds-fluid-text-input-padding-block-end) [background:transparent]"
                : size === "sm"
                  ? "block-size-sm"
                  : size === "xl"
                    ? "block-size-lg"
                    : "block-size-md",
              !isFluid &&
                (showInvalid || showWarn
                  ? "inline-(--cds-time-picker-error-width) pe-08"
                  : "inline-(--cds-time-picker-input-width)"),
              readonly
                ? "[background:transparent] border-border-subtle"
                : light
                  ? "bg-field-02 border-border-strong"
                  : "bg-field border-border-strong",
              className,
              showInvalid && !isFluid && "outline-support-error",
              isFluid && (showInvalid || showWarn) && "border-transparent",
            ]}
          />
          {#if !isFluid && (showInvalid || showWarn)}<span
              aria-hidden="true"
              class="pointer-events-none absolute inset-e-05 inset-bs-1/2 -translate-y-1/2"
              >{#if showInvalid}<WarningFilled
                  size={16}
                  class="fill-support-error"
                />{:else}<WarningAltFilled
                  size={16}
                  class="fill-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail)"
                />{/if}</span
            >{/if}
        </div>
      </div>
      {@render children?.()}
    </div>
    {#if isFluid && (showInvalid || showWarn)}<hr
        class="m-0 mx-05 border-0 border-b border-border-subtle"
      />
      <div
        id={showInvalid ? errorId : warnId}
        role={showInvalid ? "alert" : undefined}
        class={[
          "type-helper-text-01 relative py-03 ps-05 pe-09",
          showInvalid ? "text-text-error" : "text-text-primary",
        ]}
      >
        {showInvalid ? invalidText : warnText}<span
          aria-hidden="true"
          class="absolute inset-bs-03 inset-e-05"
          >{#if showInvalid}<WarningFilled
              size={16}
              class="fill-support-error"
            />{:else}<WarningAltFilled
              size={16}
              class="fill-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail)"
            />{/if}</span
        >
      </div>{/if}
  </div>
  {#if !isFluid}{#if showInvalid}<div
        id={errorId}
        role="alert"
        class="type-helper-text-01 mt-02 text-text-error"
      >
        {invalidText}
      </div>{:else if showWarn}<div
        id={warnId}
        class="type-helper-text-01 mt-02 text-text-primary"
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
      </div>{/if}{/if}
</div>
