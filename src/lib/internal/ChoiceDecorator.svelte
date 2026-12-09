<script lang="ts">
  import { setContext, type Snippet } from "svelte";
  import {
    AI_LABEL_SIZE_CONTEXT,
    type AILabelSizeContext,
  } from "../ai-label/ai-label.js";

  let {
    children,
    group = false,
    wrap = true,
    class: className,
  }: {
    children?: Snippet;
    group?: boolean;
    wrap?: boolean;
    class?: string;
  } = $props();

  // React 요소 복제는 장식 snippet의 문맥으로 연결한다.
  setContext<AILabelSizeContext>(AI_LABEL_SIZE_CONTEXT, {
    get size() {
      return group
        ? "mini"
        : (kind: "default" | "inline") => (kind === "inline" ? "md" : "mini");
    },
    get kind() {
      return group ? "default" : undefined;
    },
  });
</script>

{#if wrap}
  <div data-choice-decorator class={className}>{@render children?.()}</div>
{:else}
  {@render children?.()}
{/if}
