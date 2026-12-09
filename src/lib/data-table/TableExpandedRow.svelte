<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import { observeExpandedRow } from "./table-interaction.js";
  let {
    children,
    class: className,
    colSpan,
    onmouseenter,
    onmouseleave,
    inert,
    style,
    ...attributes
  }: Omit<HTMLAttributes<HTMLTableRowElement>, "children"> & {
    children?: Snippet;
    colSpan: number;
  } = $props();
  let root: HTMLTableRowElement;
  const motionStyle = `--table-expand-duration:${resolveDuration("moderate-01")};--table-expand-color-duration:${resolveDuration("fast-01")};--table-expand-easing:${motion("standard", "productive")}`;
  function parentHover(hover: boolean) {
    const parent = root.previousElementSibling;
    if (hover) parent?.setAttribute("data-table-expanded-hover", "");
    else parent?.removeAttribute("data-table-expanded-hover");
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<tr
  {...attributes}
  bind:this={root}
  {inert}
  use:observeExpandedRow={!!inert}
  class={[
    "cf-table-expanded-row [transition:height_var(--table-expand-duration)_var(--table-expand-easing),background-color_var(--table-expand-color-duration)_var(--table-expand-easing)] motion-reduce:transition-none [[data-parent-row]:not([data-table-expanded])+&]:block-0 [[data-parent-row]:not([data-table-expanded])+&>td]:border-0 [[data-parent-row]:not([data-table-expanded])+&>td]:py-0 [[data-parent-row]:not([data-table-expanded])+&_.cf-table-child-content]:overflow-hidden [[data-parent-row]:not([data-table-expanded])+&_.cf-table-child-content]:max-block-0 [[data-table-expanded]+&>td]:border-be [[data-table-expanded]+&.cf-table-expanded-row>td]:border-be-border-subtle [[data-table-expanded]+&>td]:shadow-[0_1px_var(--cds-border-subtle)] [[data-table-expanded]+&>td]:ps-(--cds-data-table-expanded-padding) [[data-table-expanded]+&_.cf-table-child-content]:max-block-full [[data-table-expanded]+&_.cf-table-child-content]:pt-05 [[data-table-expanded]+&_.cf-table-child-content]:pb-06",
    "[tbody:has(>tr>td[data-table-ai-slug-cell])_&>td]:ps-(--cds-data-table-expanded-control-padding) [tbody:has(>tr>td[data-table-ai-row-cell]_.cf-ai-label)_&>td]:ps-(--cds-data-table-expanded-control-padding) [tbody:has(td[data-table-selection-cell])_&>td]:ps-(--cds-data-table-expanded-control-padding) [tbody:has(>tr>td[data-table-ai-row-cell]_.cf-ai-label):has(td[data-table-selection-cell])_&>td]:ps-(--cds-data-table-expanded-two-control-padding) [tbody:has(>tr>td[data-table-ai-slug-cell]):has(td[data-table-selection-cell])_&>td]:ps-(--cds-data-table-expanded-two-control-padding)",
    "[[data-parent-row][data-table-selected][data-table-expanded]+&>td]:text-text-primary [[data-parent-row][data-table-selected][data-table-expanded]+&>td]:border-bs-layer-active [[data-parent-row][data-table-selected][data-table-expanded]+&>td]:shadow-[0_1px_var(--cds-layer-active)] [[data-parent-row][data-table-selected][data-table-expanded]+&>td]:bg-layer-hover [[data-parent-row][data-table-selected][data-table-expanded]+&:last-of-type>td]:shadow-[inset_0_-1px_var(--cds-layer-active)] [[data-parent-row][data-table-selected][data-table-expanded]+&:last-of-type>td]:pb-06 [@media(any-hover:hover)]:[[data-parent-row][data-table-expanded]:hover+&>td]:bg-layer-hover [@media(any-hover:hover)]:[[data-parent-row][data-table-expanded]:hover+&>td]:text-text-primary [@media(any-hover:hover)]:[[data-parent-row][data-table-selected][data-table-expanded]:hover+&>td]:bg-layer-selected [[data-parent-row][data-table-selected][data-table-expanded-hover]+&>td]:bg-layer-selected",
    className,
  ]}
  data-child-row
  style={`${motionStyle};${style ?? ""}`}
  onmouseenter={onmouseenter ?? (() => parentHover(true))}
  onmouseleave={onmouseleave ?? (() => parentHover(false))}
>
  <td
    colspan={colSpan}
    class="px-05 [transition:padding-bottom_var(--table-expand-duration)_var(--table-expand-easing),transform_var(--table-expand-duration)_var(--table-expand-easing)] motion-reduce:transition-none"
    ><div class="cf-table-child-content">{@render children?.()}</div></td
  >
</tr>
