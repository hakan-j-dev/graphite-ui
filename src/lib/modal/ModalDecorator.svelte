<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import {
    AI_LABEL_SIZE_CONTEXT,
    type AILabelSizeContext,
  } from "../ai-label/ai-label.js";
  let {
    children,
    wrap = true,
    header = false,
    positioned = true,
  }: {
    children?: Snippet;
    wrap?: boolean;
    header?: boolean;
    positioned?: boolean;
  } = $props();
  setContext<AILabelSizeContext>(AI_LABEL_SIZE_CONTEXT, { size: "sm" });
</script>

<!-- React의 장식 요소 크기 정규화를 decorator snippet 문맥으로 제공한다. -->
{#if wrap}
  <div
    class={[
      "cf-modal__decorator",
      positioned &&
        "*:absolute *:inset-bs-(--cds-modal-ai-label-block-offset) *:inset-e-size-lg",
      header &&
        "[&:not(:has(.cf-ai-label))>*]:inset-bs-05 [&:has(.cf-ai-label--revert)>*]:inset-bs-(--cds-modal-ai-revert-block-offset)",
    ]}
  >
    {@render children?.()}
  </div>
{:else}
  {@render children?.()}
{/if}
