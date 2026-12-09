<script lang="ts">
  import type { Snippet } from "svelte";
  import IconButtonTooltip, {
    type TooltipTriggerHandlers,
  } from "../tooltip/IconButtonTooltip.svelte";
  import type { SliderHandle, SliderOrientation } from "./slider.js";
  let {
    enabled,
    label,
    percent,
    orientation,
    handle,
    children: renderThumb,
  }: {
    enabled: boolean;
    label: string;
    percent: number;
    orientation: SliderOrientation;
    handle?: SliderHandle;
    children: Snippet<[TooltipTriggerHandlers | undefined]>;
  } = $props();
  const range = $derived(handle !== undefined);
  const contentClass = $derived([
    "[[role=tooltip]]:z-3 [[role=tooltip]]:px-(--cds-slider-tooltip-padding-inline) [[role=tooltip]]:inset-be-auto [[role=tooltip]]:inset-bs-(--slider-tooltip-anchor-block) [[role=tooltip]]:inset-s-(--slider-tooltip-anchor-inline) [[role=tooltip]]:transform-[translate(var(--slider-tooltip-x-shift),calc(-100%-var(--slider-tooltip-half-block)-var(--tooltip-gap)))] [[role=tooltip]]:before:inset-s-(--slider-tooltip-caret-start)",
    "after:absolute after:block after:content-[''] after:inset-be-0 after:inset-x-0 after:block-(--tooltip-gap) after:translate-y-full",
    range
      ? [
          "[[role=tooltip]]:[--tooltip-gap:var(--cds-slider-tooltip-range-gap)]",
          orientation === "vertical"
            ? "[--slider-tooltip-half-block:calc(var(--cds-slider-tooltip-range-wrapper-inline-size)/2)]"
            : "[--slider-tooltip-half-block:calc(var(--cds-slider-tooltip-range-wrapper-block-size)/2)]",
        ]
      : "[[role=tooltip]]:[--tooltip-gap:var(--cds-slider-tooltip-single-gap)] [--slider-tooltip-half-block:calc(var(--cds-slider-thumb-size)/2)]",
    orientation === "vertical"
      ? [
          "[--slider-tooltip-anchor-inline:50%] [--slider-tooltip-x-shift:-50%] rtl:[--slider-tooltip-x-shift:50%] [--slider-tooltip-caret-start:calc(50%-var(--tooltip-caret-size))]",
          range
            ? [
                handle === "lower"
                  ? "[--slider-tooltip-anchor-block:calc(100%-var(--slider-tooltip-position)+(var(--cds-slider-tooltip-range-wrapper-block-size)-var(--cds-slider-tooltip-range-wrapper-inline-size))/2)]"
                  : "[--slider-tooltip-anchor-block:calc(100%-var(--slider-tooltip-position)-(var(--cds-slider-tooltip-range-wrapper-block-size)-var(--cds-slider-tooltip-range-wrapper-inline-size))/2)]",
              ]
            : "[--slider-tooltip-anchor-block:calc(100%-var(--slider-tooltip-position))]",
        ]
      : [
          "[--slider-tooltip-anchor-block:var(--cds-spacing-05)]",
          range
            ? [
                "[--slider-tooltip-x-shift:-50%] rtl:[--slider-tooltip-x-shift:50%] [--slider-tooltip-caret-start:calc(50%-var(--tooltip-caret-size))]",
                handle === "lower"
                  ? "[--slider-tooltip-anchor-inline:calc(var(--slider-tooltip-position)-var(--cds-slider-tooltip-range-wrapper-inline-size)/2)] rtl:[--slider-tooltip-caret-start:calc(50%-var(--tooltip-caret-size)-var(--cds-slider-tooltip-range-wrapper-inline-size)/2)]"
                  : "[--slider-tooltip-anchor-inline:calc(var(--slider-tooltip-position)+var(--cds-slider-tooltip-range-wrapper-inline-size)/2)]",
              ]
            : "[--slider-tooltip-anchor-inline:var(--slider-tooltip-position)] [--slider-tooltip-x-shift:-50%] rtl:[--slider-tooltip-x-shift:50%] [--slider-tooltip-caret-start:calc(50%-var(--tooltip-caret-size))]",
        ],
  ]);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<!-- 기존 핸들의 회전·반전 밖에서 공용 설명 본문만 트랙 좌표에 연결한다. -->
{#if enabled}
  <IconButtonTooltip
    {label}
    position="top"
    class="cf-slider-value-tooltip [&.cf-tooltip]:static [&.cf-tooltip]:contents"
    style={`--slider-tooltip-position:${percent}%`}
    {contentClass}
  >
    {#snippet children(trigger)}{@render renderThumb(trigger)}{/snippet}
  </IconButtonTooltip>
{:else}
  {@render renderThumb(undefined)}
{/if}
