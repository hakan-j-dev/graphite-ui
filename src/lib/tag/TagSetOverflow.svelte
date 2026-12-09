<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import TooltipDefinition from "../tooltip/TooltipDefinition.svelte";
  import { tagBase, tagSizes, type TagSize } from "./tag-styles.js";
  import type { TagSetItem } from "./tag-context.js";
  let {
    triggerRef = $bindable<HTMLSpanElement | null>(null),
    count = 0,
    tags = [],
    overflowAlign = "center",
    overflowDirection = "bottom",
    size,
    tooltip: tooltipContent,
    ontrigger,
  }: {
    triggerRef?: HTMLSpanElement | null;
    count?: number;
    tags?: TagSetItem[];
    overflowAlign?: "start" | "center" | "end";
    overflowDirection?: "top" | "bottom";
    size?: TagSize;
    tooltip?: Snippet<[{ tags: TagSetItem[]; count: number }]>;
    ontrigger?: () => void;
  } = $props();
  // 초과 표시 자신은 그룹의 측정 대상에 다시 등록하지 않는다.
  setContext("carbon:TagSet", undefined);
</script>

<TooltipDefinition
  align={overflowAlign}
  direction={overflowDirection}
  class={[
    "cf-tag-set-overflow [&>button]:border-0",
    count === 0 && "invisible pointer-events-none absolute",
  ]}
  onclick={ontrigger}
>
  {#snippet tooltip()}{@render tooltipContent?.({ tags, count })}{/snippet}
  <span
    bind:this={triggerRef}
    class={[
      tagBase,
      tagSizes[size ?? "default"],
      "cf-tag-set-overflow-trigger border-0 min-inline-0 px-03 bg-tag-background-gray text-tag-color-gray cursor-pointer hover:bg-tag-hover-gray",
    ]}>+{count}</span
  >
</TooltipDefinition>
