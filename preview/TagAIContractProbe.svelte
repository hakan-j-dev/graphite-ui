<script lang="ts">
  import Tag from "graphite-ui/Tag.svelte";
  import AILabel from "graphite-ui/AILabel.svelte";
  import AILabelContent from "graphite-ui/AILabelContent.svelte";
  import type { TagProps } from "graphite-ui/tag.js";
  let {
    mode = "decorator",
    tagProps = {},
    nested = false,
  }: { mode?: string; tagProps?: TagProps; nested?: boolean } = $props();
</script>

{#snippet ai()}<AILabel
    size="xl"
    kind="default"
    textLabel="생성"
    slugLabel="설명"
  >
    <AILabelContent>
      <p>AI 분류 근거</p>
      {#if nested}<AILabel size="md" slugLabel="중첩 설명"
          ><AILabelContent>중첩 본문</AILabelContent></AILabel
        >{/if}
    </AILabelContent>
  </AILabel>{/snippet}
{#snippet older()}<AILabel size="lg" aiText="이전 AI" slugLabel="이전 설명"
    ><AILabelContent>이전 본문</AILabelContent></AILabel
  >{/snippet}
{#snippet generic()}<span data-testid="generic-tag-decoration">일반 장식</span
  >{/snippet}
{#snippet genericText()}일반 텍스트 장식{/snippet}
{#snippet wrapped()}<span data-testid="wrapped-tag-decoration"
    >{@render ai()}</span
  >{/snippet}
<Tag
  {...tagProps}
  id="tag-ai-contract"
  decorator={mode === "generic-text"
    ? genericText
    : mode === "generic"
      ? generic
      : mode === "wrapped"
        ? wrapped
        : mode === "none"
          ? undefined
          : ai}
  slug={mode === "slug" || mode === "both" ? older : undefined}>AI 분류</Tag
>
