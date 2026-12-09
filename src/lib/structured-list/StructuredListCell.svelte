<script lang="ts" module>
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type {
    StructuredListCellTranslationId,
    StructuredListSortDirection,
  } from "./structured-list-context.js";
  export type { StructuredListCellTranslationId } from "./structured-list-context.js";
  export type StructuredListCellProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    head?: boolean;
    noWrap?: boolean;
    sortable?: boolean;
    sortDirection?: StructuredListSortDirection;
    active?: boolean;
    sortAlways?: boolean;
    translateWithId?: (id: StructuredListCellTranslationId) => string;
    children?: Snippet;
    onsort?: (
      event: CustomEvent<{ direction: StructuredListSortDirection }>,
    ) => void;
  };
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import { readable } from "svelte/store";
  import { motion, resolveDuration } from "@carbon/motion";
  import ArrowUp from "carbon-icons-svelte/lib/ArrowUp.svelte";
  import ArrowsVertical from "carbon-icons-svelte/lib/ArrowsVertical.svelte";
  import {
    structuredListContext,
    type CarbonStructuredListWrapperContext,
  } from "./structured-list-context.js";
  let {
    head = false,
    noWrap = false,
    sortable = false,
    sortDirection = "none",
    active = false,
    sortAlways = false,
    translateWithId,
    children,
    onsort,
    onclick,
    class: className,
    ...rest
  }: StructuredListCellProps = $props();

  export const translationIds = {
    columnSortAscending: "columnSortAscending",
    columnSortDescending: "columnSortDescending",
  } as const;
  const defaultTranslations = {
    columnSortAscending: "Sort rows by this header in ascending order",
    columnSortDescending: "Sort rows by this header in descending order",
  };
  const context = getContext<CarbonStructuredListWrapperContext | undefined>(
    structuredListContext,
  );
  const selection = context?.selection ?? readable(false);
  const condensed = context?.condensed ?? readable(false);
  const flush = context?.flush ?? readable(false);
  const translationId = $derived(
    active && sortDirection !== "descending"
      ? translationIds.columnSortDescending
      : translationIds.columnSortAscending,
  );
  const ariaLabel = $derived(
    translateWithId?.(translationId) ?? defaultTranslations[translationId],
  );
  const horizontalPadding = $derived(
    $flush
      ? "ps-0 pe-05"
      : [
          $selection && !$condensed ? "px-05" : "px-03",
          context && "[.cf-structured-list-row>&:first-of-type]:ps-05",
        ],
  );
  const padding = $derived([
    $condensed ? "py-03" : head ? "pt-05 pb-03" : "pt-05 pb-06",
    horizontalPadding,
  ]);
  const classes = $derived([
    "m-0 table-cell border-0 align-baseline",
    head
      ? "cf-structured-list-th block-08 text-start align-top normal-case type-heading-compact-01 text-text-primary"
      : "cf-structured-list-td relative max-inline-(--cds-structured-list-cell-max-inline-size) type-body-01 text-text-secondary [transition:color_var(--cf-structured-list-duration)_var(--cf-structured-list-easing)] motion-reduce:transition-none",
    head && sortable ? "p-0" : padding,
    !(head && sortable) && noWrap && "whitespace-nowrap",
    !head && $selection && "last:inline-07 last:ps-0",
    className,
  ]);
  const sortPadding = $derived([
    $condensed ? "py-03" : "pt-05 pb-03",
    $flush
      ? "ps-0 pe-05"
      : ["px-03", context && "[.cf-structured-list-th:first-of-type>&]:ps-05"],
  ]);

  function handleSort(event: MouseEvent) {
    onclick?.(
      event as MouseEvent & { currentTarget: EventTarget & HTMLDivElement },
    );
    const current = active ? sortDirection : "none";
    const direction =
      current === "none"
        ? "ascending"
        : current === "ascending"
          ? "descending"
          : sortAlways
            ? "ascending"
            : "none";
    onsort?.(new CustomEvent("sort", { detail: { direction } }));
  }
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if head && sortable}
  <div
    role={$selection ? undefined : "columnheader"}
    aria-sort={$selection ? undefined : active ? sortDirection : "none"}
    {...rest}
    class={classes}
    style:--cf-structured-list-duration={resolveDuration("fast-02")}
    style:--cf-structured-list-easing={motion("standard", "productive")}
  >
    <button
      type="button"
      class={[
        "cf-structured-list-sort group/sort flex inline-full block-full items-center gap-03 border-0 bg-transparent text-start text-inherit cursor-pointer focus:outline-2 focus:outline-solid focus:outline-focus focus:-outline-offset-2 [@media_screen_and_(prefers-contrast)]:focus:outline-dotted",
        sortPadding,
      ]}
      data-active={active}
      onclick={handleSort}
    >
      {@render children?.()}
      <ArrowUp
        size={16}
        aria-label={ariaLabel}
        class={[
          "cf-structured-list-sort-icon fill-icon-primary [transition:transform_var(--cf-structured-list-duration)_var(--cf-structured-list-easing)] motion-reduce:transition-none",
          active ? "block" : "hidden",
          active && sortDirection === "descending" ? "rotate-180" : "rotate-0",
        ]}
      />
      <ArrowsVertical
        size={16}
        aria-label={ariaLabel}
        class={[
          "cf-structured-list-sort-icon-unsorted fill-icon-primary opacity-0 [.cf-structured-list-sort:hover_&]:opacity-60 group-focus/sort:opacity-60",
          active && "hidden",
        ]}
      />
    </button>
  </div>
{:else}
  <div
    role={$selection ? undefined : head ? "columnheader" : "cell"}
    {...rest}
    class={classes}
    style:--cf-structured-list-duration={resolveDuration("fast-02")}
    style:--cf-structured-list-easing={motion("standard", "productive")}
    {onclick}
  >
    {@render children?.()}
  </div>
{/if}
