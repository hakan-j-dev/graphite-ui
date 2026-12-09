<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import {
    AI_LABEL_SIZE_CONTEXT,
    type AILabelSizeContext,
  } from "../ai-label/ai-label.js";
  let {
    children,
    wrap = true,
    class: className,
  }: { children?: Snippet; wrap?: boolean; class?: string } = $props();
  setContext<AILabelSizeContext>(AI_LABEL_SIZE_CONTEXT, { size: "mini" });
</script>

<!-- React 요소의 크기 정규화는 장식 snippet의 문맥으로 연결한다. -->
{#if wrap}
  <div data-input-decorator class={className}>{@render children?.()}</div>
{:else}
  {@render children?.()}
{/if}
