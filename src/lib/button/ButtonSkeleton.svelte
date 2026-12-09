<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLAttributes } from "svelte/elements";
  import { buttonSizeClasses, type ButtonSize } from "./button.js";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  type Props = Omit<HTMLAttributes<HTMLElement>, "children"> &
    Pick<
      HTMLAnchorAttributes,
      "target" | "rel" | "download" | "hreflang" | "referrerpolicy"
    > & { href?: string; size?: ButtonSize };
  let { href, size = "default", class: className, ...rest }: Props = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<svelte:element
  this={href ? "a" : "div"}
  {href}
  role={href ? "button" : undefined}
  rel={href && rest.target === "_blank" ? "noopener noreferrer" : undefined}
  {...rest}
  data-button-skeleton
  class={[
    skeletonBaseClass,
    "cf-button-skeleton inline-flex overflow-hidden shrink-0 min-block-(--button-height) inline-(--cds-button-skeleton-inline-size) max-inline-(--cds-button-max-inline-size)",
    buttonSizeClasses[size],
    className,
  ]}
  ><span aria-hidden="true" class={skeletonShimmerClass} use:animateSkeleton
  ></span></svelte:element
>
