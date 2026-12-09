<script lang="ts" module>
  import type { HTMLAttributes } from "svelte/elements";
  export type CodeSnippetSkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    "children"
  > & {
    type?: "single" | "multi" | "inline";
  };
</script>

<script lang="ts">
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "../skeleton/skeleton.js";
  import { codeSnippetRootClass } from "./code-snippet.js";

  const SINGLE_LINES = [0];
  const MULTI_LINES = [0, 1, 2];
  const SECOND_LINE = 1;
  let {
    type = "single",
    class: className,
    ...rest
  }: CodeSnippetSkeletonProps = $props();
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0. -->
<div
  {...rest}
  class={[
    "cf-code-snippet-skeleton",
    type !== "inline" && codeSnippetRootClass,
    type === "single"
      ? "flex items-center pe-08 block-(--cds-code-snippet-skeleton-single-height)"
      : type === "multi"
        ? "flex p-05 block-(--cds-code-snippet-skeleton-multi-height)"
        : "m-0 border-0 p-0",
    className,
  ]}
>
  <div
    class={[
      "cf-code-container inline-full block-full",
      type === "single" ? "flex items-center ps-05" : "relative",
    ]}
  >
    {#each type === "single" ? SINGLE_LINES : type === "multi" ? MULTI_LINES : [] as line (line)}
      <span
        class={[
          skeletonBaseClass,
          "block block-05 overflow-hidden",
          line === 0
            ? "inline-full"
            : line === SECOND_LINE
              ? "mt-03 inline-[85%]"
              : "mt-03 inline-[95%]",
        ]}><span use:animateSkeleton class={skeletonShimmerClass}></span></span
      >
    {/each}
  </div>
</div>
