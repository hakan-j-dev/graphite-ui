<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  import { resolveTabsSize, tabsSizes, type TabsSize } from "./tabs.js";
  let {
    count = 4,
    type = "default",
    size,
    vertical = false,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    count?: number;
    type?: "default" | "container";
    size?: TabsSize;
    vertical?: boolean;
  } = $props();
  const resolvedSize = $derived(resolveTabsSize(size, type === "container"));
  const rows = $derived(Array.from({ length: count }, (_, index) => index));
</script>

{#snippet skeleton()}
  <div
    {...rest}
    class={[
      "cf-tabs-skeleton pointer-events-none relative flex min-inline-0 inline-full cursor-default overflow-x-hidden type-body-compact-01",
      type === "container" ? "min-block-size-lg" : "min-block-size-md",
      resolvedSize && tabsSizes[resolvedSize],
      vertical &&
        "md:inline-(--cds-tabs-vertical-inline-size) md:shrink-0 md:bg-layer",
      className,
    ]}
  >
    <ul
      class={[
        "m-0 flex min-inline-0 max-inline-full list-none overflow-x-auto overflow-y-hidden border-0 p-0 scrollbar-none [&::-webkit-scrollbar]:hidden",
        vertical && "md:inline-full md:flex-col md:overflow-visible",
      ]}
    >
      {#each rows as row (row)}
        <li
          class={[
            "cf-tab-skeleton flex shrink-0 border-0 p-0",
            type === "container"
              ? "bg-layer-accent [&+li]:shadow-[-1px_0_0_0_var(--cds-border-strong)]"
              : "border-be-2 border-skeleton-element [&+li]:ms-(--cds-tabs-item-gap)",
            vertical &&
              "block-size-lg md:block-size-xl md:inline-full md:border-be md:border-e md:border-border-subtle md:bg-layer md:[&+li]:ms-0 md:last:border-be-0 md:shadow-[inset_3px_0_0_0_var(--cds-border-subtle)]",
          ]}
        >
          <div
            class="cf-tab-skeleton-link flex inline-(--cds-tabs-skeleton-inline-size) block-full items-center px-05 py-0"
          >
            <span
              class={[
                skeletonBaseClass,
                "block inline-full block-(--cds-tabs-skeleton-label-block-size)",
              ]}
              ><span use:animateSkeleton class={skeletonShimmerClass}
              ></span></span
            >
          </div>
        </li>
      {/each}
    </ul>
  </div>
{/snippet}

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if vertical}<div
    class="cf-tabs-vertical-container flex flex-col md:flex-row md:items-stretch"
  >
    {@render skeleton()}
  </div>{:else}{@render skeleton()}{/if}
