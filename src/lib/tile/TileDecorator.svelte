<script lang="ts">
  import { setContext, untrack, type Snippet } from "svelte";
  import {
    AI_LABEL_SIZE_CONTEXT,
    type AILabelSizeContext,
  } from "../ai-label/ai-label.js";
  let {
    children,
    wrap = true,
    normalize = false,
    selectable = false,
    interactive = false,
  }: {
    children?: Snippet;
    wrap?: boolean;
    normalize?: boolean;
    selectable?: boolean;
    interactive?: boolean;
  } = $props();
  // 호출부가 고정한 정규화 문맥은 장식 인스턴스를 만들 때만 설정한다.
  if (untrack(() => normalize))
    setContext<AILabelSizeContext>(AI_LABEL_SIZE_CONTEXT, { size: "xs" });
</script>

<!-- React의 직접 element 정규화를 장식 snippet의 문맥으로 연결한다. -->
{#if wrap}
  <div
    class={[
      "cf-tile-inner-decorator *:absolute *:inset-bs-05",
      selectable ? "*:inset-e-08" : "*:inset-e-05",
      interactive && "*:z-1 *:has-[>.cf-ai-label-toggletip[data-open]]:z-2",
    ]}
  >
    {@render children?.()}
  </div>
{:else}
  {@render children?.()}
{/if}
