<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type StructuredListSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    rows?: number;
    columns?: number;
  };
</script>

<script lang="ts">
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  import { structuredListBase } from "./structured-list-context.js";
  let {
    rows = 5,
    columns = 3,
    class: className,
    ...rest
  }: StructuredListSkeletonProps = $props();
  const cols = $derived(Array.from({ length: columns }, (_, index) => index));
  const rowNumbers = $derived(
    Array.from({ length: rows }, (_, index) => index),
  );
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  class="cf-structured-list-scroll relative min-inline-0 max-inline-full overflow-x-auto"
>
  <div
    {...rest}
    class={[structuredListBase, "cf-structured-list-skeleton", className]}
  >
    <div class="cf-structured-list-thead table-header-group align-middle">
      <div class="cf-structured-list-row table-row border-0">
        {#each cols as col (col)}
          <div
            class="cf-structured-list-th table-cell block-08 border-0 px-05 pt-05 pb-03 text-start align-top type-heading-compact-01 text-text-primary first:inline-[8%] nth-[3n+2]:inline-[30%] nth-[3n+3]:inline-[15%]"
          >
            <span class={[skeletonBaseClass, "block block-05 inline-3/4"]}>
              <span use:animateSkeleton class={skeletonShimmerClass}></span>
            </span>
          </div>
        {/each}
      </div>
    </div>
    <div class="cf-structured-list-tbody table-row-group align-middle">
      {#each rowNumbers as row (row)}
        <div
          class="cf-structured-list-row table-row border-bs border-border-subtle last:border-be"
        >
          {#each cols as col (col)}
            <div
              class="cf-structured-list-td relative table-cell max-inline-(--cds-structured-list-cell-max-inline-size) border-0 px-05 pt-05 pb-06 type-body-01 text-text-secondary"
            ></div>
          {/each}
        </div>
      {/each}
    </div>
  </div>
</div>
