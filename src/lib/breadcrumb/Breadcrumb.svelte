<script lang="ts" module>
  export type {
    BreadcrumbSize,
    BreadcrumbOrientation,
    BreadcrumbSeparator,
  } from "./breadcrumb-context.js";
</script>

<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { motion, resolveDuration } from "@carbon/motion";
  import BreadcrumbSkeleton from "./BreadcrumbSkeleton.svelte";
  import {
    breadcrumbContext,
    breadcrumbRootClass,
    breadcrumbSeparatorValue,
    type BreadcrumbContext,
    type BreadcrumbOrientation,
    type BreadcrumbSeparator,
    type BreadcrumbSize,
  } from "./breadcrumb-context.js";

  type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
    noTrailingSlash?: boolean;
    skeleton?: boolean;
    count?: number;
    labelText?: string;
    size?: BreadcrumbSize;
    orientation?: BreadcrumbOrientation;
    separator?: BreadcrumbSeparator;
    children?: Snippet;
  };
  let {
    noTrailingSlash = false,
    skeleton = false,
    count = 3,
    labelText = "Breadcrumb",
    size = "md",
    orientation,
    separator = "/",
    children,
    ...rest
  }: Props = $props();
  setContext<BreadcrumbContext>(breadcrumbContext, {
    get size() {
      return size;
    },
    get noTrailingSlash() {
      return noTrailingSlash;
    },
    get separator() {
      return separator;
    },
  });
</script>

<!-- Copyright IBM Corp. 2018, 2026. Apache-2.0: LICENSE -->
{#if skeleton}
  <BreadcrumbSkeleton
    {noTrailingSlash}
    {count}
    {size}
    {orientation}
    {separator}
    {...rest}
  />
{:else}
  <nav aria-label={labelText} {...rest}>
    <ol
      class={breadcrumbRootClass(size, orientation)}
      data-size={size}
      data-orientation={orientation ?? "auto"}
      data-no-trailing-slash={noTrailingSlash || undefined}
      style:--cf-breadcrumb-separator={breadcrumbSeparatorValue(separator)}
      style:--breadcrumb-duration={resolveDuration("fast-01")}
      style:--breadcrumb-easing={motion("standard", "productive")}
    >
      {@render children?.()}
    </ol>
  </nav>
{/if}
