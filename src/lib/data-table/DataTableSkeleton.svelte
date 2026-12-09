<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import SkeletonText from "../skeleton/SkeletonText.svelte";
  import { tableSizeClasses, type DataTableSize } from "./data-table.js";
  let {
    columns = 5,
    rows = 5,
    size = undefined,
    zebra = false,
    showHeader = true,
    headers = [],
    showToolbar = true,
    class: className,
    ...attributes
  }: HTMLAttributes<HTMLDivElement> & {
    columns?: number;
    rows?: number;
    size?: DataTableSize;
    zebra?: boolean;
    showHeader?: boolean;
    headers?: readonly (string | { value?: unknown; empty?: boolean })[];
    showToolbar?: boolean;
  } = $props();
  const ZEBRA_PERIOD = 2;
  const ZEBRA_ODD = 1;
  const cols = $derived(headers.length || columns);
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div {...attributes} class={["min-inline-0 bg-layer", className]}>
  {#if showHeader}<div class="p-05">
      <SkeletonText heading width="120px" /><SkeletonText width="160px" />
    </div>{/if}
  {#if showToolbar}<section
      aria-label="data table toolbar"
      class="flex block-09 justify-end"
    >
      <div class="inline-32 bg-skeleton-element"></div>
    </section>{/if}
  <div class="overflow-x-auto">
    <table
      class="inline-full border-collapse type-body-compact-01"
      aria-hidden="true"
    >
      <thead class="bg-layer-accent"
        ><tr class={tableSizeClasses[size ?? "medium"]}
          >{#each Array.from({ length: cols }, (_, index) => index) as col (col)}<th
              class="px-05"
              >{#if typeof headers[col] === "string"}{headers[
                  col
                ]}{:else if headers[col] && typeof headers[col] === "object" && !headers[col].empty}{String(
                  headers[col].value ?? "",
                )}{/if}</th
            >{/each}</tr
        ></thead
      ><tbody
        >{#each Array.from({ length: rows }, (_, index) => index) as row (row)}<tr
            class={[
              tableSizeClasses[size ?? "medium"],
              zebra && row % ZEBRA_PERIOD === ZEBRA_ODD && "bg-layer-accent",
            ]}
            >{#each Array.from({ length: cols }, (_, index) => index) as col (col)}<td
                class="border-be border-border-subtle-01 px-05"
                ><SkeletonText
                  width="64px"
                  class="[&.cf-skeleton-text]:mb-0"
                /></td
              >{/each}</tr
          >{/each}</tbody
      >
    </table>
  </div>
</div>
