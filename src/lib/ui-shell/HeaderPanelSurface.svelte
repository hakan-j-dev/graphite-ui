<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { slide, type SlideParams } from "svelte/transition";
  import { navigationMotion } from "./ui-shell-motion.js";
  let {
    mounted = true,
    expanded = false,
    transition = false,
    animateWidth = false,
    ref = $bindable<HTMLDivElement | null>(null),
    children,
    class: className,
    style,
    ...attributes
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    mounted?: boolean;
    expanded?: boolean;
    transition?: false | SlideParams;
    animateWidth?: boolean;
    ref?: HTMLDivElement | null;
    children?: Snippet;
  } = $props();
  const widthMotion = navigationMotion();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
{#if mounted}
  <div
    {...attributes}
    bind:this={ref}
    data-expanded={expanded || undefined}
    class={[
      "cf-ui-header-panel type-sans fixed z-8000 overflow-hidden border-none bg-layer text-text-secondary inline-0 inset-y-[var(--cds-size-lg)_0] inset-e-0 data-expanded:[border-inline:1px_solid_var(--cds-border-subtle)] data-expanded:inline-(--header-panel-width,16rem) data-expanded:overflow-y-auto",
      animateWidth &&
        "[transition:width_var(--header-panel-duration)_var(--header-panel-easing)] motion-reduce:[transition:none]",
      className,
    ]}
    style={animateWidth
      ? `--header-panel-duration: ${widthMotion.duration}; --header-panel-easing: ${widthMotion.easing}; ${style ?? ""}`
      : style}
    transition:slide|local={{
      ...(transition || {}),
      duration: transition === false ? 0 : transition.duration,
    }}
  >
    {#if animateWidth}
      <div
        class="cf-ui-header-panel__content inline-[calc(var(--header-panel-width,16rem)-2px)]"
      >
        {@render children?.()}
      </div>
    {:else}
      {@render children?.()}
    {/if}
  </div>
{/if}
