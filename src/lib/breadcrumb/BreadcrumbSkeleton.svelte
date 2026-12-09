<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  import {
    breadcrumbRootClass,
    breadcrumbItemClass,
    breadcrumbSeparatorValue,
    type BreadcrumbOrientation,
    type BreadcrumbSeparator,
    type BreadcrumbSize,
  } from "./breadcrumb-context.js";
  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    noTrailingSlash?: boolean;
    count?: number;
    size?: BreadcrumbSize;
    orientation?: BreadcrumbOrientation;
    separator?: BreadcrumbSeparator;
  };
  let {
    noTrailingSlash = false,
    count = 3,
    size = "md",
    orientation,
    separator = "/",
    class: className,
    ...rest
  }: Props = $props();
  const items = $derived(Array.from({ length: count }, (_, index) => index));
</script>

<!-- Copyright IBM Corp. 2018, 2026. Apache-2.0: LICENSE -->
<div
  aria-hidden="true"
  {...rest}
  class={[
    breadcrumbRootClass(size, orientation),
    "cf-breadcrumb-skeleton",
    className,
  ]}
  data-size={size}
  data-orientation={orientation ?? "auto"}
  style:--cf-breadcrumb-separator={breadcrumbSeparatorValue(separator)}
>
  {#each items as item (item)}
    <div
      class={breadcrumbItemClass(
        size,
        typeof separator !== "string",
        noTrailingSlash,
      )}
    >
      <span
        class="cf-link cf-breadcrumb-skeleton__bar pointer-events-none relative inline-flex inline-(--cds-breadcrumb-skeleton-width) block-05 border-0 bg-skeleton-background p-0 shadow-none forced-colors:bg-[CanvasText]"
      >
        &nbsp;
        <span
          use:animateSkeleton
          class="absolute inset-s-0 inset-bs-0 inline-full block-full bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
        ></span>
      </span>
    </div>
  {/each}
</div>
