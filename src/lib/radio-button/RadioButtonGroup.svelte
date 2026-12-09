<script lang="ts" generics="Value extends string | number = string | number">
  import {
    onDestroy,
    onMount,
    setContext,
    untrack,
    type Snippet,
  } from "svelte";
  import { SvelteSet } from "svelte/reactivity";
  import { writable } from "svelte/store";
  import ChoiceDecorator from "../internal/ChoiceDecorator.svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import WarningFilled from "carbon-icons-svelte/lib/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import {
    buildFieldIds,
    joinDescribedBy,
    resolveStatusDescribedBy,
    resolveValidationVisibility,
  } from "../internal/field-status.js";
  import { formReset } from "../internal/form-reset.js";
  import {
    radioButtonGroupContext,
    type RadioButtonGroupContext,
  } from "./radio-button-context.js";
  type Props = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onchange" | "id"
  > & {
    selected?: Value;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    legendText?: string;
    hideLegend?: boolean;
    helperText?: string;
    invalid?: boolean;
    invalidText?: string;
    warn?: boolean;
    warnText?: string;
    readonly?: boolean;
    readonlyText?: string;
    allowDeselect?: boolean;
    labelPosition?: "left" | "right";
    orientation?: "horizontal" | "vertical";
    id?: string;
    legendChildren?: Snippet;
    decorator?: Snippet;
    slug?: Snippet;
    children?: Snippet;
    onchange?: (event: CustomEvent<Value | undefined>) => void;
  };
  let {
    selected = $bindable<Value | undefined>(undefined),
    disabled = false,
    required,
    name,
    legendText = "",
    hideLegend = false,
    helperText = "",
    invalid = false,
    invalidText = "",
    warn = false,
    warnText = "",
    readonly = false,
    readonlyText = "Read-only",
    allowDeselect = false,
    labelPosition = "right",
    orientation = "horizontal",
    id,
    legendChildren,
    decorator,
    slug,
    children,
    onchange,
    class: className,
    "aria-required": ariaRequired,
    ...attributes
  }: Props = $props();
  const unique = $props.id();
  const decoration = $derived(slug ?? decorator);
  const fallbackName = `${unique}-radio-name`;
  const ids = $derived(
    buildFieldIds(id, {
      helperId: `${unique}-helper`,
      errorId: `${unique}-error`,
      warnId: `${unique}-warn`,
      readonlyId: `${unique}-readonly`,
    }),
  );
  const visibility = $derived(
    resolveValidationVisibility({ invalid, warn, disabled, readonly }),
  );
  const statusId = $derived(
    resolveStatusDescribedBy({ ...visibility, helperText, ...ids }),
  );
  const selectedValue = writable<Value | undefined>(untrack(() => selected));
  const selectionRestorers = new SvelteSet<() => void>();
  function restoreSelection() {
    for (const restore of selectionRestorers) restore();
  }
  let initialRender = true;
  let resettingFromForm = false;
  let fieldsetRef = $state<HTMLFieldSetElement>();
  setContext<RadioButtonGroupContext>(radioButtonGroupContext, {
    get selected() {
      return $selectedValue;
    },
    get name() {
      return name || undefined;
    },
    fallbackName,
    get required() {
      return required;
    },
    get disabled() {
      return disabled;
    },
    get readonly() {
      return readonly;
    },
    get allowDeselect() {
      return allowDeselect;
    },
    get helperId() {
      return statusId;
    },
    get invalid() {
      return visibility.showInvalid;
    },
    get orientation() {
      return orientation;
    },
    get labelPosition() {
      return labelPosition;
    },
    add({ checked, value }) {
      if (checked) selectedValue.set(value as Value);
    },
    registerSelection(restore) {
      selectionRestorers.add(restore);
      return () => selectionRestorers.delete(restore);
    },
    restoreSelection,
    update(value) {
      if (!readonly) selected = value as Value;
    },
    deselect() {
      if (!readonly) selected = undefined;
    },
  });
  $effect(() => {
    if (!readonly) selectedValue.set(selected);
  });
  const unsubscribe = selectedValue.subscribe((value) => {
    if (readonly) return;
    selected = value;
    if (!initialRender && !resettingFromForm)
      onchange?.(new CustomEvent("change", { detail: value }));
  });
  onDestroy(unsubscribe);
  onMount(() => {
    selectedValue.set(selected);
    initialRender = false;
  });
  function handleFormReset() {
    if (!fieldsetRef) return;
    if (readonly) {
      restoreSelection();
      return;
    }
    const checkedInput = fieldsetRef.querySelector<HTMLInputElement>(
      'input[type="radio"]:checked',
    );
    const next = checkedInput
      ? typeof selected === "number"
        ? Number(checkedInput.value)
        : checkedInput.value
      : undefined;
    resettingFromForm = true;
    selectedValue.set(next as Value | undefined);
    resettingFromForm = false;
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...attributes}
  {id}
  class={["cf-radio-button-group-container min-inline-0", className]}
