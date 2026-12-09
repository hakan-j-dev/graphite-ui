<script lang="ts" generics="Value extends string | number = string | number">
  import { getContext, untrack, type Snippet } from "svelte";
  import ChoiceDecorator from "../internal/ChoiceDecorator.svelte";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
  import { buildFieldIds, joinDescribedBy } from "../internal/field-status.js";
  import { formReset } from "../internal/form-reset.js";
  import {
    radioButtonGroupContext,
    type RadioButtonGroupContext,
  } from "./radio-button-context.js";
  import {
    registerRadioButton,
    updateGroupSelection,
  } from "./radio-button-registry.js";
  const readonlySelectionKeys = new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    " ",
  ]);
  type Props = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange" | "onfocus" | "onblur" | "id"
  > & {
    value?: Value;
    checked?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    readonlyText?: string;
    required?: boolean;
    labelPosition?: "left" | "right";
    labelText?: string;
    hideLabel?: boolean;
    id?: string;
    name?: string;
    ref?: HTMLInputElement | null;
    labelChildren?: Snippet;
    decorator?: Snippet;
    slug?: Snippet;
    onchange?: HTMLInputAttributes["onchange"];
    onfocus?: HTMLInputAttributes["onfocus"];
    onblur?: HTMLInputAttributes["onblur"];
  };
  const generatedId = $props.id();
  let {
    value = "" as Value,
    checked = $bindable(false),
    disabled = false,
    readonly = false,
    readonlyText = "Read-only",
    required = false,
    labelPosition = "right",
    labelText = "",
    hideLabel = false,
    id = generatedId,
    name,
    ref = $bindable(null),
    labelChildren,
    decorator,
    slug,
    onchange,
    onfocus,
    onblur,
    "aria-label": ariaLabel,
    class: className,
    ...attributes
  }: Props = $props();
  const context = getContext<RadioButtonGroupContext | undefined>(
    radioButtonGroupContext,
  );
  const identity = {};
  const decoration = $derived(slug ?? decorator);
  const currentChecked = $derived(
    context ? context.selected === value : checked,
  );
  const effectiveReadonly = $derived(Boolean(context?.readonly || readonly));
  const describeReadonly = $derived(readonly && !context?.readonly);
  const readonlyId = $derived(buildFieldIds(id).readonlyId);
  const vertical = $derived(context?.orientation === "vertical");
  const labelLeft = $derived(
    context?.labelPosition === "left" || labelPosition === "left",
  );
  const showInvalid = $derived(Boolean(context?.invalid));
  const effectiveName = $derived(
    context?.name ?? (name || context?.fallbackName),
  );
  untrack(() => context?.add({ checked, value }));
  $effect(() => {
    if (context) checked = currentChecked;
  });
  $effect(() => {
    if (context && ref) {
      const input = ref;
      return context.registerSelection(() => (input.checked = currentChecked));
    }
  });
  $effect(() => {
    if (context || !name) return;
    const registration = untrack(() =>
      registerRadioButton(name!, identity, checked),
    );
    const unsubscribe = registration.selectedKey.subscribe((selectedKey) => {
      if (selectedKey !== undefined && selectedKey !== identity)
        checked = false;
    });
    return () => {
      unsubscribe();
      registration.unregister();
    };
  });
  function handleFormReset() {
    if (!ref || context) return;
    if (effectiveReadonly) ref.checked = checked;
    else {
      checked = ref.checked;
      if (checked && name) updateGroupSelection(name, identity);
    }
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...attributes}
  class={[
    "cf-radio-button-wrapper relative min-inline-0",
    vertical
      ? "mb-[calc(var(--cds-spacing-03)-2px)]"
      : "not-last-of-type:me-05",
    decoration &&
      "flex flex-wrap items-center [&_.cf-radio-button-label-text]:inline-flex [&.cf-radio-button-wrapper_[data-ai-label-kind=inline]]:type-choice-ailabel-inline [&.cf-radio-button-wrapper_[data-ai-label-kind=inline]]:mt-(--cds-choice-ai-inline-block-offset)",
    slug && "[&>.cf-ai-label]:ms-03 [&>.cf-ai-label]:me-05",
    className,
  ]}
