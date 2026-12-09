<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type ComboBoxSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  >;
</script>

<script lang="ts">
  import { animateSkeleton } from "../skeleton/skeleton.js";
  import ListBoxFieldContainer from "../list-box/ListBoxFieldContainer.svelte";
  let { class: className, ...attributes }: ComboBoxSkeletonProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...attributes}
  class={[
    "cf-combo-box-skeleton pointer-events-none relative box-border block inline-full block-size-md overflow-hidden border-0 bg-skeleton-background p-0 shadow-none forced-colors:bg-[CanvasText]",
    className,
  ]}
>
  <span
    use:animateSkeleton
    aria-hidden="true"
    class="absolute inset-s-0 block-full inline-full bg-skeleton-element will-change-[transform-origin,transform,opacity] forced-colors:bg-[Canvas] forced-colors:forced-color-adjust-none"
  ></span>
  <ListBoxFieldContainer role="button" class="overflow-hidden ps-05 pe-09">
    <span></span>
  </ListBoxFieldContainer>
</div>
