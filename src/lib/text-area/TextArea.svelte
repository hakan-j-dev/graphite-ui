<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes, HTMLTextareaAttributes } from "svelte/elements";

  type WrapperEvents = Pick<
    HTMLAttributes<HTMLDivElement>,
    "onclick" | "onmouseover" | "onmouseenter" | "onmouseleave"
  >;
  export type TextAreaProps = Omit<
    HTMLTextareaAttributes,
    "value" | "rows" | "cols" | "children" | keyof WrapperEvents
  > &
    WrapperEvents & {
      value?: string | null;
      rows?: number;
      cols?: number;
      grow?: boolean;
      maxRows?: number;
      maxCount?: number;
      counterText?: (count: number, max: number) => string;
      limitReachedText?: string;
      light?: boolean;
      helperText?: string;
      labelText?: string;
      hideLabel?: boolean;
      invalid?: boolean;
      invalidText?: string;
      warn?: boolean;
      warnText?: string;
      fluid?: boolean;
      ref?: HTMLTextAreaElement | null;
      selectTextOnFocus?: boolean;
      labelChildren?: Snippet;
      decorator?: Snippet;
      /** @deprecated decorator를 사용한다. */
      slug?: Snippet;
    };
</script>

<script lang="ts">
  import { getContext, tick } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import WarningFilled from "carbon-icons-svelte/lib/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import { animateHeight } from "../internal/animate-height.js";
  import InputDecorator from "../internal/InputDecorator.svelte";
  import {
    textAreaAIFieldClasses,
    textAreaAIPositions,
    textAreaAIStatusPositions,
    textAreaAIFluidStatusPositions,
    textAreaAIWrapperClasses,
  } from "../internal/input-ai-styles.js";
  import {
    graphemeCount,
    truncateGraphemes,
    resizeTextArea,
  } from "./text-area.js";

  let {
    value = $bindable<string | null>(""),
    placeholder = "",
    cols,
    rows = 4,
    grow = false,
    maxRows,
    maxCount,
    counterText = (count, max) => `${count} of ${max} characters`,
    limitReachedText = "Character limit reached",
    light = false,
    disabled = false,
    readonly = false,
    helperText = "",
    labelText = "",
    hideLabel = false,
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    fluid = false,
    id,
    name,
    ref = $bindable<HTMLTextAreaElement | null>(null),
    selectTextOnFocus = false,
    labelChildren,
    decorator,
    slug,
    class: className,
    style,
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
    oninput,
    onfocus,
    onbeforeinput,
    ...rest
  }: TextAreaProps = $props();

  const formContext = getContext<{ isFluid?: boolean } | undefined>(
    "carbon:Form",
  );
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const helperId = $derived(`helper-${fieldId}`);
  const errorId = $derived(`error-${fieldId}`);
  const warnId = $derived(`warn-${fieldId}`);
  const counterId = $derived(`counter-${fieldId}`);
  const isFluid = $derived(fluid || !!formContext?.isFluid);
  const fieldBackground = $derived(light ? "bg-field-02" : "bg-field");
  const showInvalid = $derived(invalid && !disabled && !readonly);
  const showWarn = $derived(warn && !invalid && !disabled && !readonly);
  const decoration = $derived(slug ?? decorator);
  const count = $derived(graphemeCount(value ?? ""));
  const hasMaxCount = $derived(typeof maxCount === "number");
  const overCount = $derived(
    hasMaxCount && count > maxCount! && !disabled && !readonly,
  );
  const describedBy = $derived(
    [
      !isFluid && showWarn
        ? warnId
        : !isFluid && !showInvalid && !showWarn && helperText
          ? helperId
          : undefined,
      hasMaxCount ? counterId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined,
  );
  const wrapperEvents = $derived({
    onclick,
    onmouseover,
    onmouseenter,
    onmouseleave,
  });
  const motionStyle = `--text-area-duration:${resolveDuration("fast-01")}; --text-area-easing:${motion("standard", "productive")}`;
  let previousCount: number | undefined;
  let limitAnnouncement = $state("");
  $effect(() => {
    if (
      maxCount !== undefined &&
      maxCount > 0 &&
      count === maxCount &&
      previousCount !== undefined &&
      previousCount !== maxCount
    ) {
      limitAnnouncement = limitReachedText;
    } else if (count !== maxCount) {
      limitAnnouncement = "";
    }
    previousCount = count;
  });

  // 원본처럼 조합 입력 중인 텍스트는 자르지 않고, 외부에서 받은 초과값도 보존한다.
  function beforeInput(
    event: InputEvent & { currentTarget: EventTarget & HTMLTextAreaElement },
  ) {
    if (
      maxCount !== undefined &&
      !event.isComposing &&
      event.inputType.startsWith("insert")
    ) {
      const node = event.currentTarget;
      const data =
        event.data ??
        event.dataTransfer?.getData("text/plain") ??
        (event.inputType === "insertLineBreak" ||
        event.inputType === "insertParagraph"
          ? "\n"
          : "");
      if (data) {
        const start = node.selectionStart;
        const end = node.selectionEnd;
        const kept = node.value.slice(0, start) + node.value.slice(end);
        if (
          graphemeCount(
            node.value.slice(0, start) + data + node.value.slice(end),
          ) > maxCount
        ) {
          event.preventDefault();
          const room = maxCount - graphemeCount(kept);
          if (room > 0) {
            node.setRangeText(truncateGraphemes(data, room), start, end, "end");
            node.dispatchEvent(new Event("input", { bubbles: true }));
          }
        }
      }
    }
    onbeforeinput?.(event);
  }

  function followFormReset(node: HTMLTextAreaElement) {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const reset = (event: Event) => {
      if (event.target !== node.form) return;
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (!event.defaultPrevented) value = node.value;
      });
    };
    window.addEventListener("reset", reset, true);
    return {
      destroy() {
        window.removeEventListener("reset", reset, true);
        clearTimeout(timeout);
      },
    };
  }

  function autoGrow(
    node: HTMLTextAreaElement,
    options: {
      grow: boolean;
      maxRows?: number;
      value: string | null;
      rows: number;
      style: string | null | undefined;
      fluid: boolean;
      invalid: boolean;
    },
  ) {
    let current = options;
    let frame = 0;
    let alive = true;
    function schedule() {
      if (!alive) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (current.grow) resizeTextArea(node, current.maxRows);
        else {
          node.style.height = "";
          node.style.overflowY = "";
        }
      });
    }
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(() => {
            if (current.grow) schedule();
          });
    observer?.observe(node);
    document.fonts?.ready.then(schedule);
    schedule();
    return {
      update(next: typeof options) {
        current = next;
        schedule();
      },
      destroy() {
        alive = false;
        cancelAnimationFrame(frame);
        observer?.disconnect();
      },
    };
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...wrapperEvents}
  class="cf-text-area flow-root flex-auto min-inline-0"
  data-fluid={isFluid || undefined}
  use:animateHeight
