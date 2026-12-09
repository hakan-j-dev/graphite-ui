<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  import {
    progressRootClass,
    progressStepClass,
    progressButtonClass,
    progressIconClass,
    progressLineClass,
  } from "./progress-indicator-context.js";

  type Props = Omit<HTMLAttributes<HTMLUListElement>, "children"> & {
    vertical?: boolean;
    spaceEqually?: boolean;
    count?: number;
  };
  let {
    vertical = false,
    spaceEqually = false,
    count = 4,
    class: className,
    ...rest
  }: Props = $props();
  const equal = $derived(spaceEqually && !vertical);
  const items = $derived(Array.from({ length: count }, (_, index) => index));
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
<ul
  {...rest}
  class={[progressRootClass(vertical), "cf-progress-skeleton", className]}
  data-vertical={vertical || undefined}
  data-space-equally={equal || undefined}
>
  {#each items as item (item)}
    <li
      class={[
        progressStepClass(vertical, equal),
        progressIconClass(vertical),
        "[&_svg]:fill-icon-primary",
      ]}
    >
      <div
        class={[progressButtonClass(vertical), "cursor-default outline-none"]}
      >
        <svg
          ><path d="M 7, 7 m -7, 0 a 7,7 0 1,0 14,0 a 7,7 0 1,0 -14,0"
          ></path></svg
        >
        <p
          class={[
            "cf-progress-label inline-08 block-(--cds-progress-indicator-skeleton-label-height)",
            skeletonBaseClass,
            vertical
              ? "mt-(--cds-progress-indicator-vertical-top-offset)"
              : "mt-(--cds-progress-indicator-icon-margin-top)",
            equal && "me-04",
          ]}
        >
          <span use:animateSkeleton class={skeletonShimmerClass}></span>
        </p>
        <span class={[progressLineClass(vertical, equal), "bg-border-subtle"]}
        ></span>
      </div>
    </li>
  {/each}
</ul>
