<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
  import type { SliderMarks, SliderOrientation } from "./slider.js";
  export type SliderProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "oninput" | "onchange" | "onfocus" | "onblur"
  > & {
    value?: number;
    max?: number;
    maxLabel?: string;
    min?: number;
    minLabel?: string;
    formatValue?: (value: number) => string;
    step?: number;
    marks?: SliderMarks;
    snapToMarks?: boolean;
    stepMultiplier?: number;
    required?: boolean;
    inputType?: HTMLInputAttributes["type"];
    disabled?: boolean;
    readonly?: boolean;
    readonlyText?: string;
    light?: boolean;
    hideTextInput?: boolean;
    fullWidth?: boolean;
    orientation?: SliderOrientation;
    invalid?: boolean;
    invalidText?: string;
    warn?: boolean;
    warnText?: string;
    helperText?: string;
    labelText?: string;
    hideLabel?: boolean;
    name?: string;
    ref?: HTMLDivElement | null;
    selectTextOnFocus?: boolean;
    labelChildren?: Snippet;
    oninput?: (event: CustomEvent<number>) => void;
    onchange?: (event: CustomEvent<number>) => void;
    onfocus?: (event: FocusEvent) => void;
    onblur?: (event: FocusEvent) => void;
  };
</script>

<script lang="ts">
  import { tick, untrack } from "svelte";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import SliderMarksView from "./SliderMarks.svelte";
  import SliderValueTooltip from "./SliderValueTooltip.svelte";
  import type { TooltipTriggerHandlers } from "../tooltip/IconButtonTooltip.svelte";
  import {
    clampSlider,
    formatSliderRangeLabel,
    nearestSliderMark,
    observeSliderDirection,
    reflectSliderDefaultValue,
    resolveSliderMarks,
    sliderAreaClass,
    sliderDrag,
    sliderFilledClass,
    sliderInputClass,
    sliderKeyboardValue,
    sliderMotionStyle,
    sliderRootClass,
    sliderTrackClass,
    sliderValueFromPointer,
    type SliderPointerEvent,
  } from "./slider.js";

  const DEFAULT_VALUE = 0;
  const PERCENT = 100;

  let {
    value = $bindable(DEFAULT_VALUE),
    max = 100,
    maxLabel = "",
    min = 0,
    minLabel = "",
    formatValue,
    step = 1,
    marks = false,
    snapToMarks = false,
    stepMultiplier = 10,
    required = false,
    inputType = "number",
    disabled = false,
    readonly = false,
    readonlyText = "Read-only",
    light = false,
    hideTextInput = false,
    fullWidth = false,
    orientation = "horizontal",
    id,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    helperText = "",
    labelText = "",
    hideLabel = false,
    name = "",
    ref = $bindable<HTMLDivElement | null>(null),
    selectTextOnFocus = false,
    labelChildren,
    oninput,
    onchange,
    onfocus,
    onblur,
    class: className,
    style,
    ...rest
  }: SliderProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const labelId = $derived(`label-${fieldId}`);
  const inputId = $derived(`input-${fieldId}`);
  const errorId = $derived(`error-${fieldId}`);
  const warnId = $derived(`warn-${fieldId}`);
  const helperId = $derived(`helper-${fieldId}`);
  const readonlyId = $derived(`readonly-${fieldId}`);
  const showInvalid = $derived(invalid && !disabled && !readonly);
  const showWarn = $derived(warn && !invalid && !disabled && !readonly);
  const describedBy = $derived(
    showInvalid
      ? errorId
      : showWarn
        ? warnId
        : helperText
          ? helperId
          : undefined,
  );
  const thumbDescription = $derived(
    [readonly ? readonlyId : undefined, describedBy]
      .filter(Boolean)
      .join(" ") || undefined,
  );
  const percent = $derived(
    max === min ? 0 : ((value - min) / (max - min)) * PERCENT,
  );
  const resolvedMarks = $derived(resolveSliderMarks(marks, min, max, step));
  const hasMarkLabels = $derived(
    resolvedMarks.some((mark) => mark.label != null && mark.label !== ""),
  );
  let trackRef = $state<HTMLDivElement | null>(null);
  let textInputRef = $state<HTMLInputElement | null>(null);
  let rtl = $state(false);
  let holding = false;

  function normalizeValue() {
    value = clampSlider(value, min, max);
  }
  // 서버의 첫 출력과 브라우저의 후속 제약 변경에 같은 정규화를 적용합니다.
  untrack(normalizeValue);
  $effect.pre(normalizeValue);

  function calculate(event: SliderPointerEvent) {
    if (disabled || readonly || !trackRef) return;
    let next = sliderValueFromPointer(event, trackRef.getBoundingClientRect(), {
      orientation,
      min,
      max,
      step,
      rtl,
    });
    if (next == null) return;
    if (snapToMarks && resolvedMarks.length)
      next = nearestSliderMark(next, resolvedMarks)!.value;
    value = next;
    oninput?.(new CustomEvent("input", { detail: value }));
  }
  function start(event: SliderPointerEvent) {
    if (disabled || readonly) return false;
    holding = true;
    calculate(event);
    return true;
  }
  function stop() {
    const wasHolding = holding;
    holding = false;
    if (wasHolding && !disabled && !readonly)
      onchange?.(new CustomEvent("change", { detail: value }));
  }
  function keydown(event: KeyboardEvent) {
    if (disabled || readonly) return;
    const next = sliderKeyboardValue(event, value, {
      min,
      max,
      step,
      stepMultiplier,
      snapToMarks,
      marks: resolvedMarks,
      rtl: orientation === "horizontal" && rtl,
    });
    if (next === undefined) return;
    value = next;
    oninput?.(new CustomEvent("input", { detail: value }));
    onchange?.(new CustomEvent("change", { detail: value }));
  }
