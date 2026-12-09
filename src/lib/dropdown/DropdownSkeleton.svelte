<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { animateSkeleton } from "../skeleton/skeleton.js";
  let {
    inline = false,
    class: className,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    inline?: boolean;
  } = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<div
  {...rest}
  class={[
    "cf-dropdown-skeleton pointer-events-none relative block-size-md overflow-hidden border-0 bg-skeleton-background p-0 shadow-none forced-colors:bg-[CanvasText]",
    "block inline-full",
    className,
  ]}
  data-inline={inline || undefined}
>
  <span
    use:animateSkeleton
    class="absolute inset-s-0 block-full inline-full bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
  ></span>
</div>
