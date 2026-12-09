<script lang="ts">
  import { getContext, untrack, type Snippet } from "svelte";
  import { readable } from "svelte/store";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
  import CheckmarkFilled from "carbon-icons-svelte/lib/CheckmarkFilled.svelte";
  import Checkbox from "carbon-icons-svelte/lib/Checkbox.svelte";
  import CheckboxCheckedFilled from "carbon-icons-svelte/lib/CheckboxCheckedFilled.svelte";
  import TileDecorator from "./TileDecorator.svelte";
  import {
    tileHasContrast,
    type TileDecoration,
    type TileSelectionStyleFlags,
  } from "./tile-ai.js";
  import {
    tileAISurface,
    tileAIInteractive,
    tileAISelectable,
    tileAISelected,
    tileAISelectableSlugPosition,
  } from "./tile-ai-styles.js";
  import {
    tileBase,
    tileSelectable,
    tileMotion,
    tileCheckmark,
    type SelectableTileGroupContext,
  } from "./tile.js";
  const generatedId = $props.id();
  let {
    selected = $bindable(false),
    light = false,
    disabled = false,
    fullHeight = false,
    decorator,
    slug,
    hasRoundedCorners = false,
    selectionIcon = "checkmark",
    styleFlags,
    title,
    value = "value",
    tabindex = "0",
    iconDescription = "Tile checkmark",
    id = generatedId,
    name = "",
    ref = $bindable<HTMLInputElement | null>(null),
    children,
    onselect,
    ondeselect,
    onkeydown,
    class: className,
    style,
    ...attributes
  }: Omit<
    HTMLAttributes<HTMLLabelElement>,
    "children" | "onselect" | "onkeydown" | "tabindex"
  > &
    TileDecoration & {
      selected?: boolean;
      light?: boolean;
      disabled?: boolean;
      fullHeight?: boolean;
      selectionIcon?: "checkmark" | "checkbox";
      styleFlags?: TileSelectionStyleFlags;
      title?: string;
      value?: string;
      tabindex?: number | string;
      iconDescription?: string;
      id?: string;
      name?: string;
      ref?: HTMLInputElement | null;
      children?: Snippet;
      onselect?: (event: CustomEvent<string>) => void;
      ondeselect?: (event: CustomEvent<string>) => void;
      onkeydown?: HTMLInputAttributes["onkeydown"];
    } = $props();
  const context = getContext<SelectableTileGroupContext | undefined>(
    "carbon:SelectableTileGroup",
  );
  const selectedValues = context?.selectedValues ?? readable<string[]>([]);
  const groupName = context?.groupName ?? readable(undefined);
  const currentSelected = $derived(
    context ? $selectedValues.includes(value) : selected,
  );
  const decorated = $derived(!!(slug || decorator));
  const persistent = $derived(
    selectionIcon === "checkbox" ||
      !!styleFlags?.["enable-v12-tile-radio-icons"],
  );
  let previous = untrack(() => value);
  let pendingShiftKey = false;
  untrack(() => context?.add({ value, selected }));
  $effect(() => {
    if (!context) return;
    const current = selected;
    if (value !== previous) {
      untrack(() => {
        context.remove(previous);
        context.add({ value, selected: current });
        previous = value;
      });
    }
    selected = currentSelected;
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#snippet selectable()}
  <input
    bind:this={ref}
    type="checkbox"
    class="peer cf-tile-input sr-only"
    checked={currentSelected}
    tabindex={disabled ? undefined : Number(tabindex)}
    {id}
    {value}
    name={$groupName ?? name}
    {title}
    {disabled}
    onclick={(event) => {
      pendingShiftKey = event.shiftKey;
    }}
    onchange={() => {
      if (disabled || !ref) return;
      selected = ref.checked;
      if (context)
        context.update({ value, selected, shiftKey: pendingShiftKey });
      else
        (selected ? onselect : ondeselect)?.(
          new CustomEvent(selected ? "select" : "deselect", { detail: id }),
        );
      pendingShiftKey = false;
    }}
    onkeydown={(event) => {
      onkeydown?.(event);
      if (!disabled && event.key === "Enter") {
        event.preventDefault();
        ref?.dispatchEvent(
          new MouseEvent("click", {
            shiftKey: event.shiftKey,
            bubbles: true,
            cancelable: true,
          }),
        );
      }
    }}
  />
  <label
    {...attributes}
    for={id}
    data-tile-decorator={!!decorator || undefined}
    data-tile-slug={!!slug || undefined}
    data-tile-selected={currentSelected || undefined}
    style={`${tileMotion};${style ?? ""}`}
    class={[
      tileBase,
      tileSelectable,
      tileAISurface,
      "cf-selectable-tile p-05",
      light ? "bg-layer-02" : "bg-layer",
      fullHeight && "block-full",
      currentSelected
        ? disabled
          ? "border-border-disabled"
          : "border-layer-selected-inverse"
        : tileHasContrast(styleFlags)
          ? disabled
            ? "border-border-disabled"
            : "border-border-tile"
          : "border-transparent",
      decorated && [
        tileAIInteractive,
        tileAISelectable,
        currentSelected ? tileAISelected : "after:opacity-0",
        hasRoundedCorners && "rounded-08 before:rounded-08 after:rounded-08",
      ],
      disabled
        ? "cursor-not-allowed text-text-disabled"
        : "cursor-pointer hover:bg-layer-hover",
      className,
    ]}
  >
    <span
      aria-hidden="true"
      class={[
        tileCheckmark,
        currentSelected || persistent ? "opacity-100" : "opacity-0",
        decorated && "z-1",
      ]}
      >{#if selectionIcon === "checkbox"}
        {#if currentSelected}<CheckboxCheckedFilled
            size={16}
            class={disabled ? "fill-icon-disabled" : "fill-icon-primary"}
          />{:else}<Checkbox
            size={16}
            class={disabled ? "fill-icon-disabled" : "fill-icon-secondary"}
          />{/if}
      {:else}<CheckmarkFilled
          size={16}
          aria-label={iconDescription}
          title={iconDescription}
          class={disabled
            ? "fill-icon-disabled"
            : currentSelected
              ? "fill-icon-primary"
              : "fill-icon-secondary"}
        />{/if}</span
    >
    <span
      class={[
        "cf-tile-content block-full inline-full",
        decorated && "relative z-1 cursor-pointer",
      ]}>{@render children?.()}</span
    >
  </label>
{/snippet}
{#if decorated}
  <div
    class={[
      "cf-selectable-tile-wrapper relative",
      tileAISelectableSlugPosition,
      fullHeight && "block-full",
    ]}
  >
    {@render selectable()}
    <TileDecorator wrap={!slug} normalize selectable interactive
      >{@render (slug ?? decorator)?.()}</TileDecorator
    >
  </div>
{:else}
  {@render selectable()}
{/if}
