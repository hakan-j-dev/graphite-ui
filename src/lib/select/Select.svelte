<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLSelectAttributes } from "svelte/elements";
  export type { CarbonSelectContext } from "./select-context.js";
  export type SelectProps<Value extends string | number = string | number> =
    Omit<HTMLSelectAttributes, "size" | "children"> & {
      selected?: Value;
      size?: "xs" | "sm" | "xl";
      inline?: boolean;
      light?: boolean;
      invalid?: boolean;
      invalidText?: string;
      warn?: boolean;
      warnText?: string;
      helperText?: string;
      noLabel?: boolean;
      labelText?: string;
      hideLabel?: boolean;
      ref?: HTMLSelectElement | null;
      readonly?: boolean;
      readonlyText?: string;
      fluid?: boolean;
      decorator?: Snippet;
      slug?: Snippet;
      labelChildren?: Snippet;
      children?: Snippet;
      onupdate?: (event: CustomEvent<Value>) => void;
    };
</script>

<script lang="ts" generics="Value extends string | number = string | number">
  import { getContext, setContext, tick, onDestroy, untrack } from "svelte";
  import { writable } from "svelte/store";
  import { SvelteMap } from "svelte/reactivity";
  import { motion, resolveDuration } from "@carbon/motion";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import WarningFilled from "carbon-icons-svelte/lib/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import { animateHeight } from "../internal/animate-height.js";
  import type { CarbonSelectContext, SelectValue } from "./select-context.js";
  import InputDecorator from "../internal/InputDecorator.svelte";
  import {
    selectAIPositions,
    selectAIFluidPositions,
    selectAIFieldClasses,
    selectAIStatusPosition,
  } from "./select-ai-styles.js";

  const NO_SELECTED_OPTION = -1;

  let {
    selected = $bindable<Value | undefined>(undefined),
    size,
    inline = false,
    light = false,
    disabled = false,
    id,
    name,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    helperText = "",
    noLabel = false,
    labelText = "",
    hideLabel = false,
    ref = $bindable<HTMLSelectElement | null>(null),
    required = false,
    readonly = false,
    readonlyText = "Read-only",
    fluid = false,
    decorator,
    slug,
    labelChildren,
    children,
    class: className,
    style,
    onupdate,
    onchange,
    onmousedown,
    onkeydown,
    ...rest
  }: SelectProps<Value> = $props();

  const decoration = $derived(slug ?? decorator);
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const errorId = $derived(`error-${fieldId}`);
  const warnId = $derived(`warn-${fieldId}`);
  const helperId = $derived(`helper-${fieldId}`);
  const readonlyId = $derived(`readonly-${fieldId}`);
  const formContext = getContext<{ isFluid?: boolean } | undefined>(
    "carbon:Form",
  );
  const isFluid = $derived(!inline && (fluid || !!formContext?.isFluid));
  const showInvalid = $derived(invalid && !disabled && !readonly);
  const showWarn = $derived(warn && !invalid && !disabled && !readonly);
  const describedBy = $derived(
    [
      readonly ? readonlyId : undefined,
      showInvalid
        ? errorId
        : showWarn
          ? warnId
          : !isFluid && helperText
            ? helperId
            : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined,
  );
  const fieldHeight = $derived(
    size === "xs"
      ? "block-size-xs"
      : size === "sm"
        ? "block-size-sm"
        : size === "xl"
          ? "block-size-lg"
          : "block-size-md",
  );
  const motionStyle = `--select-duration:${resolveDuration("fast-01")}; --select-easing:${motion("standard", "productive")}`;

  const selectedValue = writable<SelectValue | undefined>(
    untrack(() => selected),
  );
  const defaultValue = writable<SelectValue | undefined>(undefined);
  const itemTypesByValue = new SvelteMap<string, "number" | "string">();
  let defaultItemId: string | undefined;
  let hasSettledValue = false;
  let alive = true;
  let syncScheduled = false;

  function setDefaultValue(itemId: string, value: SelectValue) {
    if (defaultItemId === undefined) {
      defaultItemId = itemId;
      defaultValue.set(value);
    } else if (defaultItemId === itemId) {
      selectedValue.set(value);
    }
    itemTypesByValue.set(
      String(value),
      typeof value === "number" ? "number" : "string",
    );
  }

  // 나중에 추가된 선택지도 기존 selected 값을 표시하도록 한 번의 DOM 동기화로 묶는다.
  function syncNativeSelectValue() {
    if (syncScheduled || !alive) return;
    syncScheduled = true;
    void tick().then(() => {
      syncScheduled = false;
      if (!alive || !ref) return;
      const next = $selectedValue == null ? "" : String($selectedValue);
      if (ref.selectedIndex === NO_SELECTED_OPTION || ref.value !== next)
        ref.value = next;
    });
  }

  setContext<CarbonSelectContext>("carbon:Select", {
    selectedValue,
    setDefaultValue,
    syncNativeSelectValue,
  });
  $effect.pre(() => {
    const next = selected ?? $defaultValue;
    untrack(() => {
      selectedValue.set(next);
      syncNativeSelectValue();
    });
  });
  $effect(() => {
    const next = $selectedValue;
    untrack(() => {
      if (selected !== next) {
        selected = next as Value | undefined;
        if (hasSettledValue)
          onupdate?.(new CustomEvent("update", { detail: next as Value }));
      }
      if (next !== undefined) hasSettledValue = true;
    });
  });
  onDestroy(() => {
    alive = false;
  });

  function handleChange(
    event: Event & { currentTarget: EventTarget & HTMLSelectElement },
  ) {
    const raw = event.currentTarget.value;
    selectedValue.set(
      itemTypesByValue.get(raw) === "number" ? Number(raw) : raw,
    );
    onchange?.(event);
  }
  function handleMousedown(
    event: MouseEvent & { currentTarget: EventTarget & HTMLSelectElement },
  ) {
    if (readonly) {
      event.preventDefault();
      event.currentTarget.focus();
    }
    onmousedown?.(event);
  }
  function handleKeydown(
    event: KeyboardEvent & { currentTarget: EventTarget & HTMLSelectElement },
  ) {
    if (
      readonly &&
      event.key !== "Tab" &&
      event.key !== "Shift" &&
      !event.ctrlKey &&
      !event.metaKey
    )
      event.preventDefault();
    onkeydown?.(event);
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  class="cf-select flow-root flex-auto min-inline-0 type-body-compact-01"
  data-fluid={isFluid || undefined}
  data-inline={inline || undefined}
  use:animateHeight
>
  <div
    class={[
      "relative flex inline-full min-inline-0",
      inline ? "flex-row items-center" : "flex-col items-start",
      isFluid &&
        "bg-field [transition:background-color_var(--select-duration)_var(--select-easing),outline_var(--select-duration)_var(--select-easing)] motion-reduce:transition-none",
      isFluid && showWarn && "border-be border-border-strong",
    ]}
    style={motionStyle}
  >
    {#if !noLabel && (labelText || labelChildren)}
      <label
        for={fieldId}
        class={[
          "type-label-01 inline-block align-baseline",
          disabled ? "text-text-disabled" : "text-text-secondary",
          hideLabel
            ? "sr-only"
            : isFluid
              ? "absolute z-1 m-0 flex block-05 items-center inset-bs-(--cds-fluid-select-label-offset) inset-s-05 inline-[calc(100%-2*var(--cds-spacing-05))]"
              : inline
                ? "me-03 whitespace-nowrap"
                : "mb-03",
        ]}
      >
        {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
      </label>
    {/if}
    <div
      class={[
        "min-inline-0",
        inline ? "cf-select-inline-wrapper flex-1" : "inline-full",
      ]}
    >
      <div
        data-invalid={showInvalid || undefined}
        data-select-status={showInvalid || showWarn || undefined}
        data-select-fluid={isFluid || undefined}
        class={[
          "cf-select-input-wrapper relative inline-full",
          decoration && selectAIPositions,
          decoration && isFluid && selectAIFluidPositions,
          isFluid
            ? "block outline-2 -outline-offset-2 focus-within:outline-focus forced-colors:focus-within:outline-[Highlight]"
            : "flex items-center",
          isFluid &&
            (showInvalid ? "outline-support-error" : "outline-transparent"),
        ]}
      >
        <select
          bind:this={ref}
          aria-describedby={describedBy}
          aria-invalid={showInvalid || undefined}
          aria-readonly={readonly || undefined}
          {disabled}
          {required}
          id={fieldId}
          {name}
          {...rest}
          class={[
            "type-body-compact-01 box-border m-0 block min-inline-0 inline-full appearance-none rounded-00 border-0 py-0 text-text-primary opacity-100 text-ellipsis outline-2 outline-transparent -outline-offset-2 [transition:outline_var(--select-duration)_var(--select-easing)] motion-reduce:transition-none disabled:cursor-not-allowed disabled:border-transparent disabled:text-text-disabled",
            fieldHeight,
            readonly
              ? "cursor-default bg-transparent hover:bg-transparent"
              : [
                  "cursor-pointer hover:enabled:bg-field-hover",
                  inline
                    ? "bg-transparent focus:bg-background disabled:bg-background"
                    : light
                      ? "bg-field-02 disabled:bg-field-02"
                      : "bg-field disabled:bg-field",
                ],
            inline
              ? undefined
              : [
                  "border-be",
                  readonly ? "border-border-subtle" : "border-border-strong",
                ],
            isFluid
              ? [
                  "min-block-10 pt-07 ps-05 pe-07 pb-(--cds-fluid-select-padding-block-end) outline-none focus:outline-none",
                  (showInvalid || showWarn) && "border-transparent",
                ]
              : [
                  "focus:outline-focus forced-colors:focus:outline-[Highlight]",
                  showInvalid && "not-focus:outline-support-error",
                  inline
                    ? [
                        "ps-03",
                        showInvalid
                          ? "pe-(--cds-select-inline-invalid-padding-inline-end)"
                          : "pe-09",
                      ]
                    : ["ps-05", showInvalid || showWarn ? "pe-10" : "pe-09"],
                ],
            decoration &&
              !inline &&
              selectAIFieldClasses({
                slug: !!slug,
                status: showInvalid || showWarn,
                fluid: isFluid,
                invalid: showInvalid,
              }),
            className,
          ]}
          style={`${motionStyle}; ${style ?? ""}`}
          onchange={handleChange}
          onmousedown={handleMousedown}
          onkeydown={handleKeydown}>{@render children?.()}</select
        >
        <span
          class={[
            "pointer-events-none absolute flex inline-05 items-center justify-center",
            isFluid
              ? "block-05 inset-bs-(--cds-fluid-select-arrow-offset) inset-e-04"
              : ["inset-bs-0 block-full", inline ? "inset-e-03" : "inset-e-05"],
            disabled || readonly ? "text-icon-disabled" : "text-icon-primary",
          ]}
          aria-hidden="true"
          ><ChevronDown
            size={16}
            class="forced-colors:fill-[ButtonText]"
          /></span
        >
        {#if showInvalid || showWarn}
          <span
            class={[
              "cf-select-status-icon pointer-events-none absolute inline-05 block-05",
              decoration && !isFluid && selectAIStatusPosition,
              isFluid
                ? "inset-bs-(--cds-fluid-select-status-offset) inset-e-05"
                : [
                    "inset-bs-1/2 -translate-y-1/2",
                    inline ? "inset-e-07" : "inset-e-08",
                  ],
            ]}
            aria-hidden="true"
          >
            {#if showInvalid}<WarningFilled
                size={16}
                class="fill-support-error"
              />{:else}<WarningAltFilled
                size={16}
                class="fill-support-warning **:data-[icon-path=inner-path]:fill-(--cds-warning-icon-detail) **:data-[icon-path=inner-path]:opacity-100"
              />{/if}
          </span>
        {/if}
        {#if decoration && !inline}
          {#if slug}
            <InputDecorator wrap={false}>{@render decoration()}</InputDecorator>
          {:else}
            <div data-select-decorator>
              <InputDecorator wrap={false}
                >{@render decoration()}</InputDecorator
              >
            </div>
          {/if}
        {/if}
        {#if isFluid && (showInvalid || showWarn)}
          <hr class="m-0 mx-05 border-0 border-be border-border-subtle" />
          <div
            id={showInvalid ? errorId : warnId}
            class={[
              "type-helper-text-01 py-03 ps-05 pe-09 wrap-anywhere",
              showInvalid ? "text-text-error" : "text-text-primary",
            ]}
          >
            {showInvalid ? invalidText : warnText}
          </div>
        {/if}
      </div>
      {#if readonly}<span id={readonlyId} class="sr-only">{readonlyText}</span
        >{/if}
      {#if !isFluid && showInvalid}
        <div
          id={errorId}
          class={[
            "type-helper-text-01 text-text-error wrap-anywhere",
            inline ? "ps-03" : "mt-02",
          ]}
        >
          {invalidText}
        </div>
      {/if}
      {#if !isFluid && showWarn}
        <div
          id={warnId}
          class={[
            "type-helper-text-01 text-text-primary wrap-anywhere",
            inline ? "ps-03" : "mt-02",
          ]}
        >
          {warnText}
        </div>
      {/if}
    </div>
    {#if !isFluid && helperText && !showInvalid && !showWarn}
      <div
        id={helperId}
        class={[
          "type-helper-text-01 wrap-anywhere",
          inline ? "ms-03" : "mt-02 inline-full",
          disabled ? "text-text-disabled" : "text-text-helper",
        ]}
      >
        {helperText}
      </div>
    {/if}
  </div>
</div>