>
  <div class="type-body-compact-01 flex flex-col items-start min-inline-0">
    {#if labelText || labelChildren || hasMaxCount}
      <div class="relative flex inline-full justify-between">
        {#if labelText || labelChildren}
          <label
            for={fieldId}
            class={[
              "type-label-01 inline-block align-baseline",
              disabled ? "text-text-disabled" : "text-text-secondary",
              hideLabel
                ? "sr-only"
                : isFluid
                  ? "absolute z-1 m-0 flex block-05 items-center inset-bs-(--cds-fluid-text-area-label-offset) inset-s-05"
                  : "mb-03",
            ]}
          >
            {#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}
          </label>
        {/if}
        {#if hasMaxCount}
          <div
            class={[
              "cf-text-area-counter type-label-01 ms-auto",
              isFluid
                ? "absolute z-1 m-0 flex block-05 items-center inset-bs-(--cds-fluid-text-area-label-offset) inset-e-05"
                : "mb-03",
              disabled
                ? "text-text-disabled"
                : overCount
                  ? "text-text-error"
                  : "text-text-secondary",
            ]}
          >
            <span aria-hidden="true">{count}/{maxCount}</span>
            <span id={counterId} class="sr-only"
              >{counterText(count, maxCount!)}</span
            >
          </div>
        {/if}
      </div>
    {/if}
    {#if hasMaxCount}
      <div class="sr-only" aria-live="polite" aria-atomic="true">
        {limitAnnouncement}
      </div>
    {/if}
    <div
      class={[
        "cf-text-area-wrapper relative flex inline-full max-inline-full",
        decoration && [
          textAreaAIPositions,
          (showInvalid || showWarn) &&
            (isFluid
              ? textAreaAIFluidStatusPositions
              : textAreaAIStatusPositions),
          isFluid && textAreaAIWrapperClasses(!!slug),
        ],
        isFluid && [
          "flex-col outline-2 -outline-offset-2 focus-within:outline-focus forced-colors:focus-within:outline-[Highlight]",
          readonly ? "bg-transparent" : fieldBackground,
          showInvalid ? "outline-support-error" : "outline-transparent",
        ],
      ]}
      data-invalid={showInvalid || undefined}
      data-warn={showWarn || undefined}
    >
      {#if (showInvalid || showWarn) && !isFluid}
        <span
          class="pointer-events-none absolute inset-bs-04 inset-e-05 inline-05 block-05"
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
      <textarea
        bind:this={ref}
        use:followFormReset
        bind:value
        use:autoGrow={{
          grow,
          maxRows,
          value,
          rows,
          style,
          fluid: isFluid,
          invalid: showInvalid,
        }}
        aria-invalid={showInvalid || overCount || undefined}
        aria-errormessage={showInvalid ? errorId : undefined}
        aria-describedby={describedBy}
        data-warn={showWarn || undefined}
        {disabled}
        id={fieldId}
        {name}
        {cols}
        {rows}
        {placeholder}
        {readonly}
        {...rest}
        class={[
          "type-body-01 scrollbar-explicit box-border m-0 rounded-00 border-0 text-text-primary min-inline-(--cds-text-area-min-width) inline-full max-inline-full outline-2 outline-transparent -outline-offset-2 placeholder:text-text-placeholder disabled:cursor-not-allowed disabled:border-transparent disabled:resize-none disabled:text-text-disabled disabled:placeholder:text-text-disabled disabled:outline-none [transition:background-color_var(--text-area-duration)_var(--text-area-easing),outline_var(--text-area-duration)_var(--text-area-easing)] motion-reduce:transition-none",
          !(isFluid && showWarn) && "border-be border-border-strong",
          fieldBackground,
          readonly && "[background:transparent] border-border-subtle",
          disabled && "bg-field",
          decoration &&
            textAreaAIFieldClasses({
              slug: !!slug,
              status: showInvalid || showWarn,
              fluid: isFluid,
            }),
          isFluid
            ? [
                "min-block-10 px-05 mt-07 pt-0 pb-(--cds-fluid-text-area-padding-block-end) outline-none focus:border-transparent focus:outline-none active:outline-none",
                showInvalid && "border-transparent",
              ]
            : [
                "min-block-size-md pt-(--cds-text-area-padding-block-start) pb-03 px-05 focus:outline-focus active:outline-focus forced-colors:focus:outline-[Highlight]",
                showInvalid && "not-focus:outline-support-error",
              ],
          typeof cols === "number" ||
          grow ||
          (isFluid && (showInvalid || showWarn))
            ? "resize-none"
            : "resize-y",
          className,
        ]}
        style={`${motionStyle}; ${style ?? ""}`}
        oninput={(event) => {
          value = event.currentTarget.value;
          oninput?.(event);
        }}
        onfocus={(event) => {
          if (selectTextOnFocus && !disabled)
            void tick().then(() => ref?.select());
          onfocus?.(event);
        }}
        onbeforeinput={beforeInput}></textarea>
      {#if decoration}
        <InputDecorator wrap={!slug}>{@render decoration()}</InputDecorator>
      {/if}
      {#if isFluid && (showInvalid || showWarn)}
        <hr class="m-0 mx-05 border-0 border-bs border-border-subtle" />
        <div
          id={showInvalid ? errorId : warnId}
          role={showInvalid ? "alert" : undefined}
          class={[
            "relative type-helper-text-01 m-0 py-03 ps-05 pe-09 wrap-anywhere",
            fieldBackground,
            showInvalid
              ? "text-text-error"
              : "text-text-primary border-be border-border-strong",
          ]}
        >
          {showInvalid ? invalidText : warnText}
          <span
            class="pointer-events-none absolute inset-bs-03 inset-e-05 inline-05 block-05"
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
        </div>
      {/if}
    </div>
    {#if !isFluid && !showInvalid && !showWarn && helperText}
      <div
        id={helperId}
        class={[
          "type-helper-text-01 mt-02 inline-full wrap-anywhere",
          disabled ? "text-text-disabled" : "text-text-helper",
        ]}
      >
        {helperText}
      </div>
    {/if}
    {#if !isFluid && showInvalid}
      <div
        id={errorId}
        role="alert"
        class="type-helper-text-01 mt-02 text-text-error wrap-anywhere"
      >
        {invalidText}
      </div>
    {/if}
    {#if !isFluid && showWarn}
      <div
        id={warnId}
        class="type-helper-text-01 mt-02 text-text-primary wrap-anywhere"
      >
        {warnText}
      </div>
    {/if}
  </div>
</div>
