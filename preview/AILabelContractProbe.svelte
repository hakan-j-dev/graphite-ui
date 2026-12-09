<script lang="ts">
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import AILabelActions from "graphite-ui/AILabelActions.svelte";
  import type { AILabelProps } from "graphite-ui/ai-label.js";
  let { props, mode }: { props: AILabelProps; mode?: "content" | "actions" } =
    $props();
</script>

{#snippet actions()}
  <AILabelActions id="ignored-actions-id" title="무시 작업"
    ><button type="button">수정</button><button type="button">적용</button
    ></AILabelActions
  >
{/snippet}
{#snippet content()}
  <AILabelContent id="ignored-content-id" title="무시 본문"
    ><p>본문</p>
    {@render actions()}</AILabelContent
  >
{/snippet}
{#if mode === "content"}{@render content()}{:else if mode === "actions"}{@render actions()}{:else}<AILabel
    {...props}>{@render content()}</AILabel
  >{/if}
