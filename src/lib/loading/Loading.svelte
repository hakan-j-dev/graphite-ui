<script lang="ts">
  import { onDestroy, untrack } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import { loadingAnimation } from "./loading-animation.js";

  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    small?: boolean;
    active?: boolean;
    withOverlay?: boolean;
    description?: string;
    delay?: number;
  };
  let {
    small = false,
    active = true,
    withOverlay = true,
    description = "loading",
    delay = 0,
    class: className,
    style,
    ...rest
  }: Props = $props();
  let visible = $state(untrack(() => delay <= 0));
  let timer: ReturnType<typeof setTimeout> | undefined;
  $effect(() => {
    clearTimeout(timer);
    visible = delay <= 0;
    if (active && delay > 0) timer = setTimeout(() => (visible = true), delay);
  });
  onDestroy(() => clearTimeout(timer));
  const overlayMotion = `--loading-overlay-duration: ${resolveDuration("slow-02")}; --loading-overlay-easing: ${motion("standard", "expressive")};`;
  const spinnerClass = $derived([
    "cf-loading box-border m-0 p-0 border-0",
    small
      ? "type-loading-small inline-05 block-05"
      : "inline-(--cds-loading-size) block-(--cds-loading-size)",
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#snippet spinner()}
  <svg
    class="cf-loading__svg block inline-full block-full fill-transparent"
    viewBox="0 0 100 100"
  >
    <title>{description}</title>
    {#if small}
      <circle
        class="cf-loading__background stroke-layer-accent stroke-16 [stroke-linecap:butt] [stroke-dasharray:var(--cds-loading-circumference)_var(--cds-loading-circumference)] [stroke-dashoffset:-22] supports-[(hanging-punctuation:first)_and_(font:-apple-system-body)_and_(-webkit-appearance:none)]:[stroke-dasharray:265] supports-[(hanging-punctuation:first)_and_(font:-apple-system-body)_and_(-webkit-appearance:none)]:[stroke-dashoffset:0]"
        cx="50%"
        cy="50%"
        r="42"
      />
    {/if}
    <circle
      class={[
        "cf-loading__stroke stroke-interactive [stroke-linecap:butt] [stroke-dasharray:var(--cds-loading-circumference)_var(--cds-loading-circumference)]",
        small
          ? "stroke-16 [stroke-dashoffset:var(--cds-loading-small-stroke-offset)]"
          : "stroke-10 [stroke-dashoffset:var(--cds-loading-stroke-offset)]",
      ]}
      cx="50%"
      cy="50%"
      r={small ? "42" : "44"}
    />
  </svg>
{/snippet}

{#if visible}
  {#if withOverlay}
    <div
      {...rest}
      data-active={active}
      class={[
        "cf-loading-overlay fixed inset-0 z-6000 inline-full block-full items-center justify-center bg-overlay select-none [transition:background-color_var(--loading-overlay-duration)_var(--loading-overlay-easing)] [&>[tabindex='-1']:focus]:outline-none",
        active ? "flex" : "hidden",
        className,
      ]}
      style={`${overlayMotion}${style ?? ""}`}
    >
      <div
        class={spinnerClass}
        aria-atomic="true"
        aria-live={active ? "assertive" : "off"}
        use:loadingAnimation={active}
      >
        {@render spinner()}
      </div>
    </div>
  {:else}
    <div
      aria-atomic="true"
      aria-live={active ? "assertive" : "off"}
      {...rest}
      data-active={active}
      class={[spinnerClass, className]}
      {style}
      use:loadingAnimation={active}
    >
      {@render spinner()}
    </div>
  {/if}
{/if}
