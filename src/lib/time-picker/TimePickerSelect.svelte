<script lang="ts" module>
  export type {
    TimePickerSelectProps,
    CarbonTimePickerSelectContext,
  } from "./time-picker.js";
</script>

<script lang="ts">
  import { SvelteMap } from "svelte/reactivity";
  import { getContext, setContext, onMount, onDestroy, untrack } from "svelte";
  import { readable, writable } from "svelte/store";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import type {
    TimePickerSelectProps,
    CarbonTimePickerContext,
  } from "./time-picker.js";
  import type { CarbonSelectContext } from "../select/select-context.js";
  let {
    value = $bindable<number | string>(""),
    disabled = false,
    readonly = false,
    readonlyText = "Read-only",
    iconDescription = "Open list of options",
    labelText = "",
    id,
    name,
    ref = $bindable<HTMLSelectElement | null>(null),
    labelChildren,
    children,
    class: className,
    onchange,
    oninput,
    onfocus,
    onblur,
    ...rest
  }: TimePickerSelectProps = $props();
  const generatedId = $props.id();
  const fieldId = $derived(id ?? generatedId);
  const readonlyId = $derived(`readonly-${fieldId}`);
  const form = getContext<{ isFluid?: boolean } | undefined>("carbon:Form");
  const parent = getContext<CarbonTimePickerContext | undefined>(
    "carbon:TimePicker",
  );
  const parentReadonly = parent?.readonly ?? readable(false);
  const parentDisabled = parent?.disabled ?? readable(false);
  const effectiveReadonly = $derived(readonly || $parentReadonly);
  const effectiveDisabled = $derived(disabled || $parentDisabled);
  const isFluid = $derived(!!parent?.isFluid || !!form?.isFluid);
  const selectedValue = writable<number | string | undefined>(
    untrack(() => value),
  );
  const itemTypes = new SvelteMap<string, string>();
  let defaultId: string | null = null;
  let defaultValue = $state<number | string | undefined>();
  let hasEmpty = $state(false);
  setContext<CarbonSelectContext>("carbon:TimePickerSelect", {
    selectedValue,
    setDefaultValue(id, itemValue) {
      itemTypes.set(String(itemValue), typeof itemValue);
      if (defaultId === null || defaultId === id) {
        defaultId = id;
        defaultValue = itemValue;
      }
      if (itemValue === "") hasEmpty = true;
    },
    syncNativeSelectValue() {
      if (ref && value !== undefined) ref.value = String(value);
    },
  });
  onMount(() => parent?.registerSelect?.());
  onDestroy(
    selectedValue.subscribe((next) => {
      if (next !== undefined) value = next;
    }),
  );
  $effect(() => {
    if (value === "" && !hasEmpty && defaultValue !== undefined)
      value = defaultValue;
  });
  $effect(() => selectedValue.set(value));
  function change(
    event: Event & { currentTarget: EventTarget & HTMLSelectElement },
  ) {
    const raw = event.currentTarget.value;
    value = itemTypes.get(raw) === "number" ? Number(raw) : raw;
    selectedValue.set(value);
    onchange?.(event);
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  class={[
    "cf-time-picker-select relative min-inline-0",
    isFluid && "flex-1",
    !isFluid && "not-last-of-type:mx-01",
    className,
  ]}
>
  {#if labelText || labelChildren}<label
      for={fieldId}
      class={[
        "type-label-01 text-text-secondary",
        isFluid
          ? [
              "absolute z-1 inset-bs-(--cds-fluid-select-label-offset) inset-s-05 inline-[calc(100%-2rem)]",
              labelChildren
                ? "gap-03 overflow-visible whitespace-normal"
                : "overflow-x-auto whitespace-nowrap scrollbar-none",
            ]
          : "sr-only",
        effectiveDisabled && "text-text-disabled",
      ]}
      >{#if labelChildren}{@render labelChildren()}{:else}{labelText}{/if}</label
    >{/if}
  <div
    class={[
      "relative",
      isFluid && [
        "before:pointer-events-none before:absolute before:inset-s-0 before:inset-bs-0 before:block-[calc(100%-1px)] before:inline-px before:content-['']",
        effectiveReadonly
          ? "before:bg-border-subtle"
          : effectiveDisabled
            ? "before:bg-border-disabled"
            : "before:bg-border-strong hover:before:opacity-0",
      ],
    ]}
  >
    <select
      bind:this={ref}
      id={fieldId}
      {name}
      disabled={effectiveDisabled}
      {value}
      aria-readonly={effectiveReadonly || undefined}
      aria-describedby={effectiveReadonly ? readonlyId : undefined}
      onchange={change}
      {oninput}
      {onfocus}
      {onblur}
      onmousedown={(event) => {
        if (effectiveReadonly) {
          event.preventDefault();
          event.currentTarget.focus();
        }
      }}
      onkeydown={(event) => {
        if (
          effectiveReadonly &&
          event.key !== "Tab" &&
          event.key !== "Shift" &&
          !event.ctrlKey &&
          !event.metaKey
        )
          event.preventDefault();
      }}
      class={[
        "type-body-compact-01 box-border m-0 block min-inline-0 appearance-none rounded-00 border-0 border-b ps-05 pe-09 text-text-primary outline-2 -outline-offset-2 outline-transparent focus:outline-focus disabled:cursor-not-allowed disabled:border-transparent disabled:text-text-disabled",
        isFluid
          ? "inline-full block-16 pt-07 pb-(--cds-fluid-select-padding-block-end)"
          : parent?.size === "sm"
            ? "block-size-sm"
            : parent?.size === "xl"
              ? "block-size-lg"
              : "block-size-md",
        effectiveReadonly
          ? "cursor-default border-border-subtle [background:transparent]"
          : parent?.light
            ? "cursor-pointer border-border-strong bg-field-02 hover:enabled:bg-field-hover disabled:bg-transparent"
            : "cursor-pointer border-border-strong bg-field hover:enabled:bg-field-hover",
      ]}>{@render children?.()}</select
    >
    <span
      class={[
        "pointer-events-none absolute inset-e-05",
        isFluid
          ? "inset-bs-(--cds-fluid-select-arrow-offset)"
          : "inset-bs-1/2 -translate-y-1/2",
        effectiveDisabled || effectiveReadonly
          ? "text-icon-disabled"
          : "text-icon-primary",
      ]}
      ><ChevronDown
        size={16}
        aria-label={iconDescription}
        title={iconDescription}
      /></span
    >
  </div>
  {#if effectiveReadonly}<span id={readonlyId} class="sr-only"
      >{readonlyText}</span
    >{/if}
</div>