</script>

{#snippet thumb(trigger: TooltipTriggerHandlers | undefined)}
  <div
    role="slider"
    tabindex={disabled || (readonly && !hideTextInput) ? undefined : 0}
    aria-disabled={disabled || undefined}
    class={[
      "cf-slider-thumb absolute z-3 rounded-max -translate-1/2 outline-none [transition:scale_var(--slider-duration)_var(--slider-easing),background-color_var(--slider-duration)_var(--slider-easing),box-shadow_var(--slider-duration)_var(--slider-easing)] motion-reduce:transition-none forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText] forced-colors:focus:outline-[Highlight]",
      orientation === "vertical" ? "left-1/2" : "rtl:translate-x-1/2",
      readonly
        ? "size-0 focus:inline-(--cds-slider-thumb-size) focus:block-(--cds-slider-thumb-size) focus:outline-2 focus:outline-focus"
        : "inline-(--cds-slider-thumb-size) block-(--cds-slider-thumb-size)",
      disabled
        ? "bg-border-disabled"
        : [
            "bg-layer-selected-inverse",
            !readonly &&
              "[@media(any-hover:hover)]:[&:hover]:scale-[1.4286] focus:scale-[1.4286] focus:bg-interactive focus:shadow-[inset_0_0_0_2px_var(--cds-interactive),inset_0_0_0_3px_var(--cds-layer)] active:scale-[1.4286] active:shadow-[inset_0_0_0_2px_var(--cds-interactive)]",
          ],
    ]}
    style:inset-inline-start={orientation === "vertical"
      ? undefined
      : `${percent}%`}
    style:top={orientation === "vertical" ? `${PERCENT - percent}%` : undefined}
    aria-valuemax={max}
    aria-valuemin={min}
    aria-valuenow={value}
    aria-valuetext={formatValue?.(value)}
    aria-labelledby={labelId}
    aria-orientation={orientation}
    aria-describedby={thumbDescription}
    aria-invalid={showInvalid || undefined}
    aria-readonly={readonly || undefined}
    id={fieldId}
    onfocus={trigger?.onfocus}
    onblur={trigger?.onblur}
    onclick={trigger?.onclick}
    onmouseenter={trigger?.onmouseenter}
    onmouseleave={trigger?.onmouseleave}
    onmousedown={trigger?.onmousedown}
    onmousemove={trigger?.onmousemove}
    ontouchstart={trigger?.ontouchstart}
    onkeydown={(event) => {
      trigger?.onkeydown(event);
      keydown(event);
    }}
  ></div>
{/snippet}

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={["cf-slider", sliderRootClass, className]}
  style={`${sliderMotionStyle};${style ?? ""}`}
>
  <label
    for={inputId}
    id={labelId}
    class={[
      "type-label-01 inline-block mb-03 align-baseline",
      disabled ? "text-text-disabled" : "text-text-secondary",
      hideLabel && "sr-only",
    ]}
  >
    {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
  </label>
  <div
    class={[
      "cf-slider-container relative flex items-center gap-05 select-none",
      fullWidth && "inline-full",
    ]}
  >
    <span
      class={[
        "type-body-compact-01 whitespace-nowrap",
        disabled ? "text-text-disabled" : "text-text-primary",
      ]}>{formatSliderRangeLabel(minLabel, min, formatValue)}</span
    >
    <div
      bind:this={ref}
      class={sliderAreaClass({
        orientation,
        fullWidth,
        hasMarkLabels,
        disabled,
        readonly,
      })}
      data-slider-track-area
      use:sliderDrag={{ start, move: calculate, stop }}
      use:observeSliderDirection={(value) => (rtl = value)}
    >
      <SliderValueTooltip
        enabled={hideTextInput}
        label={hideTextInput
          ? String(formatSliderRangeLabel("", value, formatValue))
          : ""}
        {percent}
        {orientation}
      >
        {#snippet children(trigger)}{@render thumb(trigger)}{/snippet}
      </SliderValueTooltip>
      <div
        bind:this={trackRef}
        data-slider-track
        class={[
          sliderTrackClass,
          disabled ? "bg-border-disabled" : "bg-border-subtle",
          resolvedMarks.length && "before:hidden",
          orientation === "vertical"
            ? "inline-01 block-full top-0 left-1/2 -translate-x-1/2 before:inline-02 before:block-01 before:top-1/2 before:left-(--cds-slider-midpoint-offset) before:-translate-y-1/2"
            : "inline-full block-01 -translate-y-1/2 before:inline-01 before:block-02 before:top-(--cds-slider-midpoint-offset) before:left-1/2 before:-translate-x-1/2",
        ]}
      ></div>
      <div
        data-slider-filled-track
        class={[
          sliderFilledClass,
          disabled
            ? "bg-border-disabled"
            : "bg-layer-selected-inverse group-has-[.cf-slider-thumb:focus]/slider:bg-border-interactive",
          orientation === "vertical"
            ? "inline-01 block-full top-0 left-1/2 origin-bottom"
            : "inline-full block-01 origin-left rtl:origin-right",
        ]}
        style:transform={orientation === "vertical"
          ? `translate(-50%, 0) scaleY(${percent / PERCENT})`
          : `translate(0, -50%) scaleX(${percent / PERCENT})`}
      ></div>
      <SliderMarksView
        marks={resolvedMarks}
        {min}
        {max}
        {orientation}
        {disabled}
      />
    </div>
    <span
      class={[
        "type-body-compact-01 whitespace-nowrap",
        disabled ? "text-text-disabled" : "text-text-primary",
      ]}>{formatSliderRangeLabel(maxLabel, max, formatValue)}</span
    >
    <div class="relative">
      {#if showInvalid}
        <WarningFilled
          size={16}
          class="absolute inset-bs-1/2 inset-e-05 -translate-y-1/2 fill-support-error"
          aria-hidden="true"
        />
      {:else if showWarn}
        <WarningAltFilled
          size={16}
          class="absolute inset-bs-1/2 inset-e-05 -translate-y-1/2 fill-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
          aria-hidden="true"
        />
      {/if}
      <input
        bind:this={textInputRef}
        use:reflectSliderDefaultValue={value}
        type={hideTextInput ? "hidden" : inputType}
        id={inputId}
        {name}
        class={[
          sliderInputClass,
          showInvalid || showWarn
            ? "inline-12 pe-09 text-start"
            : "inline-10 text-center",
          readonly ? "bg-transparent" : light ? "bg-field-02" : "bg-field",
          showInvalid
            ? "outline-support-error [@media_screen_and_(prefers-contrast)]:outline-dotted"
            : "outline-transparent",
        ]}
        {value}
        aria-labelledby={rest["aria-label"] ? undefined : labelId}
        aria-label={rest["aria-label"] ?? "Slider number input"}
        {disabled}
        {readonly}
        {required}
        {min}
        {max}
        {step}
        onchange={(event) => {
          if (readonly) return;
          value = clampSlider(Number(event.currentTarget.value), min, max);
          event.currentTarget.value = String(value);
          onchange?.(new CustomEvent("change", { detail: value }));
        }}
        data-invalid={showInvalid || undefined}
        data-warn={showWarn || undefined}
        aria-invalid={showInvalid || undefined}
        aria-describedby={describedBy}
        onfocus={(event) => {
          onfocus?.(event);
          if (selectTextOnFocus && !disabled)
            void tick().then(() => textInputRef?.select());
        }}
        {onblur}
      />
    </div>
  </div>
  {#if showInvalid}
    <div
      id={errorId}
      class="type-helper-text-01 mt-02 wrap-anywhere text-text-error"
    >
      {invalidText}
    </div>
  {:else if showWarn}
    <div
      id={warnId}
      class="type-helper-text-01 mt-02 wrap-anywhere text-text-primary"
    >
      {warnText}
    </div>
  {:else if helperText}
    <div
      id={helperId}
      class={[
        "type-helper-text-01 inline-full mt-02 wrap-anywhere",
        disabled ? "text-text-disabled" : "text-text-helper",
      ]}
    >
      {helperText}
    </div>
  {/if}
  {#if readonly}<span id={readonlyId} class="sr-only">{readonlyText}</span>{/if}
</div>