>
  <fieldset
    bind:this={fieldsetRef}
    use:formReset={handleFormReset}
    {disabled}
    role="radiogroup"
    aria-required={ariaRequired}
    aria-orientation={orientation}
    aria-readonly={readonly || undefined}
    aria-describedby={joinDescribedBy(readonly ? ids.readonlyId : undefined)}
    aria-invalid={visibility.showInvalid || undefined}
    data-invalid={visibility.showInvalid || undefined}
    class={[
      "cf-radio-button-group relative min-inline-0 m-0 p-0 border-0",
      decoration
        ? "block after:block after:clear-both after:content-[''] [&>legend]:float-start [&>legend]:inline-flex [&>.cf-ai-label]:float-start [&>.cf-ai-label]:inline-flex [&>.cf-ai-label]:ms-03 [&>[data-choice-decorator]+.cf-radio-button-wrapper]:clear-both [&>.cf-ai-label+.cf-radio-button-wrapper]:clear-both"
        : orientation === "vertical"
          ? labelPosition === "left"
            ? "flex flex-col items-end"
            : "flex flex-col items-start"
          : "flex items-center",
      decoration &&
        (orientation === "vertical"
          ? "[&>.cf-radio-button-wrapper]:clear-both"
          : "[&>.cf-radio-button-wrapper]:float-start"),
    ]}
  >
    {#if legendText || legendChildren}
      <legend
        class={[
          "type-label-01 mb-03 text-text-secondary",
          hideLegend && "sr-only",
        ]}
      >
        {#if legendChildren}{@render legendChildren()}{:else}{legendText}{/if}
      </legend>
    {/if}
    {#if (legendText || legendChildren) && decoration}
      <ChoiceDecorator
        group
        wrap={!slug}
        class="float-start inline-flex *:ms-03"
      >
        {@render decoration()}
      </ChoiceDecorator>
    {/if}
    {@render children?.()}
  </fieldset>
  {#if visibility.showInvalid || visibility.showWarn}
    <div
      class="cf-radio-button-validation flex items-end mt-(--cds-radio-validation-gap)"
    >
      {#if visibility.showInvalid}
        <WarningFilled
          size={16}
          class="shrink-0 ms-[calc(var(--cds-spacing-02)-1px)] me-[calc(var(--cds-spacing-01)/2)] text-support-error"
          aria-hidden="true"
        />
      {:else}
        <WarningAltFilled
          size={16}
          class="shrink-0 ms-[calc(var(--cds-spacing-02)-1px)] me-[calc(var(--cds-spacing-01)/2)] text-support-warning [&>path:first-of-type]:fill-(--cds-warning-icon-detail)"
          aria-hidden="true"
        />
      {/if}
      <div
        id={statusId}
        class={[
          "type-helper-text-01 ms-03 min-inline-0",
          visibility.showInvalid ? "text-text-error" : "text-text-primary",
        ]}
      >
        {visibility.showInvalid ? invalidText : warnText}
      </div>
    </div>
  {:else if helperText}
    <div
      id={statusId}
      class={[
        "type-helper-text-01 mt-(--cds-radio-validation-gap)",
        disabled ? "text-text-disabled" : "text-text-helper",
      ]}
    >
      {helperText}
    </div>
  {/if}
  {#if readonly}<span id={ids.readonlyId} class="sr-only">{readonlyText}</span
    >{/if}
</div>
