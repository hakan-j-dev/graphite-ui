<script lang="ts">
  import { getContext, type Snippet } from "svelte";
  import { writable, type Writable } from "svelte/store";
  import type { HTMLTableAttributes } from "svelte/elements";
  import { tableRowHeightStyles, type DataTableSize } from "./data-table.js";
  let {
    size = undefined,
    zebra = false,
    useStaticWidth = false,
    sortable = false,
    stickyHeader = false,
    fixedLayout = false,
    tableStyle,
    containerStyle,
    ref = $bindable<HTMLElement | null>(null),
    labelledBy,
    describedBy,
    children,
    class: className,
    style,
    ...attributes
  }: Omit<HTMLTableAttributes, "children"> & {
    size?: DataTableSize;
    zebra?: boolean;
    useStaticWidth?: boolean;
    sortable?: boolean;
    stickyHeader?: boolean;
    fixedLayout?: boolean;
    tableStyle?: string;
    containerStyle?: string;
    ref?: HTMLElement | null;
    labelledBy?: string;
    describedBy?: string;
    children?: Snippet;
  } = $props();
  const context = getContext<
    | {
        titleId: string;
        descriptionId: string;
        hasTitle: Writable<boolean>;
        hasDescription: Writable<boolean>;
      }
    | undefined
  >("carbon:TableContainer");
  const hasTitle = context?.hasTitle ?? writable(false),
    hasDescription = context?.hasDescription ?? writable(false);
  const labelled = $derived(
    attributes["aria-label"] || attributes["aria-labelledby"]
      ? attributes["aria-labelledby"]
      : (labelledBy ?? ($hasTitle ? context?.titleId : undefined)),
  );
  const described = $derived(
    attributes["aria-describedby"] ??
      describedBy ??
      ($hasDescription ? context?.descriptionId : undefined),
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  bind:this={ref}
  class={[
    "overflow-x-auto",
    stickyHeader &&
      "overflow-y-auto max-block-(--cds-data-table-sticky-max-height)",
  ]}
  style={containerStyle}
>
  <table
    {...attributes}
    aria-labelledby={labelled}
    aria-describedby={described}
    style={[
      `--table-row-height:${tableRowHeightStyles[size ?? "medium"]}`,
      style,
      tableStyle,
    ]
      .filter(Boolean)
      .join(";")}
    data-sortable={sortable || undefined}
    data-table-size={size === "tall" ? "xl" : size}
    class={[
      "cf-data-table border-collapse border-spacing-0 text-start [&_thead]:bg-layer-accent [&_thead]:type-heading-compact-01 [&_tbody]:type-body-compact-01 [&_tbody_tr]:[@media(any-hover:hover)]:hover:bg-layer-hover [&_td]:border-bs [&_td]:border-be [&_td]:border-bs-layer [&_td]:border-be-border-subtle-01 [&_td]:px-05 [&_th]:px-05 [&_th]:text-start [&_td]:text-start",
      "[&[data-sortable]_th]:p-0 [&[data-sortable]_th]:border-none [&[data-sortable]_th]:block-(--table-row-height) [&[data-sortable]_.cf-table-header-label]:type-data-table-sort [@media(any-hover:hover)]:[&_tbody_tr:hover_td]:text-text-primary [@media(any-hover:hover)]:[&_tbody_tr:hover_td]:border-bs-layer-hover [@media(any-hover:hover)]:[&_tbody_tr:hover_td]:border-be-layer-hover",
      ["compact", "xs"].includes(size ?? "medium")
        ? "[&_td]:py-01 [&_.cf-table-header-label]:py-01"
        : ["short", "sm", "md"].includes(size ?? "medium")
          ? "[&_td]:pt-(--cds-data-table-cell-padding-block-start) [&_td]:pb-(--cds-data-table-cell-padding-block-end) [&_.cf-table-header-label]:py-(--cds-data-table-header-label-padding-block)"
          : ["tall", "xl"].includes(size ?? "medium")
            ? "[&_td]:py-05 [&_td]:align-top [&_th]:align-top [&_.cf-table-header-label]:py-05"
            : "",
      "[&_td[data-table-selection-cell]]:min-inline-08 [&_td[data-table-selection-cell]]:ps-05 [&_td[data-table-selection-cell]]:pe-02 [&_td[data-table-expand-cell]+td[data-table-selection-cell]]:px-(--cds-data-table-selection-adjacent-padding) [&_td[data-table-expand-cell]+td[data-table-selection-cell]+td]:ps-03 [&_td[data-table-expand-cell]]:inline-07",
      ["compact", "xs"].includes(size ?? "medium")
        ? "[&_td[data-table-selection-cell]]:py-0 [&_td[data-table-expand-cell]]:inline-06 [&_td[data-table-expand-cell]]:py-0 [&_td[data-table-expand-cell]]:ps-03 [&_td[data-table-expand-cell]]:pe-0"
        : ["short", "sm", "md"].includes(size ?? "medium")
          ? "[&_td[data-table-selection-cell]]:py-(--cds-data-table-selection-padding-block)"
          : ["tall", "xl"].includes(size ?? "medium")
            ? "[&_td[data-table-selection-cell]]:pt-(--cds-data-table-selection-xl-padding-block-start) [&_td[data-table-expand-cell]]:pt-(--cds-data-table-expand-xl-padding-block-start) [&_td[data-table-expand-cell]]:pb-(--cds-data-table-expand-xl-padding-block-end)"
            : "",
      {
        compact: "[&_tr]:block-06",
        xs: "[&_tr]:block-06",
        short: "[&_tr]:block-07",
        sm: "[&_tr]:block-07",
        md: "[&_tr]:block-08",
        medium: "[&_tr]:block-09",
        lg: "[&_tr]:block-09",
        tall: "[&_tr]:block-10",
        xl: "[&_tr]:block-10",
      }[size ?? "medium"],
      ["short", "sm"].includes(size ?? "medium") &&
        "[&_td[data-table-expand-cell]]:py-0",
      size === "md" &&
        "[&_td[data-table-expand-cell]]:inline-08 [&_td[data-table-expand-cell]]:py-02 [&_td[data-table-expand-cell]]:ps-03 [&_td[data-table-expand-cell]]:pe-0",
      fixedLayout && "table-fixed",
      useStaticWidth ? "inline-auto" : "inline-full",
      zebra && "[&_tbody_tr:nth-child(even)]:bg-layer-accent",
      stickyHeader && "[&_thead]:sticky [&_thead]:inset-bs-0 [&_thead]:z-1",
      className,
    ]}
  >
    {@render children?.()}
  </table>
</div>
