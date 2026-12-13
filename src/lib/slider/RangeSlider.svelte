<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
  import type {
    SliderMarks,
    SliderOrientation,
    SliderRangeDetail,
    SliderRangeFocusDetail,
  } from "./slider.js";
  export type {
    SliderRangeDetail as RangeSliderChangeDetail,
    SliderRangeFocusDetail as RangeSliderFocusDetail,
  } from "./slider.js";
  export type RangeSliderProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "oninput" | "onchange" | "onfocus" | "onblur"
  > & {
    value?: number;
    valueUpper?: number;
    max?: number;
    maxLabel?: string;
    min?: number;
    minLabel?: string;
    formatValue?: (value: number) => string;
    step?: number;
    marks?: SliderMarks;
    stepMultiplier?: number;
    minGap?: number;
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
    correctionText?: string;
    helperText?: string;
    labelText?: string;
    hideLabel?: boolean;
    name?: string;
    nameUpper?: string;
    ariaLabelInput?: string;
    ariaLabelInputUpper?: string;
    ref?: HTMLDivElement | null;
    selectTextOnFocus?: boolean;
    labelChildren?: Snippet;
    oninput?: (event: CustomEvent<SliderRangeDetail>) => void;
    onchange?: (event: CustomEvent<SliderRangeDetail>) => void;
    onfocus?: (event: CustomEvent<SliderRangeFocusDetail>) => void;
    onblur?: (event: CustomEvent<SliderRangeFocusDetail>) => void;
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
    observeSliderDirection,
    reflectSliderDefaultValue,
    resolveSliderMarks,
    sliderAreaClass,
    sliderDrag,
    sliderFilledClass,
    sliderInputClass,
    sliderKeyboardValue,
    sliderMotionStyle,
    sliderPointerPosition,
    sliderRootClass,
    sliderTrackAxis,
    sliderTrackClass,
    sliderValueFromPointer,
    type SliderHandle,
    type SliderPointerEvent,
  } from "./slider.js";

  const DEFAULT_LOWER_VALUE = 0;
  const DEFAULT_UPPER_VALUE = 100;
  const PERCENT = 100;

  let {
    value = $bindable(DEFAULT_LOWER_VALUE),
    valueUpper = $bindable(DEFAULT_UPPER_VALUE),
    max = 100,
    maxLabel = "",
    min = 0,
    minLabel = "",
    formatValue,
    step = 1,
    marks = false,
    stepMultiplier = 10,
    minGap = 0,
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
    correctionText = "The value was adjusted to the nearest allowed value.",
    helperText = "",
    labelText = "",
    hideLabel = false,
    name = "",
    nameUpper = "",
    ariaLabelInput = "Lower bound",
    ariaLabelInputUpper = "Upper bound",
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
  }: RangeSliderProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const labelId = $derived(`label-${fieldId}`);
  const errorId = $derived(`error-${fieldId}`);
  const warnId = $derived(`warn-${fieldId}`);
  const helperId = $derived(`helper-${fieldId}`);
  const readonlyId = $derived(`readonly-${fieldId}`);
  const lowerInputId = $derived(`lower-input-${fieldId}`);
  const upperInputId = $derived(`upper-input-${fieldId}`);
  const showInvalid = $derived(invalid && !disabled && !readonly);
  let correction = $state<{ lower: number; upper: number } | null>(null);
  const corrected = $derived(
    correction?.lower === value && correction?.upper === valueUpper,
  );
  const showWarn = $derived(
    (warn || corrected) && !invalid && !disabled && !readonly,
  );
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
  const percentUpper = $derived(
    max === min ? 0 : ((valueUpper - min) / (max - min)) * PERCENT,
  );
  const lowerMax = $derived(Math.max(min, valueUpper - minGap));
  const upperMin = $derived(Math.min(max, value + minGap));
  const resolvedMarks = $derived(resolveSliderMarks(marks, min, max, step));
  const hasMarkLabels = $derived(
    resolvedMarks.some((mark) => mark.label != null && mark.label !== ""),
  );
  let trackRef = $state<HTMLDivElement | null>(null);
  let rtl = $state(false);
  const inputRefs = $state<Record<SliderHandle, HTMLInputElement | null>>({
    lower: null,
    upper: null,
  });
  const thumbRefs = $state<Record<SliderHandle, HTMLDivElement | null>>({
    lower: null,
    upper: null,
  });
  let activeHandle: SliderHandle = "lower";
  let holding = false;
  let grabOffset = 0;

  function normalizeValues() {
    let lower = clampSlider(value, min, max);
    let upper = clampSlider(valueUpper, min, max);
    if (lower > upper) lower = upper;
    if (minGap > 0 && upper - lower < minGap) {
      upper = Math.min(max, lower + minGap);
      if (upper - lower < minGap) lower = Math.max(min, upper - minGap);
    }
    value = lower;
    valueUpper = upper;
  }
  // 서버 렌더에서도 기본값·역전된 두 값·최소 간격을 먼저 맞춥니다.
  untrack(normalizeValues);
  $effect.pre(normalizeValues);

  function setHandle(handle: SliderHandle, next: number) {
    correction = null;
    if (handle === "lower")
      value = Math.max(min, Math.min(next, valueUpper - minGap));
    else valueUpper = Math.min(max, Math.max(next, value + minGap));
  }
  function emitInput() {
    oninput?.(new CustomEvent("input", { detail: { value, valueUpper } }));
  }
  function emitChange() {
    onchange?.(new CustomEvent("change", { detail: { value, valueUpper } }));
  }
  function pickHandle(event: SliderPointerEvent): SliderHandle {
    const target = event.target;
    if (target instanceof Node && thumbRefs.lower?.contains(target))
      return "lower";
    if (target instanceof Node && thumbRefs.upper?.contains(target))
      return "upper";
    const point = sliderPointerPosition(event, orientation);
    if (point == null) return activeHandle;
    const distance = (node: HTMLDivElement | null) => {
      const rect = node?.getBoundingClientRect();
      if (!rect) return Number.POSITIVE_INFINITY;
      const center =
        orientation === "vertical"
          ? rect.top + rect.height / 2
          : rect.left + rect.width / 2;
      return Math.abs(center - point);
    };
    return distance(thumbRefs.lower) <= distance(thumbRefs.upper)
      ? "lower"
      : "upper";
  }
  function calculate(event: SliderPointerEvent) {
    if (disabled || readonly || !trackRef) return;
    const next = sliderValueFromPointer(
      event,
      trackRef.getBoundingClientRect(),
      { orientation, min, max, step, offset: grabOffset, rtl },
    );
    if (next == null) return;
    setHandle(activeHandle, next);
    emitInput();
  }
  function start(event: SliderPointerEvent) {
    if (disabled || readonly) return false;
    activeHandle = pickHandle(event);
    const thumb = thumbRefs[activeHandle];
    thumb?.focus({ preventScroll: true });
    grabOffset = 0;
    const point = sliderPointerPosition(event, orientation);
    const target = event.target;
    if (
      trackRef &&
      point != null &&
      target instanceof Node &&
      thumb?.contains(target)
    ) {
      const { start, length } = sliderTrackAxis(
        trackRef.getBoundingClientRect(),
        orientation,
        rtl,
      );
      const position = activeHandle === "lower" ? percent : percentUpper;
      grabOffset = point - (start + (length * position) / PERCENT);
    }
    holding = true;
    calculate(event);
    return true;
  }
  function stop() {
    const wasHolding = holding;
    holding = false;
    grabOffset = 0;
    if (wasHolding && !disabled && !readonly) emitChange();
  }
  function keydown(event: KeyboardEvent, handle: SliderHandle) {
    if (disabled || readonly) return;
    activeHandle = handle;
    const next = sliderKeyboardValue(
      event,
      handle === "lower" ? value : valueUpper,
      {
        min,
        max,
        step,
        stepMultiplier,
        rtl: orientation === "horizontal" && rtl,
      },
    );
    if (next === undefined) return;
    setHandle(handle, next);
    emitInput();
    emitChange();
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet textInput(handle: SliderHandle)}
  {@const lower = handle === "lower"}
  <div class={["relative", hideTextInput && "hidden"]}>
    <input
      bind:this={inputRefs[handle]}
      use:reflectSliderDefaultValue={lower ? value : valueUpper}
      type={hideTextInput ? "hidden" : inputType}
      id={lower ? lowerInputId : upperInputId}
      name={lower ? name : nameUpper}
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
      value={lower ? value : valueUpper}
      aria-label={lower ? ariaLabelInput : ariaLabelInputUpper}
      {disabled}
      {readonly}
      {required}
      min={lower ? min : upperMin}
      max={lower ? lowerMax : max}
      {step}
      onchange={(event) => {
        if (readonly) return;
        const next = Number(event.currentTarget.value);
        if (Number.isNaN(next)) return;
        setHandle(handle, next);
        const resolved = lower ? value : valueUpper;
        if (next !== resolved) correction = { lower: value, upper: valueUpper };
        event.currentTarget.value = String(resolved);
        emitChange();
      }}
      data-invalid={showInvalid || undefined}
      data-warn={showWarn || undefined}
      aria-invalid={showInvalid || undefined}
      aria-describedby={describedBy}
      onfocus={() => {
        if (selectTextOnFocus && !disabled)
          void tick().then(() => inputRefs[handle]?.select());
        onfocus?.(
          new CustomEvent("focus", { detail: { value, valueUpper, handle } }),
        );
      }}
      onblur={() =>
        onblur?.(
          new CustomEvent("blur", { detail: { value, valueUpper, handle } }),
        )}
    />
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
  </div>
{/snippet}

