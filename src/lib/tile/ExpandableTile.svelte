<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import ChevronDown from "carbon-icons-svelte/lib/ChevronDown.svelte";
  import { tileBase, tileMotion } from "./tile.js";
  import TileDecorator from "./TileDecorator.svelte";
  import {
    tileHasContrast,
    type TileContrastStyleFlags,
    type TileDecoration,
  } from "./tile-ai.js";
  import {
    tileAISurface,
    tileAISlugPosition,
    tileAIOpenOverflow,
  } from "./tile-ai-styles.js";
  const generatedId = $props.id();
  let {
    expanded = $bindable(false),
    light = false,
    tileMaxHeight = 0,
    tilePadding = 0,
    tileCollapsedIconText = "Interact to expand Tile",
    tileExpandedIconText = "Interact to collapse Tile",
    tileExpandedLabel = "",
    tileCollapsedLabel = "",
    tabindex = "0",
    id = generatedId,
    hasInteractiveContent = false,
    decorator,
    slug,
    hasRoundedCorners = false,
    styleFlags,
    ref = $bindable<HTMLElement | null>(null),
    above,
    below,
    onclick,
    onkeyup,
    class: className,
    style,
    ...attributes
  }: Omit<HTMLAttributes<HTMLElement>, "children" | "tabindex"> &
    TileDecoration & {
      expanded?: boolean;
      light?: boolean;
      tileMaxHeight?: number;
      tilePadding?: number;
      tileCollapsedIconText?: string;
      tileExpandedIconText?: string;
      tileExpandedLabel?: string;
      tileCollapsedLabel?: string;
      tabindex?: number | string;
      id?: string;
      hasInteractiveContent?: boolean;
      styleFlags?: TileContrastStyleFlags;
      ref?: HTMLElement | null;
      above?: Snippet;
      below?: Snippet;
    } = $props();
  let top = $state<HTMLDivElement>();
  let measuredMaxHeight = $state(0);
  let measuredPadding = $state(0);
  let observer: ResizeObserver | undefined;
  const decorated = $derived(!!(slug || decorator));
  const interactive = $derived(hasInteractiveContent || decorated);
  const element = $derived<string>(interactive ? "div" : "button");
  const elementAttributes = $derived({
    ...attributes,
    type: interactive ? undefined : "button",
    onkeyup: decorated ? undefined : onkeyup,
  });
  const iconText = $derived(
    expanded ? tileExpandedIconText : tileCollapsedIconText,
  );
  const effectiveMaxHeight = $derived(
    tileMaxHeight > 0 ? tileMaxHeight : measuredMaxHeight,
  );
  const effectivePadding = $derived(
    tilePadding > 0 ? tilePadding : measuredPadding,
  );
  function measurePadding() {
    if (ref) {
      const css = getComputedStyle(ref);
      measuredPadding =
        (Number.parseInt(css.paddingTop, 10) || 0) +
        (Number.parseInt(css.paddingBottom, 10) || 0);
    }
  }
  onMount(() => {
    observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === top) measuredMaxHeight = entry.contentRect.height;
        else if (entry.target === ref) measurePadding();
      }
    });
    measurePadding();
    if (top) {
      measuredMaxHeight = top.getBoundingClientRect().height;
      observer.observe(top);
    }
    if (ref) observer.observe(ref);
    return () => {
      observer?.disconnect();
    };
  });
  $effect(() => {
    if (!observer) return;
    observer.disconnect();
    if (top) observer.observe(top);
    if (ref) observer.observe(ref);
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element
  this={element}
  {...elementAttributes}
  bind:this={ref}
  {id}
  data-tile-decorator={!!decorator || undefined}
  data-tile-slug={!!slug || undefined}
  aria-expanded={interactive ? undefined : expanded}
  tabindex={interactive ? undefined : Number(tabindex)}
  title={interactive ? undefined : iconText}
  class={[
    tileBase,
    tileAISurface,
    tileAIOpenOverflow,
    "cf-expandable-tile p-05 inline-full text-start text-inherit [transition:max-height_var(--tile-duration)_var(--tile-easing)] motion-reduce:transition-none",
    light ? "bg-layer-02" : "bg-layer",
    expanded
      ? "overflow-visible duration-(--tile-icon-duration)"
      : "overflow-hidden",
    interactive ? "cursor-default" : "cursor-pointer hover:bg-layer-hover",
    tileHasContrast(styleFlags) && !interactive
      ? "border border-border-tile"
      : "border-0",
    decorated && hasRoundedCorners && "rounded-08",
    className,
  ]}
  style={`${tileMotion};${style ?? ""};max-height:${expanded || effectiveMaxHeight <= 0 ? "none" : `${effectiveMaxHeight + effectivePadding}px`}`}
  onclick={(
    event: MouseEvent & { currentTarget: EventTarget & HTMLElement },
  ) => {
    if (!decorated) onclick?.(event);
    if (!interactive) expanded = !expanded;
  }}
>
  <div class={tileAISlugPosition}>
    {#if decorated}<TileDecorator wrap={!slug} normalize
        >{@render (slug ?? decorator)?.()}</TileDecorator
      >{/if}
    <div bind:this={top} class="cf-tile-content block-full inline-full">
      <span class="cf-tile-above">{@render above?.()}</span>
    </div>
    {#snippet chevron()}
      {#if !decorated}<span
          >{expanded ? tileExpandedLabel : tileCollapsedLabel}</span
        >{/if}
      <ChevronDown
        size={16}
        class={[
          "origin-center fill-icon-primary [transition:transform_var(--tile-icon-duration)_var(--tile-easing)] motion-reduce:transition-none",
          expanded && "rotate-180",
        ]}
      />
    {/snippet}
    {#if interactive}
      <button
        type="button"
        class={[
          "cf-tile-chevron absolute inset-be-0 inset-e-0 flex block-09 inline-09 items-center justify-center m-0 p-0 bg-transparent text-text-primary outline-2 -outline-offset-2 outline-transparent focus:outline-focus hover:bg-layer-hover cursor-pointer",
          tileHasContrast(styleFlags)
            ? "border border-border-disabled"
            : "border-0",
          decorated && hasRoundedCorners && "rounded-ee-08",
        ]}
        aria-expanded={expanded}
        aria-label={iconText}
        aria-controls={`${id}-content`}
        title={decorated ? undefined : iconText}
        onkeyup={decorated
          ? (event) => {
              onkeyup?.(event);
              if (
                !event.defaultPrevented &&
                event.target !== ref &&
                event.target !== event.currentTarget &&
                (event.key === "Enter" || event.key === " ")
              )
                event.preventDefault();
            }
          : undefined}
        onclick={(event) => {
          if (decorated) {
            onclick?.(event);
            if (event.defaultPrevented) return;
          }
          expanded = !expanded;
        }}>{@render chevron()}</button
      >
    {:else}
      <div
        class="cf-tile-chevron absolute inset-be-0 inset-e-0 flex block-09 inline-09 items-center justify-center"
      >
        {@render chevron()}
      </div>
    {/if}
    <div class="cf-tile-content block-full inline-full">
      <span
        id={`${id}-content`}
        class={[
          "cf-tile-below block [transition:opacity_var(--tile-icon-duration)_var(--tile-easing),visibility_var(--tile-icon-duration)_var(--tile-easing)] motion-reduce:transition-none",
          expanded
            ? "visible opacity-100 supports-[(hanging-punctuation:first)_and_(font:-apple-system-body)_and_(-webkit-appearance:none)]:overflow-y-auto"
            : "invisible opacity-0",
        ]}>{@render below?.()}</span
      >
    </div>
  </div>
</svelte:element>
