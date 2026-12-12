<script lang="ts" module>
  export type {
    ListBoxSelectionProps,
    ListBoxSelectionTranslationId,
  } from "./list-box.js";
  const ids = {
    clearAll: "clearAll",
    clearSelection: "clearSelection",
  } as const;
  export { ids as translationIds };
</script>

<script lang="ts">
  export const translationIds = ids;
  import { getContext } from "svelte";
  import ListBoxSelectionControl from "./ListBoxSelectionControl.svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import { tagBase, tagSizes, tagColors } from "../tag/tag-styles.js";
  import {
    defaultListBoxAppearance,
    LIST_BOX_APPEARANCE,
    type ListBoxAppearance,
    type ListBoxSelectionProps,
    type MultiSelectListBoxContext,
  } from "./list-box.js";
  const SINGLE_SELECTION = 1;
  let {
    selectionCount,
    disabled = false,
    readonly = false,
    translateWithId,
    ref = $bindable<HTMLDivElement | null>(null),
    onclear,
    onclick,
    onkeydown,
    class: className,
    style,
    ...attributes
  }: ListBoxSelectionProps = $props();
  const context = getContext<MultiSelectListBoxContext | undefined>(
    "carbon:MultiSelect",
  );
  const appearance =
    getContext<ListBoxAppearance>(LIST_BOX_APPEARANCE) ??
    defaultListBoxAppearance;
  const description = $derived(
    translateWithId?.(
      selectionCount !== undefined && selectionCount > SINGLE_SELECTION
        ? "clearAll"
        : "clearSelection",
    ) ??
      (selectionCount !== undefined && selectionCount > SINGLE_SELECTION
        ? "Clear all selected items"
        : "Clear selected item"),
  );
  $effect(() => {
    if (context && ref) context.declareRef({ key: "selection", ref });
  });
  function clear(event: MouseEvent | KeyboardEvent) {
    if (!disabled && !readonly)
      onclear?.(new CustomEvent("clear", { detail: event }));
  }
  const motionStyle = `--list-box-duration:${resolveDuration("fast-01")};--list-box-easing:${motion("standard", "productive")}`;
</script>

{#if selectionCount !== undefined}
  <div
    aria-hidden={readonly || undefined}
    class={[
      tagBase,
      tagSizes.default,
      "border-0 ps-03 pe-0",
      disabled ? "bg-layer text-text-disabled" : tagColors["high-contrast"],
    ]}
  >
    <span
      title={String(selectionCount)}
      aria-hidden={readonly || undefined}
      class="block max-inline-full truncate">{selectionCount}</span
    >
    <ListBoxSelectionControl
      native
      onref={(node) => {
        ref = node as HTMLDivElement | null;
      }}
      role="button"
      tabindex={-1}
      aria-disabled={readonly || undefined}
      {...{ disabled }}
      aria-label={description}
      aria-hidden={readonly || undefined}
      title={description}
      class={[
        "flex shrink-0 size-(--tag-height) items-center justify-center rounded-max bg-transparent ms-(--tag-close-spacing) text-inherit cursor-pointer hover:bg-background-inverse-hover focus:[box-shadow:inset_0_0_0_1px_var(--cds-focus-inverse)] focus:outline-none",
        disabled &&
          "cursor-not-allowed text-icon-disabled hover:bg-transparent",
      ]}
      onclick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        clear(event);
      }}
      onkeydown={(event) => {
        event.stopPropagation();
        if (event.key === "Enter" || event.key === " ") clear(event);
      }}
    />
  </div>
{:else}
  <ListBoxSelectionControl
    native
    onref={(node) => {
      ref = node as HTMLDivElement | null;
    }}
    role="button"
    aria-label={description}
    title={description}
    tabindex={-1}
    aria-disabled={readonly || undefined}
    data-list-box-selection
    class={[
      "cf-list-box-selection absolute flex size-06 items-center justify-center border-0 bg-transparent p-0 select-none outline-none focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 [transition:background-color_var(--list-box-duration)_var(--list-box-easing)] motion-reduce:transition-none",
      appearance.fluid && appearance.combo
        ? "inset-bs-auto inset-be-[calc(var(--cds-spacing-03)+var(--cds-spacing-02))] inset-e-(--cds-fluid-list-box-selection-inline-offset) transform-none"
        : "inset-bs-1/2 inset-e-(--cds-list-box-selection-inline-offset) -translate-y-1/2",
      disabled || appearance.disabled
        ? "cursor-not-allowed text-icon-disabled focus:outline-none"
        : readonly || appearance.readonly
          ? "cursor-default text-icon-disabled"
          : "cursor-pointer text-icon-primary",
      className,
    ]}
    style={`${motionStyle};${style ?? ""}`}
    {...attributes}
    onclick={(event) => {
      event.preventDefault();
      event.stopPropagation();
      onclick?.(event);
      clear(event);
    }}
    onkeydown={(event) => {
      event.stopPropagation();
      onkeydown?.(event);
      if (event.key === "Enter" || event.key === " ") clear(event);
    }}
  />
{/if}
