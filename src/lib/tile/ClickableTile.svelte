<script lang="ts">
  import type { Component, Snippet } from "svelte";
  import type { HTMLAnchorAttributes, SVGAttributes } from "svelte/elements";
  import AiLabel from "carbon-icons-svelte/lib/AiLabel.svelte";
  import ArrowRight from "../icons/ArrowRight.svelte";
  import Error from "carbon-icons-svelte/lib/Error.svelte";
  import Link from "../link/Link.svelte";
  import TileDecorator from "./TileDecorator.svelte";
  import { tileBase, tileMotion } from "./tile.js";
  import {
    tileAISurface,
    tileAIInteractive,
    tileAIClickableIconHover,
  } from "./tile-ai-styles.js";
  import {
    tileHasContrast,
    type ClickableTileFeatureFlags,
    type TileContrastStyleFlags,
  } from "./tile-ai.js";
  let {
    clicked = $bindable(false),
    light = false,
    disabled = false,
    fullHeight = false,
    noPadding = false,
    decorator,
    slug = false,
    hasRoundedCorners = false,
    renderIcon,
    featureFlags,
    styleFlags,
    href,
    ref = $bindable<HTMLAnchorElement | null>(null),
    children,
    onclick,
    onkeydown,
    class: className,
    style,
    ...attributes
  }: Omit<HTMLAnchorAttributes, "children"> & {
    clicked?: boolean;
    light?: boolean;
    disabled?: boolean;
    fullHeight?: boolean;
    noPadding?: boolean;
    decorator?: boolean | Snippet;
    slug?: boolean;
    hasRoundedCorners?: boolean;
    renderIcon?: Component<SVGAttributes<SVGSVGElement>>;
    featureFlags?: ClickableTileFeatureFlags;
    styleFlags?: TileContrastStyleFlags;
    ref?: HTMLAnchorElement | null;
    children?: Snippet;
  } = $props();
  const decorated = $derived(!!(slug || decorator));
  const hasElementDecorator = $derived(typeof decorator === "function");
  const defaultIcons = $derived(
    featureFlags?.["enable-v12-tile-default-icons"] ?? false,
  );
  const Icon = $derived(
    defaultIcons ? (disabled ? Error : (renderIcon ?? ArrowRight)) : renderIcon,
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#snippet clickable()}
  <Link
    {...attributes}
    {href}
    {disabled}
    bind:ref
    data-tile-decorator={!!decorator || undefined}
    data-tile-slug={slug || undefined}
    style={`${tileMotion};${style ?? ""}`}
    class={[
      tileBase,
      tileAISurface,
      "cf-clickable-tile [&.cf-link]:block [&.cf-link]:type-body-compact-01 [&.cf-link]:no-underline [&.cf-link:hover]:no-underline [&.cf-link:not([aria-disabled=true]):focus]:underline [&.cf-link:not([aria-disabled=true]):active]:underline [&.cf-link]:outline-2 [&.cf-link]:outline-solid [&.cf-link]:-outline-offset-2 [&.cf-link]:outline-transparent [&.cf-link:not([aria-disabled=true]):focus]:outline-1 [&.cf-link:focus]:outline-focus [&.cf-link]:[transition:all_var(--tile-duration)_var(--tile-easing)] motion-reduce:transition-none",
      disabled ? "bg-layer" : light ? "bg-layer-02" : "bg-layer",
      noPadding ? "[&.cf-link]:p-0" : "[&.cf-link]:p-05",
      fullHeight && "block-full",
      tileHasContrast(styleFlags) &&
        (disabled
          ? "[&.cf-link]:border [&.cf-link]:border-border-disabled"
          : "[&.cf-link]:border [&.cf-link]:border-border-tile"),
      decorated && [
        tileAIInteractive,
        tileAIClickableIconHover,
        hasRoundedCorners && "rounded-08 before:rounded-08",
      ],
      disabled
        ? "[&.cf-link]:cursor-not-allowed [&.cf-link]:text-text-disabled"
        : "cursor-pointer [--cds-link-text-color:var(--cds-text-primary)] [--cds-link-hover-text-color:var(--cds-text-primary)] [--cds-link-visited-text-color:var(--cds-text-primary)] [&.cf-link]:text-text-primary [&.cf-link:hover]:bg-layer-hover",
      className,
    ]}
    data-clicked={clicked || undefined}
    onclick={(event) => {
      onclick?.(event);
      if (!disabled) clicked = !clicked;
    }}
    onkeydown={(event) => {
      onkeydown?.(event);
      if (
        !disabled &&
        (event.key === " " || (event.key === "Enter" && !href))
      ) {
        event.preventDefault();
        ref?.click();
      }
    }}
  >
    {#if decorated}<div
        class="cf-tile-content relative z-1 block-full inline-full cursor-pointer"
      >
        {@render children?.()}
      </div>{:else}{@render children?.()}{/if}
    {#if slug || decorator === true}
      <AiLabel
        size={24}
        aria-hidden="true"
        class="cf-tile-ai-label-icon absolute inset-bs-05 inset-e-05 [&_rect]:stroke-icon-primary [&_path]:fill-icon-primary"
      />
    {/if}
    {#if Icon}
      <Icon
        aria-hidden="true"
        class={[
          "cf-tile-action-icon absolute inset-be-04 inset-e-04 block-icon-02 inline-icon-02",
          disabled
            ? defaultIcons
              ? "fill-icon-disabled"
              : "hidden fill-icon-interactive"
            : "fill-icon-interactive",
        ]}
      />
    {/if}
  </Link>
{/snippet}
{#if hasElementDecorator}
  <div
    class={["cf-clickable-tile-wrapper relative", fullHeight && "block-full"]}
  >
    {@render clickable()}
    <TileDecorator interactive>{@render (decorator as Snippet)()}</TileDecorator
    >
  </div>
{:else}
  {@render clickable()}
{/if}
