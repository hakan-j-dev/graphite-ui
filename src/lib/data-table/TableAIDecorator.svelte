<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import {
    AI_LABEL_SIZE_CONTEXT,
    type AILabelSizeContext,
  } from "../ai-label/ai-label.js";
  let {
    children,
    aiOnly = false,
    elementOnly = false,
    class: className,
  }: {
    children?: Snippet;
    aiOnly?: boolean;
    elementOnly?: boolean;
    class?: HTMLAttributes<HTMLDivElement>["class"];
  } = $props();
  setContext<AILabelSizeContext>(AI_LABEL_SIZE_CONTEXT, { size: "mini" });
</script>

<!-- React의 직접 요소 정규화는 snippet 문맥과 실제 자식의 표시 범위로 연결한다. -->
<div
  data-table-decorator-mode={aiOnly ? "ai" : elementOnly ? "element" : "any"}
  class={[
    "cf-table-ai-decorator contents",
    aiOnly &&
      "[&>:not(.cf-ai-label)]:hidden [&:not(:has(>.cf-ai-label))]:hidden",
    elementOnly && "[&:not(:has(>*))]:hidden",
    className,
  ]}
>
  {@render children?.()}
</div>
