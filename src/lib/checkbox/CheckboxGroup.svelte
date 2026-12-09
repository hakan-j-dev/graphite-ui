<script lang="ts" generics="T = unknown">
  import {
    onDestroy,
    onMount,
    setContext,
    tick,
    untrack,
    type Snippet,
  } from "svelte";
  import { writable } from "svelte/store";
  import ChoiceDecorator from "../internal/ChoiceDecorator.svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import WarningFilled from "carbon-icons-svelte/lib/WarningFilled.svelte";
  import WarningAltFilled from "carbon-icons-svelte/lib/WarningAltFilled.svelte";
  import { animateHeight } from "../internal/animate-height.js";
  import {
    buildFieldIds,
    joinDescribedBy,
    resolveStatusDescribedBy,
    resolveValidationVisibility,
  } from "../internal/field-status.js";
  import {
    checkboxGroupContext,
    type CheckboxGroupContext,
  } from "./checkbox-context.js";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onchange"> & {
    selected?: readonly T[];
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
    orientation?: "vertical" | "horizontal";
    legendChildren?: Snippet;
    decorator?: Snippet;
    slug?: Snippet;
    children?: Snippet;
    onchange?: (event: CustomEvent<readonly T[]>) => void;
  };
  let {
    selected = $bindable<readonly T[]>([]),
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
    orientation = "vertical",
    legendChildren,
    decorator,
    slug,
    children,
    onchange,
    id,
    class: className,
    ...rest
  }: Props = $props();

  const uniqueId = $props.id();
  const decoration = $derived(slug ?? decorator);
  const baseId = $derived(id ?? uniqueId);
  const ids = $derived(buildFieldIds(baseId));
  const errorId = $derived(ids.errorId);
  const warnId = $derived(ids.warnId);
  const helperId = $derived(ids.helperId);
  const readonlyId = $derived(ids.readonlyId);
  const visibility = $derived(
    resolveValidationVisibility({ invalid, warn, disabled, readonly }),
  );
  const showInvalid = $derived(visibility.showInvalid);
  const showWarn = $derived(visibility.showWarn);
  const describedBy = $derived(
    joinDescribedBy(
      readonly ? readonlyId : undefined,
      resolveStatusDescribedBy({ ...visibility, helperText, ...ids }),
    ),
  );
  const selectedValues = writable<readonly T[]>(untrack(() => selected));
  let initialRender = true;

  function update(value: unknown, checked: boolean) {
    if (readonly) return;
    const previous = $selectedValues;
    const next = checked
      ? previous.includes(value as T)
        ? previous
        : [...previous, value as T]
      : previous.filter((item) => item !== value);
    // 바인딩에서 만든 Svelte proxy를 저장해 같은 변경이 재발행되지 않게 합니다.
    selected = next;
    selectedValues.set(selected);
  }

  setContext<CheckboxGroupContext>(checkboxGroupContext, {
    get selected() {
      return $selectedValues;
    },
    get name() {
      return name;
    },
    get required() {
      return required;
    },
    get disabled() {
      return disabled;
    },
    get readonly() {
      return readonly;
    },
    get invalid() {
      return invalid;
    },
    get warn() {
      return warn;
    },
    get orientation() {
      return orientation;
    },
    get describedBy() {
      return describedBy;
    },
    update,
  });

  // 원본처럼 읽기 전용 동안에는 외부 selected 변경도 내부 선택에 반영하지 않습니다.
  $effect(() => {
    if (!readonly && selected !== $selectedValues) selectedValues.set(selected);
  });
  const unsubscribe = selectedValues.subscribe((next) => {
    if (readonly) return;
    selected = next;
    // 바인딩이 원시 배열을 proxy로 바꾸면 저장소도 같은 참조로 맞춘 뒤 한 번만 알린다.
    if (!Object.is(next, selected)) {
      selectedValues.set(selected);
      return;
    }
    if (!initialRender) onchange?.(new CustomEvent("change", { detail: next }));
  });
  onDestroy(unsubscribe);
  onMount(() => {
    void tick().then(() => {
      initialRender = false;
    });
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  {id}
  class={["cf-checkbox-group min-inline-0", className]}
  use:animateHeight
>
  <fieldset
    class={[
      "m-0 min-inline-0 border-0 p-0",
      decoration &&
        "[&>legend]:float-start [&>legend]:inline-flex [&>.cf-ai-label]:float-start [&>.cf-ai-label]:inline-flex [&>.cf-ai-label]:ms-03",
    ]}
    {disabled}
    data-invalid={showInvalid || undefined}
    aria-describedby={describedBy}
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
    {#if decoration}
      <ChoiceDecorator
        group
        wrap={!slug}
        class="float-start inline-flex *:ms-03"
      >
        {@render decoration()}
      </ChoiceDecorator>
    {/if}
    <div
      class={[
        "min-inline-0",
        decoration && "clear-both",
        orientation === "horizontal"
          ? "flex flex-wrap items-start"
          : "flex flex-col items-start",
        orientation === "vertical" &&
          (legendText || legendChildren || decoration) &&
          "-mt-01",
      ]}
    >
      {@render children?.()}
    </div>
    {#if showInvalid || showWarn}
      <div class="mt-02 flex inline-full items-start">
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
    {/if}
    {#if readonly}<span id={readonlyId} class="sr-only">{readonlyText}</span
      >{/if}
  </fieldset>
  {#if helperText && !showInvalid && !showWarn}
    <div
      id={helperId}
      class={[
        "type-helper-text-01 mt-02",
        disabled ? "text-text-disabled" : "text-text-helper",
      ]}
    >
      {helperText}
    </div>
  {/if}
</div>
