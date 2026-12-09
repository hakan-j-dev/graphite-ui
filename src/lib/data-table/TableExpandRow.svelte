<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import ChevronRight from "carbon-icons-svelte/lib/ChevronRight.svelte";
  import { tableAIRowClasses } from "./table-ai.js";
  let {
    "aria-controls": ariaControls,
    "aria-label": ariaLabel,
    ariaLabel: deprecatedAriaLabel,
    class: className,
    children,
    decorator,
    isExpanded = false,
    onexpand,
    expandIconDescription,
    isSelected = false,
    expandHeader = "expand",
    ref = $bindable<HTMLTableRowElement | null>(null),
    style,
    ...attributes
  }: Omit<HTMLAttributes<HTMLTableRowElement>, "children"> & {
    ariaLabel?: string;
    children?: Snippet;
    decorator?: Snippet;
    isExpanded?: boolean;
    onexpand: (
      event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement },
    ) => void;
    expandIconDescription?: string;
    isSelected?: boolean;
    expandHeader?: string;
    ref?: HTMLTableRowElement | null;
  } = $props();
  const motionStyle = `--table-expand-duration:${resolveDuration("moderate-01")};--table-expand-color-duration:${resolveDuration("fast-01")};--table-expand-easing:${motion("standard", "productive")}`;
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<!-- 가상 자식 타입을 나누는 React 동작은 장식 셀과 일반 셀의 명명 snippet으로 표현한다. -->
<tr
  {...attributes}
  bind:this={ref}
  data-parent-row
  data-table-expanded={isExpanded || undefined}
  data-table-selected={isSelected || undefined}
  style={`${motionStyle};${style ?? ""}`}
  class={[
    "cf-table-row cf-table-parent-row group/table-parent [transition:height_var(--table-expand-duration)_var(--table-expand-easing),background-color_var(--table-expand-color-duration)_var(--table-expand-easing),border-color_var(--table-expand-color-duration)_var(--table-expand-easing)] motion-reduce:transition-none",
    "[&.cf-table-parent-row:first-of-type>td]:border-bs-border-subtle [@media(any-hover:hover)]:[&.cf-table-parent-row:hover>td]:border-bs-border-subtle [@media(any-hover:hover)]:[&.cf-table-parent-row:hover>td]:border-be-border-subtle [&.cf-table-parent-row[data-table-expanded-hover]>td]:bg-layer-hover [&.cf-table-parent-row[data-table-expanded-hover]>td]:border-bs-border-subtle [&.cf-table-parent-row[data-table-expanded-hover]>td]:border-be-border-subtle [&.cf-table-parent-row[data-table-expanded-hover]>td]:text-text-primary",
    isSelected &&
      "bg-layer-selected [&.cf-table-parent-row>td]:border-bs-layer-selected [&.cf-table-parent-row>td]:text-text-primary [&.cf-table-parent-row>td]:border-be-layer-active [&.cf-table-parent-row>td]:shadow-[0_1px_var(--cds-layer-active)] [&.cf-table-parent-row:first-of-type>td]:border-bs-layer-active [@media(any-hover:hover)]:[&.cf-table-parent-row:hover>td]:bg-layer-selected-hover [@media(any-hover:hover)]:[&.cf-table-parent-row:hover>td]:border-bs-layer-selected-hover [@media(any-hover:hover)]:[&.cf-table-parent-row:hover>td]:shadow-[0_1px_var(--cds-layer-selected-hover)] [&.cf-table-parent-row[data-table-expanded-hover]>td]:bg-layer-selected-hover [&.cf-table-parent-row[data-table-expanded-hover]>td]:border-bs-layer-selected-hover [&.cf-table-parent-row[data-table-expanded-hover]>td]:border-be-transparent [&.cf-table-parent-row[data-table-expanded-hover]>td]:shadow-[0_1px_var(--cds-layer-selected-hover)]",
    isExpanded &&
      "[&.cf-table-parent-row>td]:border-be-border-subtle [&.cf-table-parent-row>td]:shadow-[0_1px_var(--cds-border-subtle)] [&.cf-table-parent-row>td:first-of-type]:shadow-none [&.cf-table-parent-row>td[data-table-decorator-active]]:border-be-transparent [&.cf-table-parent-row>td[data-table-ai-slug-cell]]:border-be-transparent [&.cf-table-parent-row[data-table-expanded]>td[data-table-expand-cell]]:border-be-transparent [&.cf-table-parent-row>td[data-table-expand-cell]]:shadow-none [&.cf-table-parent-row[data-table-expanded]>td[data-table-selection-cell]]:border-be-transparent [&.cf-table-parent-row>td[data-table-selection-cell]]:shadow-none",
    isSelected &&
      isExpanded &&
      "[@media(any-hover:hover)]:[&.cf-table-parent-row[data-table-selected]:hover>td]:border-be-transparent [&.cf-table-parent-row[data-table-selected]>td]:border-be-transparent [&.cf-table-parent-row[data-table-selected]>td]:shadow-[0_1px_var(--cds-layer-selected)] [&.cf-table-parent-row[data-table-selected]>td[data-table-ai-row-cell]+td[data-table-expand-cell]]:shadow-none [&.cf-table-parent-row[data-table-selected]>td[data-table-ai-slug-cell]+td[data-table-expand-cell]]:shadow-none [&.cf-table-parent-row[data-table-selected]>td[data-table-selection-cell]]:shadow-none [@media(any-hover:hover)]:[&.cf-table-parent-row[data-table-selected]:hover>td]:shadow-[0_1px_var(--cds-layer-selected-hover)] [&.cf-table-parent-row[data-table-selected][data-table-expanded-hover]>td]:shadow-[0_1px_var(--cds-layer-selected-hover)] [&.cf-table-parent-row[data-table-selected][data-table-expanded-hover]>td[data-table-ai-row-cell]+td[data-table-expand-cell]]:shadow-none [&.cf-table-parent-row[data-table-selected][data-table-expanded-hover]>td[data-table-ai-slug-cell]+td[data-table-expand-cell]]:shadow-none [&.cf-table-parent-row[data-table-selected][data-table-expanded-hover]>td[data-table-selection-cell]]:shadow-none [@media(any-hover:hover)]:[&.cf-table-parent-row[data-table-selected][data-table-expanded]:hover>td[data-table-expand-cell]]:shadow-[0_1px_var(--cds-layer-selected-hover)] [@media(any-hover:hover)]:[&.cf-table-parent-row[data-table-selected][data-table-expanded]:hover>td[data-table-selection-cell]]:shadow-[0_1px_var(--cds-layer-selected-hover)]",
    isExpanded &&
      !isSelected &&
      "[@media(any-hover:hover)]:[&.cf-table-parent-row[data-table-expanded]:hover>td:first-of-type]:border-be-layer-hover",
    tableAIRowClasses,
    className,
  ]}
>
  {@render decorator?.()}
  <td
    data-table-expand-cell
    data-previous-value={isExpanded ? "collapsed" : undefined}
    headers={expandHeader}
    class="data-table-expand-cell:p-03 data-table-expand-cell:pe-0 data-[previous-value=collapsed]:border-be-transparent"
  >
    <button
      type="button"
      onclick={onexpand}
      title={expandIconDescription}
      aria-label={deprecatedAriaLabel || ariaLabel}
      aria-expanded={isExpanded}
      aria-controls={ariaControls}
      class="inline-flex items-center justify-center border-0 bg-transparent text-inherit cursor-pointer py-0 px-03 inline-full block-[calc(100%+1px)] align-inherit focus:shadow-[inset_0_0_0_2px_var(--cds-focus)] focus:outline-none"
    >
      <ChevronRight
        size={16}
        aria-label={expandIconDescription}
        class={[
          "fill-layer-selected-inverse [transition:transform_var(--table-expand-duration)_var(--table-expand-easing)] motion-reduce:transition-none",
          isExpanded ? "rotate-270" : "rotate-90",
        ]}
      />
    </button>
  </td>
  {@render children?.()}
</tr>
