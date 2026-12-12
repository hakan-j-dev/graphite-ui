<script lang="ts" generics="T = unknown">
  import { getContext, untrack, type Snippet } from "svelte";
  import ChoiceDecorator from "../internal/ChoiceDecorator.svelte";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
  import WarningFilled from "../icons/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import { animateHeight } from "../internal/animate-height.js";
  import { formReset } from "../internal/form-reset.js";
  import {
    buildFieldIds,
    joinDescribedBy,
    resolveStatusDescribedBy,
    resolveValidationVisibility,
  } from "../internal/field-status.js";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  import { checkboxLabelClasses } from "./checkbox-appearance.js";
  import {
    checkboxGroupContext,
    type CheckboxGroupContext,
  } from "./checkbox-context.js";

  type Props = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange" | "onfocus" | "onblur"
  > & {
    value?: T;
    checked?: boolean;
    group?: readonly T[];
    indeterminate?: boolean;
    skeleton?: boolean;
    required?: boolean;
    readonly?: boolean;
    readonlyText?: string;
    disabled?: boolean;
    labelText?: string;
    hideLabel?: boolean;
    helperText?: string;
    invalid?: boolean;
    invalidText?: string;
    warn?: boolean;
    warnText?: string;
    name?: string;
    form?: string;
    decorative?: boolean;
    noMargin?: boolean;
    ref?: HTMLInputElement | null;
    labelChildren?: Snippet;
    decorator?: Snippet;
    slug?: Snippet;
    inputProps?: Omit<
      HTMLInputAttributes,
      "type" | "value" | "checked" | "children"
    >;
    oncheck?: (event: CustomEvent<boolean>) => void;
    onchange?: HTMLInputAttributes["onchange"];
    onfocus?: HTMLInputAttributes["onfocus"];
    onblur?: HTMLInputAttributes["onblur"];
  };
  let {
    value,
    checked = $bindable(false),
    group = $bindable<readonly T[] | undefined>(undefined),
    indeterminate = $bindable(false),
    skeleton = false,
    required = false,
    readonly = false,
    readonlyText = "Read-only",
    disabled = false,
    labelText = "",
    hideLabel = false,
    helperText = "",
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    name = "",
    form,
    title,
    id,
    tabindex,
    decorative = false,
    noMargin = false,
    ref = $bindable<HTMLInputElement | null>(null),
    labelChildren,
    decorator,
    slug,
    inputProps = {},
    oncheck,
    onchange,
    onfocus,
    onblur,
    class: className,
    ...rest
  }: Props = $props();
  const uniqueId = $props.id();
  const decoration = $derived(slug ?? decorator);
  const inputId = $derived(id ?? uniqueId);
  const context = getContext<CheckboxGroupContext | undefined>(
    checkboxGroupContext,
  );
  const useGroup = $derived(!context && Array.isArray(group));
  const memberValue = $derived(value === undefined ? "" : value);
  const currentChecked = $derived(
    context
      ? context.selected.includes(memberValue)
      : useGroup
        ? group!.includes(memberValue as T)
        : checked,
  );
  const nativeValue = $derived(
    value === "" || value == null ? "on" : String(value),
  );
  const effectiveName = $derived(context?.name ?? name);
  const effectiveRequired = $derived(context?.required ?? required);
  const effectiveReadonly = $derived(Boolean(context?.readonly || readonly));
  const effectiveDisabled = $derived(Boolean(context?.disabled || disabled));
  const effectiveInvalid = $derived(Boolean(context?.invalid || invalid));
  const effectiveWarn = $derived(Boolean(context?.warn || warn));
  const visibility = $derived(
    resolveValidationVisibility({
      invalid: effectiveInvalid,
      warn: effectiveWarn,
      disabled: effectiveDisabled,
      readonly: effectiveReadonly,
    }),
  );
  const showInvalid = $derived(visibility.showInvalid);
  const showWarn = $derived(visibility.showWarn);
  const borderInvalid = $derived(
    context
      ? context.invalid && !effectiveDisabled && !effectiveReadonly
      : showInvalid,
  );
  const ids = $derived(buildFieldIds(inputId));
  const readonlyId = $derived(ids.readonlyId);
  const helperId = $derived(ids.helperId);
  const errorId = $derived(ids.errorId);
  const warnId = $derived(ids.warnId);
  const describeReadonly = $derived(effectiveReadonly && !decorative);
  const describedBy = $derived(
    joinDescribedBy(
      inputProps["aria-describedby"],
      describeReadonly ? readonlyId : undefined,
      context?.describedBy,
      resolveStatusDescribedBy({ ...visibility, helperText, ...ids }),
    ),
  );
  let previousChecked = untrack(() => checked);
  let labelRef = $state<HTMLSpanElement | null>(null);

  $effect(() => {
    if (context || useGroup) checked = currentChecked;
    if (previousChecked !== currentChecked) {
      previousChecked = currentChecked;
      untrack(() =>
        oncheck?.(new CustomEvent("check", { detail: currentChecked })),
      );
    }
  });

  function setMembership(nextChecked: boolean) {
    if (!group) return;
    const hasValue = group.includes(memberValue as T);
    if (nextChecked && !hasValue) group = [...group, memberValue as T];
    else if (!nextChecked && hasValue)
      group = group.filter((item) => item !== memberValue);
  }

  function handleChange(
    event: Event & { currentTarget: EventTarget & HTMLInputElement },
  ) {
    if (effectiveReadonly) {
      event.stopImmediatePropagation();
      return;
    }
    const nextChecked = event.currentTarget.checked;
    if (context) context.update(memberValue, nextChecked);
    else if (useGroup) setMembership(nextChecked);
    else {
      previousChecked = nextChecked;
      checked = nextChecked;
      oncheck?.(new CustomEvent("check", { detail: nextChecked }));
    }
    inputProps.onchange?.(event);
    onchange?.(event);
  }

  function handleFormReset() {
    if (!ref) return;
    if (effectiveReadonly) {
      ref.checked = currentChecked;
      return;
    }
    if (context) context.update(memberValue, ref.checked);
    else if (useGroup) setMembership(ref.checked);
    else {
      previousChecked = ref.checked;
      checked = ref.checked;
    }
  }

  function overflowTitle(
    node: HTMLLabelElement,
    options: { title?: string | null; measure: HTMLSpanElement | null },
  ) {
    let latest = options;
    let scheduled = false;
    let destroyed = false;
    function measure() {
      scheduled = false;
      if (destroyed || latest.title != null) return;
      const measured = latest.measure ?? node;
      if (measured.offsetWidth < measured.scrollWidth)
        node.setAttribute("title", measured.textContent?.trim() ?? "");
      else node.removeAttribute("title");
    }
    function update(next: typeof options) {
      latest = next;
      if (next.title != null) {
        node.setAttribute("title", next.title);
        return;
      }
      if (!scheduled) {
        scheduled = true;
        queueMicrotask(measure);
      }
    }
    update(options);
    return {
      update,
      destroy() {
        destroyed = true;
      },
    };
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={[
    "cf-checkbox relative min-inline-0 flex items-start",
    !noMargin &&
      (context?.orientation === "horizontal"
        ? "me-05 last:me-0"
        : "mb-[calc(var(--cds-spacing-03)-2px)] last:mb-[calc(var(--cds-spacing-02)-1px)]"),
    decoration &&
      "type-body-compact-01 flex flex-wrap items-start [&>label>span]:inline-flex [&.cf-checkbox_[data-ai-label-kind=inline]]:type-choice-ailabel-inline [&.cf-checkbox_[data-ai-label-kind=inline]]:mt-(--cds-choice-ai-inline-block-offset)",
    slug && "[&>.cf-ai-label]:ms-03",
    className,
  ]}
  use:animateHeight
>
  {#if skeleton}
    <div class={[checkboxLabelClasses, "cursor-default"]} aria-hidden="true">
      <span
        class={[
          skeletonBaseClass,
          "ms-[calc(var(--cds-spacing-03)-2px)] mt-[calc(var(--cds-spacing-01)/2)] block-05 inline-(--cds-choice-skeleton-label-width)",
        ]}
      >
        <span use:animateSkeleton class={skeletonShimmerClass}></span>
      </span>
    </div>
  {:else}
    <input
      {...inputProps}
      bind:this={ref}
      use:formReset={handleFormReset}
      class={[
        "peer sr-only inset-bs-icon-02 inset-s-[0.7rem]",
        decorative && "hidden",
        inputProps.class,
      ]}
      type="checkbox"
      id={inputId}
      value={nativeValue}
      checked={currentChecked}
      bind:indeterminate
      disabled={effectiveDisabled}
      required={effectiveRequired}
      name={effectiveName}
      {form}
      {tabindex}
      aria-readonly={effectiveReadonly || undefined}
      aria-invalid={showInvalid || undefined}
      data-invalid={showInvalid || undefined}
      aria-describedby={describedBy}
      onclick={(event) => {
        if (effectiveReadonly) event.preventDefault();
        inputProps.onclick?.(event);
      }}
      onchange={handleChange}
      onfocus={(event) => {
        inputProps.onfocus?.(event);
        onfocus?.(event);
      }}
      onblur={(event) => {
        inputProps.onblur?.(event);
        onblur?.(event);
      }}
    />
    <label
      for={inputId}
      data-readonly={effectiveReadonly || undefined}
      data-invalid={borderInvalid || undefined}
      use:overflowTitle={{ title, measure: labelRef }}
      class={[
        checkboxLabelClasses,
        effectiveDisabled
          ? "cursor-not-allowed text-text-disabled peer-disabled:before:border-icon-disabled peer-disabled:peer-checked:before:bg-icon-disabled peer-disabled:peer-indeterminate:before:bg-icon-disabled"
          : "cursor-pointer text-text-primary",
        effectiveReadonly &&
          "data-readonly:cursor-default data-readonly:before:border-icon-disabled data-readonly:peer-checked:before:border-icon-disabled data-readonly:peer-checked:before:[background:transparent] data-readonly:peer-checked:after:border-text-primary",
        borderInvalid &&
          "data-invalid:before:border-support-error data-invalid:peer-checked:before:border-support-error",
      ]}
    >
      <span
        bind:this={labelRef}
        class={[
          "min-inline-0",
          context?.orientation === "horizontal"
            ? "ps-03"
            : "ps-[calc(var(--cds-spacing-03)+var(--cds-spacing-01))]",
          hideLabel && "sr-only",
          effectiveReadonly && "cursor-text select-text",
        ]}
        >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</span
      >
    </label>
    {#if decoration}
      <ChoiceDecorator wrap={!slug} class="*:ms-03">
        {@render decoration()}
      </ChoiceDecorator>
    {/if}
    {#if describeReadonly}<span id={readonlyId} class="sr-only"
        >{readonlyText}</span
      >{/if}
    {#if showInvalid || showWarn}
      <div class={["mt-02 flex inline-full items-start", context && "hidden"]}>
        {#if showInvalid}
          <WarningFilled
            size={16}
            class="mt-[calc(var(--cds-spacing-01)/2)] ms-[calc(var(--cds-spacing-02)-1px)] me-[calc(var(--cds-spacing-01)/2)] shrink-0 text-support-error"
            aria-hidden="true"
          />
        {:else}
          <WarningAltFilled
            size={16}
            class="mt-[calc(var(--cds-spacing-01)/2)] ms-[calc(var(--cds-spacing-02)-1px)] me-[calc(var(--cds-spacing-01)/2)] shrink-0 text-support-warning [&>path:first-of-type]:fill-(--cds-warning-icon-detail)"
            aria-hidden="true"
          />
        {/if}
        <div
          id={showInvalid ? errorId : warnId}
          class={[
            "type-helper-text-01 ms-03 min-inline-0",
            showInvalid ? "text-text-error" : "text-text-primary",
          ]}
        >
          {showInvalid ? invalidText : warnText}
        </div>
      </div>
    {:else if helperText}
      <div
        id={helperId}
        class={[
          "type-helper-text-01 mt-02 inline-full",
          context && "hidden",
          effectiveDisabled ? "text-text-disabled" : "text-text-helper",
        ]}
      >
        {helperText}
      </div>
    {/if}
  {/if}
</div>
