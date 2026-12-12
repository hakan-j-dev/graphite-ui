<script lang="ts">
  import type { CarbonIconProps } from "carbon-icons-svelte";
  import type { Component } from "svelte";
  type Shape = { d: string } | { cx: string; cy: string; r: string };
  let {
    base: Base,
    variants,
    size = 16,
    title,
    rest,
  }: {
    base: Component<CarbonIconProps>;
    variants: Readonly<Record<number, readonly Shape[]>>;
    size?: number;
    title?: string;
    rest: Omit<CarbonIconProps, "size" | "title">;
  } = $props();

  const drawing = $derived(variants[size]);
  const labelled = $derived(
    rest["aria-label"] || rest["aria-labelledby"] || title,
  );
</script>

<!--
  Copyright IBM Corp. 2016, 2023. Apache-2.0 (LICENSE).
  carbon-icons-svelte의 SVG 속성과 접근성 규칙을 유지한다.
  사용자가 지정한 좌표계와 별도 도형이 없는 크기는 기존 아이콘에 맡긴다.
-->
{#if drawing && rest.viewBox === undefined}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox={`0 0 ${size} ${size}`}
    fill="currentColor"
    preserveAspectRatio="xMidYMid meet"
    width={size}
    height={size}
    aria-hidden={labelled ? undefined : true}
    role={labelled ? "img" : undefined}
    focusable={Number(rest.tabindex) === 0 ? "true" : undefined}
    {...rest}
  >
    {#if title}<title>{title}</title>{/if}
    {#each drawing as shape (shape)}
      {#if "d" in shape}<path {...shape} />{:else}<circle {...shape} />{/if}
    {/each}
  </svg>
{:else}
  <Base {size} {title} {...rest} />
{/if}