{#snippet thumb(
  handle: SliderHandle,
  trigger: TooltipTriggerHandlers | undefined,
)}
  {@const lower = handle === "lower"}
  {@const position = lower ? percent : percentUpper}
  <div
    class={[
      "cf-range-slider-thumb-wrapper absolute z-3 inline-05 block-06",
      orientation === "vertical"
        ? [
            "left-1/2 -translate-x-1/2 -rotate-90",
            lower
              ? "-translate-y-02"
              : "-translate-y-[calc(var(--cds-spacing-06)-var(--cds-spacing-02))]",
          ]
        : [
            "-translate-y-1/2 rtl:-scale-x-100",
            lower && "-translate-x-full rtl:translate-x-full",
          ],
    ]}
    style:inset-inline-start={orientation === "vertical"
      ? undefined
      : `${position}%`}
    style:top={orientation === "vertical"
      ? `${PERCENT - position}%`
      : undefined}
  >
    <div
      bind:this={thumbRefs[handle]}
      role="slider"
      tabindex={disabled || (readonly && !hideTextInput) ? undefined : 0}
      aria-disabled={disabled || undefined}
      class={[
        "cf-range-slider-thumb group/range-thumb absolute inset-0 bg-transparent outline-none before:absolute before:-z-1 before:block before:bg-background before:block-01 before:inline-(--cds-slider-thumb-track-cover-size) before:top-[calc(50%-var(--cds-spacing-01)/2)] before:content-[''] focus:before:inline-full forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText] forced-colors:focus:outline-[Highlight]",
        lower ? "before:right-0" : "before:left-0",
        readonly && "not-focus:size-0 before:hidden",
      ]}
      aria-valuemax={lower ? lowerMax : max}
      aria-valuemin={lower ? min : upperMin}
      aria-valuenow={lower ? value : valueUpper}
      aria-valuetext={formatValue?.(lower ? value : valueUpper)}
      aria-label={lower ? ariaLabelInput : ariaLabelInputUpper}
      aria-orientation={orientation}
      aria-describedby={thumbDescription}
      aria-invalid={showInvalid || undefined}
      aria-readonly={readonly || undefined}
      id={lower ? fieldId : undefined}
      onfocus={() => {
        trigger?.onfocus();
        activeHandle = handle;
      }}
      onblur={trigger?.onblur}
      onclick={trigger?.onclick}
      onmouseenter={trigger?.onmouseenter}
      onmouseleave={trigger?.onmouseleave}
      onmousedown={trigger?.onmousedown}
      onmousemove={trigger?.onmousemove}
      ontouchstart={trigger?.ontouchstart}
      onkeydown={(event) => {
        trigger?.onkeydown(event);
        keydown(event, handle);
      }}
    >
      {#each [false, true] as focusIcon (focusIcon)}
        <svg
          class={[
            "absolute inset-0 size-full",
            disabled
              ? "fill-border-disabled"
              : focusIcon
                ? "fill-interactive"
                : "fill-layer-selected-inverse [@media(any-hover:hover)]:group-[:hover]/range-thumb:fill-text-secondary",
            focusIcon
              ? "hidden group-focus/range-thumb:block"
              : "group-focus/range-thumb:hidden",
          ]}
          viewBox="0 0 16 24"
          aria-hidden="true"
        >
          {#if lower}
            <path
              d="M15.08 6.46H16v11.08h-.92zM4.46 17.54c-.25 0-.46-.21-.46-.46V6.92a.465.465 0 0 1 .69-.4l8.77 5.08a.46.46 0 0 1 0 .8l-8.77 5.08c-.07.04-.15.06-.23.06Z"
            />
            <path fill="none" d="M-4 0h24v24H-4z" />
            {#if focusIcon}
              <path d="M15.08 0H16v6.46h-.92z" />
              <path d="M0 0h.92v24H0zM15.08 0H16v24h-.92z" />
              <path d="M0 .92V0h16v.92zM0 24v-.92h16V24z" />
            {/if}
          {:else}
            <path
              d="M0 6.46h.92v11.08H0zM11.54 6.46c.25 0 .46.21.46.46v10.15a.465.465 0 0 1-.69.4L2.54 12.4a.46.46 0 0 1 0-.8l8.77-5.08c.07-.04.15-.06.23-.06Z"
            />
            <path fill="none" d="M-4 0h24v24H-4z" />
            {#if focusIcon}
              <path d="M.92 24H0v-6.46h.92z" />
              <path d="M16 24h-.92V0H16zM.92 24H0V0h.92z" />
              <path d="M16 23.08V24H0v-.92zM16 0v.92H0V0z" />
            {/if}
          {/if}
        </svg>
      {/each}
    </div>
  </div>
{/snippet}

<div
  {...rest}
  class={["cf-range-slider", sliderRootClass, className]}
  style={`${sliderMotionStyle};${style ?? ""}`}
>
  <label
    for={lowerInputId}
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
    {@render textInput("lower")}
    <div
      class="flex flex-auto items-center gap-[calc(var(--cds-spacing-05)+var(--cds-spacing-02))]"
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
          handle="lower"
          >{#snippet children(trigger)}{@render thumb(
              "lower",
              trigger,
            )}{/snippet}</SliderValueTooltip
        >
        <SliderValueTooltip
          enabled={hideTextInput}
          label={hideTextInput
            ? String(formatSliderRangeLabel("", valueUpper, formatValue))
            : ""}
          percent={percentUpper}
          {orientation}
          handle="upper"
          >{#snippet children(trigger)}{@render thumb(
              "upper",
              trigger,
            )}{/snippet}</SliderValueTooltip
        >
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
              : "bg-layer-selected-inverse group-has-[.cf-range-slider-thumb:focus]/slider:bg-border-interactive",
            orientation === "vertical"
              ? "inline-01 block-full top-0 left-1/2 origin-bottom"
              : "inline-full block-01 origin-left rtl:origin-right",
          ]}
          style:transform={orientation === "vertical"
            ? `translate(-50%, ${-percent}%) scaleY(${(percentUpper - percent) / PERCENT})`
            : `translate(${rtl ? -percent : percent}%, -50%) scaleX(${(percentUpper - percent) / PERCENT})`}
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
    </div>
    {@render textInput("upper")}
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
      role="status"
      class="type-helper-text-01 mt-02 wrap-anywhere text-text-primary"
    >
      {corrected ? correctionText : warnText}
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
