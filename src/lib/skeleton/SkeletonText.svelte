<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import {
    animateSkeleton,
    skeletonBaseClass,
    skeletonShimmerClass,
  } from "./skeleton.js";

  // Svelte 원본이 줄마다 너비를 줄이는 최대 폭이다.
  const WIDTH_VARIATION_PX = 75;
  type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    lines?: number;
    heading?: boolean;
    paragraph?: boolean;
    width?: string;
  };
  let {
    lines = 3,
    heading = false,
    paragraph = false,
    width = "100%",
    class: className,
    ...rest
  }: Props = $props();
  const classes = $derived([
    "cf-skeleton-text mb-03",
    heading ? "block-06" : "block-05",
    skeletonBaseClass,
  ]);
  // Svelte 원본의 결정적인 세 줄 반복과 px/계산식 분기를 유지해 서버와 클라이언트가 같은 너비를 그린다.
  const fractions = [0.973, 0.153, 0.567];
  const widths = $derived.by(() => {
    const numeric = Number.parseInt(width, 10);
    const pixels = width.includes("px");
    const minimum = pixels ? numeric - WIDTH_VARIATION_PX : 0;
    const maximum = pixels ? numeric : WIDTH_VARIATION_PX;
    return Array.from({ length: lines }, (_, index) => {
      const varied = `${Math.floor(fractions[index % fractions.length] * (maximum - minimum + 1)) + minimum}px`;
      return pixels ? varied : `calc(${width} - ${varied})`;
    });
  });
</script>

<!-- Copyright IBM Corp. 2016, 2026. Apache-2.0: LICENSE -->
{#if paragraph}
  <div aria-hidden="true" {...rest} class={className}>
    {#each widths as lineWidth, index (index)}
      <p class={classes} style:width={lineWidth}>
        <span use:animateSkeleton class={skeletonShimmerClass}></span>
      </p>
    {/each}
  </div>
{:else}
  <p aria-hidden="true" {...rest} class={[classes, className]} style:width>
    <span use:animateSkeleton class={skeletonShimmerClass}></span>
  </p>
{/if}
