<script lang="ts">
  import type { SliderMark, SliderOrientation } from "./slider.js";

  const PERCENT = 100;
  let {
    marks,
    min,
    max,
    orientation,
    disabled,
  }: {
    marks: SliderMark[];
    min: number;
    max: number;
    orientation: SliderOrientation;
    disabled: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if marks.length}
  <div
    class={[
      "cf-slider-marks pointer-events-none absolute",
      orientation === "vertical"
        ? "inline-0 block-full top-0 left-1/2"
        : "inline-full block-0 top-05 inset-s-0",
    ]}
    aria-hidden="true"
  >
    {#each marks as mark (mark.value)}
      {@const percent =
        max === min ? 0 : ((mark.value - min) / (max - min)) * PERCENT}
      <span
        class={[
          "cf-slider-mark absolute forced-colors:bg-[CanvasText]",
          disabled ? "bg-border-disabled" : "bg-border-subtle",
          orientation === "vertical"
            ? "inline-03 block-01 left-0 -translate-1/2"
            : "inline-01 block-03 top-0 -translate-1/2 rtl:translate-x-1/2",
        ]}
        style:inset-inline-start={orientation === "vertical"
          ? undefined
          : `${percent}%`}
        style:top={orientation === "vertical"
          ? `${PERCENT - percent}%`
          : undefined}
      >
        {#if mark.label != null && mark.label !== ""}
          <span
            class={[
              "type-label-01 absolute whitespace-nowrap",
              disabled ? "text-text-disabled" : "text-text-secondary",
              orientation === "vertical"
                ? "top-1/2 left-04 -translate-y-1/2"
                : "top-04 left-1/2 -translate-x-1/2",
            ]}>{mark.label}</span
          >
        {/if}
      </span>
    {/each}
  </div>
{/if}
