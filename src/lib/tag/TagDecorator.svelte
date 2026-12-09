<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import {
    AI_LABEL_SIZE_CONTEXT,
    type AILabelSizeContext,
  } from "../ai-label/ai-label.js";
  let { children, wrap = true }: { children?: Snippet; wrap?: boolean } =
    $props();
  setContext<AILabelSizeContext>(AI_LABEL_SIZE_CONTEXT, {
    size: "sm",
    kind: "inline",
  });
</script>

<!-- React 요소 검사는 snippet 문맥과 직접 AI 자식의 표시 경계로 연결한다. -->
<div
  class={[
    "cf-tag__decorator [&>:not(.cf-ai-label)]:hidden [&:not(:has(>.cf-ai-label))]:block-05 [&:not(:has(>.cf-ai-label))]:inline-0 [&:not(:has(>.cf-ai-label))]:invisible [&:not(:has(>.cf-ai-label))]:text-center",
    !wrap && "contents [&:not(:has(>.cf-ai-label))]:hidden",
  ]}
>
  {@render children?.()}
</div>
