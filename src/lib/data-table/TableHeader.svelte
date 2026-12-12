<script lang="ts" module>
  const ids = {
    columnSortAscending: "columnSortAscending",
    columnSortDescending: "columnSortDescending",
  } as const;
  export type TableHeaderTranslationId = (typeof ids)[keyof typeof ids];
  export { ids as translationIds };
</script>

<script lang="ts">
  export const translationIds = ids;
  import type { Snippet } from "svelte";
  import { motion, resolveDuration } from "@carbon/motion";
  import type { HTMLThAttributes } from "svelte/elements";
  import ArrowUp from "carbon-icons-svelte/lib/ArrowUp.svelte";
  import ArrowsVertical from "carbon-icons-svelte/lib/ArrowsVertical.svelte";
  import type { DataTableDirection } from "./data-table.js";
  import TableAIDecorator from "./TableAIDecorator.svelte";
  const generatedId = $props.id();
  const motionStyle = `--table-sort-background-duration:${resolveDuration("fast-01")};--table-sort-background-easing:${motion("entrance", "productive")}`;
  let {
    sortable = false,
    sortDirection = "none",
    active = false,
    scope = "col",
    columnAlign = "start",
    translateWithId,
    id = generatedId,
    children,
    actions,
    decorator,
    slug,
    class: className,
    onclick,
    ...attributes
  }: Omit<HTMLThAttributes, "children" | "onclick"> & {
    onclick?: (event: MouseEvent) => void;
    sortable?: boolean;
    columnAlign?: "start" | "end";
    sortDirection?: DataTableDirection;
    active?: boolean;
    translateWithId?: (id: TableHeaderTranslationId) => string;
    children?: Snippet;
    actions?: Snippet;
    decorator?: Snippet;
    slug?: Snippet;
  } = $props();
  const candidate = $derived(slug ?? decorator);
  const translationId = $derived(
    active && sortDirection !== "descending"
      ? "columnSortDescending"
      : "columnSortAscending",
  );
  const label = $derived(
    translateWithId?.(translationId) ??
      (translationId === "columnSortAscending"
        ? "Sort rows by this header in ascending order"
        : "Sort rows by this header in descending order"),
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<th
  {...attributes}
  {id}
  {scope}
  data-header={id}
  data-table-header-sortable={sortable || undefined}
  data-table-header-decorator={Boolean(candidate) || undefined}
  aria-sort={sortable ? (active ? sortDirection : "none") : undefined}
  class={[
    "group/header type-heading-compact-01 align-middle",
    columnAlign === "end" ? "data-header:text-end" : "text-start",
    !sortable && "px-05",
    sortable &&
      "data-table-header-sortable:p-0 data-table-header-sortable:border-none block-(--table-row-height,var(--cds-spacing-09))",
    candidate &&
      "relative has-[.cf-table-ai-decorator>.cf-ai-label]:shadow-(--cds-data-table-ai-header-shadow)",
    !sortable &&
      candidate &&
      "has-[.cf-table-ai-decorator>.cf-ai-label]:[background:var(--cds-data-table-ai-background)]",
    className,
  ]}
  onclick={sortable
    ? undefined
    : (event) => {
        if (
          event.target instanceof Element &&
          event.target.closest("[data-table-header-actions]")
        )
          return;
        onclick?.(event);
      }}
>
  {#if actions}
    <div class="flex items-stretch block-full">
      <div class="relative flex flex-1 items-center">{@render heading()}</div>
      <div class="flex items-center" data-table-header-actions>
        {@render actions()}
      </div>
    </div>
  {:else}
    {@render heading()}
  {/if}
</th>
{#snippet heading()}
  {#if sortable}<button
      type="button"
      {onclick}
      style={motionStyle}
      class={[
        "type-data-table-sort flex block-full min-block-(--table-row-height,var(--cds-spacing-09)) inline-full items-center justify-between border-0 py-0 text-inherit cursor-pointer [@media(any-hover:hover)]:hover:bg-layer-selected-hover focus:outline-2 focus:-outline-offset-2 focus:outline-focus [transition:background-color_var(--table-sort-background-duration)_var(--table-sort-background-easing),outline_var(--table-sort-background-duration)_var(--table-sort-background-easing)] motion-reduce:transition-none",
        active ? "bg-layer-selected-hover" : "bg-layer-accent",
        candidate &&
          "[&]:pe-06 group-has-[.cf-table-ai-decorator>.cf-ai-label]/header:[background:var(--cds-data-table-ai-background)]",
        slug && "[background:var(--cds-data-table-ai-background)]",
        columnAlign === "end"
          ? "flex-row-reverse ps-0 pe-05 text-end"
          : "ps-05 pe-0 text-start",
      ]}
      title={label}
    >
      <span class="sr-only">{label}</span>
      <span>{@render children?.()}</span>
      {#if active && sortDirection !== "none"}<ArrowUp
          size={20}
          class={[
            "inline-icon-02 min-inline-05 [transition:rotate_var(--cds-data-table-sort-duration)_var(--cds-data-table-sort-easing)] motion-reduce:transition-none",
            candidate ? "ms-auto me-03" : "mx-03",
            sortDirection === "descending" && "rotate-180",
          ]}
          aria-hidden="true"
        />{:else}<ArrowsVertical
          size={20}
          class={[
            "inline-icon-02 min-inline-05 opacity-0 [@media(any-hover:hover)]:group-hover/header:opacity-100 group-focus-within/header:opacity-100",
            candidate ? "ms-auto me-03" : "mx-03",
          ]}
          aria-hidden="true"
        />{/if}
    </button>
    {#if candidate}<TableAIDecorator
        class="[&]:block absolute z-1 inset-bs-1/2 inset-e-03 -translate-y-1/2"
        >{@render candidate()}</TableAIDecorator
      >{/if}
  {:else if candidate && children}<div
      class="cf-table-header-label flex items-center [table[data-sortable]_&]:px-05"
    >
      {@render children()}<TableAIDecorator class="[&]:block ms-auto"
        >{@render candidate()}</TableAIDecorator
      >
    </div>
  {:else}<div class="cf-table-header-label [table[data-sortable]_&]:px-05">
      {@render children?.()}
    </div>{/if}
{/snippet}