>
  <input
    bind:this={ref}
    use:formReset={handleFormReset}
    class="peer sr-only mt-(--cds-radio-input-margin-block) ms-(--cds-radio-input-margin-inline) visible"
    type="radio"
    {id}
    name={effectiveName}
    checked={currentChecked}
    {disabled}
    required={context?.required ?? required}
    {value}
    aria-describedby={joinDescribedBy(
      describeReadonly ? readonlyId : undefined,
      context?.helperId,
    )}
    aria-label={labelText || labelChildren ? undefined : ariaLabel || undefined}
    {onfocus}
    {onblur}
    onkeydown={(event) => {
      if (effectiveReadonly && readonlySelectionKeys.has(event.key))
        event.preventDefault();
    }}
    onclick={(event) => {
      if (effectiveReadonly) {
        event.preventDefault();
        return;
      }
      if (context?.allowDeselect && currentChecked) context.deselect();
    }}
    onchange={(event) => {
      if (effectiveReadonly) {
        if (context) context.restoreSelection();
        else event.currentTarget.checked = currentChecked;
        event.stopImmediatePropagation();
        return;
      }
      if (context) context.update(value);
      else {
        checked = event.currentTarget.checked;
        if (name) updateGroupSelection(name, identity);
      }
      onchange?.(event);
    }}
  />
  <label
    for={id}
    data-readonly={effectiveReadonly || undefined}
    data-invalid={showInvalid || undefined}
    class={[
      "cf-radio-button-label flex items-start justify-center m-0 cursor-pointer text-text-primary peer-disabled:cursor-not-allowed peer-disabled:text-text-disabled peer-focus:[&>.cf-radio-button-appearance]:outline-2 peer-focus:[&>.cf-radio-button-appearance]:outline-focus peer-focus:[&>.cf-radio-button-appearance]:outline-offset-(--cds-radio-focus-offset) peer-disabled:[&>.cf-radio-button-appearance]:border-icon-disabled peer-disabled:[&>.cf-radio-button-appearance::before]:bg-text-disabled data-readonly:cursor-default data-readonly:[&>.cf-radio-button-appearance]:border-icon-disabled data-invalid:[&>.cf-radio-button-appearance]:border-support-error data-invalid:peer-disabled:[&>.cf-radio-button-appearance]:border-support-error",
      labelLeft ? "flex-row-reverse" : "flex-row",
      vertical && "pt-[calc(var(--cds-spacing-01)/2)]",
    ]}
  >
    <span
      aria-hidden="true"
      class={[
        "cf-radio-button-appearance shrink-0 size-(--cds-radio-appearance-size) border border-icon-primary rounded-max bg-transparent before:relative before:rounded-max before:bg-icon-primary before:block-full before:inline-full before:content-[''] before:scale-50 forced-colors:before:bg-[ButtonText] print:before:[print-color-adjust:exact]",
        currentChecked
          ? "flex items-center justify-center before:inline-block"
          : "before:hidden",
        vertical
          ? "my-0"
          : "mt-(--cds-radio-appearance-margin-block-start) mb-(--cds-radio-appearance-margin-block-end)",
        labelLeft
          ? "ms-03 me-0"
          : "ms-(--cds-radio-appearance-margin-inline-start) me-(--cds-radio-appearance-margin-inline-end)",
      ]}
    ></span>
    {#if labelText || labelChildren}
      <span
        class={[
          "cf-radio-button-label-text type-body-compact-01 min-inline-0 flex-1",
          hideLabel && "sr-only",
          effectiveReadonly && "cursor-text select-text",
        ]}
        >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</span
      >
    {/if}
  </label>
  {#if (labelText || labelChildren) && decoration}
    <ChoiceDecorator wrap={!slug} class="me-05 *:ms-03">
      {@render decoration()}
    </ChoiceDecorator>
  {/if}
  {#if describeReadonly}<span id={readonlyId} class="sr-only"
      >{readonlyText}</span
    >{/if}
</div>
