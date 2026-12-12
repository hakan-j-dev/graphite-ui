<script lang="ts">
  import { getContext, untrack, type Snippet } from "svelte";
  import { readable } from "svelte/store";
  import type { HTMLAttributes, HTMLInputAttributes } from "svelte/elements";
  import CheckmarkFilled from "../icons/CheckmarkFilled.svelte";
  import RadioButton from "carbon-icons-svelte/lib/RadioButton.svelte";
  import RadioButtonChecked from "carbon-icons-svelte/lib/RadioButtonChecked.svelte";
  import TileDecorator from "./TileDecorator.svelte";
  import {
    tileHasContrast,
    type TileDecoration,
    type TileSelectionStyleFlags,
    type RadioTileFeatureFlags,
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
    type TileGroupContext,
  } from "./tile.js";
  const generatedId = $props.id();
  let {
    checked = $bindable(false),
    light = false,
    disabled = false,
    fullHeight = false,
    decorator,
    slug,
    hasRoundedCorners = false,
    featureFlags,
    styleFlags,
    required = false,
    value = "",
    tabindex = "0",
    iconDescription = "Tile checkmark",
    id = generatedId,
    name,
    children,
    onchange,
    onkeydown,
    "aria-describedby": describedBy,
    "aria-labelledby": labelledBy,
    class: className,
    style,
    ...attributes
  }: Omit<
    HTMLAttributes<HTMLLabelElement>,
    "children" | "onchange" | "onkeydown" | "tabindex"
  > &
    TileDecoration & {
      checked?: boolean;
      light?: boolean;
      disabled?: boolean;
      fullHeight?: boolean;
      featureFlags?: RadioTileFeatureFlags;
      styleFlags?: TileSelectionStyleFlags;
      required?: boolean;
      value?: string;
      tabindex?: number | string;
      iconDescription?: string;
      id?: string;
      name?: string;
      children?: Snippet;
      onchange?: HTMLInputAttributes["onchange"];
      onkeydown?: HTMLInputAttributes["onkeydown"];
    } = $props();
  const context = getContext<TileGroupContext | undefined>("carbon:TileGroup");
  const selectedValue =
    context?.selectedValue ??
    readable(untrack(() => (checked ? value : undefined)));
  const groupName = context?.groupName ?? readable(undefined);
  const groupRequired = context?.groupRequired ?? readable(undefined);
  untrack(() => context?.add({ value, checked }));
  const currentChecked = $derived(value === $selectedValue);
  const decorated = $derived(!!(slug || decorator));
  const radioIcons = $derived(
    featureFlags?.["enable-v12-tile-radio-icons"] ?? false,
  );
  $effect(() => {
    checked = currentChecked;
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#snippet radio()}
  <input
    type="radio"
    {id}
    name={$groupName ?? (name || context?.fallbackName)}
    {value}
    checked={currentChecked}
    tabindex={disabled ? undefined : Number(tabindex)}
    {disabled}
    required={$groupRequired ?? required}
    aria-describedby={describedBy}
    aria-labelledby={labelledBy}
    class="peer cf-tile-input sr-only"
    onchange={(event) => {
      onchange?.(event);
      if (!disabled) context?.update(value);
    }}
    onkeydown={(event) => {
      onkeydown?.(event);
      if (!disabled && (event.key === " " || event.key === "Enter")) {
        event.preventDefault();
        context?.update(value);
      }
    }}
  />
  <label
    {...attributes}
    for={id}
    data-tile-decorator={!!decorator || undefined}
    data-tile-slug={!!slug || undefined}
    data-tile-selected={currentChecked || undefined}
    style={`${tileMotion};${style ?? ""}`}
    class={[
      tileBase,
      tileSelectable,
      tileAISurface,
      "cf-radio-tile p-05",
      light ? "bg-layer-02" : "bg-layer",
      fullHeight && "block-full",
      currentChecked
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
        currentChecked ? tileAISelected : "after:opacity-0",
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
        currentChecked || styleFlags?.["enable-v12-tile-radio-icons"]
          ? "opacity-100"
          : "opacity-0",
        decorated && "z-1",
      ]}
      >{#if radioIcons}
        {#if currentChecked}<RadioButtonChecked
            size={16}
            aria-label={iconDescription}
            title={iconDescription}
            class={disabled ? "fill-icon-disabled" : "fill-icon-primary"}
          />{:else}<RadioButton
            size={16}
            aria-label={iconDescription}
            title={iconDescription}
            class={disabled ? "fill-icon-disabled" : "fill-icon-secondary"}
          />{/if}
      {:else}<CheckmarkFilled
          size={16}
          aria-label={iconDescription}
          title={iconDescription}
          class={disabled
            ? "fill-icon-disabled"
            : currentChecked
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
      "cf-radio-tile-wrapper relative",
      tileAISelectableSlugPosition,
      fullHeight && "block-full",
    ]}
  >
    {@render radio()}
    <TileDecorator wrap={!slug} normalize selectable interactive
      >{@render (slug ?? decorator)?.()}</TileDecorator
    >
  </div>
{:else}
  {@render radio()}
{/if}
